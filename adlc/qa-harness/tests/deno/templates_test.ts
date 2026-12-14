// Read-only tests of supabase/functions/_shared/templates.ts (outgoing email content).
import { assert, assertEquals, assertFalse, assertStringIncludes } from '@std/assert'
import {
  advancePaidEmail, esc, money, notApprovedEmail, paymentRequestEmail, paymentRequestSubject, ryderSubmissionEmail,
} from '../../../../supabase/functions/_shared/templates.ts'
import { invoiceNumbersFromSubject } from '../../../../supabase/functions/_shared/mailParse.ts'

Deno.test('esc escapes HTML special characters', () => {
  assertEquals(esc(`<a href="x">'&`), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;')
  assertEquals(esc(null), '')
  assertEquals(esc(undefined), '')
  assertEquals(esc(42), '42')
})

Deno.test('money formats with thousands separators and 2 decimals', () => {
  assertEquals(money(1234.5), '1,234.50')
  assertEquals(money('12'), '12.00')
  assertEquals(money(1000000), '1,000,000.00')
  assertEquals(money(-3.456), '-3.46')
  assertEquals(money(null), '0.00')
  assertEquals(money('abc'), '0.00')
})

Deno.test('paymentRequestSubject round-trips through invoiceNumbersFromSubject (RZR reply matching)', () => {
  const subject = paymentRequestSubject('Payment Request for', ['1232314', '7388901'])
  assertEquals(subject, 'Payment Request for #1232314, 7388901')
  assertEquals(invoiceNumbersFromSubject(`Re: ${subject}`), ['1232314', '7388901'])
  assertEquals(paymentRequestSubject('DEV Advance Approval for', ['1']), 'DEV Advance Approval for #1')
})

Deno.test('advancePaidEmail matches the n8n wording, one line per invoice', () => {
  const m = advancePaidEmail(['111', '222'])
  assertEquals(m.subject, '#111, 222')
  assertEquals(m.text, 'Invoice :- 111 is Paid.\nInvoice :- 222 is Paid.')
  assertEquals((m.html.match(/<p /g) ?? []).length, 2)
  assertStringIncludes(advancePaidEmail(['<x>']).html, 'Invoice :- &lt;x&gt; is Paid.')
})

Deno.test('ryderSubmissionEmail: subject "#<invoice>", empty body', () => {
  assertEquals(ryderSubmissionEmail('1232314'), { subject: '#1232314', text: '' })
})

Deno.test('paymentRequestEmail lists rows, totals and asks for Approved/Accepted', () => {
  const { html, text } = paymentRequestEmail([
    { invoice_number: '1232314', po_number: '0245437560', invoice_amount: 1000, advance_amount: 970 },
    { invoice_number: '7388901', po_number: null, invoice_amount: '500.50', advance_amount: '485.49' },
  ])
  assertStringIncludes(text, 'Invoice 1232314 | PO 0245437560 | Requested $1,000.00 | Advance $970.00')
  assertStringIncludes(text, 'Invoice 7388901 | PO - | Requested $500.50 | Advance $485.49')
  assertStringIncludes(text, 'TOTAL: Requested $1,500.50 | Advance $1,455.49')
  assertStringIncludes(text, 'reply with "Approved" or "Accepted"')
  assertStringIncludes(html, '$1,500.50')
  assertStringIncludes(html, '$1,455.49')
  assertStringIncludes(html, 'reply with <strong>Approved</strong> or <strong>Accepted</strong>')
  assert(html.startsWith('<!DOCTYPE html>'))
})

Deno.test('paymentRequestEmail escapes values in the HTML', () => {
  const { html } = paymentRequestEmail([{ invoice_number: '<script>1</script>', po_number: '"po"', invoice_amount: null, advance_amount: undefined as unknown as null }])
  assertFalse(html.includes('<script>1'))
  assertStringIncludes(html, '&lt;script&gt;1&lt;/script&gt;')
  assertStringIncludes(html, '&quot;po&quot;')
  assertStringIncludes(html, '$0.00')
})

Deno.test('notApprovedEmail', () => {
  const m = notApprovedEmail('Re: Payment Request for #1', ['1'], 'rzr@x.com', 'No <b>thanks</b>')
  assertEquals(m.subject, 'Not approved: Re: Payment Request for #1')
  assert(m.text.startsWith('Invoice Number :- 1 is not Approved.'))
  assertStringIncludes(m.html, 'No &lt;b&gt;thanks&lt;/b&gt;')
  const none = notApprovedEmail('', [], 'rzr@x.com', 'x'.repeat(5000))
  assertEquals(none.subject, 'Not approved: invoice (none found)')
  assert(none.text.length < 2200, 'reply text is truncated to 2000 chars')
})
