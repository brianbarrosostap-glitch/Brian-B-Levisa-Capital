# Remediation Record — REM-005 Low-Level Design

## Source Context

- Remediation ID: REM-005
- Defect IDs: DEF-005 (low) — HTML entities decoded twice
- Affected Implementation Slice: S08 (`slices/S08-lifecycle-automation/`)
- Failed Test Slices: TS-03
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
| Fix boundary | Only `supabase/functions/_shared/mailParse.ts` lines 3-6 (`decodeEntities`); callers `htmlToText`, `viewerLink` (poll-mailbox); no other behaviour changes |
| Files / components likely affected | `supabase/functions/_shared/mailParse.ts` lines 3-6 (`decodeEntities`); callers `htmlToText`, `viewerLink` (poll-mailbox) |
| Data or migration impact | None. |
| Security impact | Neutral; slightly safer text handling. |
| QA capability obligations | unit-validation |
| Selected stack / tool family | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` in `adlc/qa-harness/tests/deno/` |

## Root Cause Detail

The replace chain decodes `&amp;` second (right after `&nbsp;`) and then decodes `&lt;`, `&gt;`, `&quot;`, `&#39;` and numeric entities. Text that literally contains an escaped entity (for example `&amp;lt;`, meaning the text "&lt;") is therefore decoded twice and becomes the less-than character. Impact is low: Docufree links and RZR replies rarely contain escaped entities, but a viewer URL with `&amp;amp;` would be corrupted.

## Exact Fix Design

- In `decodeEntities`, move `.replace(/&amp;/g, '&')` to the END of the chain (after the numeric-entity replacement). All other replacements keep their order.
- Redeploy `poll-mailbox` (DEV first). Can be bundled with REM-003 (same file) if both are reopened.

## Validation Design

Remove `ignore: true` from the DEF-005 test in `adlc/qa-harness/tests/deno/mailParse_test.ts`; `npm run test:deno` — DEF-005 and all existing decode/viewerLink tests pass.

## Deployment Order

Edge function: DEV then PROD via `deploy-functions.ps1`. Portal is live: nothing is deployed until the client reopens the risk and approves the change.

## Rollback

Revert the commit and redeploy.

## Trace

- Requirements: REQ-025
- Flows: FLOW-004, FLOW-005
- Screen mocks: not-applicable
- Feature: F08
- Retest test slices: TS-03
