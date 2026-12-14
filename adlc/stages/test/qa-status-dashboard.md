# QA Status Dashboard

Use this artifact as the central QA readiness rollup for project owners, Test, Govern, and cs-dashboard.

## Source Context

- QA Strategy: `stages/design/architecture-hld/qa-strategy.md`
- Develop Slice Execution Plan: `stages/develop/implementation-plan/implementation-plan.md`
- Slice Execution Records: `stages/develop/prompt-library/prompt-index.md`
- Defect Register: `stages/test/defect-register.md` (owned by 05.06; DEF IDs below follow backbone section 14)
- Test Plan: `stages/test/test-planning/test-plan.md`; Test Case Catalog: `stages/test/test-case-design/test-case-catalog.md`; Test Slice Index: `stages/test/test-slices/test-slice-index.md`
- Test Exit Report: `stages/test/test-exit-report.md` (05.07; recommendation `conditional-pass`)
- Remediation: `stages/test/defect-triage/remediation-plan.md`; `stages/develop/remediation-records/remediation-index.md`; change validation `stages/test/change-validation/change-validation-rollup.md`
- Last updated: 2026-12-14T16:40:00+05:30 (initialised by 05.02, refreshed by 05.04 and 05.05, final rollup by 05.07)
- Maintained by: `qa-architect`

Client decision 2026-12-14 ("ignore these known risks, we can avoid it"): DEF-001 to DEF-008 are `accepted-risk` (client waiver), REM-001 to REM-008 `waived`, retest not scheduled. Failed checks tied to those defects are listed under Waivers below, not as open release blockers.

## Overall QA Readiness

| Area | Status | Evidence | Notes |
|---|---|---|---|
| Requirements coverage | partial | `stages/test/test-case-design/test-case-catalog.md` | Pure logic for REQ-003 to REQ-027 subset executed; authenticated behaviour deferred to DEV UAT (GAP-02, GAP-03) |
| Flow coverage | partial | `stages/test/test-slices/TS-05-browser-e2e-smoke/test-execution-record.md` | FLOW-001 unauthenticated smoke executed; FLOW-002 to FLOW-011 covered at unit/contract level only |
| Slice QA status | partial | `stages/test/test-slices/test-slice-index.md` | 8 of 8 test slices executed; 3 passed, 5 failed with accepted-risk defects only |
| Screen mock parity | partial | `stages/test/test-slices/TS-07-visual-parity/test-execution-record.md` | SM-001 passed (manual, close reference); SM-002 to SM-011 deferred |
| Project tool capability readiness | pass | `stages/test/test-data-environment/test-data-environment-readiness.md` | All selected tools ran locally; security-static-analysis selection-pending; performance waived |
| Defect posture | partial | `stages/test/defect-register.md` | 9 defects: DEF-001 to DEF-008 accepted-risk (client waiver 2026-12-14), not fixed; DEF-009 fixed-pending-retest (CR-004, approved fix, not deployed); none closed |
| Release quality gate | conditional-pass | `stages/test/test-exit-report.md`; this dashboard; `stages/test/test-slices/*/test-execution-record.md` | 05.07 Test exit recommendation `conditional-pass` with accepted-risk rollup (DEF-001 to DEF-008, REM-001 to REM-008 waived) and one Retest pending (DEF-009 / REM-009, CR-004, TS-04 on DEV); QA recommendation only — Deploy owns release approval (RG-06) |

Final rollup check by 05.07 (2026-12-14 15:09 +05:30, offline suites only, no Supabase request): `npm test` "Test Files 10 passed (10); Tests 145 passed, 2 expected fail (147)"; `npm run test:deno` "53 passed, 0 failed, 2 ignored". Both match the 05.05 execution records. `npm run test:e2e` not re-run (HARNESS-OBS-01).

## Requirements Coverage Rollup

Status vocabulary: pass = logic-level evidence green; partial = some evidence green, rest deferred or blocked; fail-accepted = a failed check linked to an accepted-risk Defect; pending = only deferred UAT or parity evidence this cycle.

