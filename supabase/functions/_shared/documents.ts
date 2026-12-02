// Upload pipeline: a document_jobs row goes from processing → added | duplicate | needs_review | failed.
// Used by process-document (new uploads) and review-document (retry).
//
//   Invoice PDF          → Gemini reads it
//   Invoice Excel/CSV    → spreadsheet label parser (Gemini fallback on the PDF copy) + PDF copy for Ryder
//   Google Sheet link    → Composio exports xlsx (parse) + PDF (for Ryder)
//   Cheque photo / PDF   → Gemini reads cheque + remittance lines

import type { SupabaseClient } from '@supabase/supabase-js'
import { downloadDriveFile, driveFileIdFromUrl, XLSX_MIME } from './composio.ts'
import {
  allOk, type Check, type ChequeFields, chequeFromAi, chequeKey, failedSummary, type InvoiceFields, invoiceFromAi,
  invoiceFromRows, round2, rowsFromSpreadsheet, validateCheque, validateInvoice,
} from './extract.ts'
import {
  CHEQUE_INSTRUCTIONS, CHEQUE_SCHEMA, chequeGapInstructions, fallbackModel, geminiExtract, INVOICE_INSTRUCTIONS, INVOICE_SCHEMA,
} from './gemini.ts'
import {
  convertToPdf, downloadStorage, extOf, IMAGE_EXT, isPdf, mimeFor, sha256Hex, SPREADSHEET_EXT, uploadStorage,
} from './files.ts'
import { createInvoice, ingestCheque } from './ingest.ts'
import { getSetting } from './settings.ts'

// deno-lint-ignore no-explicit-any
export type Job = Record<string, any>

interface Actor { id: string | null; email: string | null }

async function updateJob(admin: SupabaseClient, id: string, patch: Record<string, unknown>): Promise<Job> {
  const { data, error } = await admin.from('document_jobs').update(patch).eq('id', id).select('*').single()
  if (error) throw error
  return data
}

function sameFolder(path: string, file: string): string {
  return path.replace(/[^/]+$/, file)
}

/** Runs (or re-runs) one job to a final status. Never throws — failures become status 'failed'. */
export async function processJob(admin: SupabaseClient, jobId: string, actor: Actor): Promise<Job> {
  let job: Job = await updateJob(admin, jobId, { status: 'processing', status_reason: null })
  await admin.from('document_jobs').update({ attempts: (job.attempts ?? 0) + 1 }).eq('id', jobId)
  try {
    job = job.kind === 'cheque' ? await processCheque(admin, job, actor) : await processInvoice(admin, job, actor)
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error(`processJob ${jobId} failed:`, message)
    job = await updateJob(admin, jobId, {
      status: 'failed', status_reason: message.slice(0, 1000), processed_at: new Date().toISOString(),
    })
  }
  if (job.status === 'needs_review' || job.status === 'failed') {
    await admin.from('notifications').insert({
      client_id: job.client_id ?? null,
      audience: 'admin',
      title: `Upload needs review — ${job.original_filename ?? job.kind}`,
      body: `${job.kind === 'cheque' ? 'Cheque' : 'Invoice'} upload could not be saved automatically: ${job.status_reason ?? ''}`.slice(0, 1000),
    })
  }
  return job
}

// ── Invoices ─────────────────────────────────────────────────

