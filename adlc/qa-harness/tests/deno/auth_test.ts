// API-contract guard tests for supabase/functions/_shared/auth.ts and http.ts (no network).
import { assert, assertEquals, assertFalse, assertRejects } from '@std/assert'
import { getCaller, isInternalCall, requireRole } from '../../../../supabase/functions/_shared/auth.ts'
import { HttpError, json, preflight } from '../../../../supabase/functions/_shared/http.ts'

const SECRET = 'a-very-long-internal-secret-0123456789'

function withSecret(value: string | undefined, fn: () => void | Promise<void>) {
  const saved = Deno.env.get('INTERNAL_SECRET')
  value === undefined ? Deno.env.delete('INTERNAL_SECRET') : Deno.env.set('INTERNAL_SECRET', value)
  const restore = () => (saved === undefined ? Deno.env.delete('INTERNAL_SECRET') : Deno.env.set('INTERNAL_SECRET', saved))
  try {
    const r = fn()
    if (r instanceof Promise) return r.finally(restore)
    restore()
  } catch (e) {
    restore()
    throw e
  }
}

const req = (headers: Record<string, string> = {}) => new Request('https://fn.local/scheduler', { method: 'POST', headers })

Deno.test('isInternalCall accepts the exact cron secret (header name case-insensitive)', () => {
  withSecret(SECRET, () => {
    assert(isInternalCall(req({ 'x-internal-secret': SECRET })))
    assert(isInternalCall(req({ 'X-Internal-Secret': SECRET })))
  })
})

Deno.test('isInternalCall rejects wrong, partial, missing or padded secrets', () => {
  withSecret(SECRET, () => {
    assertFalse(isInternalCall(req()))
    assertFalse(isInternalCall(req({ 'x-internal-secret': '' })))
    assertFalse(isInternalCall(req({ 'x-internal-secret': SECRET.slice(0, -1) + 'X' })))
    assertFalse(isInternalCall(req({ 'x-internal-secret': SECRET.slice(0, 16) })))
    assertFalse(isInternalCall(req({ 'x-internal-secret': SECRET + 'x' })))
    assertFalse(isInternalCall(req({ Authorization: `Bearer ${SECRET}` })))
  })
})

Deno.test('isInternalCall never trusts an unset or short (<16) secret', () => {
  withSecret(undefined, () => {
    assertFalse(isInternalCall(req({ 'x-internal-secret': '' })))
    assertFalse(isInternalCall(req({ 'x-internal-secret': 'anything' })))
  })
  withSecret('short-secret', () => {
    assertFalse(isInternalCall(req({ 'x-internal-secret': 'short-secret' })))
  })
})

Deno.test('getCaller returns null without an Authorization header (no network call)', async () => {
  // deno-lint-ignore no-explicit-any
  assertEquals(await getCaller(req(), {} as any), null)
})

Deno.test('requireRole throws 401 for anonymous requests', async () => {
  // deno-lint-ignore no-explicit-any
  const err = await assertRejects(() => requireRole(req(), {} as any, ['admin']), HttpError, 'Unauthorized')
  assertEquals(err.status, 401)
})

Deno.test('json() sets status, JSON content type and CORS headers', async () => {
  const r = json({ error: 'nope' }, 403)
  assertEquals(r.status, 403)
  assertEquals(r.headers.get('Content-Type'), 'application/json')
  assertEquals(r.headers.get('Access-Control-Allow-Origin'), '*')
  assert(r.headers.get('Access-Control-Allow-Headers')!.includes('x-internal-secret'))
  assertEquals(await r.json(), { error: 'nope' })
  assertEquals(json({}).status, 200)
  await json({}).body?.cancel()
})

Deno.test('preflight answers OPTIONS only', async () => {
  const r = preflight(new Request('https://fn.local', { method: 'OPTIONS' }))
  assert(r)
  assertEquals(await r.text(), 'ok')
  assertEquals(preflight(req()), null)
})