| Requirement | Test Cases | Latest Result | Defects / Gaps | Status |
|---|---|---|---|---|
| REQ-001 | TC-024, TC-042, TC-043, TC-047, TC-048, TC-050, TC-051 | smoke and parity pass; axe fail | DEF-004; TC-024 deferred | fail-accepted |
| REQ-002 | TC-044, TC-046 | signed-out guard pass; role routing UAT deferred | GAP-02 | partial |
| REQ-003 | TC-010, TC-012, TC-018 | pass | none | pass |
| REQ-004 | TC-007, TC-008, TC-026, TC-029, TC-061 | pass; SM-011 deferred | GAP-06 | partial |
| REQ-005 | TC-025, TC-026, TC-027 | pass | none | pass |
| REQ-006 | TC-009, TC-029 | pass; duplicate-after-delete blocked | GAP-01 | partial |
| REQ-007 | TC-005, TC-006, TC-009, TC-015, TC-061 | pass; SM-011 deferred | GAP-06 | partial |
| REQ-008 | TC-046, TC-059 | not-run (deferred) | GAP-02, GAP-06 | pending |
| REQ-009 | TC-034 | pass (email template) | GAP-02 | partial |
| REQ-010 | TC-030, TC-031 | TC-030 pass; TC-031 ignored = DEF-003 | DEF-003 | fail-accepted |
| REQ-011 | TC-001, TC-002, TC-003, TC-005, TC-015, TC-016, TC-059, TC-060 | TC-003 expected fail = DEF-001; rest pass | DEF-001; GAP-06 | fail-accepted |
| REQ-012 | TC-060 | not-run (deferred) | GAP-06 | pending |
| REQ-013 | TC-004, TC-010, TC-016, TC-018, TC-020, TC-022, TC-023, TC-053 | pass; SM-003 deferred | DEF-006 (view exposure) | partial |
| REQ-014 | TC-019, TC-021, TC-054 | pass; SM-004 deferred | GAP-06 | partial |
| REQ-015 | TC-007, TC-053, TC-054 | pass (error surfacing); actions UAT deferred | GAP-02 | partial |
| REQ-016 | TC-046, TC-053 | not-run (deferred) | GAP-02 | pending |
| REQ-017 | TC-046, TC-053 | not-run (deferred) | GAP-02 | pending |
| REQ-018 | TC-013, TC-014, TC-052 | TC-013 pass; TC-014 expected fail = DEF-002 | DEF-002 | fail-accepted |
| REQ-019 | TC-052 | not-run (deferred) | GAP-06 | pending |
| REQ-020 | TC-028, TC-055 | pass; matcher blocked | GAP-01 | partial |
| REQ-021 | TC-009, TC-055 | pass | DEF-006 (view exposure) | partial |
| REQ-022 | TC-005, TC-027, TC-056 | pass; SM-006 deferred | GAP-06 | partial |
| REQ-023 | TC-034, TC-036, TC-057 | pass | GAP-02 | partial |
| REQ-024 | TC-034, TC-035, TC-041 | pass; live contract deferred | GAP-03 | partial |
| REQ-025 | TC-032, TC-033 | TC-033 pass; TC-032 ignored = DEF-005 | DEF-005 | fail-accepted |
| REQ-026 | TC-036, TC-057 | pass (internal-call guard) | GAP-06 | partial |
| REQ-027 | TC-011, TC-058 | pass | GAP-06 | partial |
| REQ-028 | TC-036, TC-058 | pass (guard) | GAP-06 | partial |
| REQ-029 | TC-046, TC-058 | not-run (deferred) | GAP-02 | pending |
| REQ-030 | TC-040, TC-046 | TC-040 reconciled fail (`v_audit_logs` readable by anon) | DEF-006 | fail-accepted |
| REQ-031 | TC-046 | not-run (deferred) | GAP-02 | pending |
| REQ-032 | TC-046 | not-run (deferred) | GAP-02 | pending |
| REQ-033 | TC-038, TC-039, TC-041 | TC-038 pass; TC-039 reconciled fail; TC-041 deferred | DEF-007; GAP-03; DEF-009 fixed-pending-retest | fail-accepted |
| NFR-001 | TC-008, TC-037, TC-039, TC-040, TC-044 | guards pass; probes fail | DEF-006, DEF-007; GAP-04 | fail-accepted |
| NFR-002 | TC-045, TC-051 | pass | none | pass |
| NFR-003 | TC-001, TC-004, TC-015, TC-016, TC-017 | pass | none | pass |
| NFR-004 | TC-035, TC-066 | pass | RISK-ENV-01 (environment) | pass |
| NFR-005 | none automated | not-run (deferred) | DEV UAT | pending |
| NFR-006 | none automated | not-run (deferred) | DEV UAT | pending |
| NFR-007 | none automated | not-run (deferred) | DEV UAT | pending |
| NFR-008 | TC-036, TC-065, TC-066 | TC-036, TC-066 pass; TC-065 fail | DEF-007, DEF-008 | fail-accepted |

