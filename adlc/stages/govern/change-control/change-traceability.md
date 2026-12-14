# Change Traceability

## Source Context

- Register: `stages/change-control/change-register.md`.
- Impact analysis: `stages/change-control/impact-analysis/change-impact-analysis.md`.
- Decision checkpoint: `stages/change-control/decisions/decision-checkpoint.md`.
- Change slice plan and index: `stages/change-control/change-slice-plan.md`, `stages/change-control/change-slice-index.md`.
- Change slice evidence: `change-slices/CS-001-automated-quality-gate/implementation-evidence.md`; `change-slices/CS-002-ingest-confirmation-submitted-at/implementation-evidence.md` (CR-004).
- Change validation: `stages/test/change-validation/change-validation-rollup.md`.
- Build gate: `stages/build/build-quality-gate.md`. Release view: `stages/deploy/release-readiness.md` (REL-B, RG-06).
- Backbone: `docs/levisa-adlc-run-backbone.md` sections 7, 8, 9, 13, 14.
- Evidence classes kept distinct: first-build evidence (Develop records for S00 to S13, brownfield as-built), remediation evidence (REM-009 executed for DEF-009, `fixed-pending-retest`; REM-001 to REM-008 waived), change-control evidence (CR-001 and CR-004, below).
- Last updated: 2026-12-14T16:30:00+05:30 (CR-004 rows added).
- Owner: governance-agent. Date: 2026-12-14 (+05:30).

## What Changed

| CR ID | Change Slice | Changed Artifact | Change Type | Selected Stack / Tool Family | Source Trace |
|---|---|---|---|---|---|
| CR-001 | `CS-001-automated-quality-gate` | `adlc/qa-harness/package.json`, `package-lock.json`, `.npmrc`, `.gitignore`, `vitest.config.js`, `README.md` | added | npm project; Vitest 5.1.2; playwright-core 1.62.1; axe-core 4.14.1 | CR-001; QA-DEC-003 to QA-DEC-008 |
| CR-001 | `CS-001-automated-quality-gate` | `adlc/qa-harness/tests/setup.js`, `tests/unit/` (8 files), `tests/component/` (2 files) | added | Vitest + jsdom + Testing Library for React 19 + Vite 8 JS | TS-01, TS-02 |
| CR-001 | `CS-001-automated-quality-gate` | `adlc/qa-harness/tests/deno/` (6 test files + `deno.json`) | added | Deno 2.9.7 `deno test` for Supabase Edge Functions (Deno TypeScript) | TS-03, TS-04 |
| CR-001 | `CS-001-automated-quality-gate` | `adlc/qa-harness/tests/e2e/smoke.mjs` (+ git-ignored artifacts) | added | playwright-core + local Chromium 1234 + axe-core | TS-05, TS-06, TS-07 |
| CR-001 | `CS-001-automated-quality-gate` | Portal files (`src/`, `supabase/`, root config) | none | not-applicable | Scope guard at CR-001 time: `git diff --stat` empty, `git status --short` = `?? adlc/`. The later portal diff contains only the CR-004 change below; CR-001 itself changed no portal file |
| CR-002 | none | none | not-applicable (rejected — accepted risk) | not-applicable | Decision checkpoint, client decision 2026-12-14 |
| CR-003 | none | none | not-applicable (rejected — accepted risk) | not-applicable | Decision checkpoint, client decision 2026-12-14 |
| CR-004 | `CS-002-ingest-confirmation-submitted-at` | `supabase/functions/ingest-confirmation/index.ts` (+3 / -2): select adds `ryder_submitted_at`; set only when empty | modified (working tree; not committed, not deployed) | Supabase Edge Functions Deno TypeScript (backend-node-typescript, Deno variant); `deno check` | CR-004; DEF-009; REM-009; S13 GAP-S13-02 |

## Why

