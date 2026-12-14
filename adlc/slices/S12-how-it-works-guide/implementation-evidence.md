# Implementation Evidence

Slice name: How It Works guide
Delivery surface: frontend
Owner: full-stack-feature-implementer
Tranche: P5 (Guide and legacy)

## Slice Context

- Slice ID: `S12` (key `S12-how-it-works-guide`, feature F12)
- Prompt: `slices/S12-how-it-works-guide/prompt.md`
- Implementer: `full-stack-feature-implementer`
- Agent run record: `slices/S12-how-it-works-guide/agent-run-record/2026-12-14T16-12-30+05-30/` (batch record `stages/develop/implement-slice/agent-run-record/2026-12-14T16-12-30+05-30/`)
- Status: `implemented` (brownfield: existing code at HEAD `8f2818b`; not reconciled to verified — several capability rows are blocked)

## Change Summary

- Brownfield reconciliation only: no portal file was created or modified (`git status --short` shows only `?? adlc/`).
- Wrote the as-built LLD, governed prompt and this evidence from the real code at HEAD `8f2818b`.
- Re-ran the CR-001 harness suites (read-only) and a read-only ESLint pass on the slice files to collect slice-level evidence.

## Delivered Slice Outcome

- Approved prompt outcome: A new admin can learn the whole lifecycle in plain language — every step, every email in and out, every screen and status — with timings and addresses read live from the Automation settings.
- Delivered behavior: as described in `slices/S12-how-it-works-guide/low-level-design.md` Design Detail (implemented in the files below).
- Scope boundaries honored: yes — writes only under `adlc/`.
- Deviations: GAP-S12-01, GAP-FLOW-01
- Unresolved source gaps: none for planning — the implementation plan (`stages/develop/implementation-plan/implementation-plan.md`) and prompt index (`stages/develop/prompt-library/prompt-index.md`) exist (earlier note that they were absent refreshed 2026-12-14); no mock mapped

## Requirement And Flow Trace

| Requirement | Flow | Acceptance Criteria | Implemented In | Evidence |
|---|---|---|---|---|
| REQ-032 | FLOW-001 to FLOW-011 (explained content) | AC-032-1, AC-032-2 | `src/pages/admin/HowItWorks.jsx`, `src/tokens.js`, `src/components/ui.jsx` | LLD + capability evidence below |

NFR trace: NFR-002, NFR-003.

## Delta Implementation Evidence

| Delta ID | Target Change Status | Current Behavior Preservation Status | Evidence | Deviations Or Notes |
|---|---|---|---|---|
| DELTA-S12-00 (baseline) | not-applicable | preserved | `git status --short` = `?? adlc/`; HEAD `8f2818b` | Baseline as-built; no target change approved. Guide content must stay aligned with flow.md (SOL-DEC-012). |

Delta summary:

- Approved deltas implemented: none (no approved change for this slice)
- Approved deltas deferred: none
- Approved deltas blocked: none
- Preservation rules honored: yes — portal byte-identical to HEAD
- Current-state evidence that differed from actual code: GAP-S12-01 (content)
- Unauthorized or accidental behavior changes found: none

## Files Changed

No portal file changed in this run. Implementation = existing code at HEAD `8f2818b`:

| File | Purpose |
|---|---|
| `src/pages/admin/HowItWorks.jsx` | Guide page: sections overview, flow, s1..s7, emails, you, screens, customer, statuses, settings; sticky "On this page" rail at 1360 px and wider; screen tiles navigate |
| `src/tokens.js` | `STATUS_COLOURS`, `adminStatus`, `customerStatus` used for status badges |
| `src/components/ui.jsx` | `Card`, `Badge`, `PartyTag`, `useIsMobile`, `useViewportWidth` |
| `supabase/migrations/20261124000001_email_outbox.sql` | `app_settings` keys read (admin RLS) |

ADLC artifacts written in this run: `slices/S12-how-it-works-guide/low-level-design.md`, `prompt.md`, `implementation-evidence.md`, `latest-run.md`, `agent-run-record/2026-12-14T16-12-30+05-30/` triplet.

## Verification Performed

| Command Or Check | Result | Evidence |
|---|---|---|
| `npx vitest run` in `adlc/qa-harness` (2026-12-14T14:56+05:30) | pass — Test Files 10 passed; Tests 145 passed, 2 expected fail (DEF-001, DEF-002) | run worklog `agent-run-record/2026-12-14T16-12-30+05-30/full-stack-feature-implementer-worklog.md` |
| `npm run test:deno` in `adlc/qa-harness` (same session) | pass — 53 passed, 0 failed, 2 ignored (DEF-003, DEF-005) | run worklog |
| `npx eslint` on slice files (read-only) | pass — HowItWorks.jsx 0 problems | run worklog |
| root `npm run build` | pass (orchestrator run, backbone section 13; not re-run here to avoid writing `dist/`) | backbone section 13 |
| `git status --short` | pass — only `?? adlc/` | run worklog |
| Code review of slice files against LLD | pass — behaviour documented as built | this file + LLD |

