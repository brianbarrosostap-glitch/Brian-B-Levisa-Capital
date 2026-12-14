import { describe, it, expect } from 'vitest'
import {
  ADMIN_JOB_STATUS, adminJobStatus, jobDisplayStatus, customerJobStatus, CUSTOMER_JOB_LABELS,
  fmtMoney, fmtDateTime, jobFileName,
} from '@portal/lib/documentJobs'

const STORED = ['pending', 'processing', 'added', 'duplicate', 'needs_review', 'failed', 'rejected']

describe('jobDisplayStatus', () => {
  it('shows "deleted" for a saved upload whose invoice/cheque link is gone', () => {
    expect(jobDisplayStatus({ status: 'added', invoice_id: null, cheque_id: null })).toBe('deleted')
    expect(jobDisplayStatus({ status: 'added' })).toBe('deleted')
  })
  it('keeps "added" while the invoice or cheque still exists', () => {
    expect(jobDisplayStatus({ status: 'added', invoice_id: 'i1' })).toBe('added')
    expect(jobDisplayStatus({ status: 'added', cheque_id: 'c1' })).toBe('added')
  })
  it('passes other statuses through and tolerates null', () => {
    expect(jobDisplayStatus({ status: 'duplicate' })).toBe('duplicate')
    expect(jobDisplayStatus({ status: 'failed', invoice_id: null })).toBe('failed')
    expect(jobDisplayStatus(null)).toBeUndefined()
  })
})

describe('adminJobStatus', () => {
  it.each(Object.keys(ADMIN_JOB_STATUS))('has a label + tone for "%s"', (s) => {
    expect(adminJobStatus(s)).toEqual({ label: expect.any(String), tone: expect.stringMatching(/^(info|success|muted|warn|danger)$/) })
  })
  it('falls back to the raw status (muted) or a dash', () => {
    expect(adminJobStatus('weird')).toEqual({ label: 'weird', tone: 'muted' })
    expect(adminJobStatus(undefined)).toEqual({ label: '—', tone: 'muted' })
  })
})

describe('customerJobStatus', () => {
  it.each([...STORED, 'deleted'])('uses only friendly customer words for "%s"', (s) => {
    const job = s === 'deleted' ? { status: 'added' } : { status: s, invoice_id: 'i1' }
    expect(CUSTOMER_JOB_LABELS).toContain(customerJobStatus(job).label)
  })

  it('never exposes status_reason / internal checks to the customer', () => {
    for (const s of STORED) {
      const r = customerJobStatus({ status: s, invoice_id: 'x', status_reason: 'Gemini quota 429 SECRET', checks: [{ name: 'x' }] })
      expect(JSON.stringify(r)).not.toMatch(/SECRET|Gemini|429/)
    }
  })

  it('maps specific states', () => {
    expect(customerJobStatus({ status: 'processing' })).toMatchObject({ label: 'Processing', tone: 'info' })
    expect(customerJobStatus({ status: 'added', invoice_id: 'i' })).toMatchObject({ label: 'Added', tone: 'success' })
    expect(customerJobStatus({ status: 'added' })).toMatchObject({ label: 'Deleted', tone: 'muted' })
    expect(customerJobStatus({ status: 'duplicate' })).toMatchObject({ label: 'Already uploaded' })
    expect(customerJobStatus({ status: 'needs_review' })).toMatchObject({ label: 'Under review', tone: 'warn' })
    expect(customerJobStatus({ status: 'failed' })).toMatchObject({ label: 'Under review', tone: 'warn' })
  })

  it('shows the admin review note on rejection (empty when none)', () => {
    expect(customerJobStatus({ status: 'rejected', review_note: 'Wrong customer' })).toEqual({ label: 'Not accepted', tone: 'danger', note: 'Wrong customer' })
    expect(customerJobStatus({ status: 'rejected' }).note).toBe('')
  })

  it('falls back for unknown / missing jobs', () => {
    expect(customerJobStatus({ status: 'mystery' })).toEqual({ label: 'mystery', tone: 'muted', note: '' })
    expect(customerJobStatus(null)).toEqual({ label: '—', tone: 'muted', note: '' })
  })
})

describe('fmtMoney', () => {
  it('formats US dollars with 2 decimals and thousands separators', () => {
    expect(fmtMoney(1234.5)).toBe('$1,234.50')
    expect(fmtMoney('987654.321')).toBe('$987,654.32')
    expect(fmtMoney(0)).toBe('$0.00')
  })
  it('shows a dash for empty or non-numeric values', () => {
    for (const v of [null, undefined, '', 'abc', NaN]) expect(fmtMoney(v)).toBe('—')
  })
})

describe('fmtDateTime', () => {
  it('shows a dash for empty or invalid dates', () => {
    for (const v of [null, undefined, '', 'not a date']) expect(fmtDateTime(v)).toBe('—')
  })
  it('renders date + time for a valid timestamp', () => {
    const v = '2026-11-24T15:45:00Z'
    const d = new Date(v)
    expect(fmtDateTime(v)).toBe(`${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`)
    expect(fmtDateTime(v)).toMatch(/2026/)
  })
})

describe('jobFileName', () => {
  it('prefers the original file name', () => {
    expect(jobFileName({ original_filename: 'inv.pdf', sheet_url: 'https://x', storage_path: 'a/b.pdf' })).toBe('inv.pdf')
  })
  it('labels sheet links, else uses the last storage path segment, else a dash', () => {
    expect(jobFileName({ sheet_url: 'https://docs.google.com/x' })).toBe('Google Sheet link')
    expect(jobFileName({ storage_path: 'client/uploads/uuid/file_1.xlsx' })).toBe('file_1.xlsx')
    expect(jobFileName({})).toBe('—')
    expect(jobFileName(null)).toBe('—')
  })
})
