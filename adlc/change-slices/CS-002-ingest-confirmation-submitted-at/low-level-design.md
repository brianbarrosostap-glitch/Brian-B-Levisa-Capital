# Low-Level Design — CS-002-ingest-confirmation-submitted-at

## Source Context

- CR: CR-004 (approved by the user 2026-12-14: "okay you can fix this"; approved replay depth `slice-local`).
- Source row: `stages/change-control/change-slice-index.md` row `CS-002-ingest-confirmation-submitted-at`.
- Decisions: `stages/change-control/decisions/decision-checkpoint.md` (CR-004 approved).
- Defect and remediation: DEF-009 (`stages/test/defect-register.md`), REM-009 (`remediations/REM-009/low-level-design.md`, decision `fix-existing-slice`).
- Affected implementation slice: S13 (`slices/S13-legacy-ingest-api/`); requirement REQ-033 (AC-033-2); flow FLOW-011.
- Constraint: the portal is live. This slice changes exactly one portal file and deploys nothing; deploy is a separate developer action (DEV first).

## Selected Stack / Tool Family

| Layer | Portal Stack | Check Tool | Notes |
|---|---|---|---|
| Backend legacy ingest API | Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant) | `deno check --no-lock` (Deno 2.9.7) | Function keeps its own `deno.json` |
| API contract retest (TS-04-api-contract) | Deployed DEV function `ingest-confirmation` | manual HTTP POST with the service-role key | Test-owned; after DEV deploy |
| Unit validation | `deno test` | not-applicable | Handler is an inline closure passed to `Deno.serve` at import |

## Component Design

| Component | Path | Change |
|---|---|---|
| Invoice lookup | `supabase/functions/ingest-confirmation/index.ts` line 90 | Select list adds `ryder_submitted_at` |
| Ryder confirmation branch | `supabase/functions/ingest-confirmation/index.ts` lines 121-122 | `ryder_submitted_at` is set to the confirmation time only when it is empty; comment cites DEF-009 |

Unchanged: status move to Acknowledged for non-terminal invoices, `ryder_confirmed_at`, `ryder_conf_number`, `due_date` = confirmation + 60 days, terminal-status skip, `kind = customer` branch, audit row, response body, the `isServiceRole` guard (DEF-007, accepted risk).

## Behaviour Before And After

| Case | Before | After |
|---|---|---|
| `kind = ryder`, non-terminal invoice, `ryder_submitted_at` already set | overwritten with the confirmation time | kept |
| `kind = ryder`, non-terminal invoice, `ryder_submitted_at` empty | set to the confirmation time | set to the confirmation time (unchanged) |
| `kind = ryder`, terminal invoice (Paid, Void, Cancelled) | no status or submission change | unchanged |
| `kind = customer` | stamps customer confirmation only | unchanged |

## Deployment Design

- `deploy-functions.ps1` (defaults to DEV `zwvjkhtehkpdjjrfyhhv`) for `ingest-confirmation`; then TS-04-api-contract retest on DEV.
- PROD `fhmdtbvpjqftwsbdihcu` only with `-Target prod` after the DEV retest and explicit approval. The function is the legacy n8n endpoint until the cutover (go-live step 8).
- Rollback: revert the 3-line change and redeploy.

## Out Of Scope

- Backfilling invoices whose `ryder_submitted_at` was overwritten before the fix.
- GAP-S13-01 (any non-terminal status moves to Acknowledged), DEF-007 (guard), any other function, migration or UI file.
