# Remediation Record — REM-007 Low-Level Design

## Source Context

- Remediation ID: REM-007
- Defect IDs: DEF-007 (high) — ingest-* accept an unsigned service_role claim
- Affected Implementation Slice: S13 (`slices/S13-legacy-ingest-api/`)
- Failed Test Slices: TS-04 (security-validation; 02.02 review RISK-01, code-confirmed)
- Defect Triage And Remediation Plan: `stages/test/defect-triage/remediation-plan.md`
- Remediation Index: `stages/develop/remediation-records/remediation-index.md`
- Defect Register: `stages/test/defect-register.md`
- Last updated: 2026-12-14T15:20:00+05:30
- Maintained by: `full-stack-feature-implementer`

Status: `waived` — client accepted known risk (user, 2026-12-14: "ignore these known risks, we can avoid it"); portal is live and no code/DB change is approved; resolution trigger: client reopens the risk. This design is kept so the fix can be executed unchanged if the client reopens the risk. Nothing below has been applied to the portal.

## Low-Level Remediation Design

| Area | Decision |
|---|---|
| Root cause | See "Root Cause Detail" |
| Fix boundary | Only `supabase/functions/ingest-invoice/index.ts:51-65`, `supabase/functions/ingest-check/index.ts:51-62`, `supabase/functions/ingest-confirmation/index.ts:47-58` (local `isServiceRole`); `supabase/functions/_shared/auth.ts` (new shared guard); `supabase/config.toml` (`verify_jwt = false` for the three); no other behaviour changes |
| Files / components likely affected | `supabase/functions/ingest-invoice/index.ts:51-65`, `supabase/functions/ingest-check/index.ts:51-62`, `supabase/functions/ingest-confirmation/index.ts:47-58` (local `isServiceRole`); `supabase/functions/_shared/auth.ts` (new shared guard); `supabase/config.toml` (`verify_jwt = false` for the three) |
| Data or migration impact | None. |
| Security impact | Removes forged-token write access to invoices, cheques and confirmations (integrity, NFR-001, NFR-008). |
| QA capability obligations | security-validation, api-contract-validation |
| Selected stack / tool family | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` guard tests in `adlc/qa-harness/tests/deno/`; manual DEV HTTP probe |

## Root Cause Detail

The three ingest functions run with `verify_jwt = false` (so the gateway does not check the bearer) and their `isServiceRole` first compares the token with the injected `SUPABASE_SERVICE_ROLE_KEY`, then FALLS BACK to base64-decoding the JWT payload and accepting any token whose `role` claim is `service_role`. The signature is never verified, so anyone can build an unsigned token with that claim and create invoices (ingest-invoice), mark cheques and invoices Paid (ingest-check) or stamp confirmations (ingest-confirmation). The fallback was added to survive JWT-secret rotation without a redeploy.

## Exact Fix Design

- Add to `supabase/functions/_shared/auth.ts` an exported guard that accepts ONLY the exact injected key, using the existing constant-time compare:

```ts
/** True only for the exact service-role key injected into this function. */
export function isServiceRoleKey(token: string): boolean {
  const injected = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  if (!token || injected.length === 0) return false
  return timingSafeEqual(token, injected)
}
```

- In each of the three ingest functions delete the local `isServiceRole` (including the decode fallback) and call `isServiceRoleKey(token)` from `../_shared/auth.ts`. The 403 "service role required" response stays the same.
- Key rotation is handled by redeploying the ingest functions (the charter already names redeploy as the fix for a stale key).
- Alternative if the client prefers keeping rotation tolerance: set `verify_jwt = true` for the three functions in `supabase/config.toml` so the Supabase gateway verifies the JWT signature, and keep the role-claim check only on that verified token. Not recommended as the only control because new non-JWT secret keys would then be rejected by the gateway.
- Exposure ends entirely when n8n is shut down and the ingest-* functions are removed (go-live step 8).

## Validation Design

Add `adlc/qa-harness/tests/deno/auth_test.ts` cases for `isServiceRoleKey`: an unsigned token whose payload is base64 of {"role":"service_role"} is rejected; an empty token is rejected; the exact injected key is accepted; a different key of the same length is rejected. `npm run test:deno` passes. DEV probe: POST to DEV ingest-invoice with a forged unsigned token returns 403 and creates no row; n8n (if still pointed at DEV) with the real key still succeeds.

## Deployment Order

Edge functions ingest-invoice, ingest-check, ingest-confirmation: DEV first via `deploy-functions.ps1`, then PROD; each keeps its own `deno.json`. Portal is live: nothing is deployed until the client reopens the risk and approves the change.

## Rollback

Redeploy the previous builds (revert commit).

## Trace

- Requirements: REQ-033, NFR-001, NFR-008
- Flows: FLOW-011
- Screen mocks: not-applicable
- Feature: F13
- Retest test slices: TS-04
