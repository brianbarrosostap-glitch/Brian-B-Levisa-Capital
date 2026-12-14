import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import StatusPill from '@portal/components/StatusPill'
import { TONE } from '@portal/tokens'

// jsdom normalises inline colours to rgb(); compare against the token converted the same way.
const rgb = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`
}

describe('StatusPill', () => {
  it('renders the label with the tone colours', () => {
    render(<StatusPill label="Added" tone="success" />)
    const pill = screen.getByText('Added')
    expect(pill.style.background).toBe(rgb(TONE.success.bg))
    expect(pill.style.color).toBe(rgb(TONE.success.text))
  })

  it('falls back to the muted tone for an unknown tone and by default', () => {
    render(<><StatusPill label="A" tone="nope" /><StatusPill label="B" /></>)
    for (const t of ['A', 'B']) expect(screen.getByText(t).style.color).toBe(rgb(TONE.muted.text))
  })

  it('passes the title (tooltip) through', () => {
    render(<StatusPill label="Failed" tone="danger" title="Gemini quota" />)
    expect(screen.getByText('Failed')).toHaveAttribute('title', 'Gemini quota')
  })

  it('is smaller when `small` is set', () => {
    render(<><StatusPill label="Big" /><StatusPill label="Small" small /></>)
    expect(screen.getByText('Big').style.fontSize).toBe('11.5px')
    expect(screen.getByText('Small').style.fontSize).toBe('11px')
  })
})
