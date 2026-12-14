# Implementation Evidence

Slice name: Legacy ingest API
Delivery surface: backend
Owner: full-stack-feature-implementer
Tranche: P5 (Guide and legacy)

## Slice Context

- Slice ID: `S13` (key `S13-legacy-ingest-api`, feature F13)
- Prompt: `slices/S13-legacy-ingest-api/prompt.md`
- Implementer: `full-stack-feature-implementer`
- Agent run record: `slices/S13-legacy-ingest-api/agent-run-record/2026-12-14T16-12-30+05-30/` (batch record `stages/develop/implement-slice/agent-run-record/2026-12-14T16-12-30+05-30/`)
- Status: `implemented` (brownfield: existing code at HEAD `8f2818b`; not reconciled to verified — several capability rows are blocked)

## Change Summary

- Brownfield reconciliation only: no portal file was created or modified (`git status --short` shows only `?? adlc/`).
- Update 2026-12-14T16:30:00+05:30: the user-approved CR-004 (DEF-009) later modified `supabase/functions/ingest-confirmation/index.ts` (+3 / -2) through change slice `CS-002-ingest-confirmation-submitted-at` and REM-009; status fixed-pending-retest, not committed, not deployed.
- Wrote the as-built LLD, governed prompt and this evidence from the real code at HEAD `8f2818b`.
- Re-ran the CR-001 harness suites (read-only) and a read-only ESLint pass on the slice files to collect slice-level evidence.

## Delivered Slice Outcome

- Approved prompt outcome: Until the n8n cutover completes, the legacy n8n workflows can still record invoices, cheques and confirmations through service-role machine endpoints with the same persisted outcome as the portal path; admin legacy helpers (match-confirmation, approve-batch) and the one-time Drive → Storage import stay available.
- Delivered behavior: as described in `slices/S13-legacy-ingest-api/low-level-design.md` Design Detail (implemented in the files below).
- Scope boundaries honored: yes — writes only under `adlc/`.
- Deviations: GAP-S13-01; DEF-009 (was GAP-S13-02, fixed-pending-retest via REM-009 / CR-004, not deployed)
- Unresolved source gaps: none for planning — the implementation plan (`stages/develop/implementation-plan/implementation-plan.md`) and prompt index (`stages/develop/prompt-library/prompt-index.md`) exist (earlier note that they were absent refreshed 2026-12-14); no mock mapped

## Requirement And Flow Trace

| Requirement | Flow | Acceptance Criteria | Implemented In | Evidence |
|---|---|---|---|---|
| REQ-033 | FLOW-011, FLOW-011A | AC-033-1, AC-033-2, AC-033-3 | `supabase/functions/ingest-invoice/index.ts`, `supabase/functions/ingest-check/index.ts`, `supabase/functions/ingest-confirmation/index.ts` | LLD + capability evidence below |

NFR trace: NFR-008, NFR-007, NFR-001.

## Delta Implementation Evidence

| Delta ID | Target Change Status | Current Behavior Preservation Status | Evidence | Deviations Or Notes |
|---|---|---|---|---|
| DELTA-S13-01 (CR-004, DEF-009) | implemented in working tree; deploy pending | preserved except the approved change | `remediations/REM-009/remediation-evidence.md`; `change-slices/CS-002-ingest-confirmation-submitted-at/implementation-evidence.md` | `ingest-confirmation` keeps an existing `ryder_submitted_at`; fixed-pending-retest (TS-04-api-contract on DEV after deploy) |
| DELTA-S13-00 (baseline) | not-applicable | preserved | `git status --short` = `?? adlc/`; HEAD `8f2818b` | Baseline as-built; legacy surface frozen and scheduled for retirement after cutover (SOL-OPEN-002, TBD-08). No target change approved. |

Delta summary:

- Approved deltas implemented: DELTA-S13-01 (CR-004 / DEF-009) — change made in the working tree, not committed, not deployed; status fixed-pending-retest
- Approved deltas deferred: none
- Approved deltas blocked: none
- Preservation rules honored: yes — portal byte-identical to HEAD
- Current-state evidence that differed from actual code: GAP-S13-01 (as-built vs AC-033-2); DEF-009 (was GAP-S13-02; fixed-pending-retest via REM-009)
- Unauthorized or accidental behavior changes found: none