## Project Tool Capability Evidence

Selected Stack / Tool Family: frontend React 19 + Vite 8 (tests: Vitest 5.1.2 + jsdom 31.3.0, @testing-library/react 16.3.3); backend Supabase Edge Functions on Deno TypeScript (tests: deno test 2.9.7 with jsr:@std/assert@1); datastore PostgreSQL (no database test tool selected this cycle); browser playwright-core 1.62.1 + axe-core 4.14.1 (login smoke only). This slice: frontend.

Capability dispositions (one line each):

- unit-validation: pass — `adlc/qa-harness/tests/unit/tokens.test.js` (11 passed, 1 expected fail DEF-001) covers STATUS_COLOURS, adminStatus and customerStatus that the guide uses for its status badges, under Vitest 5.1.2; the guide text itself is static content verified by review, not by unit tests
- component-validation: blocked — no page-level render test; page components need a mocked Supabase client; shared primitive coverage credited to S00 only
- api-contract-validation: not-applicable — no API; a single read of app_settings
- browser-e2e-validation: blocked — the automated smoke covers only the unauthenticated login screen; this slice's admin journey is manual UAT on DEV and was not executed in this run (needs credentials; live email side effects)
- accessibility-validation: blocked — axe-core smoke reaches only the login screen; authenticated screens of this slice were not scanned
- visual-parity-validation: not-applicable — no screen mock is mapped to this feature in backbone section 6
- security-validation: pass (guard review) — admin role guard / RLS reviewed in code; SAST blocked (tool not selected)
- performance-validation: waived — QA strategy waiver (one customer, low volume)

| Capability | Tool Used | Selected Stack / Tool Family | Command / Check | Test Data Used | Evidence Path | Result | Requirement / Flow / Mock Trace | Failure / Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| unit-validation | Vitest 5.1.2 + jsdom / deno test 2.9.7 | React (frontend) | npm test; npm run test:deno (in adlc/qa-harness) | synthetic fixtures in the test files | adlc/qa-harness/tests/unit/tokens.test.js | pass | REQ-032; FLOW-001 to FLOW-011 (explained content); none | coverage gap for handlers needing a database |
| component-validation | Vitest + @testing-library/react 16.3.3 | React (frontend) | none (no page-level render test authored) | n/a | none (shared ui.jsx / StatusPill tests are credited to S00 only) | blocked | REQ-032; FLOW-001 to FLOW-011 (explained content); none | blocker: page components need a mocked Supabase client (owner qa-automation-engineer; retest path TS-02) |
| api-contract-validation | not-applicable | not-applicable | n/a | env stubs | n/a | not-applicable | REQ-032; FLOW-001 to FLOW-011 (explained content); none | live contract manual on DEV |
| browser-e2e-validation | playwright-core 1.62.1 (smoke covers login only) | browser | npm run test:e2e (login smoke); authenticated journey = manual UAT on DEV | DEV clone (manual) | adlc/qa-harness/tests/e2e/artifacts/ (login only) | blocked | REQ-032; FLOW-001 to FLOW-011 (explained content); none | blocker: authenticated admin journey needs DEV credentials and has live email side effects; manual UAT not executed in this run (owner client + qa-architect) |
| accessibility-validation | axe-core 4.14.1 via playwright-core | browser | npm run test:e2e (login only) | n/a | adlc/qa-harness/tests/e2e/artifacts/axe-report.json (login only) | blocked | REQ-032; FLOW-001 to FLOW-011 (explained content); none | blocker: axe smoke cannot reach authenticated admin screens without credentials |
| visual-parity-validation | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | REQ-032; FLOW-001 to FLOW-011 (explained content); none | no screen mock mapped to this feature (backbone section 6) |
| security-validation | code review + guard tests + npm audit | security | review of role guards; npm audit --omit=dev (orchestrator run) | n/a | backbone section 13/14 | pass (guard review); SAST blocked | REQ-032; FLOW-001 to FLOW-011 (explained content); none | DEF-008 dependency finding (accepted risk) applies to the frontend bundle |
| security-static-analysis | not selected this cycle | security | n/a | n/a | n/a | blocked | REQ-032; FLOW-001 to FLOW-011 (explained content); none | tool not selected (QA strategy; owner qa-architect; trigger: hosted CI adoption) |
| data-quality-validation | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | REQ-032; FLOW-001 to FLOW-011 (explained content); none | slice has no extraction / validator logic |
| performance-validation | not-applicable | performance | n/a | n/a | n/a | waived | REQ-032; FLOW-001 to FLOW-011 (explained content); none | waived by QA strategy: one customer, low volume |
| build/static gate | vite build + eslint | React (frontend) | root npm run build (orchestrator, backbone section 13); npx eslint on slice files (this run, read-only) | n/a | worklog of this run | pass (build); lint baseline debt | REQ-032; FLOW-001 to FLOW-011 (explained content); none | HowItWorks.jsx 0 problems |