async function processInvoice(admin: SupabaseClient, job: Job, actor: Actor): Promise<Job> {
  if (!job.client_id) throw new Error('Invoice upload has no client')
  const vendor = await getSetting<string | null>(admin, 'ryder_vendor_number', null)

  let original: Uint8Array
  let filename: string = job.original_filename ?? 'invoice'
  let storagePath: string | null = job.storage_path
  let pdfBytes: Uint8Array | null = null
  let sheetBytes: Uint8Array | null = null

  if (job.source === 'sheet_link') {
    const fileId = driveFileIdFromUrl(job.sheet_url ?? '')
    if (!fileId) throw new Error('That does not look like a Google Sheets / Drive link')
    const xlsx = await downloadDriveFile(fileId, XLSX_MIME)
    sheetBytes = xlsx.bytes
    original = xlsx.bytes
    filename = (xlsx.name || `sheet-${fileId}`).replace(/\.(xlsx)?$/i, '') + '.xlsx'
    const base = `${job.client_id}/uploads/${job.id}`
    storagePath = `${base}/${filename.replace(/[^A-Za-z0-9._-]/g, '_')}`
    await uploadStorage(admin, 'invoices', storagePath, original, XLSX_MIME)
    const pdf = await downloadDriveFile(fileId, 'application/pdf')
    if (isPdf(pdf.bytes)) pdfBytes = pdf.bytes
    await updateJob(admin, job.id, {
      storage_bucket: 'invoices', storage_path: storagePath, original_filename: filename, mime_type: XLSX_MIME,
    })
  } else {
    if (!storagePath) throw new Error('Upload has no file')
    original = await downloadStorage(admin, 'invoices', storagePath)
  }

  const sha = await sha256Hex(original)
  const dupFile = await findDuplicateFile(admin, 'invoice', sha, job.id)
  if (dupFile) {
    return await updateJob(admin, job.id, {
      file_sha256: sha, status: 'duplicate', invoice_id: dupFile.invoice_id ?? null,
      status_reason: 'This exact file was uploaded before', processed_at: new Date().toISOString(),
    })
  }

  const ext = extOf(filename)
  let fields: InvoiceFields | null = null
  let method = ''

  if (sheetBytes || SPREADSHEET_EXT.includes(ext)) {
    fields = invoiceFromRows(rowsFromSpreadsheet(sheetBytes ?? original))
    method = 'spreadsheet'
    if (!pdfBytes) {
      // Non-fatal: if the converter is down, the PDF is created later (ensureInvoicePdf) before Ryder is emailed.
      try { pdfBytes = await convertToPdf(original, filename) } catch (err) { console.warn('PDF conversion failed:', err) }
    }
    const checks = validateInvoice(fields, vendor)
    if (!allOk(checks) && pdfBytes) {
      // Spreadsheet layout not recognised → let Gemini read the PDF copy.
      const ai = await readInvoiceWithAi({ bytes: pdfBytes, mimeType: 'application/pdf' }, vendor)
      if (allOk(validateInvoice(ai.fields, vendor)) || !fields.invoice_number) { fields = ai.fields; method = `ai_pdf${ai.suffix}` }
    }
  } else if (ext === 'pdf' || isPdf(original)) {
    pdfBytes = original
    const ai = await readInvoiceWithAi({ bytes: original, mimeType: 'application/pdf' }, vendor)
    fields = ai.fields
    method = `ai_pdf${ai.suffix}`
  } else if (IMAGE_EXT.includes(ext)) {
    const ai = await readInvoiceWithAi({ bytes: original, mimeType: mimeFor(filename, 'image/jpeg') }, vendor)
    fields = ai.fields
    method = `ai_image${ai.suffix}`
  } else {
    throw new Error(`Unsupported file type ".${ext}" — upload a PDF, Excel file or Google Sheet link`)
  }

  // Store the PDF copy that will be emailed to Ryder.
  let pdfPath: string | null = null
  if (pdfBytes) {
    pdfPath = pdfBytes === original ? storagePath : sameFolder(storagePath!, 'invoice.pdf')
    if (pdfPath !== storagePath) await uploadStorage(admin, 'invoices', pdfPath!, pdfBytes, 'application/pdf')
  }

  const checks = validateInvoice(fields, vendor)
  const extracted = { ...fields, method, pdf_path: pdfPath }
  const base = { file_sha256: sha, extracted, checks, processed_at: new Date().toISOString() }

  if (!allOk(checks)) {
    // An existing invoice number is reported as duplicate even if other checks failed.
    if (fields.invoice_number) {
      const { data: existing } = await admin.from('invoices').select('id').eq('invoice_number', fields.invoice_number).maybeSingle()
      if (existing) {
        return await updateJob(admin, job.id, {
          ...base, status: 'duplicate', invoice_id: existing.id,
          status_reason: `Invoice ${fields.invoice_number} already exists in the portal`,
        })
      }
    }
    return await updateJob(admin, job.id, { ...base, status: 'needs_review', status_reason: failedSummary(checks) })
  }

  const result = await createInvoice(admin, {
    fields, clientId: job.client_id, storagePath, pdfPath, fileSha256: sha,
    source: 'process-document', actorId: actor.id, actorEmail: actor.email,
  })
  return await updateJob(admin, job.id, {
    ...base,
    status: result.outcome,
    invoice_id: result.invoiceId,
    status_reason: result.outcome === 'duplicate'
      ? `Invoice ${fields.invoice_number} already exists in the portal (status ${result.status})`
      : null,
  })
}