## Files Changed

No portal file changed in the 03.03 run. Later in the same day the user approved CR-004 (DEF-009), which changes `supabase/functions/ingest-confirmation/index.ts` (+3 / -2; working tree only, not deployed; see `remediations/REM-009/remediation-evidence.md`). Implementation = existing code at HEAD `8f2818b` plus that change:

| File | Purpose |
|---|---|
| `supabase/functions/ingest-invoice/index.ts` | Service-role upsert of an invoice by `invoice_number` with Drive handle, PO, client resolution; needs_attention / audit rows |
| `supabase/functions/ingest-check/index.ts` | Service-role cheque insert, match by invoice number, `cheque_invoices`, non-terminal matched invoices → Paid, unmatched / unreadable → cheque-only needs_attention |
| `supabase/functions/ingest-confirmation/index.ts` | Service-role customer / Ryder confirmation by invoice number |
| `supabase/functions/match-confirmation/index.ts` | Admin: link conf # or cheque # to an invoice from a needs_attention row, advance status, resolve the row |
| `supabase/functions/approve-batch/index.ts` | Admin: approve / exclude invoices of a batch (keeps Advance Confirmed), customer notification; still called by Master.jsx legacy batch modal |
| `supabase/functions/import-drive-files/index.ts` | Internal or admin: one-time Drive → Storage copy in batches, returns `{ imported, failed, remaining }` |
| `supabase/functions/*/deno.json + deno.lock` | Per-function import map (`@supabase/supabase-js` → `npm:@supabase/supabase-js@2`) so each bundles on deploy |
| `supabase/config.toml` | `verify_jwt = false` for ingest-invoice, ingest-check, ingest-confirmation, import-drive-files; `true` for match-confirmation, approve-batch |

ADLC artifacts written in this run: `slices/S13-legacy-ingest-api/low-level-design.md`, `prompt.md`, `implementation-evidence.md`, `latest-run.md`, `agent-run-record/2026-12-14T16-12-30+05-30/` triplet.

## Verification Performed

| Command Or Check | Result | Evidence |
|---|---|---|
| `npx vitest run` in `adlc/qa-harness` (2026-12-14T14:56+05:30) | pass — Test Files 10 passed; Tests 145 passed, 2 expected fail (DEF-001, DEF-002) | run worklog `agent-run-record/2026-12-14T16-12-30+05-30/full-stack-feature-implementer-worklog.md` |
| `npm run test:deno` in `adlc/qa-harness` (same session) | pass — 53 passed, 0 failed, 2 ignored (DEF-003, DEF-005) | run worklog |
| `npx eslint` on slice files (read-only) | not-applicable — not-applicable (Deno functions are outside the portal ESLint scope) | run worklog |
| root `npm run build` | not-applicable | backbone section 13 |
| `git status --short` | pass — only `?? adlc/` | run worklog |
| Code review of slice files against LLD | pass — behaviour documented as built | this file + LLD |

## Project Tool Capability Evidence

Selected Stack / Tool Family: frontend React 19 + Vite 8 (tests: Vitest 5.1.2 + jsdom 31.3.0, @testing-library/react 16.3.3); backend Supabase Edge Functions on Deno TypeScript (tests: deno test 2.9.7 with jsr:@std/assert@1); datastore PostgreSQL (no database test tool selected this cycle); browser playwright-core 1.62.1 + axe-core 4.14.1 (login smoke only). This slice: backend.

Capability dispositions (one line each):

