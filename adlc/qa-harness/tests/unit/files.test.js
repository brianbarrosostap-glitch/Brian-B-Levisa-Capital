import { describe, it, expect, vi, beforeEach } from 'vitest'

const createSignedUrl = vi.fn()
const upload = vi.fn()
const maybeSingle = vi.fn()
const from = vi.fn(() => ({ select: () => ({ eq: () => ({ maybeSingle }) }) }))

vi.mock('@portal/lib/supabase', () => ({
  supabase: {
    storage: { from: vi.fn(() => ({ createSignedUrl, upload })) },
    from: (...a) => from(...a),
  },
}))

const files = await import('@portal/lib/files')
const {
  safeFileName, uploadTarget, hasFile, invoiceFileRef, chequeFileRef, jobFileRef, getFileUrl, existingFileRef,
  uploadDocumentFile, MAX_UPLOAD_BYTES,
} = files

beforeEach(() => {
  createSignedUrl.mockReset()
  upload.mockReset()
  maybeSingle.mockReset()
  from.mockClear()
})

describe('safeFileName', () => {
  it('keeps letters, digits, dot, dash, underscore and replaces the rest', () => {
    expect(safeFileName('Invoice #123 (final).pdf')).toBe('Invoice__123__final_.pdf')
    expect(safeFileName('a-b_c.d.XLSX')).toBe('a-b_c.d.XLSX')
    expect(safeFileName('../../etc/passwd')).toBe('.._.._etc_passwd')
    expect(safeFileName('façade.pdf')).toBe('fa_ade.pdf')
  })
  it('defaults to "file" for empty names', () => {
    expect(safeFileName('')).toBe('file')
    expect(safeFileName(null)).toBe('file')
    expect(safeFileName(undefined)).toBe('file')
  })
})

describe('uploadTarget', () => {
  const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/

  it('puts invoices under the customer\'s own folder (RLS: <client_id>/...)', () => {
    const t = uploadTarget('invoice', 'client-1', 'My Invoice.pdf')
    expect(t.bucket).toBe('invoices')
    expect(t.path).toMatch(new RegExp(`^client-1/uploads/${UUID.source}/My_Invoice\\.pdf$`))
  })

  it('puts cheques in the cheques bucket by year-month', () => {
    const d = new Date()
    const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const t = uploadTarget('cheque', 'ignored', 'chq 1.jpg')
    expect(t.bucket).toBe('cheques')
    expect(t.path).toMatch(new RegExp(`^uploads/${ym}/${UUID.source}/chq_1\\.jpg$`))
  })

  it('gives every upload a unique folder', () => {
    const a = uploadTarget('invoice', 'c', 'x.pdf').path
    const b = uploadTarget('invoice', 'c', 'x.pdf').path
    expect(a).not.toBe(b)
  })
})

describe('file refs', () => {
  it('hasFile needs bucket+path or a fallback URL', () => {
    expect(hasFile(null)).toBe(false)
    expect(hasFile({ bucket: 'invoices', path: null })).toBe(false)
    expect(hasFile({ bucket: 'invoices', path: 'a/b.pdf' })).toBe(true)
    expect(hasFile({ bucket: null, path: null, fallbackUrl: 'https://drive' })).toBe(true)
  })

  it('invoiceFileRef prefers the PDF copy, keeps the original as altPath, Drive as fallback', () => {
    expect(invoiceFileRef({ pdf_path: 'p.pdf', storage_path: 's.xlsx', drive_file_url: 'https://d' }))
      .toEqual({ bucket: 'invoices', path: 'p.pdf', altPath: 's.xlsx', fallbackUrl: 'https://d' })
    expect(invoiceFileRef({ pdf_path: 'same.pdf', storage_path: 'same.pdf' }).altPath).toBeNull()
    expect(invoiceFileRef({ storage_path: 's.pdf' })).toEqual({ bucket: 'invoices', path: 's.pdf', altPath: null, fallbackUrl: null })
    expect(invoiceFileRef(null)).toEqual({ bucket: 'invoices', path: null, altPath: null, fallbackUrl: null })
    expect(hasFile(invoiceFileRef({}))).toBe(false)
  })

  it('chequeFileRef uses the cheques bucket', () => {
    expect(chequeFileRef({ storage_path: 'c.jpg', drive_file_url: 'https://d' })).toEqual({ bucket: 'cheques', path: 'c.jpg', fallbackUrl: 'https://d' })
    expect(chequeFileRef(undefined)).toEqual({ bucket: 'cheques', path: null, fallbackUrl: null })
  })

  it('jobFileRef picks the bucket from the job (explicit, else by kind) and uses the sheet URL as fallback', () => {
    expect(jobFileRef({ storage_bucket: 'custom', storage_path: 'x' })).toEqual({ bucket: 'custom', path: 'x', fallbackUrl: null })
    expect(jobFileRef({ kind: 'cheque', storage_path: 'x' }).bucket).toBe('cheques')
    expect(jobFileRef({ kind: 'invoice', sheet_url: 'https://sheet' })).toEqual({ bucket: 'invoices', path: null, fallbackUrl: 'https://sheet' })
    expect(jobFileRef(null).bucket).toBe('invoices')
  })
})