// ── Cheques ──────────────────────────────────────────────────

async function processCheque(admin: SupabaseClient, job: Job, actor: Actor): Promise<Job> {
  if (!job.storage_path) throw new Error('Upload has no file')
  const bytes = await downloadStorage(admin, 'cheques', job.storage_path)
  const sha = await sha256Hex(bytes)
  const dupFile = await findDuplicateFile(admin, 'cheque', sha, job.id)
  if (dupFile) {
    return await updateJob(admin, job.id, {
      file_sha256: sha, status: 'duplicate', cheque_id: dupFile.cheque_id ?? null,
      status_reason: 'This exact file was uploaded before', processed_at: new Date().toISOString(),
    })
  }

  const filename = job.original_filename ?? job.storage_path
  const mime = isPdf(bytes) ? 'application/pdf' : mimeFor(filename, job.mime_type ?? 'image/jpeg')
  const file = { bytes, mimeType: mime }

  // Fast read first; if rows are missing / numbers don't add up, re-read with the stronger model,
  // merge the reads and ask once more specifically for the missing rows.
  const read = await readChequeWithAi(file)
  let fields = read.fields
  let checks: Check[] = validateCheque(fields)
  const model = read.model
  // Misread / shifted invoice NUMBERS: there is no approval step, so each line is matched to
  // the invoice it pays by AMOUNT (see matchLinesToInvoices). Lines that can't be matched are
  // reported and never mark anything Paid.
  let corrections: string[] = []
  const matchedLines = await matchLinesToInvoices(admin, fields)
  fields = matchedLines.fields
  const unmatchedLines = matchedLines.unmatched
  // A row the AI never printed back: if the cheque total is short by exactly one (or two) open
  // invoices' amounts near these invoice numbers, add them (flagged as a correction).
  const filled = await fillGapFromPortal(admin, fields)
  fields = filled.fields
  if (matchedLines.corrections.length || unmatchedLines.length || filled.corrections.length) {
    corrections = [...matchedLines.corrections, ...filled.corrections]
    checks = [
      ...validateCheque(fields),
      ...(corrections.length ? [{ name: 'Misread invoice lines corrected', ok: true, detail: corrections.join(', ') }] : []),
      ...(unmatchedLines.length ? [{ name: 'Every line matched to an invoice', ok: false, detail: `Not matched (not marked Paid): ${unmatchedLines.join(', ')}` }] : []),
    ]
  }
  // Still off? Ryder pays each invoice in full, and the portal knows every invoice amount.
  // If using the portal amounts for the lines that differ makes the lines add up to the
  // cheque total to the cent, the photo was misread — use the portal amounts (and say so).
  if (!allOk(checks)) {
    const fixed = await reconcileWithPortal(admin, fields)
    if (fixed.corrections.length) {
      const fixedChecks = validateCheque(fixed.fields)
      if (allOk(fixedChecks)) {
        fields = fixed.fields
        corrections = [...corrections, ...fixed.corrections]
        checks = [...fixedChecks, { name: 'Misread amounts corrected from portal', ok: true, detail: fixed.corrections.join(', ') }]
      }
    }
  }
  checks = [...checks, await portalAmountCheck(admin, fields)]

  const base = { file_sha256: sha, extracted: { ...fields, model, corrections }, checks, processed_at: new Date().toISOString() }

  // No approval step: every readable cheque is applied straight away (like the old n8n flow).
  // Only a cheque with nothing usable — no amount, or neither a number nor any invoice
  // lines — waits in Upload Review, because there is nothing to match it to.
  const unreadable = fields.amount === null || (!chequeKey(fields.check_number) && fields.lines.length === 0)
  if (unreadable) {
    const dup = await findChequeByNumber(admin, fields.check_number)
    if (dup) {
      return await updateJob(admin, job.id, {
        ...base, status: 'duplicate', cheque_id: dup, status_reason: `Cheque ${fields.check_number} is already recorded`,
      })
    }
    return await updateJob(admin, job.id, {
      ...base, status: 'needs_review',
      status_reason: `Could not read this cheque — ${failedSummary(checks) || 'no amount or invoice lines found'}. Enter the details or upload a clearer photo.`,
    })
  }

  // Anything that didn't check out is applied anyway and reported (alert + notification).
  const warnings = checks.filter((c) => !c.ok).map((c) => `${c.name}: ${c.detail}`)
  const result = await ingestCheque(admin, {
    fields, storagePath: job.storage_path, fileSha256: sha,
    source: 'process-document', actorId: actor.id, actorEmail: actor.email, warnings,
  })
  if (result.outcome === 'duplicate') {
    return await updateJob(admin, job.id, {
      ...base, status: 'duplicate', cheque_id: result.chequeId,
      status_reason: `Cheque ${fields.check_number} is already recorded`,
    })
  }
  const notes = [
    result.missing.length ? `not in portal: ${result.missing.join(', ')}` : '',
    result.shortPaid.length ? `short-paid: ${result.shortPaid.join(', ')}` : '',
    corrections.length ? `corrected: ${corrections.join(', ')}` : '',
    ...warnings,
  ].filter(Boolean)
  const summary = `${result.matched.length} invoice(s) marked Paid${result.matched.length ? ` (${result.matched.join(', ')})` : ''}`
  await admin.from('notifications').insert({
    client_id: null,
    audience: 'admin',
    title: `Cheque ${fields.check_number ?? '(no #)'} ${fmtUsd(fields.amount)} → ${summary.split(' (')[0]}`,
    body: `${summary}.${notes.length ? ` Check: ${notes.join(' · ')}` : ''}`.slice(0, 1000),
  })
  return await updateJob(admin, job.id, {
    ...base, status: 'added', cheque_id: result.chequeId,
    status_reason: `${summary}${notes.length ? ` — ${notes.join(' · ')}` : ''}`.slice(0, 1000),
  })
}

