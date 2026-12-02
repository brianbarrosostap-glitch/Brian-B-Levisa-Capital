import { useEffect, useState } from 'react'
import { Loader2, AlertTriangle, ExternalLink } from 'lucide-react'
import { C, FONT_MONO } from '../tokens'
import { getFileUrl } from '../lib/files'

/**
 * Shows a file inside the page (no new tab, no download):
 *   PDF → built-in viewer · image → <img> · Excel / CSV → table (SheetJS, loaded on demand).
 *
 * props
 *   name   file name (decides the kind together with the blob type)
 *   file   a File/Blob the user picked (not uploaded yet), or
 *   load   async () => fileRef (see lib/files.js) for a stored file — fetched via a signed URL
 *   height viewer height (default 62vh)
 *
 * Give it a `key` per file: it loads once when mounted.
 */
const MAX_ROWS = 300
const MAX_COLS = 30
const SHEET_EXT = /\.(xlsx|xlsm|xls|csv)$/i
const IMAGE_EXT = /\.(png|jpe?g|gif|webp|bmp)$/i

function kindOf(name, type) {
  if (/\.pdf$/i.test(name) || type === 'application/pdf') return 'pdf'
  if (IMAGE_EXT.test(name) || type?.startsWith('image/')) return 'image'
  if (SHEET_EXT.test(name) || /spreadsheet|excel|csv/i.test(type || '')) return 'sheet'
  return 'other'
}

const colName = (i) => { let s = ''; for (let n = i + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s; return s }

async function readSheets(blob) {
  const XLSX = await import('xlsx')
  const wb = XLSX.read(await blob.arrayBuffer(), { type: 'array', cellDates: true })
  return wb.SheetNames.map((sheetName) => {
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[sheetName], { header: 1, raw: false, defval: '', blankrows: true })
    // Drop empty rows/columns at the end so the table is only as big as the content.
    let last = rows.length - 1
    while (last >= 0 && rows[last].every((v) => String(v).trim() === '')) last--
    const used = rows.slice(0, last + 1)
    const width = used.reduce((w, r) => {
      let e = r.length - 1
      while (e >= 0 && String(r[e]).trim() === '') e--
      return Math.max(w, e + 1)
    }, 0)
    return { name: sheetName, rows: used, width, total: used.length }
  })
}