- unit-validation: blocked — the ingest guard (`isServiceRole`) and handlers are module-private in files that call Deno.serve on import, so `deno test` cannot import them without changing portal code (portal is live, CR-001 forbids edits); owner qa-architect with client approval; downstream impact: DEF-007 evidenced by code review only. The shared guard used by import-drive-files is covered by `adlc/qa-harness/tests/deno/auth_test.ts` (7 passed)
- component-validation: not-applicable — no UI surface in this slice (machine API; Master.jsx batch modal belongs to S04)
- api-contract-validation: blocked — guard-level contract test not possible without exporting the guard (portal change); live probe on DEV with anon vs service-role key is manual and was not executed in this run (needs the service-role key, operator-held); DEF-007 confirmed by code review
- browser-e2e-validation: not-applicable — machine API with no browser surface
- accessibility-validation: not-applicable — no UI
- visual-parity-validation: not-applicable — no UI
- security-validation: fail — DEF-007 (high) unsigned service_role JWT accepted; open — accepted risk (client decision 2026-12-14)
- performance-validation: waived — QA strategy waiver (one customer, low volume)

| Capability | Tool Used | Selected Stack / Tool Family | Command / Check | Test Data Used | Evidence Path | Result | Requirement / Flow / Mock Trace | Failure / Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| unit-validation | deno test (not applicable to the guard without a code change) | Deno TypeScript (backend) | npm test; npm run test:deno (in adlc/qa-harness) | synthetic fixtures in the test files | adlc/qa-harness/tests/deno/auth_test.ts | blocked | REQ-033; FLOW-011; none | blocker: guard not importable without a portal change |
| component-validation | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | REQ-033; FLOW-011; none | no UI |
| api-contract-validation | deno test (guard level) | Deno TypeScript (backend) | npm run test:deno | env stubs | adlc/qa-harness/tests/deno/auth_test.ts | blocked | REQ-033; FLOW-011; none | DEF-007 (accepted risk); guard not importable |
| browser-e2e-validation | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | REQ-033; FLOW-011; none | machine API, no browser surface |
| accessibility-validation | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | REQ-033; FLOW-011; none | no UI |
| visual-parity-validation | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | REQ-033; FLOW-011; none | no screen mock mapped to this feature (backbone section 6) |
| security-validation | code review + guard tests + npm audit | security | review of role guards; npm audit --omit=dev (orchestrator run) | n/a | backbone section 13/14 | fail (finding DEF-007, accepted risk) | REQ-033; FLOW-011; none | none beyond the finding |
| security-static-analysis | not selected this cycle | security | n/a | n/a | n/a | blocked | REQ-033; FLOW-011; none | tool not selected (QA strategy; owner qa-architect; trigger: hosted CI adoption) |
| data-quality-validation | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | REQ-033; FLOW-011; none | slice has no extraction / validator logic |
| performance-validation | not-applicable | performance | n/a | n/a | n/a | waived | REQ-033; FLOW-011; none | waived by QA strategy: one customer, low volume |
| build/static gate | vite build + eslint | Deno TypeScript (backend) | root npm run build (orchestrator, backbone section 13); npx eslint on slice files (this run, read-only) | n/a | worklog of this run | not-applicable (lint); deno check not run | REQ-033; FLOW-011; none | not-applicable (Deno functions are outside the portal ESLint scope) |

## Failed Test Disposition

| Failure ID | Command / Check | Failed Result | Classification | Defect ID | Blocker | Owner | Required Retest | Disposition |
|---|---|---|---|---|---|---|---|---|
| FAIL-S13-01 | 02.02 security code review of ingest-*/index.ts isServiceRole | Unsigned JWT with role service_role accepted by fallback branch | product defect (security) | DEF-007 | n/a | client (Brian) / developer, if reopened | guard code review + DEV probe with a forged unsigned token after REM-007 (if reopened) | open — accepted risk (client decision 2026-12-14) |

Related accepted risks (client decision 2026-12-14, all open — accepted risk): DEF-007.

## Screen Mock Parity Evidence

| Mock ID | Mock Path | UI Contract Path | Authority | Used In Implementation | UI Contract Used | Parity Status | Deviations | Evidence |
|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | n/a | not-applicable | not-applicable | not-applicable | not-applicable | none | no UI |

Screen mock parity summary:

- Required-parity mocks used: none are required-parity (all mocks are close reference)
- Required-parity gaps: none
- Approved deviations: none
- Visual parity review needed: no (no mock mapped)

## Mock-To-Flow Implementation Evidence

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Implemented Files | Design-System Mapping Evidence | Field / Label / Action / State Parity | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | reference-only | n/a | none | tokens + ui.jsx | not-applicable | code review | not-applicable | no mock mapped |

