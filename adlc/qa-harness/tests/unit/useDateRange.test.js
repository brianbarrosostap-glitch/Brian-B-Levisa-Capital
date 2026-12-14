/* global process */
import { describe, it, expect, vi, afterEach, beforeAll, afterAll } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useDateRange, PRESETS } from '@portal/hooks/useDateRange'

// Node honours process.env.TZ changes at runtime, so each block pins the zone.
const ORIGINAL_TZ = process.env.TZ
const inZone = (tz) => {
  beforeAll(() => { process.env.TZ = tz })
  afterAll(() => { if (ORIGINAL_TZ === undefined) delete process.env.TZ; else process.env.TZ = ORIGINAL_TZ })
}
const at = (y, m, d) => { vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date(y, m - 1, d, 12, 0, 0)) }

afterEach(() => vi.useRealTimers())

const presetRanges = () => {
  const { result } = renderHook(() => useDateRange())
  const out = {}
  for (const key of ['month', 'quarter', 'last6', 'year']) {
    act(() => result.current.applyPreset(key))
    out[key] = result.current.range
  }
  return out
}

// Calendar dates the presets must produce on 2026-11-14 (the RPCs take plain dates).
const EXPECTED_NOV_14 = {
  month:   { start: '2026-11-01', end: '2026-11-30' },
  quarter: { start: '2026-10-01', end: '2026-12-31' },
  last6:   { start: '2026-06-01', end: '2026-11-30' },
  year:    { start: '2026-01-01', end: '2026-12-31' },
}

describe('useDateRange (zone-independent behaviour)', () => {
  inZone('UTC')

  it('lists the presets', () => {
    expect(PRESETS.map((p) => p.key)).toEqual(['month', 'quarter', 'last6', 'year', 'all'])
  })

  it('defaults to All Time with a monthly grain', () => {
    const { result } = renderHook(() => useDateRange())
    expect(result.current.preset).toBe('all')
    expect(result.current.range).toEqual({ start: '1900-01-01', end: '2999-12-31' })
    expect(result.current.grain).toBe('month')
  })

  it('uses a weekly grain for month / quarter, monthly otherwise', () => {
    const { result } = renderHook(() => useDateRange())
    act(() => result.current.applyPreset('month'))
    expect(result.current.grain).toBe('week')
    act(() => result.current.applyPreset('quarter'))
    expect(result.current.grain).toBe('week')
    act(() => result.current.applyPreset('last6'))
    expect(result.current.grain).toBe('month')
  })

  it('computes calendar ranges for each preset (UTC)', () => {
    at(2026, 11, 14)
    expect(presetRanges()).toEqual(EXPECTED_NOV_14)
  })

  it('handles leap-year February and the year wrap of Last 6 Months', () => {
    at(2028, 2, 10)
    const { result } = renderHook(() => useDateRange('month'))
    expect(result.current.range).toEqual({ start: '2028-02-01', end: '2028-02-29' })
    act(() => result.current.applyPreset('last6'))
    expect(result.current.range).toEqual({ start: '2027-09-01', end: '2028-02-29' })
  })

  it('custom range fills open ends and persists across remounts', () => {
    const { result, unmount } = renderHook(() => useDateRange())
    act(() => result.current.applyCustom('2026-03-01', ''))
    expect(result.current.preset).toBe('custom')
    expect(result.current.range).toEqual({ start: '2026-03-01', end: '2999-12-31' })
    unmount()
    const again = renderHook(() => useDateRange())
    expect(again.result.current.preset).toBe('custom')
    expect(again.result.current.range.start).toBe('2026-03-01')
  })

  it('choosing a preset clears the custom dates', () => {
    const { result } = renderHook(() => useDateRange())
    act(() => result.current.applyCustom('2026-03-01', '2026-03-31'))
    act(() => result.current.applyPreset('all'))
    expect(result.current.custom).toEqual({ start: '', end: '' })
    expect(JSON.parse(localStorage.getItem('admin.dashboard.preset'))).toBe('all')
  })
})

describe('useDateRange west of UTC (America/New_York)', () => {
  inZone('America/New_York')
  it('computes the same calendar ranges', () => {
    at(2026, 11, 14)
    expect(presetRanges()).toEqual(EXPECTED_NOV_14)
  })
})

describe('useDateRange east of UTC (Asia/Kolkata)', () => {
  inZone('Asia/Kolkata')
  // DEF-002: src/hooks/useDateRange.js `iso = d => d.toISOString().slice(0,10)` converts LOCAL
  // midnight to UTC. East of UTC that is the previous day, so every preset is shifted one day
  // early (This Month on 2026-11-14 → 2026-10-31 … 2026-11-29): the dashboard counts the last
  // day of the previous period and drops the last day of the current one.
  it.fails('DEF-002: computes the same calendar ranges', () => {
    at(2026, 11, 14)
    expect(presetRanges()).toEqual(EXPECTED_NOV_14)
  })
})