export default function FilePreview({ name, file, load, height = '62vh' }) {
  const [state, setState] = useState({ phase: 'loading' })   // loading | ready | error
  const [sheetIdx, setSheetIdx] = useState(0)

  useEffect(() => {
    let alive = true
    let objectUrl = null
    ;(async () => {
      try {
        let blob = file
        let remoteUrl = null
        let refPath = ''
        if (!blob) {
          const ref = await load()
          refPath = ref?.path || ''
          remoteUrl = await getFileUrl(ref)
          if (!remoteUrl) throw new Error('The file could not be found.')
          const res = await fetch(remoteUrl)
          if (!res.ok) throw new Error('The file could not be downloaded.')
          blob = await res.blob()
        }
        let kind = kindOf(name || '', blob.type)
        if (kind === 'other' && refPath) kind = kindOf(refPath, '')
        if (kind === 'sheet') {
          const sheets = await readSheets(blob)
          if (alive) setState({ phase: 'ready', kind, sheets, remoteUrl })
          return
        }
        // Give the browser the right type so the PDF viewer opens instead of a download.
        const typed = kind === 'pdf' && blob.type !== 'application/pdf' ? new Blob([blob], { type: 'application/pdf' }) : blob
        objectUrl = URL.createObjectURL(typed)
        if (alive) setState({ phase: 'ready', kind, url: objectUrl, remoteUrl })
      } catch (err) {
        console.error('FilePreview:', err)
        if (alive) setState({ phase: 'error', message: err?.message || 'This file could not be shown.' })
      }
    })()
    return () => { alive = false; if (objectUrl) URL.revokeObjectURL(objectUrl) }
  }, [file, load, name])

  const frame = {
    height, border: `1px solid ${C.border}`, borderRadius: 10, background: C.panel, overflow: 'hidden',
    display: 'flex', flexDirection: 'column',
  }

  if (state.phase === 'loading') {
    return (
      <div style={{ ...frame, alignItems: 'center', justifyContent: 'center', gap: 10, color: C.textSm, fontSize: 14 }}>
        <Loader2 size={22} color={C.primary} className="lc-spin" /> Opening {name || 'file'}…
      </div>
    )
  }
  if (state.phase === 'error') {
    return (
      <div style={{ ...frame, alignItems: 'center', justifyContent: 'center', gap: 8, color: C.textSm, fontSize: 14, padding: 20, textAlign: 'center' }}>
        <AlertTriangle size={22} color={C.amber} />
        <div style={{ fontWeight: 600, color: C.text }}>This file can’t be shown here</div>
        <div>{state.message}</div>
      </div>
    )
  }

  if (state.kind === 'pdf') {
    return <div style={frame}><iframe title={`Preview of ${name}`} src={state.url} style={{ flex: 1, border: 'none', width: '100%', background: '#fff' }} /></div>
  }
  if (state.kind === 'image') {
    return (
      <div style={{ ...frame, alignItems: 'center', justifyContent: 'center', overflow: 'auto', padding: 12 }}>
        <img src={state.url} alt={name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: 6 }} />
      </div>
    )
  }
  if (state.kind === 'sheet') {
    const sheets = state.sheets
    const sheet = sheets[Math.min(sheetIdx, sheets.length - 1)]
    const cols = Math.min(sheet.width, MAX_COLS)
    const shown = sheet.rows.slice(0, MAX_ROWS)
    return (
      <div style={frame}>
        {sheets.length > 1 && (
          <div role="tablist" style={{ display: 'flex', gap: 4, padding: '6px 8px', borderBottom: `1px solid ${C.border}`, background: '#fff', flexWrap: 'wrap' }}>
            {sheets.map((s, i) => (
              <button key={s.name} type="button" role="tab" aria-selected={i === sheetIdx} onClick={() => setSheetIdx(i)} className="lc-focus" style={{
                height: 26, padding: '0 10px', borderRadius: 6, fontSize: 12.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                border: `1px solid ${i === sheetIdx ? C.primary : C.border}`, background: i === sheetIdx ? '#f0faf5' : '#fff',
                color: i === sheetIdx ? C.primary : C.textSm,
              }}>{s.name}</button>
            ))}
          </div>
        )}
        <div style={{ flex: 1, overflow: 'auto', background: '#fff' }}>
          {cols === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', fontSize: 14, color: C.textMut }}>This sheet is empty.</div>
          ) : (
            <table style={{ borderCollapse: 'collapse', fontSize: 12.5, fontFamily: FONT_MONO }}>
              <thead>
                <tr>
                  <th style={hdr(true)} />
                  {Array.from({ length: cols }, (_, c) => <th key={c} style={hdr(false)}>{colName(c)}</th>)}
                </tr>
              </thead>
              <tbody>
                {shown.map((r, i) => (
                  <tr key={i}>
                    <td style={{ ...hdr(true), position: 'sticky', left: 0 }}>{i + 1}</td>
                    {Array.from({ length: cols }, (_, c) => (
                      <td key={c} style={{ border: `1px solid ${C.border}`, padding: '3px 8px', whiteSpace: 'nowrap', color: C.text, maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis' }}
                        title={String(r[c] ?? '')}>{String(r[c] ?? '')}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        {(sheet.total > MAX_ROWS || sheet.width > MAX_COLS) && (
          <div style={{ padding: '6px 10px', fontSize: 12, color: C.textMut, borderTop: `1px solid ${C.border}`, background: C.panel }}>
            Showing the first {Math.min(sheet.total, MAX_ROWS)} rows and {cols} columns.
          </div>
        )}
      </div>
    )
  }
  return (
    <div style={{ ...frame, alignItems: 'center', justifyContent: 'center', gap: 8, color: C.textSm, fontSize: 14, padding: 20, textAlign: 'center' }}>
      <div style={{ fontWeight: 600, color: C.text }}>This kind of file can’t be shown here.</div>
      {state.remoteUrl && (
        <a href={state.remoteUrl} target="_blank" rel="noopener noreferrer" style={{ color: C.link, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <ExternalLink size={13} /> Open it in a new tab
        </a>
      )}
    </div>
  )
}

const hdr = (rowNum) => ({
  position: 'sticky', top: 0, zIndex: rowNum ? 2 : 1, background: C.panel, color: C.textMut, fontWeight: 600,
  border: `1px solid ${C.border}`, padding: '3px 8px', textAlign: 'center', minWidth: rowNum ? 34 : 60, fontSize: 11.5,
})
