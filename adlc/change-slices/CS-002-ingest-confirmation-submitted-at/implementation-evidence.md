# Change Slice Implementation Evidence

## Source Context

- CR: CR-004 — keep an existing `ryder_submitted_at` on a Ryder confirmation in ingest-confirmation (approved by the user 2026-12-14: "okay you can fix this"; approved replay depth `slice-local`).
- Change slice: `CS-002-ingest-confirmation-submitted-at` (row in `stages/change-control/change-slice-index.md`).
- Defect and remediation: DEF-009 (medium) in `stages/test/defect-register.md`; REM-009 in `remediations/REM-009/remediation-evidence.md` (status `fixed-pending-retest`).
- Design and prompt: `change-slices/CS-002-ingest-confirmation-submitted-at/low-level-design.md`, `prompt.md`.
- Backbone: `docs/levisa-adlc-run-backbone.md` section 15.
- Evidence captured: 2026-12-14 (+05:30) by full-stack-feature-implementer, from repo root `d:/projects/Brian B Levisa Capital`.

## Change Slice Summary

| Field | Value |
|---|---|
| Selected Stack / Tool Family | Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); static check `deno check --no-lock` with Deno 2.9.7; retest by manual DEV HTTP check (TS-04-api-contract) |
| Stack/tool substitution or blocker | No unit test: the handler is an inline closure passed to `Deno.serve` at import, so `deno test` cannot import it without refactoring portal code (unit-validation not-applicable for this change). Deploy and retest pending (developer, then Test). |
| Status | implemented-pending-deploy |

## Scope Guard

Rule: only `supabase/functions/ingest-confirmation/index.ts` may change in the portal; ADLC records may change under `adlc/`. Nothing is deployed, committed or sent to Supabase.

Commands run from the repo root on 2026-12-14:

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
```

- The only tracked portal file modified is the CR-004 file; `?? adlc/` is the untracked ADLC workbench.
- The git warning is a line-ending notice only; the file content change is the 3 insertions and 2 deletions below.

Result: Scope Guard satisfied.

## Files And Artifacts Changed

| Path | Change Type | In Scope? | Source Trace |
|---|---|---|---|
| `supabase/functions/ingest-confirmation/index.ts` | modified (+3 / -2): select adds `ryder_submitted_at` (line 90); `ryder_submitted_at` set only when empty (lines 121-122) | yes | CR-004; DEF-009; REM-009; S13 GAP-S13-02; REQ-033 AC-033-2; FLOW-011 |
| `adlc/change-slices/CS-002-ingest-confirmation-submitted-at/*` | added (ADLC records) | yes | 03.07 activity outputs |
| `adlc/remediations/REM-009/*` | added (ADLC records) | yes | 03.05 activity outputs |
| `adlc/stages/**` registers (defect register, remediation plan and index, change register, impact, decision, slice plan and index, change validation, Govern change traceability, release readiness) and `adlc/slices/S13-legacy-ingest-api/*` | updated (ADLC records) | yes | CR-004 / DEF-009 record reconciliation |
| any other file outside `adlc/` | none | no (out of scope) | Scope Guard: `git diff --stat` lists only the CR-004 file |

## Validation Evidence

| Capability | Selected Stack / Tool Family | Evidence Ref | Disposition | Notes |
|---|---|---|---|---|
| build/static gate | Deno 2.9.7 `deno check --no-lock` | `deno check --no-lock supabase/functions/ingest-confirmation/index.ts` printed "Check supabase/functions/ingest-confirmation/index.ts", exit 0 | satisfied | Type check of the changed function |
| scope guard | git | Scope Guard section above | satisfied | Only the CR-004 file in the portal diff |
| unit-validation | Deno `deno test` | none | not-applicable | Handler inside `Deno.serve` at import; testing it would require a portal refactor outside CR-004 |
| component-validation | not-applicable | none | not-applicable | No UI surface |
| api-contract-validation, TS-04-api-contract | manual DEV HTTP POST (service-role caller) to the deployed `ingest-confirmation` | not yet run | pending (blocked on DEV deploy) | Case 1: invoice with existing `ryder_submitted_at` keeps it; case 2: empty value is stamped; status Acknowledged, `ryder_confirmed_at`, `due_date` as before |
| data-quality-validation | manual DEV check of days-out | not yet run | pending | `v_invoices.ryder_days_out` for case 1 still counts from the original submission |
| browser-e2e, accessibility, visual-parity | not-applicable | none | not-applicable | Machine API; no screen |
| regression of other harness suites | Vitest / Deno harness | not re-run | not-applicable | No harness test imports `ingest-confirmation`; no shared module changed |

Diff:

```diff
@@ -87,7 +87,7 @@ Deno.serve(async (req) => {
-      .select('id, invoice_number, status')
+      .select('id, invoice_number, status, ryder_submitted_at')
@@ -118,7 +118,8 @@ Deno.serve(async (req) => {
-        update.ryder_submitted_at = now
+        // Keep the real submission time when it exists (DEF-009).
+        if (!inv.ryder_submitted_at) update.ryder_submitted_at = now
```

## QA And Security Disposition

| Obligation | Selected Stack / Tool Family | Status | Evidence Or Rationale |
|---|---|---|---|
| Change limited to the approved file | git | satisfied | Scope Guard |
| Type safety of the changed function | `deno check --no-lock` | satisfied | exit 0 |
| Behaviour retest on DEV | manual HTTP check (TS-04-api-contract) | pending | Owner qa-engineer after the developer deploys to DEV |
| No deploy, no Supabase request, no commit in this activity | process | satisfied | Deploy is a pending item in `stages/deploy/release-readiness.md` |
| Auth guard unchanged | code review | satisfied | `isServiceRole` untouched; DEF-007 remains a client-accepted risk |
| No secrets in records | review | satisfied | No keys or tokens in the records |
| Data backfill of already-overwritten rows | not-applicable | out of scope | Recorded as a residual in the LLD |

## Defects Waivers Blockers Retests

| Item | Status | Owner | Next Action |
|---|---|---|---|
| DEF-009 | fixed-pending-retest | qa-engineer (retest); developer (deploy) | Deploy ingest-confirmation to DEV, run TS-04-api-contract via 05.05, then PROD with `-Target prod` after approval |
| unit-validation for the handler | not-applicable | qa-architect | Re-evaluate only if the function is refactored to export its handler |

## Handoff

- 05.08 qa-architect: direct validation (TS-04-api-contract DEV check) pending; impacted regression is the scope guard (only the CR-004 file in the diff).
- 09.02 governance-agent: record CR-004 as change-control evidence, status implemented-pending-deploy, distinct from first-build and remediation evidence.
