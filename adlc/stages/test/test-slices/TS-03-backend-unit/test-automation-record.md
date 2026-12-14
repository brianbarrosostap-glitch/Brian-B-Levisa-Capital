# Test Automation Record

## Slice Identity

- Test Slice Key: TS-03-backend-unit
- Test Slice Name: Edge-function shared module unit and data-quality tests
- Status: automation ready (assets implemented in the CR-001 harness; this record inventories them)
- Automation Owner: `qa-automation-engineer` (accountable: `qa-architect`)
- Source Test Slice Plan: `stages/test/test-slices/TS-03-backend-unit/test-slice-plan.md`
- Path convention: `stages/test/test-slices/{testSliceKey}/test-automation-record.md` with {testSliceKey} = TS-03-backend-unit

Run: 05.04 Implement Test Slice Automation, run `2026-12-14T15-15-00+05-30`. The assets were authored under change slice CS-001-automated-quality-gate (harness `adlc/qa-harness/`, read-only against the portal). This record documents assets, commands and evidence paths; execution pass/fail is recorded only by 05.05 Execute Test Slice.

## Automation Assets

| Asset ID | Path / Command | Capability | Selected Stack / Tool Family | Test Cases | Source Trace | Status | Evidence / Smoke Result | Notes |
|---|---|---|---|---|---|---|---|---|
| TS-03-A-01 | `adlc/qa-harness/tests/deno/extract_test.ts` | unit-validation; data-quality-validation; security-validation | Deno TypeScript / deno test 2.9.7 | TC-025 to TC-028 | COV-004, COV-005, COV-008, COV-013, COV-016, COV-017 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-03-A-02 | `tests/deno/files_test.ts` | unit-validation; data-quality-validation; security-validation | Deno TypeScript / deno test 2.9.7 | TC-029 | COV-004, COV-005, COV-008, COV-013, COV-016, COV-017 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-03-A-03 | `tests/deno/mailParse_test.ts` | unit-validation; data-quality-validation; security-validation | Deno TypeScript / deno test 2.9.7 | TC-030 to TC-033 | COV-004, COV-005, COV-008, COV-013, COV-016, COV-017 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-03-A-04 | `tests/deno/templates_test.ts` | unit-validation; data-quality-validation; security-validation | Deno TypeScript / deno test 2.9.7 | TC-034 | COV-004, COV-005, COV-008, COV-013, COV-016, COV-017 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-03-A-05 | `tests/deno/mailer_test.ts` | unit-validation; data-quality-validation; security-validation | Deno TypeScript / deno test 2.9.7 | TC-035 | COV-004, COV-005, COV-008, COV-013, COV-016, COV-017 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-03-A-06 | `tests/deno/deno.json` (import map, no lock) | unit-validation; data-quality-validation; security-validation | Deno TypeScript / deno test 2.9.7 | all | COV-004, COV-005, COV-008, COV-013, COV-016, COV-017 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |

## Capability Boundary

| Capability | Selected Tool | Selected Stack / Tool Family | Implemented Here | Execution Activity | Notes |
|---|---|---|---|---|---|
| browser-e2e-validation | playwright-core + Chromium | browser | no | 05.05 Execute Test Slice | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | screenshots + human review | browser | no | 05.05 Execute Test Slice | owned by TS-07-visual-parity |
| unit-validation | Vitest + jsdom; deno test | React; Deno TypeScript | yes | 05.05 Execute Test Slice | Keep separate from component validation.  |
| component-validation | Vitest + @testing-library/react | React | no | 05.05 Execute Test Slice | Keep separate from unit validation. Owned by TS-02. |
| api-contract-validation | deno test | Deno TypeScript | no | 05.05 Execute Test Slice | owned by TS-04 |
| accessibility-validation | axe-core | browser | no | 05.05 Execute Test Slice | owned by TS-06 |
| security-validation | deno test, npm audit, reconciled probes | mixed | yes | 05.05 Execute Test Slice | reported separately from the other capabilities of this slice |
| data-quality-validation | deno test | Deno TypeScript | yes | 05.05 Execute Test Slice | validators and normalisers |
| test-data-management | grep + synthetic fixtures | mixed | no | 05.05 Execute Test Slice | owned by TS-08 |
| performance-validation | none | not-applicable | no | none | waived (QA-DEC-013) |

