# Test Automation Record

## Slice Identity

- Test Slice Key: TS-02-frontend-component
- Test Slice Name: Shared UI component tests
- Status: automation ready (assets implemented in the CR-001 harness; this record inventories them)
- Automation Owner: `qa-automation-engineer` (accountable: `qa-architect`)
- Source Test Slice Plan: `stages/test/test-slices/TS-02-frontend-component/test-slice-plan.md`
- Path convention: `stages/test/test-slices/{testSliceKey}/test-automation-record.md` with {testSliceKey} = TS-02-frontend-component

Run: 05.04 Implement Test Slice Automation, run `2026-12-14T15-15-00+05-30`. The assets were authored under change slice CS-001-automated-quality-gate (harness `adlc/qa-harness/`, read-only against the portal). This record documents assets, commands and evidence paths; execution pass/fail is recorded only by 05.05 Execute Test Slice.

## Automation Assets

| Asset ID | Path / Command | Capability | Selected Stack / Tool Family | Test Cases | Source Trace | Status | Evidence / Smoke Result | Notes |
|---|---|---|---|---|---|---|---|---|
| TS-02-A-01 | `adlc/qa-harness/tests/component/StatusPill.test.jsx` | component-validation | React / Vitest + @testing-library/react 16.3.3 | TC-015 | COV-001, COV-006, COV-010 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-02-A-02 | `adlc/qa-harness/tests/component/ui.test.jsx` | component-validation | React / Vitest + @testing-library/react 16.3.3 | TC-016 to TC-023 | COV-001, COV-006, COV-010 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-02-A-03 | Login component test (not yet written) | component-validation | React / Vitest + @testing-library/react 16.3.3 | TC-024 | COV-001, COV-006, COV-010 | deferred | not-applicable | manual or future automation |

## Capability Boundary

| Capability | Selected Tool | Selected Stack / Tool Family | Implemented Here | Execution Activity | Notes |
|---|---|---|---|---|---|
| browser-e2e-validation | playwright-core + Chromium | browser | no | 05.05 Execute Test Slice | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | screenshots + human review | browser | no | 05.05 Execute Test Slice | owned by TS-07-visual-parity |
| unit-validation | Vitest + jsdom; deno test | React; Deno TypeScript | no | 05.05 Execute Test Slice | Keep separate from component validation. Owned by TS-01 / TS-03. |
| component-validation | Vitest + @testing-library/react | React | yes | 05.05 Execute Test Slice | Keep separate from unit validation.  |
| api-contract-validation | deno test | Deno TypeScript | no | 05.05 Execute Test Slice | owned by TS-04 |
| accessibility-validation | axe-core | browser | no | 05.05 Execute Test Slice | owned by TS-06 |
| security-validation | deno test, npm audit, reconciled probes | mixed | no | 05.05 Execute Test Slice | owned by TS-03 / TS-04 / TS-08 |
| data-quality-validation | deno test | Deno TypeScript | no | 05.05 Execute Test Slice | owned by TS-03 |
| test-data-management | grep + synthetic fixtures | mixed | no | 05.05 Execute Test Slice | owned by TS-08 |
| performance-validation | none | not-applicable | no | none | waived (QA-DEC-013) |

## Automation Disposition By Capability

| Capability | Selected Stack / Tool Family | Test Case IDs | Automation Disposition | Asset / Command | Evidence Output | Blocker / Waiver / Notes |
|---|---|---|---|---|---|---|
| unit-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-01-frontend-unit / TS-03-backend-unit |
| component-validation | React / Vitest + @testing-library/react 16.3.3 | TC-015 to TC-024 | automated | `npm test` in `adlc/qa-harness` (files under `tests/component/`) | summary lines in the execution record | deferred: TC-024 |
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
| TC-015 | automated | `adlc/qa-harness/tests/component/StatusPill.test.jsx` |
| TC-016 | automated | `adlc/qa-harness/tests/component/ui.test.jsx` |
| TC-017 | automated | `adlc/qa-harness/tests/component/ui.test.jsx` |
| TC-018 | automated | `adlc/qa-harness/tests/component/ui.test.jsx` |
| TC-019 | automated | `adlc/qa-harness/tests/component/ui.test.jsx` |
| TC-020 | automated | `adlc/qa-harness/tests/component/ui.test.jsx` |
| TC-021 | automated | `adlc/qa-harness/tests/component/ui.test.jsx` |
| TC-022 | automated | `adlc/qa-harness/tests/component/ui.test.jsx` |
| TC-023 | automated | `adlc/qa-harness/tests/component/ui.test.jsx` |
| TC-024 | deferred | Login component test (not yet written) |

## UI Contract Automation Mapping

Use this section when browser-e2e-validation or visual-parity-validation is in scope. Automation should verify screen mock and UI contract continuity, not only content presence.

| Mock ID | UI Contract Path | Route / State | Checks Implemented | Evidence Output | Status | Notes |
|---|---|---|---|---|---|---|
| not-applicable | not-applicable | not-applicable | not-applicable | not-applicable | not-applicable | no UI surface in this slice |

## Commands

| Command | Purpose | Scope Guard | Status | Notes |
|---|---|---|---|---|
| `npm test` in `adlc/qa-harness` (files under `tests/component/`) | run TS-02-frontend-component | read-only against the portal; no password typed | ready | run from `adlc/qa-harness` unless stated; makes no Supabase request |
| `npm run quality` | full harness gate (test + test:deno + test:e2e) | same | blocked | includes `test:e2e` (HARNESS-OBS-01); run `npm test` and `npm run test:deno` separately meanwhile |

## Evidence Capture

| Evidence Kind | Path / Convention | Produced By | Status |
|---|---|---|---|
| Command summary lines + timestamps | `stages/test/test-slices/TS-02-frontend-component/test-execution-record.md` (Evidence Inventory) | 05.05 | configured |
| Raw logs | session scratch area, summarised verbatim in the execution record | runner stdout | configured |
| Binary artifacts | not-applicable | none | not-applicable |

## Handoff To Execution

- Ready for `05.05 Execute Test Slice`: yes
- Known blockers: TC-024 deferred (DEV credentials or not yet automated); RISK-ENV-01 (local `.env` targets PROD: never run authenticated cases from this workstation)
- Waivers / accepted risks: none; performance-validation waived (QA-DEC-013)
- Do not claim execution pass/fail from this record.
