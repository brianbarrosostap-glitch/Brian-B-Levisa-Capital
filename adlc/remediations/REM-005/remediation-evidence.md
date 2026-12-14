# Remediation Evidence — REM-005

## Source Context

- Remediation ID: REM-005
- Record path pattern: `remediations/{remediationId}/` with {remediationId} = REM-005
- Defect IDs: DEF-005 (severity low; register status `accepted-risk`)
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
| Code changes | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` in `adlc/qa-harness/tests/deno/` | none (waived) | `remediations/REM-005/low-level-design.md` | Fix designed only: `supabase/functions/_shared/mailParse.ts` lines 3-6 (`decodeEntities`); callers `htmlToText`, `viewerLink` (poll-mailbox) |
| Unit validation | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` in `adlc/qa-harness/tests/deno/` | not run (waived) | `adlc/qa-harness/` | Defect evidence remains the CR-001 harness result (backbone section 13) |
| Component validation | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` in `adlc/qa-harness/tests/deno/` | not-applicable / not run | n/a | No change made |
| API / browser / data / security validation | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` in `adlc/qa-harness/tests/deno/` | not run (waived) | `stages/test/defect-register.md` | Remove `ignore: true` from the DEF-005 test in `adlc/qa-harness/tests/deno/mailParse_test.ts`; `npm run test:deno` — DEF-005 and all existing decode/viewerLink tests pass. |
| Defect disposition | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` in `adlc/qa-harness/tests/deno/` | waived | `stages/test/defect-register.md` | Defect stays `accepted-risk` (open but accepted); Test owns closure |

## Changed Files

None. Planned files if reopened: `supabase/functions/_shared/mailParse.ts` lines 3-6 (`decodeEntities`); callers `htmlToText`, `viewerLink` (poll-mailbox).

## Retest Handoff

Retest is waived and not scheduled. If the client reopens DEF-005 and the fix reaches `fixed-pending-retest`, retest runs through `05.05 Execute Test Slice` with retestTestSlices: TS-03.

| Retest Test Slice | Scope | Evidence Expected | Owner |
|---|---|---|---|
| TS-03 | DEF-005: HTML entities decoded twice | Remove `ignore: true` from the DEF-005 test in `adlc/qa-harness/tests/deno/mailParse_test.ts`; `npm run test:deno` — DEF-005 and all existing decode/viewerLink tests pass. | qa-engineer |
