import React, { useState, useEffect } from 'react'
import { Check, X, Upload, RefreshCw } from 'lucide-react'
import { C } from '../../tokens'
import { Card, Btn, TH, TD, Modal, ModalBody, ModalFooter, useIsMobile } from '../../components/ui'
import { supabase, callFunction } from '../../lib/supabase'
import FileLink from '../../components/FileLink'
import UploadDocumentModal from '../../components/UploadDocumentModal'
import { invoiceFileRef } from '../../lib/files'

const fmt = n => '$' + Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// Invoice deletion goes through the delete-invoice edge function: it keeps a copy
// in the admin's Deleted Invoices (restorable), then removes the invoice.

/* ── Delete Modal ── */
function RemoveModal({ inv, onClose, onConfirm }) {
  const [deleting, setDeleting] = useState(false)
  const [error, setError]       = useState('')

  const handleDelete = async () => {
    setDeleting(true)
    setError('')
    try {
      await onConfirm()
      onClose()
    } catch (e) {
      setError(e?.message || 'Could not delete the invoice. Please try again.')
      setDeleting(false)
    }
  }

  return (
    <Modal onClose={onClose} title="Delete invoice?" width={420}>
      <ModalBody>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <X size={18} color={C.red} />
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: C.text, marginBottom: 6 }}>
              Delete invoice {inv.invoice_number} ({fmt(inv.invoice_amount)})?
            </div>
            <div style={{ fontSize: 14, color: C.textSm, lineHeight: 1.5 }}>
              It will be removed from your list. If you delete it by mistake, just upload the invoice again, or ask Levisa Capital to restore it.
            </div>
          </div>
        </div>
        {error && (
          <div style={{ marginTop: 12, background: '#fff5f5', border: '1px solid #fecaca', borderRadius: 8, padding: '9px 12px', fontSize: 14, color: '#991b1b' }}>
            {error}
          </div>
        )}
      </ModalBody>
      <ModalFooter>
        <Btn variant="secondary" size="sm" onClick={onClose} disabled={deleting}>Keep it</Btn>
        <Btn variant="danger" size="sm" onClick={handleDelete} disabled={deleting}>
          {deleting ? 'Deleting…' : 'Delete Invoice'}
        </Btn>
      </ModalFooter>
    </Modal>
  )
}

/* ── Submit Confirmation Modal ── */
function SubmitModal({ selected, onClose, onSubmit }) {
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const total = selected.reduce((s, i) => s + Number(i.invoice_amount), 0)

  const handleSubmit = async () => {
    setLoading(true)
    setError('')
    try {
      await callFunction('submit-advance-request', { invoice_ids: selected.map(i => i.id) })
      onSubmit()
      onClose()
    } catch (e) {
      console.error(e)
      setError(e?.message || 'Could not submit the request. Please try again.')
    }
    setLoading(false)
  }

  return (
    <Modal onClose={onClose} title="Confirm Advance Request" subtitle={`${selected.length} selected — review before sending`} width={500}>
      <ModalBody>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', border: `1px solid ${C.border}`, borderRadius: 10, overflow: 'hidden', marginBottom: 20 }}>
          <div style={{ padding: '14px 16px', textAlign: 'center', borderRight: `1px solid ${C.border}` }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: C.textMut, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 4 }}>Invoices</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.textB }}>{selected.length}</div>
          </div>
          <div style={{ padding: '14px 16px', textAlign: 'center' }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: C.textMut, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 4 }}>Invoice Total</div>
            <div style={{ fontSize: 17.5, fontWeight: 800, color: C.textB, fontVariantNumeric: 'tabular-nums' }}>{fmt(total)}</div>
          </div>
        </div>

        <div style={{ fontSize: 12, fontWeight: 700, color: C.textMut, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Included Invoices</div>
        {selected.map(inv => (
          <div key={inv.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: `1px solid ${C.border}` }}>
            <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: 14.5 }}>{inv.invoice_number}</span>
            <span style={{ fontVariantNumeric: 'tabular-nums', fontSize: 14.5 }}>{fmt(inv.invoice_amount)}</span>
          </div>
        ))}

        <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 8, padding: '10px 13px', fontSize: 14, color: '#1e40af', marginTop: 16 }}>
          Funds are wired after Levisa reviews and confirms. Your invoices will show as <strong>Submitted</strong> until then.
        </div>
        {error && (
          <div style={{ background: '#fff5f5', border: '1px solid #fecaca', borderRadius: 8, padding: '10px 13px', fontSize: 14, color: '#991b1b', marginTop: 10 }}>
            {error}
          </div>
        )}
      </ModalBody>
      <ModalFooter>
        <Btn variant="ghost" onClick={onClose}>Go back</Btn>
        <Btn onClick={handleSubmit} disabled={loading}>
          <Check size={13} /> {loading ? 'Submitting…' : 'Confirm & Submit'}
        </Btn>
      </ModalFooter>
    </Modal>
  )
}

