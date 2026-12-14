# Test Automation Record

## Slice Identity

- Test Slice Key: TS-01-frontend-unit
- Test Slice Name: Frontend pure-logic unit tests
- Status: automation ready (assets implemented in the CR-001 harness; this record inventories them)
- Automation Owner: `qa-automation-engineer` (accountable: `qa-architect`)
- Source Test Slice Plan: `stages/test/test-slices/TS-01-frontend-unit/test-slice-plan.md`
- Path convention: `stages/test/test-slices/{testSliceKey}/test-automation-record.md` with {testSliceKey} = TS-01-frontend-unit

Run: 05.04 Implement Test Slice Automation, run `2026-12-14T15-15-00+05-30`. The assets were authored under change slice CS-001-automated-quality-gate (harness `adlc/qa-harness/`, read-only against the portal). This record documents assets, commands and evidence paths; execution pass/fail is recorded only by 05.05 Execute Test Slice.

## Automation Assets

| Asset ID | Path / Command | Capability | Selected Stack / Tool Family | Test Cases | Source Trace | Status | Evidence / Smoke Result | Notes |
|---|---|---|---|---|---|---|---|---|
| TS-01-A-01 | `adlc/qa-harness/tests/unit/tokens.test.js` | unit-validation | React / Vitest 5.1.2 + jsdom | TC-001 to TC-004 | COV-003, COV-004, COV-006, COV-010, COV-012, COV-018 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-01-A-02 | `tests/unit/documentJobs.test.js` | unit-validation | React / Vitest 5.1.2 + jsdom | TC-005, TC-006 | COV-003, COV-004, COV-006, COV-010, COV-012, COV-018 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-01-A-03 | `tests/unit/errors.test.js` | unit-validation | React / Vitest 5.1.2 + jsdom | TC-007 | COV-003, COV-004, COV-006, COV-010, COV-012, COV-018 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-01-A-04 | `tests/unit/files.test.js` | unit-validation | React / Vitest 5.1.2 + jsdom | TC-008, TC-009 | COV-003, COV-004, COV-006, COV-010, COV-012, COV-018 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-01-A-05 | `tests/unit/masterFilters.test.js` | unit-validation | React / Vitest 5.1.2 + jsdom | TC-010 | COV-003, COV-004, COV-006, COV-010, COV-012, COV-018 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-01-A-06 | `tests/unit/alerts.test.js` | unit-validation | React / Vitest 5.1.2 + jsdom | TC-011 | COV-003, COV-004, COV-006, COV-010, COV-012, COV-018 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-01-A-07 | `tests/unit/usePersistentState.test.js` | unit-validation | React / Vitest 5.1.2 + jsdom | TC-012 | COV-003, COV-004, COV-006, COV-010, COV-012, COV-018 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-01-A-08 | `tests/unit/useDateRange.test.js` | unit-validation | React / Vitest 5.1.2 + jsdom | TC-013, TC-014 | COV-003, COV-004, COV-006, COV-010, COV-012, COV-018 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-01-A-09 | `adlc/qa-harness/vitest.config.js` + `tests/setup.js` | unit-validation | React / Vitest 5.1.2 + jsdom | all | COV-003, COV-004, COV-006, COV-010, COV-012, COV-018 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |

## Capability Boundary

| Capability | Selected Tool | Selected Stack / Tool Family | Implemented Here | Execution Activity | Notes |
|---|---|---|---|---|---|
| browser-e2e-validation | playwright-core + Chromium | browser | no | 05.05 Execute Test Slice | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | screenshots + human review | browser | no | 05.05 Execute Test Slice | owned by TS-07-visual-parity |
| unit-validation | Vitest + jsdom; deno test | React; Deno TypeScript | yes | 05.05 Execute Test Slice | Keep separate from component validation.  |
| component-validation | Vitest + @testing-library/react | React | no | 05.05 Execute Test Slice | Keep separate from unit validation. Owned by TS-02. |
| api-contract-validation | deno test | Deno TypeScript | no | 05.05 Execute Test Slice | owned by TS-04 |
| accessibility-validation | axe-core | browser | no | 05.05 Execute Test Slice | owned by TS-06 |
| security-validation | deno test, npm audit, reconciled probes | mixed | no | 05.05 Execute Test Slice | owned by TS-03 / TS-04 / TS-08 |
| data-quality-validation | deno test | Deno TypeScript | no | 05.05 Execute Test Slice | owned by TS-03 |
| test-data-management | grep + synthetic fixtures | mixed | no | 05.05 Execute Test Slice | owned by TS-08 |
| performance-validation | none | not-applicable | no | none | waived (QA-DEC-013) |

