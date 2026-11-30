/**
 * Edge Function: send-to-ryder
 *
 * Admin manually sends invoices to Ryder AP from the Dashboard (Audit To-Do →
 * "Ryder — no confirmation") when the automatic schedule did not do it.
 *
 * ONE invoice = ONE email: every invoice gets its own email with its own PDF,
 * even when many are selected. Emails go through the normal outbox, so the
 * after-send hooks update the invoice (→ Submitted to Ryder, resubmit count).
 *
 * POST /functions/v1/send-to-ryder
 * Body: { invoice_ids: string[] }   (max 25)
 */

import { HttpError, json, preflight, runInBackground } from '../_shared/http.ts'
import { adminClient, requireRole } from '../_shared/auth.ts'
import { getSettings } from '../_shared/settings.ts'
import { processOutbox } from '../_shared/outbox.ts'
import { queueRyderSubmission } from '../_shared/ryder.ts'

const SENDABLE = ['Advance Paid', 'Submitted to Ryder', 'Resubmitted']
const MAX = 25

Deno.serve(async (req) => {
  const pre = preflight(req)
  if (pre) return pre

  const admin = adminClient()
  try {
    const caller = await requireRole(req, admin, ['admin'])
    const body = await req.json().catch(() => ({})) as { invoice_ids?: string[] }
    const ids = [...new Set(Array.isArray(body.invoice_ids) ? body.invoice_ids.filter(Boolean) : [])]
    if (!ids.length) throw new HttpError(400, 'invoice_ids is required')
    if (ids.length > MAX) throw new HttpError(400, `Send at most ${MAX} invoices at a time`)

    const settings = await getSettings(admin)
    // DEV safety net (same as the scheduler): never mail Ryder for invoices outside this list.
    const only = Array.isArray(settings.ryder_only_invoices) && settings.ryder_only_invoices.length
      ? settings.ryder_only_invoices.map(String) : null
    if (!settings.ryder_ap_email) throw new HttpError(400, 'Ryder AP email is not configured (app_settings.ryder_ap_email)')

    const { data: invoices, error } = await admin.from('invoices').select('*').in('id', ids)
    if (error) throw error
    const byId = new Map((invoices ?? []).map((i) => [i.id, i]))

    const queued: string[] = []
    const skipped: { invoice: string; reason: string }[] = []

    // One at a time — each invoice is its own email.
    for (const id of ids) {
      const inv = byId.get(id)
      if (!inv) { skipped.push({ invoice: id, reason: 'Invoice not found' }); continue }
      const label = inv.invoice_number as string
      if (only && !only.includes(label)) { skipped.push({ invoice: label, reason: 'Blocked on DEV (ryder_only_invoices)' }); continue }
      if (!SENDABLE.includes(inv.status)) { skipped.push({ invoice: label, reason: `Status is "${inv.status}" — only invoices waiting on Ryder can be sent` }); continue }
      if (inv.ryder_confirmed_at) { skipped.push({ invoice: label, reason: 'Ryder already confirmed this invoice' }); continue }

      // First submission (never sent) = attempt 0; otherwise the next resend.
      const first = inv.status === 'Advance Paid' && !inv.ryder_submitted_at
      const attempt = first ? 0 : (inv.resubmit_count ?? 0) + 1
      // A manual first send must not be blocked by an earlier (failed / stuck) attempt-0 row.
      const key = first ? `ryder_submit:${inv.id}:0:manual${Math.floor(Date.now() / 60000)}` : undefined
      try {
        const q = await queueRyderSubmission(admin, inv, attempt, caller.user.id, key)
        if (q.duplicate) {
          skipped.push({ invoice: label, reason: 'Already queued/sent a moment ago — check Automation → Email log' })
          continue
        }
        queued.push(label)
        await admin.from('audit_logs').insert({
          table_name: 'invoices', record_id: inv.id, action: 'update',
          actor_id: caller.user.id, actor_email: caller.user.email, invoice_number: label,
          summary: `Admin manually sent invoice ${label} to Ryder AP (${first ? 'first submission' : `resend #${attempt}`}) — queued as its own email`,
          source: 'send-to-ryder',
        })
      } catch (err) {
        skipped.push({ invoice: label, reason: err instanceof Error ? err.message : String(err) })
      }
    }

    // Send now (10 emails per pass) — the 2-minute cron picks up anything left or retries.
    if (queued.length) {
      runInBackground((async () => {
        for (let pass = 0; pass < 5; pass++) {
          const r = await processOutbox(admin, 10)
          if (r.claimed < 10) break
        }
      })())
    }

    return json({ queued, skipped })
  } catch (err) {
    const status = err instanceof HttpError ? err.status : 500
    if (status === 500) console.error('send-to-ryder error:', err)
    return json({ error: err instanceof Error ? err.message : String(err) }, status)
  }
})