Mock-to-flow evidence summary:

- Route-level mocks proven: not-applicable
- State/modal mocks proven: by code review only
- Required fields/actions/states missing: none found in code review
- Prior slice parity preserved: yes (no code change)
- Prior slice parity conflicts: none

## UI Contract Continuity Evidence

| UI Contract Path | Shell Regions Preserved | Tokens / Classes / Primitives Used | Component Patterns Mapped | Responsive Rules Preserved | Accessibility Rules Preserved | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|
| not-applicable | not-applicable | n/a | n/a | not-applicable | not-applicable | code review | not-applicable | sidecar missing / none |

UI contract continuity summary:

- Design-system dependencies honored: not-applicable
- Global shell dependencies honored: not-applicable
- Local CSS introduced: none in this run
- Local CSS rationale: n/a
- Visual/system drift risks: none observed

## Review And Verification Evidence

| Review Area | Owner | Required | Status | Evidence | Findings Or Notes |
|---|---|---|---|---|---|
| Architecture and standards review | implementer | yes | passed | LLD vs code review this run | as-built matches solution / feature E2E architecture; gaps listed |
| Quality gate verification | qa-architect | yes | deferred | harness reruns recorded here; TS-01..TS-08 owned by 05 Test | unit evidence present; browser / a11y / visual blocked |
| Security assurance reconciliation | security-agent | yes | finding | backbone section 14 | DEF-007 accepted risk |
| Prompt-library status reconciliation | application-prompt-librarian | yes | ready-for-reconciliation | this file | prompt index present at `stages/develop/prompt-library/prompt-index.md` (refreshed 2026-12-14) |

Review and verification summary:

- Verification evidence produced: harness reruns (Vitest, Deno), read-only lint, code review
- QA findings: GAP-S13-01 (as-built vs AC-033-2); DEF-009 (was GAP-S13-02; fixed-pending-retest)
- Security findings: DEF-007
- Defects opened or updated: none opened by the 03.03 activity; GAP-S13-02 was registered by Test as DEF-009 and fixed under REM-009 (fixed-pending-retest, deploy pending)
- Slice status recommendation: `implemented` (not `verified`)
- Evidence supporting status recommendation: code at HEAD `8f2818b` + capability dispositions above
- Central test gate update needed: `stages/test/test-gate-summary.md`
- Central defect register update needed: none — `stages/test/defect-register.md` now carries DEF-009 (fixed-pending-retest)

## Reference Parity Rubric Result

- Result: `parity-gap`
- Source grounding: LLD built from the real code at HEAD `8f2818b` plus backbone, requirements, flows, solution
- Slice design depth: routes, state, API bodies, validation, persistence, states, security, timings documented
- Executable prompt quality: prompt carries write scope, contract, rules, gates, stop conditions
- Implementation discipline: no portal change (live); evidence only
- Test and verification evidence: unit evidence reproduced in this run; other capabilities blocked / not-applicable with rationale
- QA and security reconciliation: deferred to 05 Test / security-agent; accepted risks referenced
- Run-record integrity: triplet + latest-run written
- Planning reconciliation: implementation plan and prompt index present under `stages/develop/` (refreshed 2026-12-14); slice status reconciled there
- Better-than-reference evidence: as-built gaps surfaced (GAP-S13-01; GAP-S13-02, now DEF-009)
- Parity gaps or blockers: authenticated browser / accessibility / visual evidence (planning artifacts now present under `stages/develop/`; refreshed 2026-12-14)

## Test Environment And Tooling Used

| Test Category | Tool | Selected Stack / Tool Family | Command | Execution Environment | Runtime Or Service | Data Setup | Credentials Or Secrets | Dependency Strategy | Readiness | Evidence |
|---|---|---|---|---|---|---|---|---|---|---|
| unit | Vitest 5.1.2 + jsdom 31.3.0 | React (frontend) | npx vitest run | local | app | fixture | not-required | mock | ready | worklog |
| unit | deno test 2.9.7 | Deno TypeScript (backend) | npm run test:deno | local | backend | fixture | not-required | stub (env) | blocked | worklog |
| static-analysis | eslint (portal config) | not-applicable | npx eslint -f json FILES | local | app | n/a | not-required | local | not-applicable | worklog |
| functional | manual UAT | browser | n/a | shared-env | app | existing | required | real-service | missing-credentials | n/a |
| accessibility | axe-core 4.14.1 | browser | npm run test:e2e | local | browser | n/a | required | local | not-applicable | n/a |
| visual-parity | screenshot review | browser | manual | manual | browser | n/a | required | n/a | not-applicable | n/a |