const fmtUsd = (n: number | null) => (n === null ? '' : `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`)

/** Digits that differ between two invoice numbers (Levenshtein; misreads are swaps/drops of 1–2 digits). */
function digitDistance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
  }
  return d[a.length][b.length]
}

/** True when two amounts differ in exactly one printed digit (e.g. 873.22 vs 871.22). */
function oneDigitOff(a: number, b: number): boolean {
  const x = a.toFixed(2), y = b.toFixed(2)
  if (x.length !== y.length || x === y) return false
  let diff = 0
  for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) diff++
  return diff === 1
}

type LineMatch = { invoice: string | null; how: 'as_read' | 'renumbered' | 'amount_digit' | 'short_paid' | 'unmatched' }

/**
 * Matches each remittance line to the invoice it pays — by AMOUNT, across the whole cheque at
 * once — so a blurry photo can't mark the wrong invoice Paid (there is no approval step).
 * Candidates are the invoices named on the cheque plus open invoices with exactly a line's
 * amount and a near-identical number. Each invoice is used once. In order:
 *   1. the invoice the line names, when its amount fits;
 *   2. the one remaining candidate with exactly the line's amount (misread / shifted number);
 *   3. the one remaining candidate whose amount is one printed digit off (misread amount);
 *   4. the named invoice, if still free and the line pays less (a genuine short payment);
 *   otherwise the line is left unmatched — reported, never marked Paid.
 */
