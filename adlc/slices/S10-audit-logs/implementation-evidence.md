# Implementation Evidence

Slice name: Audit logs
Delivery surface: full-stack
Owner: full-stack-feature-implementer
Tranche: P4 (Automation and monitoring)

## Slice Context

- Slice ID: `S10` (key `S10-audit-logs`, feature F10)
- Prompt: `slices/S10-audit-logs/prompt.md`
- Implementer: `full-stack-feature-implementer`
- Agent run record: `slices/S10-audit-logs/agent-run-record/2026-12-14T16-12-30+05-30/` (batch record `stages/develop/implement-slice/agent-run-record/2026-12-14T16-12-30+05-30/`)
- Status: `implemented` (brownfield: existing code at HEAD `8f2818b`; not reconciled to verified — several capability rows are blocked)

## Change Summary

- Brownfield reconciliation only: no portal file was created or modified (`git status --short` shows only `?? adlc/`).
- Wrote the as-built LLD, governed prompt and this evidence from the real code at HEAD `8f2818b`.
- Re-ran the CR-001 harness suites (read-only) and a read-only ESLint pass on the slice files to collect slice-level evidence.

## Delivered Slice Outcome

- Approved prompt outcome: Every state change is traceable: a generic trigger records before/after JSON for core tables, edge functions add a row with the real human actor and a note, every status change appends to the invoice timeline, and the admin reads it all newest-first with a persistent search.
- Delivered behavior: as described in `slices/S10-audit-logs/low-level-design.md` Design Detail (implemented in the files below).
- Scope boundaries honored: yes — writes only under `adlc/`.
- Deviations: none
- Unresolved source gaps: none for planning — the implementation plan (`stages/develop/implementation-plan/implementation-plan.md`) and prompt index (`stages/develop/prompt-library/prompt-index.md`) exist (earlier note that they were absent refreshed 2026-12-14); no mock mapped

## Requirement And Flow Trace

| Requirement | Flow | Acceptance Criteria | Implemented In | Evidence |
|---|---|---|---|---|
| REQ-030 | FLOW-008 (timeline + audit rows for every action), FLOW-010 | AC-030-1, AC-030-2, AC-030-3 | `src/pages/admin/AuditLogs.jsx`, `supabase/migrations/20260616000001_initial_schema.sql`, `supabase/migrations/20260617000004_rename_checks_to_cheques.sql` | LLD + capability evidence below |

NFR trace: NFR-007, NFR-001.

## Delta Implementation Evidence

| Delta ID | Target Change Status | Current Behavior Preservation Status | Evidence | Deviations Or Notes |
|---|---|---|---|---|
| DELTA-S10-00 (baseline) | not-applicable | preserved | `git status --short` = `?? adlc/`; HEAD `8f2818b` | Baseline as-built; no target change approved. Preserve append-only audit rows, trigger + function double-write, and newest-first ordering. |

Delta summary:

- Approved deltas implemented: none (no approved change for this slice)
- Approved deltas deferred: none
- Approved deltas blocked: none
- Preservation rules honored: yes — portal byte-identical to HEAD
- Current-state evidence that differed from actual code: none
- Unauthorized or accidental behavior changes found: none

## Files Changed

No portal file changed in this run. Implementation = existing code at HEAD `8f2818b`:

| File | Purpose |
|---|---|
| `src/pages/admin/AuditLogs.jsx` | Audit Logs screen: server-side paging, debounced search across summary / invoice # / actor / table / source / action, mobile card layout |
| `supabase/migrations/20260616000001_initial_schema.sql` | `audit_logs` table, `audit_action` enum, `record_audit_log()` + triggers `trg_audit_invoices`, `trg_audit_batches`, `trg_audit_needs_attention`, `trg_audit_clients`, `trg_audit_checks`; `log_invoice_status_change()` + `trg_invoice_status_log` → `invoice_timeline`; view `v_audit_logs`; policy "audit: admin read" |
| `supabase/migrations/20260617000004_rename_checks_to_cheques.sql` | Table rename checks → cheques (audit trigger follows the table) |
| `supabase/functions/*/index.ts and _shared/ingest.ts` | Function-side `audit_logs` inserts with `actor_id`, `actor_email`, `summary`, `source` = function name |
| `src/hooks/usePersistentState.js` | Persists `admin.auditlogs.search` and `admin.auditlogs.pageSize` |