Requirements coverage summary (41 rows: REQ-001 to REQ-033, NFR-001 to NFR-008): 5 pass, 16 partial, 9 fail-accepted (every one linked to an accepted-risk Defect), 11 pending (deferred UAT, parity or NFR checks); no requirement is left untraced.

## Flow Coverage Rollup

| Flow | Test Cases | Latest Result | Defects / Gaps | Status |
|---|---|---|---|---|
| FLOW-001 | TC-012, TC-042 to TC-048, TC-050, TC-051 | unauthenticated smoke and parity pass; axe fail | DEF-004; TC-046 sign-in journey deferred | partial (fail-accepted on a11y) |
| FLOW-002 | TC-005, TC-008, TC-025, TC-026, TC-027 | logic pass | GAP-02 journey deferred | partial |
| FLOW-003 | TC-002, TC-003, TC-034 | logic pass except DEF-001 | DEF-001; GAP-02 | partial (fail-accepted) |
| FLOW-004 | TC-030, TC-031, TC-034 | logic pass except DEF-003 | DEF-003; GAP-02 | partial (fail-accepted) |
| FLOW-005 | TC-032, TC-033, TC-034 | logic pass except DEF-005 | DEF-005; GAP-02 | partial (fail-accepted) |
| FLOW-006 | TC-028 | validator pass; matcher blocked | GAP-01; DEF-006 | partial |
| FLOW-007 | TC-005, TC-027 | logic pass | GAP-02 | partial |
| FLOW-008 | TC-010 | logic pass | DEF-006; GAP-02 | partial |
| FLOW-009 | TC-013, TC-014 | logic pass except DEF-002 | DEF-002; GAP-02 | partial (fail-accepted) |
| FLOW-010 | TC-011, TC-036 | logic pass | GAP-02 | partial |
| FLOW-011 | TC-038, TC-039, TC-041 | guard pass; probe fail; live deferred | DEF-007; GAP-03; DEF-009 Retest pending | partial (fail-accepted) |

Flow coverage summary: 11 of 11 flows have executed evidence at some level; no flow has an end-to-end authenticated journey this cycle (GAP-02, deferred to DEV UAT).

## Remediation Status

| Remediation | Defect | Decision | Status | Retest Slice | Retest Status |
|---|---|---|---|---|---|
| REM-001 | DEF-001 | accepted-risk | waived | TS-01 | waived (not scheduled) |
| REM-002 | DEF-002 | accepted-risk | waived | TS-01 | waived (not scheduled) |
| REM-003 | DEF-003 | accepted-risk | waived | TS-03 | waived (not scheduled) |
| REM-004 | DEF-004 | accepted-risk | waived | TS-06, TS-05, TS-07 | waived (not scheduled) |
| REM-005 | DEF-005 | accepted-risk | waived | TS-03 | waived (not scheduled) |
| REM-006 | DEF-006 | accepted-risk | waived | TS-04, TS-05 | waived (not scheduled) |
| REM-007 | DEF-007 | accepted-risk | waived | TS-04 | waived (not scheduled) |
| REM-008 | DEF-008 | accepted-risk | waived | TS-04, TS-08 | waived (not scheduled) |
| REM-009 | DEF-009 | fix-existing-slice (CR-004, user-approved) | fixed-pending-retest | TS-04 (manual DEV after deploy) | pending |

