# Remediation Evidence — REM-009

## Source Context

- Remediation ID: REM-009
- Record path pattern: `remediations/{remediationId}/` with {remediationId} = REM-009
- Defect IDs: DEF-009 (severity medium; register status `fixed-pending-retest`)
- Affected Implementation Slice: S13 (`slices/S13-legacy-ingest-api/`)
- Failed Test Slices: none (found by the S13 as-built LLD review GAP-S13-02, verified by the orchestrator); retest slice TS-04-api-contract
- Change request: CR-004 (approved by the user 2026-12-14); change slice `change-slices/CS-002-ingest-confirmation-submitted-at/`
- Defect Triage And Remediation Plan: `stages/test/defect-triage/remediation-plan.md` (decision `fix-existing-slice`, client-approved 2026-12-14)
- Remediation Index: `stages/develop/remediation-records/remediation-index.md` (status `fixed-pending-retest`)
- Defect Register: `stages/test/defect-register.md`
- Last updated: 2026-12-14T16:30:00+05:30
- Maintained by: `full-stack-feature-implementer`

## Remediation Status

- Status: `fixed-pending-retest`
- Basis: the approved 3-line change is present in the working tree and `deno check --no-lock` passes. Not committed, not deployed. Retest by Test through `05.05 Execute Test Slice` on TS-04-api-contract after the DEV deploy.
- Approval: user, 2026-12-14 ("okay you can fix this"), backbone section 15.
- Deployment: pending developer action — `deploy-functions.ps1` for ingest-confirmation to DEV first; PROD only with `-Target prod` after approval. Listed as a pending item in `stages/deploy/release-readiness.md`.
- Test owns closure; this record does not close DEF-009.

## Remediation Evidence

| Evidence Area | Selected Stack / Tool Family | Result | Evidence Path | Notes |
|---|---|---|---|---|
| Code changes | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant) | changed (working tree) | `supabase/functions/ingest-confirmation/index.ts` | Select now includes `ryder_submitted_at` (line 90); `if (!inv.ryder_submitted_at) update.ryder_submitted_at = now` (line 122) with comment line 121 |
| Static check | Deno 2.9.7 `deno check --no-lock` | pass (exit 0) | output below | Type check of the changed function |
| Unit validation | Deno `deno test` | not-applicable | n/a | Handler is an inline closure passed to `Deno.serve` at import; `deno test` cannot import it without refactoring portal code. Rationale recorded; not a waiver of the retest |
| Component validation | not-applicable | not-applicable | n/a | No UI surface (machine API) |
| API / data validation | manual DEV HTTP check (service-role caller) | pending (after DEV deploy) | `stages/test/defect-register.md` Retest Queue | TS-04-api-contract retest owned by Test |
| Security validation | code review | no change | n/a | Service-role guard untouched; DEF-007 remains a client-accepted risk |
| Defect disposition | not-applicable | fixed-pending-retest | `stages/test/defect-register.md` | Test owns closure |

Command output, run from the repo root `d:/projects/Brian B Levisa Capital` on 2026-12-14:

```text
$ git rev-parse --short HEAD
8f2818b
$ git status --short
 M supabase/functions/ingest-confirmation/index.ts
?? adlc/
$ git diff --stat
warning: in the working copy of 'supabase/functions/ingest-confirmation/index.ts', LF will be replaced by CRLF the next time Git touches it
 supabase/functions/ingest-confirmation/index.ts | 5 +++--
 1 file changed, 3 insertions(+), 2 deletions(-)
$ deno check --no-lock supabase/functions/ingest-confirmation/index.ts
Check supabase/functions/ingest-confirmation/index.ts
(exit code 0; deno 2.9.7)
```

Diff (from `git diff`):

```diff
@@ -87,7 +87,7 @@ Deno.serve(async (req) => {
-      .select('id, invoice_number, status')
+      .select('id, invoice_number, status, ryder_submitted_at')
@@ -118,7 +118,8 @@ Deno.serve(async (req) => {
-        update.ryder_submitted_at = now
+        // Keep the real submission time when it exists (DEF-009).
+        if (!inv.ryder_submitted_at) update.ryder_submitted_at = now
```

No request was sent to Supabase; nothing was deployed; no harness e2e or portal build was run for this record.

## Changed Files

| Path | Change | In Scope |
|---|---|---|
| `supabase/functions/ingest-confirmation/index.ts` | modified (+3 / -2) | yes (REM-009 fix boundary) |
| `adlc/remediations/REM-009/*`, `adlc/change-slices/CS-002-ingest-confirmation-submitted-at/*` and the ADLC registers listed in the run handoff | ADLC records | yes |

## Retest Handoff

Retest runs through `05.05 Execute Test Slice` with retestTestSlices: TS-04-api-contract, after the developer deploys ingest-confirmation to DEV.

| Retest Test Slice | Scope | Evidence Expected | Owner |
|---|---|---|---|
| TS-04-api-contract | DEF-009: `kind = ryder` confirmation must keep an existing `ryder_submitted_at` | Manual DEV check: POST a ryder confirmation (service-role key) for a DEV invoice that already has `ryder_submitted_at`; the value is unchanged while `ryder_confirmed_at`, status Acknowledged and `due_date` are set. Second case: invoice with empty `ryder_submitted_at` gets the confirmation time. Record request, response and before/after values | qa-engineer |
