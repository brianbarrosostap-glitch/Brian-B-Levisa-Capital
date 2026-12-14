# Remediation Record — REM-009 Low-Level Design

## Source Context

- Remediation ID: REM-009
- Defect IDs: DEF-009 (medium) — ingest-confirmation overwrote an existing `ryder_submitted_at` on a Ryder confirmation
- Affected Implementation Slice: S13 (`slices/S13-legacy-ingest-api/`)
- Failed Test Slices: none — found by the S13 as-built LLD review (GAP-S13-02), verified by the orchestrator; retest slice TS-04-api-contract
- Change request: CR-004 (approved by the user 2026-12-14: "okay you can fix this"); change slice `CS-002-ingest-confirmation-submitted-at`
- Defect Triage And Remediation Plan: `stages/test/defect-triage/remediation-plan.md` (decision `fix-existing-slice`, client-approved 2026-12-14)
- Remediation Index: `stages/develop/remediation-records/remediation-index.md`
- Defect Register: `stages/test/defect-register.md`
- Last updated: 2026-12-14T16:30:00+05:30
- Maintained by: `full-stack-feature-implementer`

Status: `fixed-pending-retest` — the change is made in the working tree (not committed, not deployed); Develop check `deno check --no-lock` passes; retest through `05.05 Execute Test Slice` on TS-04-api-contract after the DEV deploy. Test owns closure.

## Low-Level Remediation Design

| Area | Decision |
|---|---|
| Root cause | See "Root Cause Detail" |
| Fix boundary | Only `supabase/functions/ingest-confirmation/index.ts`: the invoice select (line 90) and the `ryder_submitted_at` assignment in the `kind = ryder` branch (lines 121-122). No other behaviour changes. |
| Files / components likely affected | `supabase/functions/ingest-confirmation/index.ts` (one file; its `deno.json` unchanged) |
| Data or migration impact | None. No schema change; existing rows are not rewritten. Rows already overwritten before the fix keep the confirmation time (no backfill in scope). |
| Security impact | None. The service-role guard (DEF-007, accepted risk) is untouched. |
| QA capability obligations | api-contract-validation (manual DEV check), data-quality-validation (days-out anchor kept); unit-validation not-applicable (handler inside `Deno.serve` at import) |
| Selected stack / tool family | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno check --no-lock`; manual DEV HTTP check with the service-role key |

## Root Cause Detail

For `kind = ryder` on a non-terminal invoice, ingest-confirmation sets `status = Acknowledged`, `ryder_confirmed_at`, `due_date = confirmation + 60 days` and `ryder_submitted_at`. The code comment said it stamps `ryder_submitted_at` "if it wasn't set", but the code assigned `update.ryder_submitted_at = now` unconditionally, and the select did not even read the current value. When the invoice had already been submitted to Ryder (the scheduler or `send-to-ryder` stamps `ryder_submitted_at`), the confirmation overwrote the real submission time, so Ryder days-out (`v_invoices.ryder_days_out`), overdue aging on the Dashboard and the Audit To-Do "Ryder — no confirmation" waiting time restarted at the confirmation date.

## Exact Fix Design

- Select the current value: `.select('id, invoice_number, status, ryder_submitted_at')`.
- Stamp only when empty, keeping the original comment intent:

```ts
// Keep the real submission time when it exists (DEF-009).
if (!inv.ryder_submitted_at) update.ryder_submitted_at = now
```

- `status`, `ryder_confirmed_at`, `ryder_conf_number`, `due_date`, the terminal-status skip, the audit row and the response body are unchanged.

## Validation Design

- Develop check: `deno check --no-lock supabase/functions/ingest-confirmation/index.ts` from the repo root (passes, see evidence).
- unit-validation: not-applicable — the handler is an inline closure passed to `Deno.serve` at module import, so `deno test` cannot import it without refactoring portal code; recorded with that rationale.
- Retest (Test-owned, TS-04-api-contract, manual on DEV after deploy): POST a `kind = ryder` confirmation with the service-role key for a DEV invoice that already has `ryder_submitted_at`; confirm the value is unchanged while `ryder_confirmed_at`, status Acknowledged and `due_date` are set. Repeat for an invoice with an empty `ryder_submitted_at` and confirm it is stamped with the confirmation time.

## Deployment Order

`deploy-functions.ps1` for `ingest-confirmation` to DEV `zwvjkhtehkpdjjrfyhhv` first (the script defaults to DEV); PROD `fhmdtbvpjqftwsbdihcu` only with `-Target prod` after the DEV retest and approval. The function keeps its own `deno.json`. Legacy endpoint used by n8n until the cutover (go-live step 8).

## Rollback

Revert the 3-line change (`git checkout -- supabase/functions/ingest-confirmation/index.ts` before commit, or revert the commit) and redeploy the previous build.

## Trace

- Requirements: REQ-033 (AC-033-2 confirmation stamping), NFR-007
- Flows: FLOW-011 (also feeds FLOW-005 days-out and FLOW-009 overdue aging)
- Screen mocks: not-applicable (machine API)
- Feature: F13
- Change control: CR-004, `CS-002-ingest-confirmation-submitted-at`
- Retest test slices: TS-04-api-contract