async function matchLinesToInvoices(
  admin: SupabaseClient, f: ChequeFields,
): Promise<{ fields: ChequeFields; corrections: string[]; unmatched: string[] }> {
  if (!f.lines.length) return { fields: f, corrections: [], unmatched: [] }
  const paidOf = (l: ChequeFields['lines'][number]) => round2((l.amount_paid ?? 0) + (l.deduction ?? 0))
  const named = [...new Set(f.lines.map((l) => l.invoice_number).filter(Boolean))]
  const amounts = [...new Set(f.lines.map(paidOf).filter((a) => a > 0))]
  const [{ data: namedRows }, { data: sameAmount }] = await Promise.all([
    named.length
      ? admin.from('invoices').select('invoice_number, invoice_amount').in('invoice_number', named)
      : Promise.resolve({ data: [] as { invoice_number: string; invoice_amount: number }[] }),
    amounts.length
      ? admin.from('invoices').select('invoice_number, invoice_amount').in('invoice_amount', amounts)
        .not('status', 'in', '(Paid,Void,Cancelled)').limit(500)
      : Promise.resolve({ data: [] as { invoice_number: string; invoice_amount: number }[] }),
  ])
  const pool = new Map<string, number>((namedRows ?? []).map((i) => [i.invoice_number, Number(i.invoice_amount)]))
  for (const i of sameAmount ?? []) {
    if (named.some((n) => digitDistance(n, i.invoice_number) <= 2)) pool.set(i.invoice_number, Number(i.invoice_amount))
  }

  const claimed = new Set<string>()
  const result: LineMatch[] = f.lines.map(() => ({ invoice: null, how: 'unmatched' }))
  const free = (n: string) => pool.has(n) && !claimed.has(n)
  const assign = (i: number, n: string, how: LineMatch['how']) => { result[i] = { invoice: n, how }; claimed.add(n) }

  // 1. As read.
  f.lines.forEach((l, i) => {
    if (free(l.invoice_number) && Math.abs(pool.get(l.invoice_number)! - paidOf(l)) <= 0.01) assign(i, l.invoice_number, 'as_read')
  })
  // 2 + 3. By amount (exact, then one digit off), repeating while claims free things up.
  for (const how of ['renumbered', 'amount_digit'] as const) {
    let progress = true
    while (progress) {
      progress = false
      f.lines.forEach((l, i) => {
        if (result[i].invoice) return
        const amt = paidOf(l)
        let cands = [...pool.keys()].filter((n) => free(n) &&
          (how === 'renumbered' ? Math.abs(pool.get(n)! - amt) <= 0.01 : oneDigitOff(pool.get(n)!, amt)))
        if (cands.length > 1) {   // several fit: take the number closest to what was read, if unique
          const best = Math.min(...cands.map((n) => digitDistance(n, l.invoice_number)))
          cands = cands.filter((n) => digitDistance(n, l.invoice_number) === best)
        }
        if (cands.length === 1) { assign(i, cands[0], how); progress = true }
      })
    }
  }
  // 4. Genuine short payment on the invoice the line names.
  f.lines.forEach((l, i) => {
    if (!result[i].invoice && free(l.invoice_number) && paidOf(l) > 0 && paidOf(l) < pool.get(l.invoice_number)!) {
      assign(i, l.invoice_number, 'short_paid')
    }
  })

  const corrections: string[] = []
  const unmatched: string[] = []
  const lines = f.lines.map((l, i) => {
    const m = result[i]
    if (!m.invoice) {
      unmatched.push(`$${paidOf(l).toFixed(2)} (read as ${l.invoice_number || 'no #'})`)
      return { ...l, invoice_number: '', read_as: l.invoice_number }
    }
    if (m.how === 'renumbered') corrections.push(`${l.invoice_number} → ${m.invoice} ($${paidOf(l).toFixed(2)})`)
    if (m.how === 'amount_digit') {
      corrections.push(`${m.invoice}: read $${paidOf(l).toFixed(2)} → $${pool.get(m.invoice)!.toFixed(2)}`)
      return { ...l, invoice_number: m.invoice, amount_paid: round2(pool.get(m.invoice)! - (l.deduction ?? 0)), read_as: l.invoice_number }
    }
    return m.invoice === l.invoice_number ? l : { ...l, invoice_number: m.invoice, read_as: l.invoice_number }
  })
  return { fields: { ...f, lines }, corrections, unmatched }
}

