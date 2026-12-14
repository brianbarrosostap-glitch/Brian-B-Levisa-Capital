import { describe, it, expect } from 'vitest'
import { errorMessage } from '@portal/lib/errors'

const httpError = (body, message = 'Edge Function returned a non-2xx status code') => ({
  message,
  context: new Response(typeof body === 'string' ? body : JSON.stringify(body), { status: 400 }),
})

describe('errorMessage', () => {
  it('reads { error } from an edge-function response body', async () => {
    expect(await errorMessage(httpError({ error: 'Invoice already advanced' }))).toBe('Invoice already advanced')
  })

  it('reads { message } when there is no error field', async () => {
    expect(await errorMessage(httpError({ message: 'Forbidden — admin only' }))).toBe('Forbidden — admin only')
  })

  it('stringifies non-string error payloads', async () => {
    expect(await errorMessage(httpError({ error: { code: 42 } }))).toBe('{"code":42}')
  })

  it('falls back to e.message when the body is not JSON or has no message', async () => {
    expect(await errorMessage(httpError('<html>502</html>', 'Bad gateway'))).toBe('Bad gateway')
    expect(await errorMessage(httpError({ ok: false }, 'Plain'))).toBe('Plain')
  })

  it('does not consume the original response body (uses clone)', async () => {
    const e = httpError({ error: 'x' })
    await errorMessage(e)
    expect(e.context.bodyUsed).toBe(false)
    expect(await e.context.json()).toEqual({ error: 'x' })
  })

  it('handles plain Errors, strings and empty input', async () => {
    expect(await errorMessage(new Error('boom'))).toBe('boom')
    expect(await errorMessage('just text')).toBe('just text')
    expect(await errorMessage(null)).toBe('Something went wrong')
    expect(await errorMessage({}, 'Custom fallback')).toBe('Custom fallback')
  })
})
