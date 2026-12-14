// Read-only tests of supabase/functions/_shared/extract.ts (invoice + cheque reading / validation).
import { assert, assertEquals, assertFalse, assertStringIncludes } from '@std/assert'
import {
  allOk, chequeFromAi, chequeKey, failedSummary, type InvoiceFields, invoiceFromAi, invoiceFromRows,
  normalizeInvoiceNumber, normalizePo, parseDate, round2, toNumber, validateCheque, validateInvoice,
} from '../../../../supabase/functions/_shared/extract.ts'

Deno.test('toNumber parses money strings and rejects junk', () => {
  for (const v of [null, undefined, '', 'abc', '1.2.3', '12a', Infinity, NaN]) assertEquals(toNumber(v), null, String(v))
  assertEquals(toNumber(12.5), 12.5)
  assertEquals(toNumber('$1,234.56'), 1234.56)
  assertEquals(toNumber(' 1 234.50 '), 1234.5)
  assertEquals(toNumber('(12.50)'), -12.5) // accounting negative
  assertEquals(toNumber('-3'), -3)
  assertEquals(toNumber('.5'), 0.5)
  assertEquals(toNumber(0), 0)
})

Deno.test('round2 rounds to cents', () => {
  assertEquals(round2(10.126), 10.13)
  assertEquals(round2(-1.234), -1.23)
  assertEquals(round2(0.1 + 0.2), 0.3)
})

Deno.test('normalizeInvoiceNumber keeps letters, digits and dashes', () => {
  assertEquals(normalizeInvoiceNumber('#1232314'), '1232314')
  assertEquals(normalizeInvoiceNumber(' 12 34 '), '1234')
  assertEquals(normalizeInvoiceNumber(1232314.9), '1232314')
  assertEquals(normalizeInvoiceNumber('INV/2026-01'), 'INV2026-01')
  for (const v of [null, undefined, '', '###', '  ']) assertEquals(normalizeInvoiceNumber(v), null)
})

Deno.test('normalizePo fixes the letter-O-for-zero PDF misread (migration 20261124000007)', () => {
  assertEquals(normalizePo('O245437560'), '0245437560')
  assertEquals(normalizePo('o245 437 560'), '0245437560')
  assertEquals(normalizePo('0245437560'), '0245437560')
  assertEquals(normalizePo('l2345O'), '123450') // I/L → 1 too, when the result is all digits
  assertEquals(normalizePo(245437560), '245437560')
  assertEquals(normalizePo('PO-ABC'), 'PO-ABC') // not numeric after fixing → left as read (upper-cased)
  for (const v of [null, undefined, '', '   ']) assertEquals(normalizePo(v), null)
})

Deno.test('parseDate accepts every documented format', () => {
  assertEquals(parseDate('2026-06-21'), '2026-06-21')
  assertEquals(parseDate('June 21, 2026'), '2026-06-21')
  assertEquals(parseDate('21 June 2026'), '2026-06-21')
  assertEquals(parseDate('Sept 5, 2026'), '2026-09-05')
  assertEquals(parseDate('Dec. 1 2026'), '2026-12-01')
  assertEquals(parseDate('06/21/2026'), '2026-06-21')
  assertEquals(parseDate('6-21-26'), '2026-06-21')
  assertEquals(parseDate('6.21.2026'), '2026-06-21')
  assertEquals(parseDate('09192026'), '2026-09-19') // MMDDYYYY (Ryder remittance)
  assertEquals(parseDate(46199), '2026-06-26') // Excel serial
  assertEquals(parseDate('46199'), '2026-06-26')
  assertEquals(parseDate(new Date('2026-06-21T00:00:00Z')), '2026-06-21')
})

Deno.test('parseDate rejects impossible or ambiguous dates', () => {
  for (const v of [null, undefined, '', 'garbage', '2026-02-30', '13/01/2026', '31/12/2026', 'Foo 1, 2026', 12]) {
    assertEquals(parseDate(v), null, String(v))
  }
})

