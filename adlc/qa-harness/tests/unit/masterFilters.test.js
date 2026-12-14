import { describe, it, expect, vi, afterEach } from 'vitest'
import { STATUS_GROUPS, presetMasterFilters } from '@portal/lib/masterFilters'

// Minimal chainable stand-in for a Supabase query builder: records every call.
function fakeQuery() {
  const calls = []
  const q = {}
  for (const m of ['in', 'eq', 'neq', 'not', 'lt', 'gte', 'or']) {
    q[m] = (...args) => { calls.push([m, ...args]); return q }
  }
  q.calls = calls
  return q
}

const apply = (name) => {
  const q = fakeQuery()
  const ors = []
  const ret = STATUS_GROUPS[name](q, ors)
  return { q, ors, ret, calls: q.calls }
}

afterEach(() => vi.useRealTimers())

describe('STATUS_GROUPS', () => {
  it('has the dashboard tile groups', () => {
    expect(Object.keys(STATUS_GROUPS)).toEqual([
      'Not yet requested', 'Requested — awaiting RZR', 'With Ryder — not acknowledged',
      'Acknowledged — awaiting cheque', 'Overdue with Ryder', 'Advanced to RZR', 'Open — not yet paid',
    ])
  })

  it('every group returns the (chained) query', () => {
    for (const name of Object.keys(STATUS_GROUPS)) {
      const { q, ret } = apply(name)
      expect(ret).toBe(q)
    }
  })

  it('status-list groups filter with .in(status, …)', () => {
    expect(apply('Not yet requested').calls).toEqual([['in', 'status', ['Uploaded', 'Eligible']]])
    expect(apply('Requested — awaiting RZR').calls).toEqual([['in', 'status', ['Payment Requested', 'Advance Confirmed', 'Ready for Payment']]])
    expect(apply('With Ryder — not acknowledged').calls).toEqual([['in', 'status', ['Submitted to Ryder', 'Resubmitted']]])
    expect(apply('Advanced to RZR').calls).toEqual([['in', 'status', ['Advance Paid', 'Submitted to Ryder', 'Acknowledged', 'Resubmitted', 'Paid']]])
    expect(apply('Open — not yet paid').calls).toEqual([['neq', 'status', 'Paid']])
  })

  it('"Acknowledged — awaiting cheque" = Acknowledged and not yet due (pushes an or() fragment)', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-14T10:00:00Z'))
    const { calls, ors } = apply('Acknowledged — awaiting cheque')
    expect(calls).toEqual([['eq', 'status', 'Acknowledged']])
    expect(ors).toEqual(['due_date.is.null,due_date.gte.2026-12-14'])
  })

  it('"Overdue with Ryder" = Acknowledged with a due date before today', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-14T10:00:00Z'))
    const { calls, ors } = apply('Overdue with Ryder')
    expect(calls).toEqual([['eq', 'status', 'Acknowledged'], ['not', 'due_date', 'is', null], ['lt', 'due_date', '2026-12-14']])
    expect(ors).toEqual([])
  })
})

describe('presetMasterFilters', () => {
  it('writes the Master usePersistentState keys as JSON', () => {
    presetMasterFilters({ tab: 'all', search: 'ADV-12', status: 'Overdue with Ryder' })
    expect(localStorage.getItem('admin.master.tab')).toBe('"all"')
    expect(localStorage.getItem('admin.master.search')).toBe('"ADV-12"')
    expect(localStorage.getItem('admin.master.status')).toBe('"Overdue with Ryder"')
  })

  it('defaults to the active tab with no search / status', () => {
    localStorage.setItem('admin.master.search', '"old"')
    presetMasterFilters()
    expect(JSON.parse(localStorage.getItem('admin.master.tab'))).toBe('active')
    expect(JSON.parse(localStorage.getItem('admin.master.search'))).toBe('')
    expect(JSON.parse(localStorage.getItem('admin.master.status'))).toBe('')
  })

  it('does not throw when storage is blocked', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('QuotaExceeded') })
    expect(() => presetMasterFilters({ tab: 'x' })).not.toThrow()
    spy.mockRestore()
  })
})
