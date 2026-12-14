# Remediation Evidence — REM-007

## Source Context

- Remediation ID: REM-007
- Record path pattern: `remediations/{remediationId}/` with {remediationId} = REM-007
- Defect IDs: DEF-007 (severity high; register status `accepted-risk`)
- Affected Implementation Slice: S13 (`slices/S13-legacy-ingest-api/`)
- Failed Test Slices: TS-04 (security-validation; 02.02 review RISK-01, code-confirmed)
- Defect Triage And Remediation Plan: `stages/test/defect-triage/remediation-plan.md` (decision `accepted-risk`)
- Remediation Index: `stages/develop/remediation-records/remediation-index.md` (status `waived`)
- Defect Register: `stages/test/defect-register.md`
- Last updated: 2026-12-14T15:20:00+05:30
- Maintained by: `full-stack-feature-implementer`

## Remediation Status

- Status: `waived`
- Reason: client accepted known risk (user, 2026-12-14: "ignore these known risks, we can avoid it"); portal is live and no code/DB change is approved; resolution trigger: client reopens the risk. Before the client decision this item was `blocked` (portal is live — awaiting client approval for code/DB change); the client decision supersedes that.
- Waiver owner: client (Brian / Levisa Capital); recorded by `full-stack-feature-implementer`
- Resolution trigger: client reopens the risk; then status moves to `ready` and this prompt is executed.
- No code, config or database change was made. Portal files remain byte-identical to HEAD `8f2818b`.

## Remediation Evidence

| Evidence Area | Selected Stack / Tool Family | Result | Evidence Path | Notes |
|---|---|---|---|---|
| Code changes | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` guard tests in `adlc/qa-harness/tests/deno/`; manual DEV HTTP probe | none (waived) | `remediations/REM-007/low-level-design.md` | Fix designed only: `supabase/functions/ingest-invoice/index.ts:51-65`, `supabase/functions/ingest-check/index.ts:51-62`, `supabase/functions/ingest-confirmation/index.ts:47-58` (local `isServiceRole`); `supabase/functions/_shared/auth.ts` (new shared guard); `supabase/config.toml` (`verify_jwt = false` for the three) |
| Unit validation | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` guard tests in `adlc/qa-harness/tests/deno/`; manual DEV HTTP probe | not run (waived) | `adlc/qa-harness/` | Defect evidence remains the CR-001 harness result (backbone section 13) |
| Component validation | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` guard tests in `adlc/qa-harness/tests/deno/`; manual DEV HTTP probe | not-applicable / not run | n/a | No change made |
| API / browser / data / security validation | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` guard tests in `adlc/qa-harness/tests/deno/`; manual DEV HTTP probe | not run (waived) | `stages/test/defect-register.md` | Add `adlc/qa-harness/tests/deno/auth_test.ts` cases for `isServiceRoleKey`: an unsigned token whose payload is base64 of {"role":"service_role"} is rejected; an empty token is rejected; the exact injected key is accepted; a different key of the same length is rejected |
| Defect disposition | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` guard tests in `adlc/qa-harness/tests/deno/`; manual DEV HTTP probe | waived | `stages/test/defect-register.md` | Defect stays `accepted-risk` (open but accepted); Test owns closure |

## Changed Files

None. Planned files if reopened: `supabase/functions/ingest-invoice/index.ts:51-65`, `supabase/functions/ingest-check/index.ts:51-62`, `supabase/functions/ingest-confirmation/index.ts:47-58` (local `isServiceRole`); `supabase/functions/_shared/auth.ts` (new shared guard); `supabase/config.toml` (`verify_jwt = false` for the three).

## Retest Handoff

Retest is waived and not scheduled. If the client reopens DEF-007 and the fix reaches `fixed-pending-retest`, retest runs through `05.05 Execute Test Slice` with retestTestSlices: TS-04.

| Retest Test Slice | Scope | Evidence Expected | Owner |
|---|---|---|---|
| TS-04 | DEF-007: ingest-* accept an unsigned service_role claim | Add `adlc/qa-harness/tests/deno/auth_test.ts` cases for `isServiceRoleKey`: an unsigned token whose payload is base64 of {"role":"service_role"} is rejected; an empty token is rejected; the exact injected key is accepted; a different key of the same length is rejected | qa-engineer |