// Synthetic RZR invoice template (label → value to its right).
const SHEET = [
  ['RYDER VENDOR #', null, '12345'],
  ['INVOICE #', '#1232314', null, 'DATE:', '06/21/2026'],
  ['PO#', 'O245437560', 'UNIT #', ' 778899 '],
  ['CUSTOMER:', 'Ryder Atlanta'],
  ['LABOR - BODY', 100],
  ['LABOR - REFINISH', 50.5],
  ['Shop supplies and Labor are charged per the agreement', null],
  ['HOURS < TOTAL> PARTS', 3, 200],
  ['TOTAL BEFORE TAXES', 350.5],
  ['ESTIMATED TAXES', 24.54],
  ['GRAND TOTAL', 375.04],
]

Deno.test('invoiceFromRows reads the RZR sheet template', () => {
  const f = invoiceFromRows(SHEET)
  assertEquals(f, {
    invoice_number: '1232314', po_number: '0245437560', unit_number: '778899', invoice_date: '2026-06-21',
    invoice_amount: 375.04, ryder_vendor_number: '12345', customer_location: 'Ryder Atlanta', parts_total: 200,
    charges: [{ label: 'LABOR - BODY', amount: 100 }, { label: 'LABOR - REFINISH', amount: 50.5 }],
    total_before_taxes: 350.5, taxes: 24.54, grand_total: 375.04,
  })
})

Deno.test('invoiceFromRows falls back to ESTIMATE # and leaves missing values null', () => {
  const f = invoiceFromRows([['ESTIMATE #', 998877]])
  assertEquals(f.invoice_number, '998877')
  assertEquals(f.invoice_amount, null)
  assertEquals(f.charges, [])
})

Deno.test('validateInvoice passes a consistent invoice', () => {
  const checks = validateInvoice(invoiceFromRows(SHEET), '12345')
  assert(allOk(checks), failedSummary(checks))
  assertEquals(checks.map((c) => c.name), [
    'Invoice number', 'Amount', 'Invoice date', 'PO number', 'Ryder vendor #', 'Line items add up',
    'Grand total = total before taxes + taxes',
  ])
  assertEquals(failedSummary(checks), '')
})

Deno.test('validateInvoice arithmetic: 2-cent tolerance, fails beyond it', () => {
  const base = invoiceFromRows(SHEET)
  assert(allOk(validateInvoice({ ...base, grand_total: 375.05, invoice_amount: 375.05 }, null)))
  const bad = validateInvoice({ ...base, grand_total: 380, invoice_amount: 380 }, null)
  assertFalse(allOk(bad))
  assertEquals(failedSummary(bad), 'Grand total = total before taxes + taxes: 350.50 + 24.54 = 375.04 vs grand total 380.00')
  const lines = validateInvoice({ ...base, parts_total: 210 }, null)
  assertStringIncludes(failedSummary(lines), 'Line items add up: Charges LABOR - BODY 100 + LABOR - REFINISH 50.5 + parts 210 = 360.50 vs total before taxes 350.50')
})

Deno.test('validateInvoice flags each bad field', () => {
  const base = invoiceFromRows(SHEET)
  const future = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10)
  const cases: [Partial<InvoiceFields>, string, string | null][] = [
    [{ invoice_number: 'AB1' }, 'Invoice number', null],
    [{ invoice_number: null }, 'Invoice number', null],
    [{ invoice_amount: 0 }, 'Amount', null],
    [{ invoice_date: future }, 'Invoice date', null],
    [{ invoice_date: '2019-12-31' }, 'Invoice date', null],
    [{ po_number: '12345' }, 'PO number', null],
    [{ ryder_vendor_number: '99999' }, 'Ryder vendor #', '12345'],
    [{ charges: [] }, 'Line items add up', null],
  ]
  for (const [patch, name, vendor] of cases) {
    const failed = validateInvoice({ ...base, ...patch }, vendor).filter((c) => !c.ok).map((c) => c.name)
    assertEquals(failed, [name], JSON.stringify(patch))
  }
})

