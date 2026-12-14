// Read-only tests of the pure helpers in supabase/functions/_shared/files.ts (no network, no Storage).
import { assert, assertEquals, assertFalse } from '@std/assert'
import { extOf, IMAGE_EXT, isPdf, mimeFor, safeName, sha256Hex, SPREADSHEET_EXT } from '../../../../supabase/functions/_shared/files.ts'

const bytes = (s: string) => new TextEncoder().encode(s)

Deno.test('safeName keeps safe characters and the tail of long names', () => {
  assertEquals(safeName('a b/c (1).pdf'), 'a_b_c__1_.pdf')
  assertEquals(safeName('../../etc/passwd'), '.._.._etc_passwd')
  assertEquals(safeName(''), 'file')
  const long = 'x'.repeat(200) + '.xlsx'
  assertEquals(safeName(long).length, 120)
  assert(safeName(long).endsWith('.xlsx'), 'extension survives truncation')
})

Deno.test('extOf returns the lower-case extension (2–5 chars)', () => {
  assertEquals(extOf('Invoice.PDF'), 'pdf')
  assertEquals(extOf('archive.tar.gz'), 'gz')
  assertEquals(extOf('photo.jpeg'), 'jpeg')
  assertEquals(extOf('noext'), '')
  assertEquals(extOf('x.abcdef'), '')
  assertEquals(extOf(null), '')
  assertEquals(extOf(undefined), '')
})

Deno.test('mimeFor maps known extensions and falls back', () => {
  assertEquals(mimeFor('a.pdf'), 'application/pdf')
  assertEquals(mimeFor('a.XLSX'), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
  assertEquals(mimeFor('a.csv'), 'text/csv')
  assertEquals(mimeFor('a.HEIC'), 'image/heic')
  assertEquals(mimeFor('a.jpg'), 'image/jpeg')
  assertEquals(mimeFor('a.docx'), 'application/octet-stream')
  assertEquals(mimeFor('a.zzz', 'text/plain'), 'text/plain')
  for (const e of [...SPREADSHEET_EXT, ...IMAGE_EXT]) assert(mimeFor(`f.${e}`) !== 'application/octet-stream', e)
})

Deno.test('isPdf checks the %PDF magic bytes', () => {
  assert(isPdf(bytes('%PDF-1.7\n...')))
  assertFalse(isPdf(bytes('%PDF'))) // too short to be a file
  assertFalse(isPdf(bytes('\x89PNG\r\n')))
  assertFalse(isPdf(new Uint8Array()))
})

Deno.test('sha256Hex (duplicate-file detection hash)', async () => {
  assertEquals(await sha256Hex(bytes('abc')), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')
  assertEquals(await sha256Hex(new Uint8Array()), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855')
})