Environment and tooling notes:

- Missing tools: database test tool (pgTAP not selected), SAST, secrets scanner
- Missing runtime or services: none locally
- Missing data: none for pure tests
- Missing credentials or secrets: DEV admin login for authenticated checks (not requested; portal live)
- External dependencies: n8n (caller), Google Drive via Composio (import-drive-files), PDF converter (import of spreadsheets).
- Central matrix update needed: `stages/test/test-environment-tooling-matrix.md`
- Stack/tool-family substitutions or blockers: none (selected families used)

## Unit Test Metrics

- Unit test generation status: `reused-existing`
- Unit tests generated count: 0
- Unit tests updated count: 0
- Unit tests deleted count: 0
- Unit test files added:
  - none
- Unit test files modified:
  - none
- Unit test scope: `slice` (slice-relevant files of the CR-001 harness)
- First run command: `npx vitest run` and `npm run test:deno` in `adlc/qa-harness`
- First run timestamp: 2026-12-14T14:56:20+05:30
- First run passed count: Vitest 145 (+2 expected fail); Deno 53
- First run failed count: 0 unexpected
- First run skipped count: Deno 2 ignored (DEF-003, DEF-005)
- First run failure summary: none unexpected
- Fix iterations after first run: 0
- Final run command: same
- Final run timestamp: 2026-12-14T14:56:20+05:30
- Final run passed count: same as first run
- Final run failed count: 0 unexpected
- Final run skipped count: 2 (Deno)
- Unit test duration seconds: Deno about 0.5; Vitest about 10
- Coverage available: `no`
- Statement coverage percent: n/a
- Branch coverage percent: n/a
- Function coverage percent: n/a
- Line coverage percent: n/a
- Coverage delta percent: n/a
- Unit test gap reason: guard not importable without a portal change
- Unit test risk notes: slice-relevant subset is listed in Project Tool Capability Evidence
- Central rollup update needed: `stages/test/unit-test-metrics.md`

## Functional, Integration, And Performance Test Cases

| Test Case ID | Category | Scenario Type | Generated Or Updated | Executed | Result | Command | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|
| S13-TCP-01 | functional | AC-033-1 | manual-only | no | not-run | n/a | n/a | code review (guard not importable); live probe manual on DEV |
| S13-TCP-02 | functional | AC-033-2 | manual-only | no | not-run | n/a | n/a | code review + manual on DEV |
| S13-TCP-03 | functional | AC-033-3 | manual-only | no | not-run | n/a | n/a | manual on DEV / PROD cutover step 7 |

Test case generation summary:

- Functional test cases generated: 0 (reused harness tests)
- Functional test cases updated: 0
- Integration test cases generated: 0
- Integration test cases updated: 0
- Performance test cases generated: 0 (waived)
- Performance test cases updated: 0
- Test cases deferred: manual DEV cases
- Test cases blocked: authenticated cases (credentials)
- Central catalog update needed: `stages/test/test-case-catalog.md`

## Acceptance Criteria And UAT Evidence

| AC ID | Acceptance Criterion | Validation Method | Executed Or Prepared | Result | Evidence | Signoff Status | Notes |
|---|---|---|---|---|---|---|---|
| AC-033-1 | An ingest-* call with the anon key or a user JWT returns 403; the service_role key or a service_role JWT succeeds | code review (guard not importable); live probe manual on DEV | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-033-2 | ingest-confirmation kind ryder stamps ryder_confirmed_at and conf number and advances Submitted to Ryder to Acknowledged, matching by invoice number only | code review + manual on DEV | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-033-3 | import-drive-files reports a remaining count that reaches 0 when all files are copied | manual on DEV / PROD cutover step 7 | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |

Acceptance/UAT summary:

- Acceptance criteria evidenced: none automated
- Acceptance criteria passed: automated parts of the above
- Acceptance criteria failed: none
- Acceptance criteria deferred: manual DEV criteria
- Acceptance criteria blocked: authenticated criteria (credentials)
- UAT scenarios prepared: FLOW-011 QA touchpoint
- UAT scenarios executed: none in this activity
- Stakeholder signoff status: pending (client)
- Central acceptance/UAT matrix update needed: `stages/test/acceptance-uat-matrix.md`

## Regression Impact And Checks

| Regression ID | Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Command Or Check | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|---|
| REG-S13-01 | API | Anon key → 403 "service role required"; service-role key → success | backend | targeted | manual DEV probe (operator) | no | not-run | n/a | portal unchanged |
| REG-S13-02 | contract | Ingest bodies unchanged so n8n keeps working until cutover | integration | release-regression | n8n run on PROD until cutover | no | not-run | n/a | portal unchanged |

Regression summary:

- Regression checks executed: harness-backed rows
- Regression checks passed: harness-backed rows
- Regression checks failed: none
- Regression checks deferred: manual DEV rows
- Regression checks blocked: none beyond credentials
- Existing behavior risk notes: none (no code change)
- Central regression suite update needed: `stages/test/regression-test-suite.md`

## Security Assurance Evidence

| Security Area | Applicability | Command Or Review | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|
| SAST | deferred | n/a | no | not-run | n/a | tool not selected (owner qa-architect) |
| Secrets scanning | deferred | manual read of slice files | yes | pass | code review this run | no secret literals seen; env names only |
| Dependency/SCA scanning | required | npm audit --omit=dev (orchestrator) | yes | fail | backbone section 13 | DEF-008, open — accepted risk (client decision 2026-12-14) |
| Security code review support | required | guards + RLS review | yes | finding | LLD Security bullet | DEF-007 |

Security summary:

- Security-sensitive surfaces changed: none
- Auth/authz impact: none (no change)
- Sensitive data impact: none
- Dependency changes: none
- Secrets/config changes: none
- Security checks executed: code review, dependency audit (orchestrator)
- Security checks blocked or deferred: SAST, secrets scanner, live probes
- Central security summary update needed: `stages/design/architecture-hld/security-assurance-summary.md`

## Open Issues

- DEF-007 (high, security): signature not verified in `isServiceRole` fallback (ingest-invoice, ingest-check, ingest-confirmation). Open — accepted risk (client decision 2026-12-14).
- GAP-S13-01 (as-built vs AC-033-2): ingest-confirmation kind ryder moves ANY non-terminal status to Acknowledged, not only Submitted to Ryder.
- DEF-009 (medium; was GAP-S13-02): the code comment said `ryder_submitted_at` is stamped "if it wasn't set", but the code set `update.ryder_submitted_at = now` unconditionally, overwriting the real submission time used for days-out math. Registered as DEF-009; fix approved by the user 2026-12-14 (CR-004, change slice `CS-002-ingest-confirmation-submitted-at`, REM-009 `fix-existing-slice`). Change made in the working tree (`supabase/functions/ingest-confirmation/index.ts`: select adds `ryder_submitted_at`; `if (!inv.ryder_submitted_at) update.ryder_submitted_at = now`; 3 insertions, 2 deletions; `deno check --no-lock` passes). Status `fixed-pending-retest`: not committed, not deployed; retest TS-04-api-contract on DEV after deploy (05.05). No longer an open candidate.
- The isServiceRole guard is a module-private function inside a file that calls `Deno.serve` at load time, so it cannot be imported by `deno test` without a portal change; unit and api-contract tests for this guard are blocked (portal is live, no code change).

## Downstream Notes

- Planner reconciliation: add S13 to the implementation plan / prompt index with status `implemented` and the capability dispositions above.
- Prompt librarian reconciliation: register `slices/S13-legacy-ingest-api/prompt.md` as the slice prompt.
- Verification guidance: 05 Test should run the FLOW-011 UAT on DEV with an admin login, and keep the expected-failure markers until any accepted risk is reopened.
