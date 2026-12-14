# Remediation Record — REM-003 Low-Level Design

## Source Context

- Remediation ID: REM-003
- Defect IDs: DEF-003 (medium) — Empty RZR reply can be read as an approval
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
| Fix boundary | Only `supabase/functions/_shared/mailParse.ts` lines 20-28 (`newReplyText`); consumer `supabase/functions/poll-mailbox/index.ts:65-69`; no other behaviour changes |
| Files / components likely affected | `supabase/functions/_shared/mailParse.ts` lines 20-28 (`newReplyText`); consumer `supabase/functions/poll-mailbox/index.ts:65-69` |
| Data or migration impact | None. Prevents a wrong status transition; no schema change. |
| Security impact | Positive: closes an integrity gap where an empty or forwarded reply can trigger an advance payout. |
| QA capability obligations | unit-validation, data-quality-validation |
| Selected stack / tool family | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` (Deno 2.9.7, `jsr:@std/assert@1`) in `adlc/qa-harness/tests/deno/` |

## Root Cause Detail

`newReplyText` searches for quote markers (gmail_quote div, blockquote, divRplyFwdMsg, hr; then "On ... wrote:", "Original Message", "From:", a line starting with the quote character) and cuts only `if (i > 0)`. When the body STARTS with the quoted original (marker at index 0), nothing is cut, so the quoted payment-request text "reply with Approved or Accepted" is treated as RZR's own words. `isApproval()` then returns true and poll-mailbox moves the invoices to Advance Agreed; the scheduler pays out (Advance Paid) 12 hours later.

## Exact Fix Design

- In `supabase/functions/_shared/mailParse.ts` change both cut conditions from `if (i > 0)` to `if (i >= 0)` (line 22 for the HTML markers, line 27 for the text markers). A body that begins with a quote then yields empty new text, and `isApproval('')` is false.
- Do not change `isApproval`, `htmlToText` or the marker list. poll-mailbox keeps recording the message in `processed_emails` and marks it read as today; it simply does not change any invoice.
- Redeploy `poll-mailbox` (the only function importing `newReplyText`) with `deploy-functions.ps1` to DEV first.

## Validation Design

In `adlc/qa-harness/tests/deno/mailParse_test.ts` remove `ignore: true` from the DEF-003 test; `npm run test:deno` — expect all mailParse tests to pass, including the existing positive cases (a reply with "Approved" above the quote stays an approval). Manual DEV check: reply to a DEV "DEV Advance Approval for" email with an empty body; after the next poll-mailbox run the invoice stays Advance Confirmed.

## Deployment Order

Edge function: DEV `zwvjkhtehkpdjjrfyhhv` via `deploy-functions.ps1`, then PROD via `deploy-functions.ps1 -Target prod` after DEV check. Portal is live: nothing is deployed until the client reopens the risk and approves the change.

## Rollback

Redeploy the previous poll-mailbox build (revert commit).

## Trace

- Requirements: REQ-010, REQ-025
- Flows: FLOW-004
- Screen mocks: not-applicable
- Feature: F08
- Retest test slices: TS-03