## Slice QA Status

| Slice ID | Capability Obligations | Tests Required | Tests Created | Latest Result | Defects / Blockers | Waivers | Evidence | QA Status |
|---|---|---|---|---|---|---|---|---|
| S00 | unit-validation, component-validation, security-validation, build/static gate | unit, component, audit, build | yes | fail | DEF-006, DEF-008 | accepted-risk (client 2026-12-14) | TS-01, TS-02, TS-04, TS-08 records | waived |
| S01 | browser-e2e-validation, accessibility-validation, visual-parity-validation, component-validation, api-contract-validation | E2E smoke, axe, parity, guards | partial (Login component test deferred) | fail | DEF-004 | accepted-risk | TS-05, TS-06, TS-07, TS-04 records | waived |
| S02 | unit-validation, data-quality-validation | unit, data quality | yes | pass | none | none | TS-01, TS-03 records | ready |
| S03 | unit-validation | unit; journey UAT | partial | fail | DEF-001 | accepted-risk | TS-01 record | waived |
| S04 | unit-validation, component-validation | unit, component; UAT | partial | pass | none (UAT deferred) | none | TS-01, TS-02 records | pending |
| S05 | unit-validation | unit; UAT | partial | fail | DEF-002 | accepted-risk | TS-01 record | waived |
| S06 | data-quality-validation | data quality; matcher on DEV | partial | pass | GAP-01 blocked | none | TS-03 record | pending |
| S07 | unit-validation | unit; UAT | partial | pass | UAT deferred | none | TS-01 record | pending |
| S08 | unit-validation, security-validation, api-contract-validation | unit, guard | yes | fail | DEF-003, DEF-005 | accepted-risk | TS-03, TS-04 records | waived |
| S09 | unit-validation, api-contract-validation | unit, guard | yes | pass | none | none | TS-01, TS-04 records | ready |
| S10 | browser-e2e-validation | UAT | no | not-run | DEV credentials (deferred) | none | none | pending |
| S11 | browser-e2e-validation | UAT | no | not-run | DEV credentials (deferred) | none | none | pending |
| S12 | visual-parity-validation | manual review | no | not-run | DEV credentials (deferred) | none | none | pending |
| S13 | api-contract-validation, security-validation | contract, probe | partial (reconciled) | fail | DEF-007 | accepted-risk | TS-04 record | waived |

## Project Tool Capability Status

| Capability | Selected Tool | Selected Stack / Tool Family | Selection Status | Slices | Execution Profile | Evidence Expected | Latest Result | Readiness |
|---|---|---|---|---|---|---|---|---|
| unit-validation | Vitest 5.1.2 + jsdom; deno test 2.9.7 | React; Deno TypeScript | selected | S00, S02, S03, S04, S05, S07, S08, S09 | local | Vitest and Deno logs | fail (accepted-risk DEF-001, DEF-002, DEF-003, DEF-005) | ready |
| component-validation | Vitest + @testing-library/react | React | selected | S00, S01, S04 | local | Vitest log | pass | ready |
| api-contract-validation | deno test (guard level) | Deno TypeScript | selected | S01, S08, S09, S13 | local; DEV manual | Deno log | pass (guards); live contract not-run | partial |
| browser-e2e-validation | playwright-core + Chromium rev 1234 | browser | selected | S01 | local | e2e log, screenshots | pass (smoke) | ready |
| visual-parity-validation | screenshots + human review | browser | selected | S01 to S09 UI | local + manual | PNGs + notes | pass (SM-001) | partial |
| accessibility-validation | axe-core 4.14.1 | browser | selected | S01 | local | axe JSON | fail (accepted-risk DEF-004) | ready |
| security-validation | deno test, npm audit, reconciled probes | mixed | selected | S00, S08, S13 | local | logs, probe notes | fail (accepted-risk DEF-006, DEF-007, DEF-008) | partial |
| security-static-analysis | none | security | selection-pending | none | CI when adopted | none | not-run | blocked |
| test-data-management | synthetic fixtures + grep | mixed | selected | CS-001 | local | grep output | pass | ready |
| data-quality-validation | deno test | Deno TypeScript | selected | S02, S06 | local | Deno log | pass | ready |
| performance-validation | none | not-applicable | not-applicable | none | none | waiver | not-run | not-applicable |

