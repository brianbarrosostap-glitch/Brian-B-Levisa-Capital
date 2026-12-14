// Read-only tests of supabase/functions/_shared/mailParse.ts (RZR replies, Docufree confirmations).
import { assert, assertEquals, assertFalse } from '@std/assert'
import {
  decodeEntities, htmlToText, invoiceNumberFromPdfText, invoiceNumbersFromSubject, isApproval, newReplyText, viewerLink,
} from '../../../../supabase/functions/_shared/mailParse.ts'
import { paymentRequestEmail } from '../../../../supabase/functions/_shared/templates.ts'

Deno.test('decodeEntities decodes named and numeric entities', () => {
  assertEquals(decodeEntities('&lt;b&gt; &amp; &quot;x&quot; &#39;y&#39; &#65;&nbsp;z'), `<b> & "x" 'y' A z`)
})

// DEF-005 (low): `&amp;` is decoded BEFORE `&lt;`/`&gt;`/`&quot;`/`&#NN;`, so text that literally
// contains an escaped entity is decoded twice: "&amp;lt;" (the text "&lt;") becomes "<".
Deno.test({
  name: 'DEF-005: decodeEntities decodes only once ("&amp;lt;" → "&lt;")',
  ignore: true,
  fn: () => assertEquals(decodeEntities('&amp;lt; &amp;#39;'), '&lt; &#39;'),
})

Deno.test('htmlToText turns block tags into lines and drops styles', () => {
  assertEquals(htmlToText('<style>p{color:red}</style><p>Hello</p><p>World&nbsp;!</p>'), 'Hello\nWorld !')
  assertEquals(htmlToText('<div>a<br/>b</div><ul><li>c</li></ul>'), 'a\nb\nc')
  assertEquals(htmlToText('<p>x</p><p></p><p></p><p></p><p>y</p>'), 'x\n\ny')
  assertEquals(htmlToText('  <span>a</span>   <b>b</b>  '), 'a b')
})

Deno.test('newReplyText keeps only what the sender wrote (Gmail HTML)', () => {
  const html = '<div dir="ltr">Approved</div><br><div class="gmail_quote"><div>On Mon, Nov 24 Levisa wrote:</div>'
    + '<blockquote>Please reply with <strong>Approved</strong> or <strong>Accepted</strong></blockquote></div>'
  assertEquals(newReplyText(html), 'Approved')
})

Deno.test('newReplyText strips Outlook / plain-text quoting', () => {
  assertEquals(newReplyText('<p>Accepted, thanks</p><div id="divRplyFwdMsg">From: Levisa</div><p>reply with Approved</p>'), 'Accepted, thanks')
  assertEquals(newReplyText('<p>Looks fine</p><hr><p>reply with Approved</p>'), 'Looks fine')
  assertEquals(newReplyText('Not approved yet.\n\nOn Mon, Nov 24, 2026 at 10:00 AM Levisa <x@y.com> wrote:\n> Please reply with "Approved"'), 'Not approved yet.')
  assertEquals(newReplyText('Accepted\r\n\r\nFrom: Levisa <x@y.com>\r\nSent: Monday\r\nreply with Approved'), 'Accepted')
  assertEquals(newReplyText('Hold on\n-----Original Message-----\nreply with Approved'), 'Hold on')
  assertEquals(newReplyText('Ok\n> quoted Approved'), 'Ok')
})

Deno.test('a reply that only quotes our email with a header line first is not an approval', () => {
  const quoted = 'On Mon, Nov 24, 2026 at 10:00 AM Levisa <x@y.com> wrote:\n> Please reply with "Approved" or "Accepted" to confirm.'
  assertFalse(isApproval(newReplyText(quoted)))
})

// DEF-003: newReplyText only cuts at a quote marker found at index > 0 (`if (i > 0)`). When the
// body STARTS with the quote (empty reply whose text is just the quoted original, e.g. "> ..." or
// "From: ..." / "-----Original Message-----" at position 0) nothing is removed, so the quoted
// payment-request text "reply with Approved or Accepted" is read as RZR's own words and
// poll-mailbox marks the invoices Advance Agreed (→ auto Advance Paid after 12 h).
Deno.test({
  name: 'DEF-003: an empty reply that starts with the quoted request is not an approval',
  ignore: true,
  fn: () => {
    const { text } = paymentRequestEmail([{ invoice_number: '1232314', po_number: null, invoice_amount: 100, advance_amount: 97 }])
    const quotedOnly = text.split('\n').map((l) => `> ${l}`).join('\n')
    assertFalse(isApproval(newReplyText(quotedOnly)))
    assertFalse(isApproval(newReplyText(`-----Original Message-----\n${text}`)))
    assertFalse(isApproval(newReplyText(`<blockquote>${text}</blockquote>`)))
    assertFalse(isApproval(newReplyText(`From: Levisa <x@y.com>\nSent: Mon\n${text}`)))
  },
})

Deno.test('isApproval: positive replies', () => {
  for (const t of ['Approved', 'approved.', 'ACCEPTED', 'Approve, thanks!', 'Yes — Approved by Sarah']) assert(isApproval(t), t)
})

Deno.test('isApproval: negative and unrelated replies', () => {
  for (const t of [
    'Not approved', 'NOT APPROVED', 'not yet approved', "I don't approve", 'We do not want to approve this', 'cannot accept',
    "can't accept the amount", 'never approved', 'no longer accepted', 'Rejected', 'declined', 'Denied — approved amount is wrong',
    'Please call me', '', 'unapproved', 'Isn\'t approved',
  ]) assertFalse(isApproval(t), t)
})

Deno.test('invoiceNumbersFromSubject reads the numbers after "#"', () => {
  assertEquals(invoiceNumbersFromSubject('Re: Payment Request for #1232314, 7388901'), ['1232314', '7388901'])
  assertEquals(invoiceNumbersFromSubject('RE: RE: Payment Request for #1232314, 1232314'), ['1232314'])
  assertEquals(invoiceNumbersFromSubject('Re: DEV Advance Approval for 2026 #123, 45678'), ['45678'])
  assertEquals(invoiceNumbersFromSubject('Fwd: 7388901 and 2026'), ['7388901'])
  assertEquals(invoiceNumbersFromSubject('Hello'), [])
})

Deno.test('viewerLink finds the Docufree "View Invoice" link', () => {
  assertEquals(
    viewerLink('<p>x</p><a href="https://app.docufree.com/docuview?id=1&amp;t=2"><span>Click Here to</span> <b>View Invoice</b></a>'),
    'https://app.docufree.com/docuview?id=1&t=2',
  )
  assertEquals(viewerLink('<a href="https://example.com">Home</a><a href="https://x.docufree.com/DocuView/abc">here</a>'), 'https://x.docufree.com/DocuView/abc')
  assertEquals(viewerLink('Open https://x.docufree.com/docuview?id=9&amp;k=1 please'), 'https://x.docufree.com/docuview?id=9&k=1')
  assertEquals(viewerLink('<a href="https://example.com">View</a> no link here'), null)
})

Deno.test('invoiceNumberFromPdfText', () => {
  assertEquals(invoiceNumberFromPdfText('Ryder\nInvoice # : 1232314\nDate'), '1232314')
  assertEquals(invoiceNumberFromPdfText('INVOICE#1232314'), '1232314')
  assertEquals(invoiceNumberFromPdfText('Estimate # 998877'), '998877')
  assertEquals(invoiceNumberFromPdfText('Invoice #: 123'), null)
  assertEquals(invoiceNumberFromPdfText('Invoice Date 2026-11-24'), null)
})