// ── AI reading with a second opinion ─────────────────────────

const failures = (checks: Check[]) => checks.filter((c) => !c.ok).length

type ChequeRead = { fields: ChequeFields; rows: number | null; model: string }

/** Union of two reads of the same cheque: header from `a` (gaps filled from `b`), rows from both, keyed by invoice number. */
function mergeCheques(a: ChequeFields, b: ChequeFields): ChequeFields {
  const seen = new Set(a.lines.map((l) => l.invoice_number))
  return {
    ...a,
    check_number: a.check_number ?? b.check_number,
    micr_check_number: a.micr_check_number ?? b.micr_check_number,
    check_date: a.check_date ?? b.check_date,
    batch_number: a.batch_number ?? b.batch_number,
    amount: a.amount ?? b.amount,
    lines: [...a.lines, ...b.lines.filter((l) => !seen.has(l.invoice_number))],
  }
}

/** Lower = better: failed checks, plus 1 when fewer rows were returned than the table prints. */
function chequeBadness(r: ChequeRead): number {
  return failures(validateCheque(r.fields)) + (r.rows && r.fields.lines.length < r.rows ? 1 : 0)
}

/**
 * Reads a cheque so that no remittance row is dropped. A read is "complete" when its checks pass
 * AND it returned as many rows as the table prints. Otherwise: re-read with the stronger model,
 * try the union of both reads, then ask once for the specific missing rows. The best read wins.
 */
async function readChequeWithAi(file: { bytes: Uint8Array; mimeType: string }): Promise<ChequeRead> {
  const ask = async (instructions: string, model?: string): Promise<{ fields: ChequeFields; rows: number | null }> => {
    const raw = await geminiExtract<Record<string, unknown>>(instructions, file, CHEQUE_SCHEMA, model)
    const rows = Number(raw.row_count)
    return { fields: chequeFromAi(raw), rows: Number.isFinite(rows) && rows > 0 ? rows : null }
  }
  const pickBest = (reads: ChequeRead[]) =>
    [...reads].sort((x, y) => chequeBadness(x) - chequeBadness(y) || y.fields.lines.length - x.fields.lines.length)[0]

  const first = { ...(await ask(CHEQUE_INSTRUCTIONS)), model: 'primary' }
  let best: ChequeRead = first
  if (chequeBadness(best) === 0) return best

  try {
    const second = { ...(await ask(CHEQUE_INSTRUCTIONS, fallbackModel())), model: 'fallback' }
    const rows = Math.max(first.rows ?? 0, second.rows ?? 0) || null
    const merged = { fields: mergeCheques(first.fields, second.fields), rows, model: 'merged' }
    best = pickBest([first, second, merged].map((r) => ({ ...r, rows: r.model === 'merged' ? rows : r.rows })))
  } catch (err) {
    console.warn('fallback cheque read failed:', err)
  }

  const f = best.fields
  const total = round2(f.lines.reduce((s, l) => s + (l.amount_paid ?? 0), 0))
  if (chequeBadness(best) > 0 && f.amount !== null && total < f.amount - 0.009) {
    try {
      const gap = await ask(chequeGapInstructions(f.lines.map((l) => ({ ...l, amount_paid: l.amount_paid ?? null })), total, f.amount), fallbackModel())
      const merged = { fields: mergeCheques(f, gap.fields), rows: Math.max(best.rows ?? 0, gap.rows ?? 0) || null, model: 'gap' }
      best = pickBest([best, { ...gap, model: 'gap' }, merged])
    } catch (err) {
      console.warn('gap cheque read failed:', err)
    }
  }
  return best
}