ADLC artifacts written in this run: `slices/S10-audit-logs/low-level-design.md`, `prompt.md`, `implementation-evidence.md`, `latest-run.md`, `agent-run-record/2026-12-14T16-12-30+05-30/` triplet.

## Verification Performed

| Command Or Check | Result | Evidence |
|---|---|---|
| `npx vitest run` in `adlc/qa-harness` (2026-12-14T14:56+05:30) | pass — Test Files 10 passed; Tests 145 passed, 2 expected fail (DEF-001, DEF-002) | run worklog `agent-run-record/2026-12-14T16-12-30+05-30/full-stack-feature-implementer-worklog.md` |
| `npm run test:deno` in `adlc/qa-harness` (same session) | pass — 53 passed, 0 failed, 2 ignored (DEF-003, DEF-005) | run worklog |
| `npx eslint` on slice files (read-only) | fail (baseline debt) — AuditLogs.jsx 1 error (no-unused-vars) | run worklog |
| root `npm run build` | pass (orchestrator run, backbone section 13; not re-run here to avoid writing `dist/`) | backbone section 13 |
| `git status --short` | pass — only `?? adlc/` | run worklog |
| Code review of slice files against LLD | pass — behaviour documented as built | this file + LLD |

## Project Tool Capability Evidence

Selected Stack / Tool Family: frontend React 19 + Vite 8 (tests: Vitest 5.1.2 + jsdom 31.3.0, @testing-library/react 16.3.3); backend Supabase Edge Functions on Deno TypeScript (tests: deno test 2.9.7 with jsr:@std/assert@1); datastore PostgreSQL (no database test tool selected this cycle); browser playwright-core 1.62.1 + axe-core 4.14.1 (login smoke only). This slice: full-stack.

Capability dispositions (one line each):

- unit-validation: pass — `adlc/qa-harness/tests/unit/usePersistentState.test.js` (6 passed: initial value, JSON write, survives remount, functional update, corrupt JSON fallback, blocked storage) covers the persistent search / page-size state of AuditLogs under Vitest 5.1.2; trigger and view SQL have no automated test (database tool not selected) — recorded as blocked for the SQL part
- component-validation: blocked — no page-level render test; page components need a mocked Supabase client; shared primitive coverage credited to S00 only
- api-contract-validation: not-applicable — the slice has no edge-function API; reads go to view `v_audit_logs` (RLS exposure tracked as DEF-006 under security-validation)
- browser-e2e-validation: blocked — the automated smoke covers only the unauthenticated login screen; this slice's admin journey is manual UAT on DEV and was not executed in this run (needs credentials; live email side effects)
- accessibility-validation: blocked — axe-core smoke reaches only the login screen; authenticated screens of this slice were not scanned
- visual-parity-validation: not-applicable — no screen mock is mapped to this feature in backbone section 6
- security-validation: fail — DEF-006 (critical) v_audit_logs bypasses RLS for anon; open — accepted risk (client decision 2026-12-14)
- performance-validation: waived — QA strategy waiver (one customer, low volume)

