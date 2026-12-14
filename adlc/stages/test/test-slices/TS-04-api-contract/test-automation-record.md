# Test Automation Record

## Slice Identity

- Test Slice Key: TS-04-api-contract
- Test Slice Name: Auth guard and request contract checks with reconciled security probes
- Status: automation ready (assets implemented in the CR-001 harness; this record inventories them)
- Automation Owner: `qa-automation-engineer` (accountable: `qa-architect`)
- Source Test Slice Plan: `stages/test/test-slices/TS-04-api-contract/test-slice-plan.md`
- Path convention: `stages/test/test-slices/{testSliceKey}/test-automation-record.md` with {testSliceKey} = TS-04-api-contract

Run: 05.04 Implement Test Slice Automation, run `2026-12-14T15-15-00+05-30`. The assets were authored under change slice CS-001-automated-quality-gate (harness `adlc/qa-harness/`, read-only against the portal). This record documents assets, commands and evidence paths; execution pass/fail is recorded only by 05.05 Execute Test Slice.

## Automation Assets

| Asset ID | Path / Command | Capability | Selected Stack / Tool Family | Test Cases | Source Trace | Status | Evidence / Smoke Result | Notes |
|---|---|---|---|---|---|---|---|---|
| TS-04-A-01 | `adlc/qa-harness/tests/deno/auth_test.ts` | api-contract-validation; security-validation | Deno TypeScript / deno test; reconciled code review and probe | TC-036, TC-037, TC-038 | COV-011, COV-021, COV-022 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-04-A-02 | reconciliation: `supabase/functions/ingest-invoice/index.ts` lines 51-65 (02.02 security review) | api-contract-validation; security-validation | Deno TypeScript / deno test; reconciled code review and probe | TC-039 | COV-011, COV-021, COV-022 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-04-A-03 | reconciliation: backbone section 14 DEF-006 PROD read-only probe (orchestrator) | api-contract-validation; security-validation | Deno TypeScript / deno test; reconciled code review and probe | TC-040 | COV-011, COV-021, COV-022 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-04-A-04 | DEV manual protocol (not built) | api-contract-validation; security-validation | Deno TypeScript / deno test; reconciled code review and probe | TC-041 | COV-011, COV-021, COV-022 | deferred | not-applicable | manual or future automation |

## Capability Boundary

| Capability | Selected Tool | Selected Stack / Tool Family | Implemented Here | Execution Activity | Notes |
|---|---|---|---|---|---|
| browser-e2e-validation | playwright-core + Chromium | browser | no | 05.05 Execute Test Slice | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | screenshots + human review | browser | no | 05.05 Execute Test Slice | owned by TS-07-visual-parity |
| unit-validation | Vitest + jsdom; deno test | React; Deno TypeScript | no | 05.05 Execute Test Slice | Keep separate from component validation. Owned by TS-01 / TS-03. |
| component-validation | Vitest + @testing-library/react | React | no | 05.05 Execute Test Slice | Keep separate from unit validation. Owned by TS-02. |
| api-contract-validation | deno test | Deno TypeScript | yes | 05.05 Execute Test Slice | guard level; live DEV contracts deferred |
| accessibility-validation | axe-core | browser | no | 05.05 Execute Test Slice | owned by TS-06 |
| security-validation | deno test, npm audit, reconciled probes | mixed | yes | 05.05 Execute Test Slice | reported separately from the other capabilities of this slice |
| data-quality-validation | deno test | Deno TypeScript | no | 05.05 Execute Test Slice | owned by TS-03 |
| test-data-management | grep + synthetic fixtures | mixed | no | 05.05 Execute Test Slice | owned by TS-08 |
| performance-validation | none | not-applicable | no | none | waived (QA-DEC-013) |

## Automation Disposition By Capability

| Capability | Selected Stack / Tool Family | Test Case IDs | Automation Disposition | Asset / Command | Evidence Output | Blocker / Waiver / Notes |
|---|---|---|---|---|---|---|
| unit-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-01-frontend-unit / TS-03-backend-unit |
| component-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-02-frontend-component |
| api-contract-validation | Deno TypeScript / deno test; reconciled code review and probe | TC-036, TC-037, TC-038, TC-041 | automated | `npm run test:deno` (`tests/deno/auth_test.ts`) plus reconciliation of DEF-006 / DEF-007 evidence | summary lines in the execution record | deferred: TC-041 |
| browser-e2e-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-07-visual-parity |
| accessibility-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-06-accessibility |
| security-validation | Deno TypeScript / deno test; reconciled code review and probe | TC-039, TC-040 | manual | `npm run test:deno` (`tests/deno/auth_test.ts`) plus reconciliation of DEF-006 / DEF-007 evidence | summary lines in the execution record | deferred: TC-041 |
| test-data-management | not-applicable in this slice | none | not-applicable | none | none | owned by TS-08-build-static-gate |
| data-quality-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-03-backend-unit |
| performance-validation | not-applicable in this slice | none | not-applicable | none | none | owned by none (waived, QA-DEC-013) |

Per test case:

| Test Case ID | Automation Disposition | Asset |
|---|---|---|
| TC-036 | automated | `adlc/qa-harness/tests/deno/auth_test.ts` |
| TC-037 | automated | `adlc/qa-harness/tests/deno/auth_test.ts` |
| TC-038 | automated | `adlc/qa-harness/tests/deno/auth_test.ts` |
| TC-039 | manual (reconciled evidence) | reconciliation: `supabase/functions/ingest-invoice/index.ts` lines 51-65 (02.02 security review) |
| TC-040 | manual (reconciled evidence) | reconciliation: backbone section 14 DEF-006 PROD read-only probe (orchestrator) |
| TC-041 | manual (deferred) | DEV manual protocol (not built) |

## UI Contract Automation Mapping

Use this section when browser-e2e-validation or visual-parity-validation is in scope. Automation should verify screen mock and UI contract continuity, not only content presence.

| Mock ID | UI Contract Path | Route / State | Checks Implemented | Evidence Output | Status | Notes |
|---|---|---|---|---|---|---|
| not-applicable | not-applicable | not-applicable | not-applicable | not-applicable | not-applicable | no UI surface in this slice |

## Commands

| Command | Purpose | Scope Guard | Status | Notes |
|---|---|---|---|---|
| `npm run test:deno` (`tests/deno/auth_test.ts`) plus reconciliation of DEF-006 / DEF-007 evidence | run TS-04-api-contract | read-only against the portal; no password typed | ready | run from `adlc/qa-harness` unless stated; makes no Supabase request |
| `npm run quality` | full harness gate (test + test:deno + test:e2e) | same | blocked | includes `test:e2e` (HARNESS-OBS-01); run `npm test` and `npm run test:deno` separately meanwhile |

## Evidence Capture

| Evidence Kind | Path / Convention | Produced By | Status |
|---|---|---|---|
| Command summary lines + timestamps | `stages/test/test-slices/TS-04-api-contract/test-execution-record.md` (Evidence Inventory) | 05.05 | configured |
| Raw logs | session scratch area, summarised verbatim in the execution record | runner stdout | configured |
| Binary artifacts | not-applicable | none | not-applicable |

## Handoff To Execution

- Ready for `05.05 Execute Test Slice`: yes
- Known blockers: TC-041 deferred (DEV credentials or not yet automated); RISK-ENV-01 (local `.env` targets PROD: never run authenticated cases from this workstation)
- Waivers / accepted risks: DEF-006, DEF-007 accepted-risk (client waiver 2026-12-14); defect probes stay as expected-fail / ignored tests; performance-validation waived (QA-DEC-013)
- Do not claim execution pass/fail from this record.