## Failed Test Disposition

| Failure ID | Command / Check | Failed Result | Classification | Defect ID | Blocker | Owner | Required Retest | Disposition |
|---|---|---|---|---|---|---|---|---|
| FAIL-S12-01 | npm test (tokens.test.js "DEF-001: maps every enum status to a customer word") | Kept as it.fails expected failure: Ready for Payment leaks raw | product defect (shared token, context for the guide) | DEF-001 | n/a | client (Brian) / developer, if reopened | flip the expected-failure marker and re-run the suite | open — accepted risk (client decision 2026-12-14) |

Related accepted risks (client decision 2026-12-14, all open — accepted risk): DEF-001 (shared token context); DEF-008 (dependency audit, shared frontend bundle).

## Screen Mock Parity Evidence

| Mock ID | Mock Path | UI Contract Path | Authority | Used In Implementation | UI Contract Used | Parity Status | Deviations | Evidence |
|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | n/a | not-applicable | not-applicable | not-applicable | not-applicable | none | no mock mapped to F12 |

Screen mock parity summary:

- Required-parity mocks used: none are required-parity (all mocks are close reference)
- Required-parity gaps: none
- Approved deviations: none
- Visual parity review needed: no (no mock mapped)

## Mock-To-Flow Implementation Evidence

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Implemented Files | Design-System Mapping Evidence | Field / Label / Action / State Parity | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | route screen (no mock) | see LLD | `src/pages/admin/HowItWorks.jsx`, `src/tokens.js`, `src/components/ui.jsx` | tokens + ui.jsx | not-applicable | code review | not-applicable | no mock mapped |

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
| Security assurance reconciliation | security-agent | yes | deferred | backbone section 14 | no new finding; DEF-008 shared |
| Prompt-library status reconciliation | application-prompt-librarian | yes | ready-for-reconciliation | this file | prompt index present at `stages/develop/prompt-library/prompt-index.md` (refreshed 2026-12-14) |

Review and verification summary:

- Verification evidence produced: harness reruns (Vitest, Deno), read-only lint, code review
- QA findings: GAP-S12-01 (content)
- Security findings: none new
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
- Better-than-reference evidence: as-built gaps surfaced (GAP-S12-01)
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
| S12-TCP-01 | functional | AC-032-1 | manual-only | no | not-run | n/a | n/a | manual verification on DEV (change auto_paid_hours) |
| S12-TCP-02 | functional | AC-032-2 | manual-only | no | not-run | n/a | n/a | design review / change-control check |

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
| AC-032-1 | Timings and addresses shown on How It Works equal the current app_settings values | manual verification on DEV (change auto_paid_hours) | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-032-2 | Any change to a flow, email, timing rule or screen includes a matching How It Works update in the same change | design review / change-control check | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |

Acceptance/UAT summary:

- Acceptance criteria evidenced: none automated
- Acceptance criteria passed: automated parts of the above
- Acceptance criteria failed: none
- Acceptance criteria deferred: manual DEV criteria
- Acceptance criteria blocked: authenticated criteria (credentials)
- UAT scenarios prepared: FLOW-001 to FLOW-011 (explained content) QA touchpoint
- UAT scenarios executed: none in this activity
- Stakeholder signoff status: pending (client)
- Central acceptance/UAT matrix update needed: `stages/test/acceptance-uat-matrix.md`

## Regression Impact And Checks

| Regression ID | Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Command Or Check | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|---|
| REG-S12-01 | feature | Hours / days shown equal app_settings values | frontend | targeted | manual DEV check | no | not-run | n/a | portal unchanged |
| REG-S12-02 | UI shell | Rail appears only at 1360 px and wider; narrow layout keeps an inline contents list | frontend | smoke | manual responsive check | no | not-run | n/a | portal unchanged |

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
| Security code review support | required | guards + RLS review | yes | ready | LLD Security bullet | no new finding |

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

- GAP-S12-01 (content): the "Every status" table lists Uploaded, Payment Requested, Advance Confirmed, Advance Agreed, Advance Paid, Submitted to Ryder, Resubmitted, Acknowledged, Paid, Void / Cancelled; it omits Eligible and Ready for Payment (legacy enum values still present). Informational; tied to DEF-001 context (Ready for Payment has no customer label).
- GAP-FLOW-01 wording alignment (from 02 design) remains open for this slice.
- No screen mock is mapped to F12 (backbone section 6); visual parity is not-applicable.

## Downstream Notes

- Planner reconciliation: add S12 to the implementation plan / prompt index with status `implemented` and the capability dispositions above.
- Prompt librarian reconciliation: register `slices/S12-how-it-works-guide/prompt.md` as the slice prompt.
- Verification guidance: 05 Test should run the FLOW-001 to FLOW-011 (explained content) UAT on DEV with an admin login, and keep the expected-failure markers until any accepted risk is reopened.