export default function InvoicesToAdvance() {
  const isMobile = useIsMobile()
  const [invoices, setInvoices] = useState([])
  const [selected, setSelected] = useState(new Set())
  const [removeModal, setRemoveModal] = useState(null)
  const [submitModal, setSubmitModal] = useState(false)
  const [loading, setLoading]   = useState(true)
  const [syncedAt, setSyncedAt] = useState(null)
  const [clientId, setClientId] = useState(null)
  const [uploadOpen, setUploadOpen] = useState(false)

  useEffect(() => { fetchInvoices() }, [])

  // `silent` = refresh after an upload without blanking the table.
  const fetchInvoices = async (silent = false) => {
    if (!silent) setLoading(true)
    // Get current user's client invoices that are eligible to be included
    const { data: { user } } = await supabase.auth.getUser()
    const { data: client }   = await supabase.from('clients').select('id').eq('owner_id', user.id).single()

    if (!client) { setLoading(false); return }
    setClientId(client.id)

    const { data } = await supabase
      .from('invoices')
      .select('id, invoice_number, unit_number, invoice_date, invoice_amount, advance_amount, status, drive_file_url, storage_path, pdf_path, updated_at')
      .eq('client_id', client.id)
      .in('status', ['Uploaded', 'Eligible'])
      .order('invoice_date', { ascending: false })

    if (data) {
      setInvoices(data)
      setSyncedAt(new Date())
    }
    setLoading(false)
  }

  const toggle = (id) => setSelected(prev => {
    const next = new Set(prev)
    next.has(id) ? next.delete(id) : next.add(id)
    return next
  })

  const allSelected = invoices.length > 0 && invoices.every(i => selected.has(i.id))
  const toggleAll   = () => {
    if (allSelected) setSelected(new Set())
    else setSelected(new Set(invoices.map(i => i.id)))
  }

  const selectedInvoices = invoices.filter(i => selected.has(i.id))
  const totalAmount = selectedInvoices.reduce((s, i) => s + Number(i.invoice_amount), 0)

  const minutesAgo = syncedAt ? Math.floor((Date.now() - syncedAt) / 60000) : null

  return (
    <div style={{ position: 'relative' }}>
      {/* Sync line */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14, fontSize: 12.5, color: C.textMut }}>
        <RefreshCw size={13} style={{ flexShrink: 0 }} />
        <span style={{ flex: 1 }}>
          {minutesAgo != null ? `Updated ${minutesAgo < 1 ? 'just now' : `${minutesAgo} min ago`}` : 'Loading…'}
        </span>
        <Btn onClick={() => setUploadOpen(true)} disabled={loading && !clientId}>
          <Upload size={13} /> Upload invoice
        </Btn>
      </div>

      <Card noPad>
        {loading ? (
          <div style={{ padding: 32, textAlign: 'center', fontSize: 14.5, color: C.textMut }}>Loading invoices…</div>
        ) : isMobile ? (
          /* ── Mobile: stacked selectable cards ── */
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 10 }}>
            {invoices.length === 0 && (
              <div style={{ padding: 24, textAlign: 'center', fontSize: 14.5, color: C.textMut }}>No eligible invoices found.</div>
            )}
            {invoices.map(inv => {
              const on = selected.has(inv.id)
              return (
                <div key={inv.id}
                  onClick={() => toggle(inv.id)}
                  style={{ border: `1px solid ${on ? C.primary : C.border}`, borderRadius: 10, padding: '12px 14px', background: on ? '#f1faf5' : '#fff', cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: 15.5 }}>{inv.invoice_number}</span>
                    <div style={{ width: 18, height: 18, borderRadius: 4, border: `2px solid ${on ? C.primary : C.borderMd}`, background: on ? C.primary : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {on && <Check size={11} color="#fff" strokeWidth={3} />}
                    </div>
                  </div>
                  {[
                    ['Invoice Date', new Date(inv.invoice_date).toLocaleDateString()],
                    ['Unit #', inv.unit_number],
                    ['Invoice Amount', fmt(inv.invoice_amount)],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0', fontSize: 14 }}>
                      <span style={{ color: C.textMut, fontWeight: 600 }}>{k}</span>
                      <span style={{ fontVariantNumeric: 'tabular-nums', color: C.text }}>{v}</span>
                    </div>
                  ))}
                  <div style={{ marginTop: 8, borderTop: `1px solid ${C.border}`, paddingTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span onClick={e => e.stopPropagation()}><FileLink fileRef={invoiceFileRef(inv)} /></span>
                    <button onClick={e => { e.stopPropagation(); setRemoveModal(inv) }} style={{ width: 24, height: 24, borderRadius: 5, border: `1px solid ${C.border}`, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <X size={12} color={C.textMut} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 620 }}>
            <thead>
              <tr>
                <TH style={{ width: 44, textAlign: 'center' }}>
                  <div onClick={toggleAll} style={{ width: 16, height: 16, borderRadius: 4, cursor: 'pointer', border: `2px solid ${allSelected ? C.primary : C.borderMd}`, background: allSelected ? C.primary : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
                    {allSelected && <Check size={10} color="#fff" strokeWidth={3} />}
                  </div>
                </TH>
                <TH>Invoice Date</TH>
                <TH>Invoice #</TH>
                <TH>Unit #</TH>
                <TH style={{ textAlign: 'right' }}>Invoice Amount</TH>
                <TH style={{ textAlign: 'center' }}>Invoice</TH>
                <TH style={{ width: 32 }} />
              </tr>
            </thead>
            <tbody>
              {invoices.map(inv => {
                const on = selected.has(inv.id)
                return (
                  <tr key={inv.id}
                    style={{ background: on ? '#f1faf5' : 'transparent', cursor: 'pointer' }}
                    onClick={() => toggle(inv.id)}
                    onMouseEnter={e => { if (!on) e.currentTarget.style.background = '#f5fdf8' }}
                    onMouseLeave={e => { e.currentTarget.style.background = on ? '#f1faf5' : 'transparent' }}
                  >
                    <TD style={{ textAlign: 'center', padding: '11px 14px' }}>
                      <div style={{ width: 16, height: 16, borderRadius: 4, border: `2px solid ${on ? C.primary : C.borderMd}`, background: on ? C.primary : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
                        {on && <Check size={10} color="#fff" strokeWidth={3} />}
                      </div>
                    </TD>
                    <TD muted>{new Date(inv.invoice_date).toLocaleDateString()}</TD>
                    <TD mono>{inv.invoice_number}</TD>
                    <TD muted>{inv.unit_number}</TD>
                    <TD style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{fmt(inv.invoice_amount)}</TD>
                    <TD style={{ textAlign: 'center' }} onClick={e => e.stopPropagation()}><FileLink fileRef={invoiceFileRef(inv)} /></TD>
                    <TD style={{ padding: '6px 8px' }} onClick={e => e.stopPropagation()}>
                      <button onClick={() => setRemoveModal(inv)} style={{ width: 24, height: 24, borderRadius: 5, border: `1px solid ${C.border}`, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <X size={12} color={C.textMut} />
                      </button>
                    </TD>
                  </tr>
                )
              })}
              {invoices.length === 0 && (
                <tr><td colSpan={7} style={{ padding: 32, textAlign: 'center', fontSize: 14.5, color: C.textMut }}>No eligible invoices found.</td></tr>
              )}
            </tbody>
          </table>
          </div>
        )}
      </Card>

      {/* Sticky Action Bar */}
      <div style={{ position: 'sticky', bottom: 16, marginTop: 16, background: '#fff', border: `1.5px solid ${C.border}`, borderRadius: 10, padding: '13px 22px', boxShadow: '0 4px 24px rgba(0,0,0,0.10)', display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 28, flex: 1, minWidth: 200 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.textMut, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>Selected</div>
            <div style={{ fontSize: 18.5, fontWeight: 700, color: C.text }}>{selectedInvoices.length} of {invoices.length}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.textMut, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>Invoice Total</div>
            <div style={{ fontSize: 18.5, fontWeight: 700, color: C.text, fontVariantNumeric: 'tabular-nums' }}>{fmt(totalAmount)}</div>
          </div>
        </div>
        <button
          onClick={() => selectedInvoices.length > 0 && setSubmitModal(true)}
          disabled={selectedInvoices.length === 0}
          style={{ padding: '10px 22px', borderRadius: 8, border: 'none', background: selectedInvoices.length === 0 ? C.border : C.primary, color: selectedInvoices.length === 0 ? C.textMut : '#000', fontWeight: 700, fontSize: 15, cursor: selectedInvoices.length === 0 ? 'not-allowed' : 'pointer', fontFamily: 'inherit', flexShrink: 0 }}
        >
          Submit Advance Request
        </button>
      </div>

      {removeModal && (
        <RemoveModal inv={removeModal} onClose={() => setRemoveModal(null)}
          onConfirm={async () => {
            await callFunction('delete-invoice', { invoice_id: removeModal.id })
            setInvoices(prev => prev.filter(i => i.id !== removeModal.id))
            setSelected(prev => { const n = new Set(prev); n.delete(removeModal.id); return n })
          }}
        />
      )}
      {uploadOpen && (
        <UploadDocumentModal kind="invoice" role="customer" clientId={clientId}
          onClose={() => setUploadOpen(false)}
          onDone={() => fetchInvoices(true)} />
      )}
      {submitModal && (
        <SubmitModal selected={selectedInvoices} onClose={() => setSubmitModal(false)} onSubmit={fetchInvoices} />
      )}
    </div>
  )
}