| Capability | Tool Used | Selected Stack / Tool Family | Command / Check | Test Data Used | Evidence Path | Result | Requirement / Flow / Mock Trace | Failure / Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| unit-validation | Vitest 5.1.2 + jsdom / deno test 2.9.7 | React (frontend) | npm test; npm run test:deno (in adlc/qa-harness) | synthetic fixtures in the test files | adlc/qa-harness/tests/unit/usePersistentState.test.js | pass | REQ-030; FLOW-008 (timeline + audit rows for every action); none | coverage gap for handlers needing a database |
| component-validation | Vitest + @testing-library/react 16.3.3 | React (frontend) | none (no page-level render test authored) | n/a | none (shared ui.jsx / StatusPill tests are credited to S00 only) | blocked | REQ-030; FLOW-008 (timeline + audit rows for every action); none | blocker: page components need a mocked Supabase client (owner qa-automation-engineer; retest path TS-02) |
| api-contract-validation | not-applicable | not-applicable | n/a | env stubs | n/a | not-applicable | REQ-030; FLOW-008 (timeline + audit rows for every action); none | live contract manual on DEV |
| browser-e2e-validation | playwright-core 1.62.1 (smoke covers login only) | browser | npm run test:e2e (login smoke); authenticated journey = manual UAT on DEV | DEV clone (manual) | adlc/qa-harness/tests/e2e/artifacts/ (login only) | blocked | REQ-030; FLOW-008 (timeline + audit rows for every action); none | blocker: authenticated admin journey needs DEV credentials and has live email side effects; manual UAT not executed in this run (owner client + qa-architect) |
| accessibility-validation | axe-core 4.14.1 via playwright-core | browser | npm run test:e2e (login only) | n/a | adlc/qa-harness/tests/e2e/artifacts/axe-report.json (login only) | blocked | REQ-030; FLOW-008 (timeline + audit rows for every action); none | blocker: axe smoke cannot reach authenticated admin screens without credentials |
| visual-parity-validation | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | REQ-030; FLOW-008 (timeline + audit rows for every action); none | no screen mock mapped to this feature (backbone section 6) |
| security-validation | code review + guard tests + npm audit | security | review of role guards; npm audit --omit=dev (orchestrator run) | n/a | backbone section 13/14 | fail (finding DEF-006, accepted risk) | REQ-030; FLOW-008 (timeline + audit rows for every action); none | DEF-008 dependency finding (accepted risk) applies to the frontend bundle |
| security-static-analysis | not selected this cycle | security | n/a | n/a | n/a | blocked | REQ-030; FLOW-008 (timeline + audit rows for every action); none | tool not selected (QA strategy; owner qa-architect; trigger: hosted CI adoption) |
| data-quality-validation | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | REQ-030; FLOW-008 (timeline + audit rows for every action); none | slice has no extraction / validator logic |
| performance-validation | not-applicable | performance | n/a | n/a | n/a | waived | REQ-030; FLOW-008 (timeline + audit rows for every action); none | waived by QA strategy: one customer, low volume |
| build/static gate | vite build + eslint | React (frontend) | root npm run build (orchestrator, backbone section 13); npx eslint on slice files (this run, read-only) | n/a | worklog of this run | pass (build); lint baseline debt | REQ-030; FLOW-008 (timeline + audit rows for every action); none | AuditLogs.jsx 1 error (no-unused-vars) |

## Failed Test Disposition

| Failure ID | Command / Check | Failed Result | Classification | Defect ID | Blocker | Owner | Required Retest | Disposition |
|---|---|---|---|---|---|---|---|---|
| FAIL-S10-01 | Orchestrator read-only anon probe on PROD (backbone section 13/14) | anon key counted 5631 rows in v_audit_logs while invoices table returned 0 | product defect (security) | DEF-006 | n/a | client (Brian) / developer, if reopened | repeat the read-only anon count probe on DEV after REM-006 (if reopened) | open — accepted risk (client decision 2026-12-14) |
| FAIL-S10-LINT | npx eslint on slice files | AuditLogs.jsx 1 error (no-unused-vars) | accepted risk | n/a | n/a | developer | lint count must not grow | accepted-risk (pre-existing baseline debt, QA-DEC-015) |

Related accepted risks (client decision 2026-12-14, all open — accepted risk): DEF-006; DEF-008 (dependency audit, shared frontend bundle).

## Screen Mock Parity Evidence

| Mock ID | Mock Path | UI Contract Path | Authority | Used In Implementation | UI Contract Used | Parity Status | Deviations | Evidence |
|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | n/a | not-applicable | not-applicable | not-applicable | not-applicable | none | no mock mapped to F10 |

