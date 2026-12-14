# Remediation Evidence — REM-003

## Source Context

- Remediation ID: REM-003
- Record path pattern: `remediations/{remediationId}/` with {remediationId} = REM-003
- Defect IDs: DEF-003 (severity medium; register status `accepted-risk`)
- Affected Implementation Slice: S08 (`slices/S08-lifecycle-automation/`)
- Failed Test Slices: TS-03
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
| Code changes | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` (Deno 2.9.7, `jsr:@std/assert@1`) in `adlc/qa-harness/tests/deno/` | none (waived) | `remediations/REM-003/low-level-design.md` | Fix designed only: `supabase/functions/_shared/mailParse.ts` lines 20-28 (`newReplyText`); consumer `supabase/functions/poll-mailbox/index.ts:65-69` |
| Unit validation | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` (Deno 2.9.7, `jsr:@std/assert@1`) in `adlc/qa-harness/tests/deno/` | not run (waived) | `adlc/qa-harness/` | Defect evidence remains the CR-001 harness result (backbone section 13) |
| Component validation | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` (Deno 2.9.7, `jsr:@std/assert@1`) in `adlc/qa-harness/tests/deno/` | not-applicable / not run | n/a | No change made |
| API / browser / data / security validation | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` (Deno 2.9.7, `jsr:@std/assert@1`) in `adlc/qa-harness/tests/deno/` | not run (waived) | `stages/test/defect-register.md` | In `adlc/qa-harness/tests/deno/mailParse_test.ts` remove `ignore: true` from the DEF-003 test; `npm run test:deno` — expect all mailParse tests to pass, including the existing positive cases (a reply with "Approved" above the quote stays an approval) |
| Defect disposition | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` (Deno 2.9.7, `jsr:@std/assert@1`) in `adlc/qa-harness/tests/deno/` | waived | `stages/test/defect-register.md` | Defect stays `accepted-risk` (open but accepted); Test owns closure |

## Changed Files

None. Planned files if reopened: `supabase/functions/_shared/mailParse.ts` lines 20-28 (`newReplyText`); consumer `supabase/functions/poll-mailbox/index.ts:65-69`.

## Retest Handoff

Retest is waived and not scheduled. If the client reopens DEF-003 and the fix reaches `fixed-pending-retest`, retest runs through `05.05 Execute Test Slice` with retestTestSlices: TS-03.

| Retest Test Slice | Scope | Evidence Expected | Owner |
|---|---|---|---|
| TS-03 | DEF-003: Empty RZR reply can be read as an approval | In `adlc/qa-harness/tests/deno/mailParse_test.ts` remove `ignore: true` from the DEF-003 test; `npm run test:deno` — expect all mailParse tests to pass, including the existing positive cases (a reply with "Approved" above the quote stays an approval) | qa-engineer |