/**
 * Last resort for a row the AI never returned. Ryder pays each invoice in full, so if the cheque total
 * is short by exactly the amount of ONE open invoice (or the sum of TWO) numbered close to the invoices
 * already read, those are the missing rows. Only applied when exactly one combination fits.
 */
async function fillGapFromPortal(
  admin: SupabaseClient, f: ChequeFields,
): Promise<{ fields: ChequeFields; corrections: string[] }> {
  const none = { fields: f, corrections: [] as string[] }
  if (f.amount === null || !f.lines.length) return none
  const gap = round2(f.amount - f.lines.reduce((s, l) => s + (l.amount_paid ?? 0), 0))
  if (gap <= 0.009) return none
  const have = new Set(f.lines.map((l) => l.invoice_number).filter(Boolean))
  const nums = [...have].map(Number).filter(Number.isFinite)
  if (!nums.length) return none
  const lo = Math.min(...nums) - 1000, hi = Math.max(...nums) + 1000

  const { data } = await admin.from('invoices').select('invoice_number, invoice_amount')
    .not('status', 'in', '(Paid,Void,Cancelled)').lte('invoice_amount', gap + 0.01).limit(2000)
  const pool = (data ?? [])
    .map((i) => ({ n: i.invoice_number as string, a: Number(i.invoice_amount) }))
    .filter((i) => !have.has(i.n) && Number(i.n) >= lo && Number(i.n) <= hi)

  const solutions: { n: string; a: number }[][] = []
  for (let i = 0; i < pool.length; i++) {
    if (Math.abs(pool[i].a - gap) <= 0.009) solutions.push([pool[i]])
    for (let j = i + 1; j < pool.length; j++) {
      if (Math.abs(pool[i].a + pool[j].a - gap) <= 0.009) solutions.push([pool[i], pool[j]])
    }
  }
  if (solutions.length !== 1) return none   // none or ambiguous → leave it for the admin
  const add = solutions[0]
  return {
    fields: {
      ...f,
      lines: [...f.lines, ...add.map((i) => ({ invoice_number: i.n, invoice_amount: i.a, amount_paid: i.a, deduction: null }))],
    },
    corrections: add.map((i) => `${i.n} ($${i.a.toFixed(2)}) added — row missing from the read; matches the cheque total`),
  }
}

/** Reads an invoice with the fast model; if any check fails, re-reads with the stronger model and keeps the better read. */
async function readInvoiceWithAi(
  file: { bytes: Uint8Array; mimeType: string }, vendor: string | null,
): Promise<{ fields: InvoiceFields; suffix: string }> {
  const first = invoiceFromAi(await geminiExtract<Record<string, unknown>>(INVOICE_INSTRUCTIONS, file, INVOICE_SCHEMA))
  const firstChecks = validateInvoice(first, vendor)
  if (allOk(firstChecks)) return { fields: first, suffix: '' }
  try {
    const second = invoiceFromAi(await geminiExtract<Record<string, unknown>>(INVOICE_INSTRUCTIONS, file, INVOICE_SCHEMA, fallbackModel()))
    if (failures(validateInvoice(second, vendor)) < failures(firstChecks)) return { fields: second, suffix: '_fallback' }
  } catch (err) {
    console.warn('fallback invoice read failed:', err)
  }
  return { fields: first, suffix: '' }
}