describe('getFileUrl', () => {
  it('returns a signed Storage URL and caches it', async () => {
    createSignedUrl.mockResolvedValue({ data: { signedUrl: 'https://signed/1' }, error: null })
    const ref = { bucket: 'invoices', path: 'cache-test.pdf' }
    expect(await getFileUrl(ref)).toBe('https://signed/1')
    expect(await getFileUrl(ref)).toBe('https://signed/1')
    expect(createSignedUrl).toHaveBeenCalledTimes(1)
    expect(createSignedUrl).toHaveBeenCalledWith('cache-test.pdf', 3600)
  })

  it('tries altPath when the main path cannot be signed', async () => {
    createSignedUrl
      .mockResolvedValueOnce({ data: null, error: new Error('Object not found') })
      .mockResolvedValueOnce({ data: { signedUrl: 'https://signed/alt' }, error: null })
    expect(await getFileUrl({ bucket: 'invoices', path: 'missing.pdf', altPath: 'orig.xlsx' })).toBe('https://signed/alt')
  })

  it('falls back to the Drive URL, else throws the Storage error, else null', async () => {
    createSignedUrl.mockResolvedValue({ data: null, error: new Error('Object not found') })
    expect(await getFileUrl({ bucket: 'invoices', path: 'gone1.pdf', fallbackUrl: 'https://drive/x' })).toBe('https://drive/x')
    await expect(getFileUrl({ bucket: 'invoices', path: 'gone2.pdf' })).rejects.toThrow('Object not found')
    expect(await getFileUrl({})).toBeNull()
    expect(await getFileUrl()).toBeNull()
  })
})

describe('existingFileRef', () => {
  it('looks up the duplicate invoice file', async () => {
    maybeSingle.mockResolvedValue({ data: { storage_path: 's.pdf', pdf_path: null, drive_file_url: null } })
    expect(await existingFileRef({ invoice_id: 'i1' })).toEqual({ bucket: 'invoices', path: 's.pdf', altPath: null, fallbackUrl: null })
    expect(from).toHaveBeenCalledWith('invoices')
  })
  it('looks up the duplicate cheque file', async () => {
    maybeSingle.mockResolvedValue({ data: { storage_path: 'c.jpg', drive_file_url: null } })
    expect(await existingFileRef({ cheque_id: 'c1' })).toEqual({ bucket: 'cheques', path: 'c.jpg', fallbackUrl: null })
    expect(from).toHaveBeenCalledWith('cheques')
  })
  it('returns undefined when nothing is linked or the row is not readable', async () => {
    expect(await existingFileRef({})).toBeUndefined()
    maybeSingle.mockResolvedValue({ data: null })
    expect(await existingFileRef({ invoice_id: 'i1' })).toBeUndefined()
  })
})

describe('uploadDocumentFile', () => {
  it('uploads without upsert and returns the target', async () => {
    upload.mockResolvedValue({ error: null })
    const file = { name: 'a b.pdf', type: 'application/pdf' }
    const r = await uploadDocumentFile('invoice', 'cl', file)
    expect(r.bucket).toBe('invoices')
    expect(r.path).toMatch(/^cl\/uploads\/.+\/a_b\.pdf$/)
    expect(upload).toHaveBeenCalledWith(r.path, file, { contentType: 'application/pdf', upsert: false })
  })
  it('throws the Storage error', async () => {
    upload.mockResolvedValue({ error: new Error('The resource already exists') })
    await expect(uploadDocumentFile('cheque', null, { name: 'x.jpg', type: '' })).rejects.toThrow('already exists')
  })
  it('limit matches the 25 MB bucket limit', () => {
    expect(MAX_UPLOAD_BYTES).toBe(25 * 1024 * 1024)
  })
})