| CR ID | Business Rationale | Decision | Replay Depth | Accepted Risk |
|---|---|---|---|---|
| CR-001 | The live portal had no test runner and no CI; later changes need a repeatable gate. User confirmed "no portal code change", hence the isolated harness. | accepted (user-confirmed) | test-replay | none for the change; HARNESS-OBS-01 follow-up |
| CR-002 | Fix confirmed anon read exposure (DEF-006) and unsigned token acceptance (DEF-007) | rejected — accepted risk (client, 2026-12-14: "ignore these known risks, we can avoid it") | not-applicable | DEF-006, DEF-007; owner client |
| CR-003 | Fix functional and accessibility defects DEF-001 to DEF-005 and advisory DEF-008 | rejected — accepted risk (same client decision) | not-applicable | DEF-001 to DEF-005, DEF-008; owner client |
| CR-004 | A Ryder confirmation overwrote the real Ryder submission time, so days-out, overdue aging and the no-confirmation to-do restarted at the confirmation date | approved (user, 2026-12-14: "okay you can fix this") | slice-local | none for the change; already-overwritten rows not backfilled |

## What It Touched

| CR ID | Requirement/Flow | Mock/UI Contract | Implementation Slice | Test Slice | Selected Stack / Tool Family | Govern Surface |
|---|---|---|---|---|---|---|
| CR-001 | REQ-001, REQ-002, REQ-003, REQ-004 to REQ-007, REQ-010, REQ-011, REQ-013, REQ-018, REQ-020, REQ-024, REQ-025, REQ-027, REQ-033; NFR-001, NFR-003, NFR-004; FLOW-001, FLOW-002, FLOW-004, FLOW-005, FLOW-006 (all read-only validation) | SM-001 (screenshots for TS-07) | S00, S01, S02, S03, S04, S05, S06, S08, S09, S13 imported read-only; none modified | TS-01 to TS-08 | Vitest / Deno / playwright-core + axe-core | Release gate RG-06 in `stages/deploy/release-readiness.md`; build gate in `stages/build/build-quality-gate.md` |
| CR-002 | NFR-001, NFR-008, REQ-030, REQ-033; FLOW-008, FLOW-009, FLOW-011 | not-applicable (no UI) | S00, S10, S13 (unchanged) | TS-04 (retest path only) | not-applicable | Accepted-risk register entry; `stages/design/architecture-hld/security-strategy.md` RISK-01, RISK-02 |
| CR-003 | REQ-001, REQ-010, REQ-011, REQ-018, REQ-025; FLOW-001, FLOW-003, FLOW-004, FLOW-009 | SM-001, SM-002, SM-009, SM-010 (unchanged) | S00, S01, S03, S05, S08 (unchanged) | TS-01, TS-03, TS-06, TS-08 (retest path only) | not-applicable | Accepted-risk register entry |
| CR-004 | REQ-033 (AC-033-2), NFR-007; FLOW-011 (consumers FLOW-005, FLOW-009) | not-applicable (no UI) | S13 (changed: ingest-confirmation) | TS-04-api-contract (retest pending) | Supabase Edge Functions Deno TypeScript; `deno check`; manual DEV HTTP check | Pending deployment item in `stages/deploy/release-readiness.md`; DEF-009 in `stages/test/defect-register.md` |

## How It Was Validated

| CR ID | Change Slice | Selected Stack / Tool Family | Direct Validation Evidence | Impacted Regression Evidence | Defects/Waivers/Retests |
|---|---|---|---|---|---|
| CR-001 | `CS-001-automated-quality-gate` | Vitest 5.1.2; Deno 2.9.7; playwright-core 1.62.1 + axe-core 4.14.1 | `npm test`: 145 passed, 2 expected fail; `npm run test:deno`: 53 passed, 0 failed, 2 ignored; e2e (backbone section 13): smoke 10 passed, 1 failed on DEF-004; `axe-report.json`; screenshots (TS-07: SM-001 passed with V-01 to V-05; SM-002 to SM-011 deferred) | `git status --short` = `?? adlc/`; `git diff --stat` empty; root build passes; root lint 84 errors (baseline, no new errors) | Expected failures DEF-001 to DEF-005 are client-accepted risk; REM-001 to REM-008 waived; retests not scheduled; HARNESS-OBS-01 open; TS-07 pending |
| CR-002 | none | not-applicable | not-applicable (rejected) | not-applicable | DEF-006, DEF-007 accepted-risk; REM-006, REM-007 waived |
| CR-003 | none | not-applicable | not-applicable (rejected) | not-applicable | DEF-001 to DEF-005, DEF-008 accepted-risk; REM-001 to REM-005, REM-008 waived |
| CR-004 | `CS-002-ingest-confirmation-submitted-at` | Deno 2.9.7 `deno check`; manual DEV HTTP check | `deno check --no-lock` exit 0; TS-04-api-contract DEV retest pending (after deploy) | `git diff --stat`: only `supabase/functions/ingest-confirmation/index.ts` (1 file, 3 insertions, 2 deletions) | DEF-009 `fixed-pending-retest`; REM-009; unit-validation not-applicable (Deno.serve at import) |