## Capability Evidence Status

| Capability | Selected Stack / Tool Family | Required Scope | Test Case IDs | Test Slice Keys | Evidence Paths | Latest Result | Missing Evidence | Defects / Waivers / Blockers | Release Impact |
|---|---|---|---|---|---|---|---|---|---|
| unit-validation | React / Vitest + jsdom; Deno TypeScript / deno test | frontend and `_shared` pure logic | TC-001 to TC-014, TC-029 to TC-034 | TS-01-frontend-unit, TS-03-backend-unit | TS-01 and TS-03 execution records | fail | none | DEF-001, DEF-002, DEF-003, DEF-005 accepted-risk (waiver) | conditional (accepted-risk) |
| component-validation | React / Vitest + @testing-library/react | shared UI components | TC-015 to TC-024 | TS-02-frontend-component | TS-02 execution record | pass | TC-024 deferred | none | none |
| api-contract-validation | Deno TypeScript / deno test | guards and helpers; live contracts | TC-036 to TC-038, TC-041 | TS-04-api-contract | TS-04 execution record | pass | TC-041 deferred (DEV) | none | advisory |
| browser-e2e-validation | browser / playwright-core | login smoke; journeys | TC-042 to TC-046 | TS-05-browser-e2e-smoke | TS-05 execution record | pass | TC-046 deferred (DEV UAT) | none | advisory for journeys |
| visual-parity-validation | browser / screenshots + review | SM-001 to SM-011 | TC-050 to TC-061 | TS-07-visual-parity | TS-07 execution record | pass | TC-052 to TC-061 deferred | none | advisory |
| accessibility-validation | browser / axe-core | login | TC-047 to TC-049 | TS-06-accessibility | TS-06 execution record | fail | TC-049 deferred | DEF-004 accepted-risk (waiver) | conditional (accepted-risk) |
| security-validation | mixed | guards, redirect, audit, probes | TC-035, TC-039, TC-040, TC-065 | TS-03, TS-04, TS-08 | TS-03, TS-04, TS-08 execution records | fail | pgTAP pending (GAP-04); SAST pending (GAP-07) | DEF-006, DEF-007, DEF-008 accepted-risk (waiver) | conditional (accepted-risk) |
| test-data-management | grep + synthetic fixtures | harness fixtures | TC-066 | TS-08-build-static-gate | TS-08 execution record | pass | DEV clone date (UAT deferred) | none | none |
| data-quality-validation | Deno TypeScript / deno test | extraction validators | TC-025 to TC-028 | TS-03-backend-unit | TS-03 execution record | pass | DB-bound matcher (GAP-01 blocked) | none | none |
| performance-validation | not-applicable | none | none | none | none | waived | none | QA-DEC-013 waiver | none |

## Failed Test And Defect Summary

| Failure ID | Slice ID | Capability / Test Type | Failure Classification | Defect ID | Blocker | Owner | Retest Status | Disposition |
|---|---|---|---|---|---|---|---|---|
| FAIL-0001 | S03 | unit (TC-003) | product defect | DEF-001 | n/a | client (Brian) | not-required (waived) | accepted-risk |
| FAIL-0002 | S05 | unit (TC-014) | product defect | DEF-002 | n/a | client (Brian) | not-required (waived) | accepted-risk |
| FAIL-0003 | S08 | unit (TC-031) | product defect | DEF-003 | n/a | client (Brian) | not-required (waived) | accepted-risk |
| FAIL-0004 | S01 | accessibility (TC-047, TC-048) | product defect | DEF-004 | n/a | client (Brian) | not-required (waived) | accepted-risk |
| FAIL-0005 | S08 | unit (TC-032) | product defect | DEF-005 | n/a | client (Brian) | not-required (waived) | accepted-risk |
| FAIL-0006 | S00 | security (TC-040, reconciled) | product defect | DEF-006 | n/a | client (Brian) | not-required (waived) | accepted-risk |
| FAIL-0007 | S13 | security (TC-039, reconciled) | product defect | DEF-007 | n/a | client (Brian) | not-required (waived) | accepted-risk |
| FAIL-0008 | S00 | security (TC-065) | product defect | DEF-008 | n/a | client (Brian) | not-required (waived) | accepted-risk |