## Automation Disposition By Capability

| Capability | Selected Stack / Tool Family | Test Case IDs | Automation Disposition | Asset / Command | Evidence Output | Blocker / Waiver / Notes |
|---|---|---|---|---|---|---|
| unit-validation | React / Vitest 5.1.2 + jsdom | TC-001 to TC-014 | automated | `npm test` in `adlc/qa-harness` (files under `tests/unit/`) | summary lines in the execution record | none |
| component-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-02-frontend-component |
| api-contract-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-04-api-contract |
| browser-e2e-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-07-visual-parity |
| accessibility-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-06-accessibility |
| security-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-03 / TS-04 / TS-08 |
| test-data-management | not-applicable in this slice | none | not-applicable | none | none | owned by TS-08-build-static-gate |
| data-quality-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-03-backend-unit |
| performance-validation | not-applicable in this slice | none | not-applicable | none | none | owned by none (waived, QA-DEC-013) |

Per test case:

| Test Case ID | Automation Disposition | Asset |
|---|---|---|
| TC-001 | automated | `adlc/qa-harness/tests/unit/tokens.test.js` |
| TC-002 | automated | `adlc/qa-harness/tests/unit/tokens.test.js` |
| TC-003 | automated | `adlc/qa-harness/tests/unit/tokens.test.js` |
| TC-004 | automated | `adlc/qa-harness/tests/unit/tokens.test.js` |
| TC-005 | automated | `tests/unit/documentJobs.test.js` |
| TC-006 | automated | `tests/unit/documentJobs.test.js` |
| TC-007 | automated | `tests/unit/errors.test.js` |
| TC-008 | automated | `tests/unit/files.test.js` |
| TC-009 | automated | `tests/unit/files.test.js` |
| TC-010 | automated | `tests/unit/masterFilters.test.js` |
| TC-011 | automated | `tests/unit/alerts.test.js` |
| TC-012 | automated | `tests/unit/usePersistentState.test.js` |
| TC-013 | automated | `tests/unit/useDateRange.test.js` |
| TC-014 | automated | `tests/unit/useDateRange.test.js` |

## UI Contract Automation Mapping

Use this section when browser-e2e-validation or visual-parity-validation is in scope. Automation should verify screen mock and UI contract continuity, not only content presence.

| Mock ID | UI Contract Path | Route / State | Checks Implemented | Evidence Output | Status | Notes |
|---|---|---|---|---|---|---|
| not-applicable | not-applicable | not-applicable | not-applicable | not-applicable | not-applicable | no UI surface in this slice |

## Commands

| Command | Purpose | Scope Guard | Status | Notes |
|---|---|---|---|---|
| `npm test` in `adlc/qa-harness` (files under `tests/unit/`) | run TS-01-frontend-unit | read-only against the portal; no password typed | ready | run from `adlc/qa-harness` unless stated; makes no Supabase request |
| `npm run quality` | full harness gate (test + test:deno + test:e2e) | same | blocked | includes `test:e2e` (HARNESS-OBS-01); run `npm test` and `npm run test:deno` separately meanwhile |

## Evidence Capture

| Evidence Kind | Path / Convention | Produced By | Status |
|---|---|---|---|
| Command summary lines + timestamps | `stages/test/test-slices/TS-01-frontend-unit/test-execution-record.md` (Evidence Inventory) | 05.05 | configured |
| Raw logs | session scratch area, summarised verbatim in the execution record | runner stdout | configured |
| Binary artifacts | not-applicable | none | not-applicable |

## Handoff To Execution

- Ready for `05.05 Execute Test Slice`: yes
- Known blockers: RISK-ENV-01 (local `.env` targets PROD: never run authenticated cases from this workstation)
- Waivers / accepted risks: DEF-001, DEF-002 accepted-risk (client waiver 2026-12-14); defect probes stay as expected-fail / ignored tests; performance-validation waived (QA-DEC-013)
- Do not claim execution pass/fail from this record.