## What Risk Remains

| CR ID | Selected Stack / Tool Family | Residual Risk | Waiver | Blocker | Follow-up |
|---|---|---|---|---|---|
| CR-001 | playwright-core smoke | HARNESS-OBS-01: e2e smoke allows GET requests to `*.supabase.co` and builds from root `.env`, which targets PROD (RISK-ENV-01) | none | none for release; blocks re-running e2e under a no-Supabase-request rule | Owner full-stack-feature-implementer: abort all Supabase requests in `smoke.mjs` or use DEV `.env` |
| CR-001 | `npm run quality` | Gate exits non-zero on DEF-004 against the current portal | Accepted-risk exception recorded in `stages/build/build-quality-gate.md` | none (client decision) | Fix DEF-004 if the client reopens it; otherwise run the gate with the recorded exception |
| CR-001 | Vitest / Deno | No CI; gate is manual; QA-DEC-003 version drift (Vitest 3 named, 5.1.2 pinned) | none | none | Adopt CI when the client approves; update QA-DEC-003 text |
| CR-001 | manual | TS-07: SM-001 login parity passed at close-reference level (deviations V-01 to V-05); SM-002 to SM-011 deferred (need DEV credentials) | none | none | qa-architect reviews SM-002 to SM-011 on DEV when credentials are available |
| CR-002 | not-applicable | Client-accepted risk (critical): anon key can read `v_invoices` (361 rows), `v_cheques` (211), `v_audit_logs` (5631) on PROD; write-through untested. Client-accepted risk (high): forged unsigned token accepted by ingest-* | Accepted risk, owner client (Brian Barroso), decision 2026-12-14; REM-006, REM-007 waived | Not a release blocker by client decision | Resolution trigger: client reopens the risk; natural review at n8n cutover (go-live step 8) |
| CR-003 | not-applicable | Client-accepted risk: DEF-003 empty reply can approve an advance (then Advance Paid after 12h); DEF-004 accessibility critical; DEF-001, DEF-002, DEF-005 low or medium; DEF-008 high advisory in unused react-router | Accepted risk, owner client, decision 2026-12-14; REM-001 to REM-005, REM-008 waived | Not a release blocker by client decision | Resolution trigger: client reopens the risk; expected-failure tests remain the retest path |
| CR-004 | Supabase Edge Functions Deno TypeScript | Change not yet deployed; DEF-009 retest pending; rows overwritten before the fix keep the confirmation time | none | none (pending deployment item, not a blocker) | Developer deploys ingest-confirmation to DEV; qa-engineer retests TS-04-api-contract via 05.05; PROD with `-Target prod` after approval |

## Release Impact

| CR ID | Release Impact | Readiness | Required Govern Action |
|---|---|---|---|
| CR-001 | No runtime release impact; adds RG-06 gate for later merges to `main` | govern-ready with residuals (HARNESS-OBS-01, TS-07 authenticated mocks deferred, gate exception for DEF-004, no CI) | Keep CR-001 open at `govern-ready` until the deferred TS-07 mocks and HARNESS-OBS-01 follow-up are recorded; do not mark closed by assertion |
| CR-002 | No change released; risk remains live | rejected — accepted risk | Keep in the accepted-risk register with owner and reopen trigger; re-confirm at next release review |
| CR-003 | No change released; risk remains live | rejected — accepted risk | Same as CR-002 |
| CR-004 | ingest-confirmation behaviour change once deployed (legacy n8n endpoint until cutover) | implemented-pending-deploy | Keep CR-004 open until deploy and TS-04-api-contract retest evidence are recorded; do not mark closed by assertion |

## Govern Handoff

- `stages/deploy/release-readiness.md` lists the CR-004 / DEF-009 ingest-confirmation deploy as a pending deployment item, and should list CR-002 and CR-003 items as client-accepted risks (not release blockers) and RG-06 with the DEF-004 exception.
- Govern traceability consolidation (09.01) should cite this file for change-control evidence and keep it separate from first-build and remediation evidence.
