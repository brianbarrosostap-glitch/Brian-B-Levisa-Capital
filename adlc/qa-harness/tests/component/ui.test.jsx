import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Badge, Btn, Tabs, Modal, ModalBody, ModalFooter, SearchBar, Field, FilterChip, Pager } from '@portal/components/ui'
import { STATUS_COLOURS } from '@portal/tokens'

const rgb = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`
}

describe('Badge', () => {
  it('colours by raw status and shows the status as text', () => {
    render(<Badge status="Paid" />)
    const b = screen.getByText('Paid')
    expect(b.style.background).toBe(rgb(STATUS_COLOURS.Paid.bg))
    expect(b.style.color).toBe(rgb(STATUS_COLOURS.Paid.text))
  })

  it('a label overrides the text but not the colour', () => {
    render(<Badge status="Advance Agreed" label="Advance Approved" />)
    const b = screen.getByText('Advance Approved')
    expect(b.style.background).toBe(rgb(STATUS_COLOURS['Advance Agreed'].bg))
    expect(screen.queryByText('Advance Agreed')).toBeNull()
  })

  it('uses a neutral colour for unknown statuses', () => {
    render(<Badge status="Mystery" />)
    expect(screen.getByText('Mystery').style.background).toBe(rgb('#f1f5f9'))
  })
})

describe('Btn', () => {
  it('is a type=button by default and calls onClick', () => {
    const onClick = vi.fn()
    render(<Btn onClick={onClick}>Save</Btn>)
    const btn = screen.getByRole('button', { name: 'Save' })
    expect(btn).toHaveAttribute('type', 'button')
    expect(btn).toHaveClass('lc-btn', 'lc-btn-primary', 'lc-focus')
    fireEvent.click(btn)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('does not fire when disabled', () => {
    const onClick = vi.fn()
    render(<Btn onClick={onClick} disabled variant="danger">Delete</Btn>)
    const btn = screen.getByRole('button', { name: 'Delete' })
    expect(btn).toBeDisabled()
    fireEvent.click(btn)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('supports submit buttons and extra class names', () => {
    render(<form><Btn type="submit" className="x" variant="secondary" size="sm">Go</Btn></form>)
    const btn = screen.getByRole('button', { name: 'Go' })
    expect(btn).toHaveAttribute('type', 'submit')
    expect(btn).toHaveClass('lc-btn-secondary', 'x')
  })
})

describe('Tabs', () => {
  const tabs = [{ key: 'active', label: 'Active', count: 3 }, { key: 'all', label: 'All' }]

  it('renders an accessible tablist with the active tab selected', () => {
    render(<Tabs tabs={tabs} active="active" onChange={() => {}} />)
    expect(screen.getByRole('tablist')).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: /Active/ })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tab', { name: 'All' })).toHaveAttribute('aria-selected', 'false')
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('reports the clicked tab key', () => {
    const onChange = vi.fn()
    render(<Tabs tabs={tabs} active="active" onChange={onChange} />)
    fireEvent.click(screen.getByRole('tab', { name: 'All' }))
    expect(onChange).toHaveBeenCalledWith('all')
  })
})

describe('Modal', () => {
  it('renders title, subtitle, body and footer', () => {
    render(
      <Modal title="Delete invoice" subtitle="This can be restored" onClose={() => {}}>
        <ModalBody>Body text</ModalBody>
        <ModalFooter><Btn>Confirm</Btn></ModalFooter>
      </Modal>,
    )
    expect(screen.getByText('Delete invoice')).toBeInTheDocument()
    expect(screen.getByText('This can be restored')).toBeInTheDocument()
    expect(screen.getByText('Body text')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument()
  })

  it('closes from the Close button', () => {
    const onClose = vi.fn()
    render(<Modal title="T" onClose={onClose}><ModalBody>x</ModalBody></Modal>)
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('closes on a backdrop click but not on a click inside the dialog', () => {
    const onClose = vi.fn()
    const { container } = render(<Modal title="T" onClose={onClose}><ModalBody>inside</ModalBody></Modal>)
    fireEvent.click(screen.getByText('inside'))
    expect(onClose).not.toHaveBeenCalled()
    fireEvent.click(container.firstChild)
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('has no header / Close button without a title', () => {
    render(<Modal onClose={() => {}}><ModalBody>x</ModalBody></Modal>)
    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull()
  })
})

describe('SearchBar', () => {
  it('uses the placeholder as accessible name and reports typing', () => {
    const onChange = vi.fn()
    render(<SearchBar placeholder="Search invoice #" value="" onChange={onChange} />)
    const input = screen.getByRole('textbox', { name: 'Search invoice #' })
    fireEvent.change(input, { target: { value: 'ADV-12' } })
    expect(onChange).toHaveBeenCalledWith('ADV-12')
    expect(screen.queryByRole('button', { name: 'Clear search' })).toBeNull()
  })

  it('shows a clear button only when there is a value, which clears it', () => {
    const onChange = vi.fn()
    render(<SearchBar value="123" onChange={onChange} />)
    expect(screen.getByRole('textbox', { name: 'Search' })).toHaveValue('123')
    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }))
    expect(onChange).toHaveBeenCalledWith('')
  })
})

describe('Field', () => {
  it('shows label and value', () => {
    render(<Field label="PO Number" value="0245437560" mono />)
    expect(screen.getByText('PO Number')).toBeInTheDocument()
    expect(screen.getByText('0245437560')).toBeInTheDocument()
  })

  it.each([null, undefined, '', '—', '–'])('renders a light dash for an empty value (%s)', (v) => {
    render(<Field label="Due" value={v} />)
    expect(screen.getByText('—')).toBeInTheDocument()
  })

  it('keeps 0 as a real value', () => {
    render(<Field label="Amount" value={0} />)
    expect(screen.getByText('0')).toBeInTheDocument()
  })
})

describe('FilterChip', () => {
  it('opens the list, picks an option, and clears with "All …"', () => {
    const onChange = vi.fn()
    const { rerender } = render(<FilterChip label="Status" options={['Paid', 'Void']} value="" onChange={onChange} />)
    const chip = screen.getByRole('button', { name: 'Status' })
    expect(chip).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(chip)
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Void' }))
    expect(onChange).toHaveBeenLastCalledWith('Void')
    rerender(<FilterChip label="Status" options={['Paid', 'Void']} value="Void" onChange={onChange} />)
    fireEvent.click(screen.getByRole('button', { name: 'Void' }))
    fireEvent.click(screen.getByRole('button', { name: 'All status' }))
    expect(onChange).toHaveBeenLastCalledWith('')
  })
})

describe('Pager', () => {
  it('shows the row window and pages with gaps, and navigates', () => {
    const onPage = vi.fn()
    render(<Pager page={5} pages={10} pageSize={25} total={240} rowsShown={25} onPage={onPage} onPageSize={() => {}} />)
    expect(screen.getByText('101–125')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '5' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getAllByText('…')).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }))
    expect(onPage).toHaveBeenCalledWith(6)
  })

  it('disables Previous on the first page and Next on the last', () => {
    const { rerender } = render(<Pager page={1} pages={1} pageSize={25} total={3} rowsShown={3} onPage={() => {}} onPageSize={() => {}} />)
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled()
    rerender(<Pager page={2} pages={2} pageSize={25} total={30} rowsShown={5} onPage={() => {}} onPageSize={() => {}} />)
    expect(screen.getByText('26–30')).toBeInTheDocument()
  })
})