Screen mock parity summary:

- Required-parity mocks used: none are required-parity (all mocks are close reference)
- Required-parity gaps: none
- Approved deviations: none
- Visual parity review needed: no (no mock mapped)

## Mock-To-Flow Implementation Evidence

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Implemented Files | Design-System Mapping Evidence | Field / Label / Action / State Parity | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | route screen (no mock) | see LLD | `src/pages/admin/AuditLogs.jsx`, `src/hooks/usePersistentState.js` | tokens + ui.jsx | not-applicable | code review | not-applicable | no mock mapped |

Mock-to-flow evidence summary:

- Route-level mocks proven: not-applicable
- State/modal mocks proven: by code review only
- Required fields/actions/states missing: none found in code review
- Prior slice parity preserved: yes (no code change)
- Prior slice parity conflicts: none

## UI Contract Continuity Evidence

| UI Contract Path | Shell Regions Preserved | Tokens / Classes / Primitives Used | Component Patterns Mapped | Responsive Rules Preserved | Accessibility Rules Preserved | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|
| not-applicable | yes | `C` tokens; ui.jsx primitives | Card, Btn, Badge / StatusPill, SearchBar, FilterChip, Pager, DataList, Modal | yes (useIsMobile / useViewportWidth, overflow wrappers) | partial (not scanned by axe) | code review | partial | sidecar missing / none |

UI contract continuity summary:

- Design-system dependencies honored: yes, with noted exceptions
- Global shell dependencies honored: yes (Shell, NAV_GROUPS, badges)
- Local CSS introduced: none in this run
- Local CSS rationale: n/a
- Visual/system drift risks: none observed

## Review And Verification Evidence

| Review Area | Owner | Required | Status | Evidence | Findings Or Notes |
|---|---|---|---|---|---|
| Architecture and standards review | implementer | yes | passed | LLD vs code review this run | as-built matches solution / feature E2E architecture; gaps listed |
| Quality gate verification | qa-architect | yes | deferred | harness reruns recorded here; TS-01..TS-08 owned by 05 Test | unit evidence present; browser / a11y / visual blocked |
| Security assurance reconciliation | security-agent | yes | finding | backbone section 14 | DEF-006 accepted risk |
| Prompt-library status reconciliation | application-prompt-librarian | yes | ready-for-reconciliation | this file | prompt index present at `stages/develop/prompt-library/prompt-index.md` (refreshed 2026-12-14) |

Review and verification summary:

- Verification evidence produced: harness reruns (Vitest, Deno), read-only lint, code review
- QA findings: none new
- Security findings: DEF-006
- Defects opened or updated: none opened by this activity
- Slice status recommendation: `implemented` (not `verified`)
- Evidence supporting status recommendation: code at HEAD `8f2818b` + capability dispositions above
- Central test gate update needed: `stages/test/test-gate-summary.md`
- Central defect register update needed: `stages/test/defect-register.md`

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
- Better-than-reference evidence: as-built gaps surfaced (none)
- Parity gaps or blockers: authenticated browser / accessibility / visual evidence (planning artifacts now present under `stages/develop/`; refreshed 2026-12-14)

## Test Environment And Tooling Used

| Test Category | Tool | Selected Stack / Tool Family | Command | Execution Environment | Runtime Or Service | Data Setup | Credentials Or Secrets | Dependency Strategy | Readiness | Evidence |
|---|---|---|---|---|---|---|---|---|---|---|
| unit | Vitest 5.1.2 + jsdom 31.3.0 | React (frontend) | npx vitest run | local | app | fixture | not-required | mock | ready | worklog |
| unit | deno test 2.9.7 | Deno TypeScript (backend) | npm run test:deno | local | backend | fixture | not-required | stub (env) | ready | worklog |
| static-analysis | eslint (portal config) | React (frontend) | npx eslint -f json FILES | local | app | n/a | not-required | local | ready | worklog |
| functional | manual UAT | browser | n/a | shared-env | app | existing | required | real-service | missing-credentials | n/a |
| accessibility | axe-core 4.14.1 | browser | npm run test:e2e | local | browser | n/a | required | local | missing-credentials | n/a |
| visual-parity | screenshot review | browser | manual | manual | browser | n/a | required | n/a | not-applicable | n/a |