Deno.test('invoiceFromAi normalises the Gemini object', () => {
  const f = invoiceFromAi({
    invoice_number: '#77 88', po_number: 'O1234567', unit_number: ' U1 ', invoice_date: 'June 1, 2026',
    grand_total: '$1,070.00', charges: [{ label: 'LABOR', amount: '1,000' }, { label: 'EPA', amount: 'n/a' }],
    total_before_taxes: '1000', taxes: '70', parts_total: null, ryder_vendor_number: ' 12345 ',
  })
  assertEquals(f.invoice_number, '7788')
  assertEquals(f.po_number, '01234567')
  assertEquals(f.unit_number, 'U1')
  assertEquals(f.invoice_date, '2026-06-01')
  assertEquals(f.invoice_amount, 1070)
  assertEquals(f.grand_total, 1070)
  assertEquals(f.charges, [{ label: 'LABOR', amount: 1000 }, { label: 'EPA', amount: 0 }])
  assertEquals(f.ryder_vendor_number, '12345')
  assertEquals(f.customer_location, null)
  assertEquals(invoiceFromAi({ charges: 'oops' }).charges, [])
})

Deno.test('chequeKey compares cheque numbers without leading zeros', () => {
  assertEquals(chequeKey('0006508024'), '6508024')
  assertEquals(chequeKey('6508024'), '6508024')
  assertEquals(chequeKey('CHK-00 12'), '12')
  assertEquals(chequeKey(null), '')
  assertEquals(chequeKey('0000'), '')
})

const RAW_CHEQUE = {
  payer: 'Ryder', check_number: '0006 508024', micr_check_number: '⑈0006508024⑈', check_date: '09192026',
  batch_number: ' B1 ', amount: '1,500.00',
  lines: [
    { invoice_number: '#111111', invoice_amount: '1000', amount_paid: null },
    { invoice_number: '222222', invoice_amount: '600', deduction: '100', amount_paid: '500' },
    { invoice_number: '', amount_paid: 5 },
  ],
}

Deno.test('chequeFromAi normalises the Gemini object', () => {
  const f = chequeFromAi(RAW_CHEQUE)
  assertEquals(f.check_number, '0006508024')
  assertEquals(f.micr_check_number, '0006508024')
  assertEquals(f.check_date, '2026-09-19')
  assertEquals(f.batch_number, 'B1')
  assertEquals(f.amount, 1500)
  assertEquals(f.lines.length, 2) // line without an invoice number dropped
  assertEquals(f.lines[0].amount_paid, 1000) // falls back to invoice_amount
  assertEquals(f.lines[1], { invoice_number: '222222', invoice_date: null, invoice_amount: 600, deduction: 100, amount_paid: 500 })
  assertEquals(chequeFromAi({}).lines, [])
})

Deno.test('validateCheque passes a consistent cheque', () => {
  const checks = validateCheque(chequeFromAi(RAW_CHEQUE))
  assert(allOk(checks), failedSummary(checks))
  assertEquals(checks.map((c) => c.name), ['Cheque number', 'Matches MICR line', 'Amount', 'Remittance lines', 'Lines add up to cheque amount', 'Cheque date'])
})

Deno.test('validateCheque flags each bad field', () => {
  const ok = chequeFromAi(RAW_CHEQUE)
  const failedNames = (f: typeof ok) => validateCheque(f).filter((c) => !c.ok).map((c) => c.name)
  assertEquals(failedNames({ ...ok, micr_check_number: '0006508025' }), ['Matches MICR line'])
  assertEquals(failedNames({ ...ok, amount: 1600 }), ['Lines add up to cheque amount'])
  assertEquals(failedNames({ ...ok, check_number: null, micr_check_number: null }), ['Cheque number'])
  assertEquals(failedNames({ ...ok, check_date: null }), ['Cheque date'])
  assertEquals(failedNames({ ...ok, lines: [] }), ['Remittance lines'])
  assertEquals(failedNames({ ...ok, amount: null }), ['Amount'])
})

Deno.test('allOk / failedSummary', () => {
  assert(allOk([]))
  assertFalse(allOk([{ name: 'A', ok: true, detail: '' }, { name: 'B', ok: false, detail: 'why' }]))
  assertEquals(failedSummary([{ name: 'A', ok: false, detail: 'x' }, { name: 'B', ok: true, detail: '' }, { name: 'C', ok: false, detail: 'y' }]), 'A: x · C: y')
})