## QA Gate Notes

- Open critical/high defects: DEF-004 (high, a11y critical), DEF-006 (critical, security), DEF-007 (high, security) remain unfixed and are `accepted-risk` by client decision 2026-12-14; they are listed as accepted risks, not release blockers.
- Harness observation: HARNESS-OBS-01 — the e2e smoke builds with the root `.env` (PROD) and only aborts auth, function and non-GET Supabase requests; `npm run test:e2e` / `npm run quality` are not rerun until it blocks every Supabase request or uses a DEV env. TS-05, TS-06, TS-07 captures and TC-062 rely on the recorded result (backbone section 13) plus one pre-instruction rerun at 14:56 that saw zero Supabase requests.
- Blocked capabilities: security-static-analysis (selection-pending, resolution trigger hosted CI); authenticated UAT blocked from this workstation by RISK-ENV-01 until a DEV env is used explicitly.
- Pending required evidence: TC-024, TC-041, TC-046, TC-049, TC-052 to TC-061 (deferred); GAP-01 (blocked), GAP-04 (pending).
- Failed tests requiring remediation: none scheduled; FAIL-0001 to FAIL-0008 are waived (accepted-risk), REM-001 to REM-008 waived with fix designs preserved.
- Accepted risks or waivers: DEF-001 to DEF-008 (client waiver 2026-12-14); performance-validation (QA-DEC-013).
- Retest queue: DEF-001 to DEF-008 waived (resolution trigger: client reopens a risk, then rerun the owning test slice command); DEF-009 pending (TS-04 manual DEV check after CR-004 deploy to DEV; added after 05.05).
- Release recommendation: release quality gate reads conditional-pass with an accepted-risk rollup; the formal Test exit recommendation belongs to 05.07 QA Evidence Exit.

05.07 final gate notes (2026-12-14T16:40:00+05:30):

- Test exit recommendation: `conditional-pass` — see `stages/test/test-exit-report.md`. Basis: all eight test slices recorded; every failed check links to DEF-001 to DEF-008; every critical/high Defect (DEF-004, DEF-006, DEF-007) carries the client accepted-risk decision; REM-001 to REM-008 waived; Retest queue empty by waiver; each capability dispositioned on its own row.
- Conditions: carry DEF-006 and DEF-007 as live accepted security risks (QA recommends reopening REM-006 first); reopen DEF-003 before n8n cutover; run the deferred DEV UAT (TC-041, TC-046, TC-049, TC-052 to TC-061); fix HARNESS-OBS-01 before any e2e rerun; Retest DEF-009 on DEV before CR-004 is deployed to PROD.
- Selection-pending preserved: security-static-analysis (blocked, no hosted CI); pgTAP RLS tests (pending). Performance-validation stays waived (QA-DEC-013).
- Reconciliation: the change-validation rollup lists TS-07 as pending human review; the TS-07 execution record (15:18) records SM-001 parity passed. This dashboard follows the execution record.
- Unit test metrics rollup `stages/test/unit-test-metrics.md` is not yet written (pending, owner qa-architect).
- Scope guard: TS-01 to TS-08 evidence was taken on HEAD `8f2818b`; the only portal change since is the user-approved CR-004 edit to `supabase/functions/ingest-confirmation/index.ts` (DEF-009), which has no Test evidence yet.
- Distinction kept: this is a QA recommendation, not deployment approval; Deploy (`release-readiness-agent`, RG-06) owns release approval. No Defect is closed; the only fix made in this run is CR-004 for DEF-009 (working tree, not committed, not deployed).
