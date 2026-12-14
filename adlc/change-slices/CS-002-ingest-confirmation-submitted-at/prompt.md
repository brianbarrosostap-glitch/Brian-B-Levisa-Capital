# Prompt — CS-002-ingest-confirmation-submitted-at

## Purpose

Executable prompt for the change slice that delivers CR-004 (fix for DEF-009, remediation REM-009). The change has been applied in the working tree on 2026-12-14; this prompt is the reproducible instruction set and the scope contract for review.

## Inputs To Read

- `stages/change-control/change-slice-index.md` (row `CS-002-ingest-confirmation-submitted-at`)
- `stages/change-control/decisions/decision-checkpoint.md` (CR-004 approved, approved replay depth `slice-local`)
- `change-slices/CS-002-ingest-confirmation-submitted-at/low-level-design.md`
- `remediations/REM-009/low-level-design.md`
- `supabase/functions/ingest-confirmation/index.ts`
- `docs/levisa-adlc-run-backbone.md` section 15

## Selected Stack / Tool Family

- Backend: Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); static check `deno check --no-lock` with Deno 2.9.7.
- Retest: manual DEV HTTP check of the deployed function (TS-04-api-contract), owned by Test.

## Instructions

1. Change only `supabase/functions/ingest-confirmation/index.ts`. Do not edit any other portal file, config, migration, dependency or lockfile.
2. Add `ryder_submitted_at` to the invoice `.select(...)` list.
3. Replace `update.ryder_submitted_at = now` with `if (!inv.ryder_submitted_at) update.ryder_submitted_at = now` and add a one-line comment citing DEF-009.
4. Keep every other behaviour of the function unchanged (see the LLD "Component Design").
5. Run from the repo root: `git diff --stat` (expect 1 file, 3 insertions, 2 deletions) and `deno check --no-lock supabase/functions/ingest-confirmation/index.ts` (expect exit 0). Record outputs in `implementation-evidence.md`.
6. Do not deploy, do not send any request to Supabase, do not commit in this activity. Hand off deploy to the developer: DEV first via `deploy-functions.ps1`; PROD only with `-Target prod` after approval.
7. Set REM-009 to `fixed-pending-retest`; do not close DEF-009 (Test owns closure through 05.05 on TS-04-api-contract).

## Done When

- `git status --short` at the repo root shows ` M supabase/functions/ingest-confirmation/index.ts` and `?? adlc/` only.
- `deno check --no-lock` passes; evidence recorded with the Scope Guard and the Files And Artifacts Changed table.
- Validator passes: `node adlc/scripts/validate-activity-contract.mjs --activity 03.07 --change-slice CS-002-ingest-confirmation-submitted-at` (run from the repo root).