/** Swaps misread line amounts for the portal's invoice amounts when that makes the cheque add up exactly. */
async function reconcileWithPortal(
  admin: SupabaseClient, f: ChequeFields,
): Promise<{ fields: ChequeFields; corrections: string[] }> {
  const none = { fields: f, corrections: [] as string[] }
  if (f.amount === null || !f.lines.length) return none
  const { data } = await admin.from('invoices').select('invoice_number, invoice_amount')
    .in('invoice_number', f.lines.map((l) => l.invoice_number))
  const portal = new Map((data ?? []).map((i) => [i.invoice_number, Number(i.invoice_amount)]))
  const corrections: string[] = []
  const lines = f.lines.map((l) => {
    const p = portal.get(l.invoice_number)
    if (p === undefined || (l.deduction ?? 0) !== 0 || l.amount_paid === null || l.amount_paid === undefined) return l
    if (Math.abs(p - l.amount_paid) < 0.005) return l
    corrections.push(`${l.invoice_number}: read ${l.amount_paid.toFixed(2)} → ${p.toFixed(2)}`)
    return { ...l, amount_paid: p, invoice_amount: p }
  })
  if (!corrections.length) return none
  const total = round2(lines.reduce((s, l) => s + (l.amount_paid ?? 0), 0))
  return Math.abs(total - f.amount) <= 0.009 ? { fields: { ...f, lines }, corrections } : none
}

/** Each line whose invoice is in the portal must pay that invoice's amount (minus any printed deduction). */
async function portalAmountCheck(admin: SupabaseClient, f: ChequeFields): Promise<Check> {
  const { data } = f.lines.length
    ? await admin.from('invoices').select('invoice_number, invoice_amount').in('invoice_number', f.lines.map((l) => l.invoice_number))
    : { data: [] as { invoice_number: string; invoice_amount: number }[] }
  const portal = new Map((data ?? []).map((i) => [i.invoice_number, Number(i.invoice_amount)]))
  const mismatches = f.lines
    .filter((l) => portal.has(l.invoice_number))
    .filter((l) => Math.abs(portal.get(l.invoice_number)! - ((l.amount_paid ?? 0) + (l.deduction ?? 0))) > 0.01)
    .map((l) => `${l.invoice_number} reads $${(l.amount_paid ?? 0).toFixed(2)} but portal has $${portal.get(l.invoice_number)!.toFixed(2)}`)
  return {
    name: 'Line amounts match portal invoices',
    ok: mismatches.length === 0,
    detail: mismatches.length ? mismatches.join('; ') : `${portal.size} of ${f.lines.length} line(s) found in portal, amounts match`,
  }
}

async function findChequeByNumber(admin: SupabaseClient, checkNumber: string | null): Promise<string | null> {
  const key = chequeKey(checkNumber)
  if (!key) return null
  const { data } = await admin.from('cheques').select('id, check_number').ilike('check_number', `%${key}`)
  return (data ?? []).find((c) => chequeKey(c.check_number) === key)?.id ?? null
}

// ── Duplicate file detection ─────────────────────────────────

async function findDuplicateFile(admin: SupabaseClient, kind: 'invoice' | 'cheque', sha: string, jobId: string) {
  // Only an earlier upload whose invoice/cheque STILL EXISTS counts: deleting the
  // invoice sets document_jobs.invoice_id to null, so the same file can be uploaded again.
  const { data } = await admin
    .from('document_jobs')
    .select('id, invoice_id, cheque_id')
    .eq('kind', kind).eq('file_sha256', sha).eq('status', 'added').neq('id', jobId)
    .not(kind === 'invoice' ? 'invoice_id' : 'cheque_id', 'is', null)
    .limit(1).maybeSingle()
  if (data) return data
  const table = kind === 'invoice' ? 'invoices' : 'cheques'
  const { data: row } = await admin.from(table).select('id').eq('file_sha256', sha).limit(1).maybeSingle()
  return row ? (kind === 'invoice' ? { invoice_id: row.id } : { cheque_id: row.id }) : null
}
