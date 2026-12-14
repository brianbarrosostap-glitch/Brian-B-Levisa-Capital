# Remediation Prompt — REM-009

## Prompt Contract

| Item | Instruction |
|---|---|
| Scope | Fix only DEF-009 as designed in `remediations/REM-009/low-level-design.md`; file: `supabase/functions/ingest-confirmation/index.ts` (select at line 90; `ryder_submitted_at` assignment at lines 121-122) |
| Preserve | Preserve unrelated implemented behavior (status Acknowledged, `ryder_confirmed_at`, `ryder_conf_number`, `due_date` +60 days, terminal-status skip, audit row, response body, service-role guard; edge-function `deno.json` per function; DEV before PROD) |
| Defect status | Mark fixed-pending-retest only when Develop evidence supports the fix. |
| Closure owner | Test owns defect closure through 05.05 retest. |

## Execution Gate

Approved: the user approved this fix on 2026-12-14 ("okay you can fix this"), registered as CR-004 with change slice `CS-002-ingest-confirmation-submitted-at` (approved replay depth slice-local). The change has been applied in the working tree. Deploy is a separate developer action: DEV first; PROD only after the DEV retest and explicit approval.

## Prompt

You are `full-stack-feature-implementer` on the Levisa Capital portal (React 19 + Vite, Supabase Edge Functions on Deno, Supabase Postgres). Selected stack / tool family: Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno check --no-lock`; manual DEV HTTP check.

1. Read `remediations/REM-009/low-level-design.md` and `supabase/functions/ingest-confirmation/index.ts`.
2. Add `ryder_submitted_at` to the invoice select, and change the unconditional `update.ryder_submitted_at = now` to `if (!inv.ryder_submitted_at) update.ryder_submitted_at = now`. Do not widen scope.
3. Run `deno check --no-lock supabase/functions/ingest-confirmation/index.ts` from the repo root and `git diff --stat`; record output in `remediations/REM-009/remediation-evidence.md`.
4. Do not deploy in this activity. Hand the deploy to the developer: `deploy-functions.ps1` (DEV `zwvjkhtehkpdjjrfyhhv` first; PROD `fhmdtbvpjqftwsbdihcu` only with `-Target prod` after approval).
5. Set the remediation status to `fixed-pending-retest` and hand off to `05.05 Execute Test Slice` for TS-04-api-contract. Do not close the defect.
