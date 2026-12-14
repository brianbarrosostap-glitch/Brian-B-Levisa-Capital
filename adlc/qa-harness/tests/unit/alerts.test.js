import { describe, it, expect, vi, beforeEach } from 'vitest'

// Fake Supabase: from(table) → chainable builder that records calls and
// resolves (when awaited) to fixtures[table].
let fixtures = {}
const log = []
function builder(table) {
  const b = {}
  for (const m of ['select', 'in', 'eq', 'gte', 'order', 'limit', 'or']) {
    b[m] = (...args) => { log.push([table, m, ...args]); return b }
  }
  b.then = (ok, bad) => Promise.resolve(fixtures[table] ?? { data: [], error: null }).then(ok, bad)
  return b
}
vi.mock('@portal/lib/supabase', () => ({ supabase: { from: (t) => builder(t) } }))

const { loadAlerts, countRecentAlerts, ALERT_DAYS } = await import('@portal/lib/alerts')

const NOW = Date.now()
const ago = (h) => new Date(NOW - h * 3600000).toISOString()

beforeEach(() => { fixtures = {}; log.length = 0 })

describe('loadAlerts', () => {
  it('queries every source with the 30-day window', async () => {
    await loadAlerts()
    expect(ALERT_DAYS).toBe(30)
    const tables = new Set(log.map((c) => c[0]))
    expect([...tables].sort()).toEqual(['connection_status', 'document_jobs', 'email_outbox', 'job_runs', 'needs_attention', 'processed_emails'])
    const since = log.find((c) => c[0] === 'job_runs' && c[1] === 'gte')[3]
    const days = (NOW - new Date(since).getTime()) / 86400000
    expect(days).toBeGreaterThan(29.9)
    expect(days).toBeLessThan(30.1)
  })

  it('rewrites each source in plain words with a fix', async () => {
    fixtures = {
      connection_status: { data: [{ key: 'smtp', label: 'Email sending', status: 'error', message: 'Login failed', checked_at: ago(1) }], error: null },
      job_runs: { data: [{ id: 1, job: 'send_emails', mode: 'live', error: 'Composio 401 unauthorized', started_at: ago(2) }], error: null },
      email_outbox: { data: [{ id: 2, kind: 'payment_request', subject: 'Payment Request', to_emails: ['a@b.com'], last_error: '535 Username and Password not accepted', attempts: 3, created_at: ago(3) }], error: null },
      document_jobs: { data: [{ id: 3, kind: 'cheque', original_filename: 'chq.jpg', status_reason: 'Gemini 429 RESOURCE_EXHAUSTED', created_at: ago(4) }], error: null },
      processed_emails: { data: [{ message_id: 'm1', kind: 'ryder_confirmation', subject: 'Confirmation', from_email: 'workflow@docufree.com', detail: { error: 'Invoice # not found in the PDF' }, processed_at: ago(5) }], error: null },
      needs_attention: { data: [{ id: 9, type: 'check_unmatched', title: 'Cheque line not matched', detail: null, check_number: '650', created_at: ago(48) }], error: null },
    }
    const { alerts, failed } = await loadAlerts()
    expect(failed).toEqual([])
    const by = Object.fromEntries(alerts.map((a) => [a.source, a]))

    expect(by.connection).toMatchObject({ severity: 'error', title: 'Email sending is not working', detail: 'Login failed' })
    expect(by.job.title).toBe('Automatic job failed: Sending queued emails')
    expect(by.job.detail).toMatch(/Composio/)
    expect(by.email.detail).toMatch(/Gmail rejected the portal’s login/)
    expect(by.email.tech).toBe('535 Username and Password not accepted (3 attempts)')
    expect(by.upload).toMatchObject({ title: 'Cheque upload failed: chq.jpg' })
    expect(by.upload.detail).toMatch(/Gemini/)
    expect(by.mailbox.title).toBe('A Ryder confirmation email could not be matched to an invoice')
    expect(by.mailbox.detail).toMatch(/couldn’t find an invoice number/)
    expect(by.attention).toMatchObject({ severity: 'warning', page: 'cheques', detail: 'Cheque 650' })

    for (const a of alerts) expect(a.fix).toBeTruthy()
    // newest first; only the last 24 h count as recent
    expect(alerts.map((a) => a.source)).toEqual(['connection', 'job', 'email', 'upload', 'mailbox', 'attention'])
    expect(by.connection.recent).toBe(true)
    expect(by.attention.recent).toBe(false)
  })

  it('merges repeated alerts into one with a count', async () => {
    const row = (id, h) => ({ id, type: 'conf_match', title: 'Duplicate invoice', detail: 'INV 1', created_at: ago(h) })
    fixtures.needs_attention = { data: [row(1, 1), row(2, 2), row(3, 3)], error: null }
    const { alerts } = await loadAlerts()
    expect(alerts).toHaveLength(1)
    expect(alerts[0]).toMatchObject({ count: 3, id: 'a-1', page: 'master' })
  })

  it('skips mailbox job runs that failed only because of one email', async () => {
    fixtures.job_runs = { data: [{ id: 1, job: 'poll_mailbox', error: null, started_at: ago(1) }, { id: 2, job: 'poll_mailbox', error: 'Composio token expired', started_at: ago(1) }], error: null }
    const { alerts } = await loadAlerts()
    expect(alerts.map((a) => a.id)).toEqual(['j-2'])
  })

  it('reports sources that failed to load', async () => {
    fixtures.email_outbox = { data: null, error: { message: 'permission denied for table email_outbox' } }
    const { alerts, failed } = await loadAlerts()
    expect(alerts).toEqual([])
    expect(failed).toEqual(['permission denied for table email_outbox'])
  })
})

describe('countRecentAlerts', () => {
  it('sums head counts and ignores sources that errored', async () => {
    fixtures = {
      connection_status: { count: 2, error: null },
      job_runs: { count: 1, error: null },
      email_outbox: { count: 5, error: { message: 'denied' } },
      document_jobs: { count: null, error: null },
      processed_emails: { count: 3, error: null },
      needs_attention: { count: 4, error: null },
    }
    expect(await countRecentAlerts()).toBe(10)
    expect(log.filter((c) => c[1] === 'select').every((c) => c[3]?.head === true && c[3]?.count === 'exact')).toBe(true)
  })
})
