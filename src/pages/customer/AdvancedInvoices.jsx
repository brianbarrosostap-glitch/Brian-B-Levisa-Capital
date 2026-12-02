import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { C, customerStatus } from '../../tokens'
import { Card, Badge, TH, TD, SearchBar, FilterChip, Pager, useIsMobile } from '../../components/ui'
import { supabase } from '../../lib/supabase'
import FileLink from '../../components/FileLink'
import { invoiceFileRef } from '../../lib/files'
import { usePersistentState } from '../../hooks/usePersistentState'

const fmt = n => '$' + Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// Once Brian approves, the customer can see the 97% advance amount.
const APPROVED = ['Advance Confirmed', 'Advance Agreed', 'Advance Paid', 'Submitted to Ryder', 'Acknowledged', 'Resubmitted', 'Paid']

// Friendly status pill — normalise colour key so all "Paid" labels share one colour.
const CUSTOMER_COLOUR_KEY = {
  'Advance Paid': 'Paid', 'Submitted to Ryder': 'Paid',
  'Acknowledged': 'Paid', 'Resubmitted': 'Paid',
}
const CustomerBadge = ({ status }) => (
  <Badge status={CUSTOMER_COLOUR_KEY[status] || status} label={customerStatus(status)} />
)

// Filter options use the customer's words, in lifecycle order.
const STATUS_OPTIONS = ['Submitted', 'Pending Your Confirmation', 'Advance Approved', 'Paid', 'Cancelled']
const PERIODS = {
  'Last 30 days': () => Date.now() - 30 * 86400000,
  'Last 90 days': () => Date.now() - 90 * 86400000,
  'This year':    () => new Date(new Date().getFullYear(), 0, 1).getTime(),
}
const PAGE_SIZES = [10, 25, 50, 100]

