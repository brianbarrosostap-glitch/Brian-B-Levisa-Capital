import { describe, it, expect } from 'vitest'
import {
  STATUS_COLOURS, CUSTOMER_STATUS_LABEL, customerStatus, ADMIN_STATUS_LABEL, adminStatus, TONE, C,
} from '@portal/tokens'

// public.invoice_status enum (incl. 'Advance Agreed', migration 20260618000002).
const INVOICE_STATUSES = [
  'Uploaded', 'Eligible', 'Payment Requested', 'Ready for Payment', 'Advance Confirmed', 'Advance Agreed',
  'Advance Paid', 'Submitted to Ryder', 'Acknowledged', 'Resubmitted', 'Paid', 'Void', 'Cancelled',
]

// The only words a customer may see (filter options in customer/AdvancedInvoices.jsx).
const CUSTOMER_WORDS = ['Submitted', 'Pending Your Confirmation', 'Advance Approved', 'Paid', 'Cancelled']

describe('STATUS_COLOURS', () => {
  it.each(INVOICE_STATUSES)('has a badge colour for "%s"', (s) => {
    expect(STATUS_COLOURS[s]).toEqual({ bg: expect.stringMatching(/^#[0-9a-f]{6}$/i), text: expect.stringMatching(/^#[0-9a-f]{6}$/i) })
  })

  it('has colours for the customer-facing labels used as badge keys', () => {
    for (const k of ['Submitted', 'Pending Your Confirmation', 'Paid', 'Cancelled']) expect(STATUS_COLOURS[k]).toBeDefined()
  })
})

describe('customerStatus', () => {
  it('maps the lifecycle to the simple customer words', () => {
    expect(customerStatus('Uploaded')).toBe('Submitted')
    expect(customerStatus('Eligible')).toBe('Submitted')
    expect(customerStatus('Payment Requested')).toBe('Submitted')
    expect(customerStatus('Advance Confirmed')).toBe('Pending Your Confirmation')
    expect(customerStatus('Advance Agreed')).toBe('Advance Approved')
    for (const s of ['Advance Paid', 'Submitted to Ryder', 'Acknowledged', 'Resubmitted', 'Paid']) {
      expect(customerStatus(s)).toBe('Paid')
    }
    expect(customerStatus('Void')).toBe('Cancelled')
    expect(customerStatus('Cancelled')).toBe('Cancelled')
  })

  it.each(INVOICE_STATUSES)('never shows Ryder / RZR wording for "%s"', (s) => {
    expect(customerStatus(s)).not.toMatch(/ryder|rzr|acknowledg|resubmit/i)
  })

  it('no customer label mentions Ryder', () => {
    for (const label of Object.values(CUSTOMER_STATUS_LABEL)) expect(label).not.toMatch(/ryder/i)
  })

  it('every mapped label is one of the customer words', () => {
    for (const label of Object.values(CUSTOMER_STATUS_LABEL)) expect(CUSTOMER_WORDS).toContain(label)
  })

  // DEF-001: 'Ready for Payment' (legacy enum value, still counted by dashboard_metrics) has no
  // customer label, so customerStatus() returns the raw internal status. The customer sees
  // "Ready for Payment" and the invoice cannot be found with any customer status filter.
  it.fails('DEF-001: maps every enum status to a customer word (Ready for Payment leaks raw)', () => {
    for (const s of INVOICE_STATUSES) expect(CUSTOMER_WORDS).toContain(customerStatus(s))
  })

  it('falls back to the raw value for unknown input', () => {
    expect(customerStatus('Something New')).toBe('Something New')
    expect(customerStatus(undefined)).toBeUndefined()
  })
})

describe('adminStatus', () => {
  it('uses the friendlier admin wording', () => {
    expect(adminStatus('Advance Confirmed')).toBe('Advance Confirmation Email Sent')
    expect(adminStatus('Acknowledged')).toBe('Acknowledged by Ryder')
    expect(adminStatus('Paid')).toBe('Paid — Cheque Received')
  })

  it('has a label for every status except the legacy Ready for Payment, which falls back to raw', () => {
    for (const s of INVOICE_STATUSES.filter((x) => x !== 'Ready for Payment')) expect(ADMIN_STATUS_LABEL[s]).toBeTruthy()
    expect(adminStatus('Ready for Payment')).toBe('Ready for Payment')
  })

  it('falls back to the input for unknown / empty values', () => {
    expect(adminStatus('Nope')).toBe('Nope')
    expect(adminStatus(null)).toBeNull()
    expect(adminStatus('')).toBe('')
  })
})

describe('TONE', () => {
  it('is built from the colour tokens', () => {
    expect(TONE.success).toEqual({ bg: C.primLt, text: C.primary })
    expect(TONE.danger).toEqual({ bg: C.redLt, text: C.red })
    expect(Object.keys(TONE).sort()).toEqual(['danger', 'info', 'muted', 'success', 'warn'])
  })
})
