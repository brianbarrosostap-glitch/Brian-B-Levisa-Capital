import { describe, it, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { usePersistentState } from '@portal/hooks/usePersistentState'

describe('usePersistentState', () => {
  it('starts with the initial value and stores it', () => {
    const { result } = renderHook(() => usePersistentState('t.key', 'all'))
    expect(result.current[0]).toBe('all')
    expect(localStorage.getItem('t.key')).toBe('"all"')
  })

  it('writes updates to localStorage as JSON', () => {
    const { result } = renderHook(() => usePersistentState('t.obj', { start: '', end: '' }))
    act(() => result.current[1]({ start: '2026-01-01', end: '2026-12-31' }))
    expect(result.current[0]).toEqual({ start: '2026-01-01', end: '2026-12-31' })
    expect(JSON.parse(localStorage.getItem('t.obj'))).toEqual({ start: '2026-01-01', end: '2026-12-31' })
  })

  it('survives a remount (screen switch / refresh)', () => {
    const first = renderHook(() => usePersistentState('t.search', ''))
    act(() => first.result.current[1]('INV-42'))
    first.unmount()
    const second = renderHook(() => usePersistentState('t.search', ''))
    expect(second.result.current[0]).toBe('INV-42')
  })

  it('supports functional updates', () => {
    const { result } = renderHook(() => usePersistentState('t.n', 1))
    act(() => result.current[1]((n) => n + 1))
    expect(result.current[0]).toBe(2)
    expect(localStorage.getItem('t.n')).toBe('2')
  })

  it('falls back to the initial value when the stored JSON is corrupt', () => {
    localStorage.setItem('t.bad', '{not json')
    const { result } = renderHook(() => usePersistentState('t.bad', 'fallback'))
    expect(result.current[0]).toBe('fallback')
  })

  it('keeps working (in memory) when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('SecurityError') })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('SecurityError') })
    const { result } = renderHook(() => usePersistentState('t.blocked', 'x'))
    expect(result.current[0]).toBe('x')
    act(() => result.current[1]('y'))
    expect(result.current[0]).toBe('y')
  })
})