## Automation Disposition By Capability

| Capability | Selected Stack / Tool Family | Test Case IDs | Automation Disposition | Asset / Command | Evidence Output | Blocker / Waiver / Notes |
|---|---|---|---|---|---|---|
| unit-validation | Deno TypeScript / deno test 2.9.7 | TC-029 to TC-034 | automated | `npm run test:deno` in `adlc/qa-harness` | summary lines in the execution record | none |
| component-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-02-frontend-component |
| api-contract-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-04-api-contract |
| browser-e2e-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-07-visual-parity |
| accessibility-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-06-accessibility |
| security-validation | Deno TypeScript / deno test 2.9.7 | TC-035 | automated | `npm run test:deno` in `adlc/qa-harness` | summary lines in the execution record | none |
| test-data-management | not-applicable in this slice | none | not-applicable | none | none | owned by TS-08-build-static-gate |
| data-quality-validation | Deno TypeScript / deno test 2.9.7 | TC-025 to TC-028 | automated | `npm run test:deno` in `adlc/qa-harness` | summary lines in the execution record | none |
| performance-validation | not-applicable in this slice | none | not-applicable | none | none | owned by none (waived, QA-DEC-013) |

Per test case:

| Test Case ID | Automation Disposition | Asset |
|---|---|---|
| TC-025 | automated | `adlc/qa-harness/tests/deno/extract_test.ts` |
| TC-026 | automated | `adlc/qa-harness/tests/deno/extract_test.ts` |
| TC-027 | automated | `adlc/qa-harness/tests/deno/extract_test.ts` |
| TC-028 | automated | `adlc/qa-harness/tests/deno/extract_test.ts` |
| TC-029 | automated | `tests/deno/files_test.ts` |
| TC-030 | automated | `tests/deno/mailParse_test.ts` |
| TC-031 | automated | `tests/deno/mailParse_test.ts` |
| TC-032 | automated | `tests/deno/mailParse_test.ts` |
| TC-033 | automated | `tests/deno/mailParse_test.ts` |
| TC-034 | automated | `tests/deno/templates_test.ts` |
| TC-035 | automated | `tests/deno/mailer_test.ts` |

## UI Contract Automation Mapping

Use this section when browser-e2e-validation or visual-parity-validation is in scope. Automation should verify screen mock and UI contract continuity, not only content presence.

| Mock ID | UI Contract Path | Route / State | Checks Implemented | Evidence Output | Status | Notes |
|---|---|---|---|---|---|---|
| not-applicable | not-applicable | not-applicable | not-applicable | not-applicable | not-applicable | no UI surface in this slice |

## Commands

| Command | Purpose | Scope Guard | Status | Notes |
|---|---|---|---|---|
| `npm run test:deno` in `adlc/qa-harness` | run TS-03-backend-unit | read-only against the portal; no password typed | ready | run from `adlc/qa-harness` unless stated; makes no Supabase request |
| `npm run quality` | full harness gate (test + test:deno + test:e2e) | same | blocked | includes `test:e2e` (HARNESS-OBS-01); run `npm test` and `npm run test:deno` separately meanwhile |

## Evidence Capture

| Evidence Kind | Path / Convention | Produced By | Status |
|---|---|---|---|
| Command summary lines + timestamps | `stages/test/test-slices/TS-03-backend-unit/test-execution-record.md` (Evidence Inventory) | 05.05 | configured |
| Raw logs | session scratch area, summarised verbatim in the execution record | runner stdout | configured |
| Binary artifacts | not-applicable | none | not-applicable |

## Handoff To Execution

- Ready for `05.05 Execute Test Slice`: yes
- Known blockers: RISK-ENV-01 (local `.env` targets PROD: never run authenticated cases from this workstation)
- Waivers / accepted risks: DEF-003, DEF-005 accepted-risk (client waiver 2026-12-14); defect probes stay as expected-fail / ignored tests; performance-validation waived (QA-DEC-013)
- Do not claim execution pass/fail from this record.
