// Read-only tests of applyRedirect() in supabase/functions/_shared/mailer.ts — the DEV email
// safety net. Importing mailer.ts loads nodemailer but opens no SMTP connection (lazy transport).
import { assertEquals, assertThrows } from '@std/assert'
import { applyRedirect, type MailInput } from '../../../../supabase/functions/_shared/mailer.ts'

const VARS = ['EMAIL_REDIRECT_TO', 'EMAIL_ALLOWED_DOMAINS'] as const

function withEnv(env: Partial<Record<typeof VARS[number], string>>, fn: () => void) {
  const saved = Object.fromEntries(VARS.map((k) => [k, Deno.env.get(k)]))
  try {
    for (const k of VARS) {
      if (env[k] === undefined) Deno.env.delete(k)
      else Deno.env.set(k, env[k]!)
    }
    fn()
  } finally {
    for (const k of VARS) saved[k] === undefined ? Deno.env.delete(k) : Deno.env.set(k, saved[k]!)
  }
}

const mail = (to: string[], cc?: string[]): MailInput => ({ to, cc, subject: 'Payment Request for #1', text: 'x' })

Deno.test('production (no DEV vars): mail is untouched', () => {
  withEnv({}, () => {
    const r = applyRedirect(mail(['ap@ryder.com'], ['brian@levisa.com']))
    assertEquals(r.to, ['ap@ryder.com'])
    assertEquals(r.cc, ['brian@levisa.com'])
    assertEquals(r.subject, 'Payment Request for #1')
    assertEquals(r.redirectedTo, null)
  })
})

Deno.test('EMAIL_REDIRECT_TO only: every email goes to the catch-all, tagged', () => {
  withEnv({ EMAIL_REDIRECT_TO: ' dev@test.com ' }, () => {
    const r = applyRedirect(mail(['ap@ryder.com'], ['rzr@rzr.com']))
    assertEquals(r.to, ['dev@test.com'])
    assertEquals(r.cc, [])
    assertEquals(r.subject, '[DEV → ap@ryder.com, rzr@rzr.com] Payment Request for #1')
    assertEquals(r.redirectedTo, 'dev@test.com')
  })
})

Deno.test('allowed domains pass through unchanged (case-insensitive, "@" optional)', () => {
  withEnv({ EMAIL_ALLOWED_DOMAINS: 'growwstacks.com, @Example.org', EMAIL_REDIRECT_TO: 'r@growwstacks.com' }, () => {
    const r = applyRedirect(mail(['a@growwstacks.com', 'B@EXAMPLE.ORG']))
    assertEquals(r.to, ['a@growwstacks.com', 'B@EXAMPLE.ORG'])
    assertEquals(r.subject, 'Payment Request for #1')
    assertEquals(r.redirectedTo, null)
  })
})

Deno.test('mixed recipients: blocked ones are dropped and replaced by the catch-all', () => {
  withEnv({ EMAIL_ALLOWED_DOMAINS: 'growwstacks.com', EMAIL_REDIRECT_TO: 'r@growwstacks.com' }, () => {
    const r = applyRedirect(mail(['a@growwstacks.com', 'ap@ryder.com'], ['c@rzr.com', 'd@growwstacks.com']))
    assertEquals(r.to, ['a@growwstacks.com', 'r@growwstacks.com'])
    assertEquals(r.cc, ['d@growwstacks.com'])
    assertEquals(r.subject, '[DEV → ap@ryder.com, c@rzr.com] Payment Request for #1')
    assertEquals(r.redirectedTo, 'r@growwstacks.com')
  })
})

Deno.test('allowed domains without a catch-all: blocked recipients dropped; all blocked → error', () => {
  withEnv({ EMAIL_ALLOWED_DOMAINS: 'growwstacks.com' }, () => {
    const r = applyRedirect(mail(['a@growwstacks.com', 'ap@ryder.com']))
    assertEquals(r.to, ['a@growwstacks.com'])
    assertEquals(r.redirectedTo, null)
    assertThrows(() => applyRedirect(mail(['ap@ryder.com'])), Error, 'Blocked by EMAIL_ALLOWED_DOMAINS (ap@ryder.com)')
  })
})

Deno.test('a look-alike domain is not allowed', () => {
  withEnv({ EMAIL_ALLOWED_DOMAINS: 'growwstacks.com', EMAIL_REDIRECT_TO: 'r@growwstacks.com' }, () => {
    const r = applyRedirect(mail(['x@evilgrowwstacks.com', 'y@growwstacks.com.evil.io']))
    assertEquals(r.to, ['r@growwstacks.com'])
  })
})