export default function AdvancedInvoices() {
  const isMobile = useIsMobile()
  const [invoices, setInvoices] = useState([])
  const [loading, setLoading]   = useState(true)
  const [search, setSearch]     = usePersistentState('customer.advanced.search', '')
  const [statusFilter, setStatusFilter] = usePersistentState('customer.advanced.status', '')
  const [period, setPeriod]     = usePersistentState('customer.advanced.period', '')
  const [pageSize, setPageSize] = usePersistentState('customer.advanced.pageSize', 10)

  // Search + filters (all invoices are loaded; there are only a few hundred per customer).
  const q = search.trim().toLowerCase()
  const since = PERIODS[period]?.() ?? null
  const filtered = invoices.filter(inv =>
    (!q || String(inv.invoice_number || '').toLowerCase().includes(q) || String(inv.po_number || '').toLowerCase().includes(q))
    && (!statusFilter || customerStatus(inv.status) === statusFilter)
    && (since == null || (inv.submitted_at && new Date(inv.submitted_at).getTime() >= since)))
  const anyFilter = !!(q || statusFilter || period)

  // The page belongs to the current filters: change one and you're back on page 1.
  const filterKey = JSON.stringify([q, statusFilter, period, pageSize])
  const [pageState, setPageState] = useState({ key: filterKey, page: 1 })
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const page = Math.min(pageState.key === filterKey ? pageState.page : 1, pages)
  const setPage = (p) => setPageState({ key: filterKey, page: p })
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize)
  const clearFilters = () => { setSearch(''); setStatusFilter(''); setPeriod('') }
  const emptyText = anyFilter ? 'No invoices match your search or filters.' : 'No advanced invoices yet.'

  useEffect(() => { fetchInvoices() }, [])

  const fetchInvoices = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    const { data: client }   = await supabase.from('clients').select('id').eq('owner_id', user.id).single()
    if (!client) { setLoading(false); return }

    const { data } = await supabase
      .from('invoices')
      .select('id, invoice_number, po_number, invoice_amount, advance_amount, submitted_at, status, drive_file_url, storage_path, pdf_path')
      .eq('client_id', client.id)
      .not('submitted_at', 'is', null)
      .order('submitted_at', { ascending: false })

    if (data) setInvoices(data)
    setLoading(false)
  }

  return (
    <div>
      <Card noPad>
        <div style={{ padding: '14px 16px', borderBottom: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <SearchBar placeholder="Search invoice # or PO #…" value={search} onChange={setSearch} />
          <FilterChip label="Status" options={STATUS_OPTIONS} value={statusFilter} onChange={setStatusFilter} />
          <FilterChip label="Submitted" options={Object.keys(PERIODS)} value={period} onChange={setPeriod} />
          {anyFilter && (
            <button type="button" onClick={clearFilters} className="lc-focus" style={{
              display: 'flex', alignItems: 'center', gap: 6, height: 36, boxSizing: 'border-box', padding: '0 12px',
              borderRadius: 8, border: `1px solid ${C.red}`, background: C.redLt, color: C.red,
              fontSize: 14, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'inherit',
            }}>
              <X size={13} strokeWidth={2.5} /> Clear filters
            </button>
          )}
          {!loading && (
            <span style={{ marginLeft: 'auto', fontSize: 13, color: C.textMut }}>
              {anyFilter ? `${filtered.length} of ${invoices.length} invoices` : `${invoices.length} invoice${invoices.length === 1 ? '' : 's'}`}
            </span>
          )}
        </div>
        {loading ? (
          <div style={{ padding: 32, textAlign: 'center', fontSize: 14.5, color: C.textMut }}>Loading…</div>
        ) : isMobile ? (
          /* ── Mobile: stacked cards ── */
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 10 }}>
            {rows.length === 0 && (
              <div style={{ padding: 24, textAlign: 'center', fontSize: 14.5, color: C.textMut }}>{emptyText}</div>
            )}
            {rows.map(inv => {
              const approved = APPROVED.includes(inv.status)
              const pendingConf = inv.status === 'Advance Confirmed'
              return (
                <div key={inv.id} style={{ border: `1px solid ${C.border}`, borderRadius: 10, padding: '12px 14px', background: '#fff' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: 15.5 }}>{inv.invoice_number}</span>
                    <CustomerBadge status={inv.status} />
                  </div>
                  {[
                    ['PO #', inv.po_number || '—'],
                    ['Invoice Amount', fmt(inv.invoice_amount)],
                    ['Advance', approved ? fmt(inv.advance_amount) : '—'],
                    ['Submitted', inv.submitted_at ? new Date(inv.submitted_at).toLocaleDateString() : '—'],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0', fontSize: 14 }}>
                      <span style={{ color: C.textMut, fontWeight: 600 }}>{k}</span>
                      <span style={{ fontVariantNumeric: 'tabular-nums', color: k === 'Advance' && approved ? C.primary : C.text, fontWeight: k === 'Advance' && approved ? 700 : 400 }}>{v}</span>
                    </div>
                  ))}
                  {pendingConf && (
                    <div style={{ marginTop: 8, background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 8, padding: '8px 10px', fontSize: 13, color: '#92400e' }}>
                      <strong>Action needed:</strong> Check your email and confirm this invoice to proceed.
                    </div>
                  )}
                  <div style={{ marginTop: 8, borderTop: `1px solid ${C.border}`, paddingTop: 8 }}>
                    <FileLink fileRef={invoiceFileRef(inv)} />
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 680 }}>
              <thead>
                <tr>
                  <TH>Invoice #</TH>
                  <TH>PO #</TH>
                  <TH style={{ textAlign: 'right' }}>Invoice Amount</TH>
                  <TH style={{ textAlign: 'right' }}>Advance </TH>
                  <TH>Submitted</TH>
                  <TH style={{ textAlign: 'center' }}>Status</TH>
                  <TH style={{ textAlign: 'center' }}>Invoice</TH>
                </tr>
              </thead>
              <tbody>
                {rows.map(inv => {
                  const approved   = APPROVED.includes(inv.status)
                  const pendingConf = inv.status === 'Advance Confirmed'   // awaiting customer email confirmation
                  return (
                    <React.Fragment key={inv.id}>
                    <tr style={{ borderBottom: pendingConf ? 'none' : `1px solid ${C.border}` }}
                      onMouseEnter={e => e.currentTarget.style.background = '#f5fdf8'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <TD mono>{inv.invoice_number}</TD>
                      <TD mono>{inv.po_number || '—'}</TD>
                      <TD style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{fmt(inv.invoice_amount)}</TD>
                      <TD accent style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                        {approved ? fmt(inv.advance_amount) : <span style={{ color: C.textMut, fontWeight: 400 }}>—</span>}
                      </TD>
                      <TD muted style={{ fontSize: 13 }}>{inv.submitted_at ? new Date(inv.submitted_at).toLocaleDateString() : '—'}</TD>
                      <TD style={{ textAlign: 'center' }}><CustomerBadge status={inv.status} /></TD>
                      <TD style={{ textAlign: 'center' }}><FileLink fileRef={invoiceFileRef(inv)} /></TD>
                    </tr>
                    {/* Inline note: this invoice needs the customer's email confirmation */}
                    {pendingConf && (
                      <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                        <td colSpan={7} style={{ padding: '0 14px 12px' }}>
                          <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 8, padding: '9px 12px', fontSize: 14, color: '#92400e', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ fontWeight: 700 }}>Action needed:</span>
                            Please check your email inbox and confirm this invoice to proceed with your advance.
                          </div>
                        </td>
                      </tr>
                    )}
                    </React.Fragment>
                  )
                })}
                {rows.length === 0 && (
                  <tr><td colSpan={7} style={{ padding: 32, textAlign: 'center', fontSize: 14.5, color: C.textMut }}>{emptyText}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
        {!loading && filtered.length > 0 && (
          <Pager page={page} pages={pages} pageSize={pageSize} total={filtered.length} rowsShown={rows.length}
            onPage={setPage} onPageSize={setPageSize} sizes={PAGE_SIZES} noun="invoices" compact={isMobile} />
        )}
      </Card>
    </div>
  )
}