Environment and tooling notes:

- Missing tools: database test tool (pgTAP not selected), SAST, secrets scanner
- Missing runtime or services: none locally
- Missing data: none for pure tests
- Missing credentials or secrets: DEV admin login for authenticated checks (not requested; portal live)
- External dependencies: none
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
- Unit test gap reason: handler / page code needs a live Supabase client or database
- Unit test risk notes: slice-relevant subset is listed in Project Tool Capability Evidence
- Central rollup update needed: `stages/test/unit-test-metrics.md`

## Functional, Integration, And Performance Test Cases

| Test Case ID | Category | Scenario Type | Generated Or Updated | Executed | Result | Command | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|
| S10-TCP-01 | functional | AC-030-1 | manual-only | no | not-run | n/a | n/a | design review of trigger code; DB test blocked (pgTAP not selected) |
| S10-TCP-02 | functional | AC-030-2 | manual-only | no | not-run | n/a | n/a | manual verification on DEV |
| S10-TCP-03 | functional | AC-030-3 | reused-existing | yes | pass | npx vitest run | worklog | automated test (persistence hook) + manual verification |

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
| AC-030-1 | Any insert, update or delete on invoices, batches, clients or needs_attention writes an audit_logs row with before/after JSON | design review of trigger code; DB test blocked (pgTAP not selected) | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-030-2 | Edge-function actions write a second row naming the human actor and the function as source | manual verification on DEV | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-030-3 | Audit Logs shows newest-first entries with readable actor names and a persistent search | automated test (persistence hook) + manual verification | executed | pass | harness rerun (worklog) | pending | automated part only |

Acceptance/UAT summary:

- Acceptance criteria evidenced: AC-030-3
- Acceptance criteria passed: automated parts of the above
- Acceptance criteria failed: none
- Acceptance criteria deferred: manual DEV criteria
- Acceptance criteria blocked: authenticated criteria (credentials)
- UAT scenarios prepared: FLOW-008 (timeline + audit rows for every action) QA touchpoint
- UAT scenarios executed: none in this activity
- Stakeholder signoff status: pending (client)
- Central acceptance/UAT matrix update needed: `stages/test/acceptance-uat-matrix.md`

## Regression Impact And Checks

| Regression ID | Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Command Or Check | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|---|
| REG-S10-01 | data path | Manual status action writes a trigger row and a function row with the admin as actor | data | targeted | manual DEV check | no | not-run | n/a | portal unchanged |
| REG-S10-02 | UI shell | Search and page size survive screen switch and refresh | frontend | targeted | tests/unit/usePersistentState.test.js | yes | pass | worklog | portal unchanged |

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
| Security code review support | required | guards + RLS review | yes | finding | LLD Security bullet | DEF-006 |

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

- DEF-006 (critical, security): `v_audit_logs` (and `v_invoices`, `v_cheques`, `v_kpi`) not `security_invoker`; RLS bypassed for anon. Open — accepted risk (client decision 2026-12-14); REM-006 waived, fix design kept.
- Trigger and view behaviour cannot be unit tested without a database; pgTAP is not selected this cycle (QA strategy). Recorded as blocked.
- No screen mock is mapped to F10 (backbone section 6); visual parity is not-applicable.

## Downstream Notes

- Planner reconciliation: add S10 to the implementation plan / prompt index with status `implemented` and the capability dispositions above.
- Prompt librarian reconciliation: register `slices/S10-audit-logs/prompt.md` as the slice prompt.
- Verification guidance: 05 Test should run the FLOW-008 (timeline + audit rows for every action) UAT on DEV with an admin login, and keep the expected-failure markers until any accepted risk is reopened.
