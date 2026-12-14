# Test Automation Record

## Slice Identity

- Test Slice Key: TS-07-visual-parity
- Test Slice Name: Screen mock visual parity review
- Status: automation ready (assets implemented in the CR-001 harness; this record inventories them)
- Automation Owner: `qa-automation-engineer` (accountable: `qa-architect`)
- Source Test Slice Plan: `stages/test/test-slices/TS-07-visual-parity/test-slice-plan.md`
- Path convention: `stages/test/test-slices/{testSliceKey}/test-automation-record.md` with {testSliceKey} = TS-07-visual-parity

Run: 05.04 Implement Test Slice Automation, run `2026-12-14T15-15-00+05-30`. The assets were authored under change slice CS-001-automated-quality-gate (harness `adlc/qa-harness/`, read-only against the portal). This record documents assets, commands and evidence paths; execution pass/fail is recorded only by 05.05 Execute Test Slice.

## Automation Assets

| Asset ID | Path / Command | Capability | Selected Stack / Tool Family | Test Cases | Source Trace | Status | Evidence / Smoke Result | Notes |
|---|---|---|---|---|---|---|---|---|
| TS-07-A-01 | portal captures in `tests/e2e/smoke.mjs` (login-desktop.png, login-mobile.png) | visual-parity-validation | browser / playwright-core screenshots + human review | TC-050, TC-051 | COV-001, COV-006, COV-012, COV-020, COV-023 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-07-A-02 | `adlc/qa-harness/tests/e2e/render-mock.mjs` (new in this activity: renders a mock HTML to PNG, all non-file requests aborted) | visual-parity-validation | browser / playwright-core screenshots + human review | TC-050, TC-051 | COV-001, COV-006, COV-012, COV-020, COV-023 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-07-A-03 | manual DEV screenshot protocol (not built) | visual-parity-validation | browser / playwright-core screenshots + human review | TC-052 to TC-061 | COV-001, COV-006, COV-012, COV-020, COV-023 | deferred | not-applicable | manual or future automation |

## Capability Boundary

| Capability | Selected Tool | Selected Stack / Tool Family | Implemented Here | Execution Activity | Notes |
|---|---|---|---|---|---|
| browser-e2e-validation | playwright-core + Chromium | browser | no | 05.05 Execute Test Slice | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | screenshots + human review | browser | yes | 05.05 Execute Test Slice | SM-001 captures + mock render helper; SM-002 to SM-011 deferred |
| unit-validation | Vitest + jsdom; deno test | React; Deno TypeScript | no | 05.05 Execute Test Slice | Keep separate from component validation. Owned by TS-01 / TS-03. |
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
| unit-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-01-frontend-unit / TS-03-backend-unit |
| component-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-02-frontend-component |
| api-contract-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-04-api-contract |
| browser-e2e-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | browser / playwright-core screenshots + human review | TC-050 to TC-061 | manual | `npm run test:e2e` (portal captures) + `node tests/e2e/render-mock.mjs SM-001-login` + side-by-side human review | summary lines in the execution record | deferred: TC-052, TC-053, TC-054, TC-055, TC-056, TC-057, TC-058, TC-059, TC-060, TC-061 |
| accessibility-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-06-accessibility |
| security-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-03 / TS-04 / TS-08 |
| test-data-management | not-applicable in this slice | none | not-applicable | none | none | owned by TS-08-build-static-gate |
| data-quality-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-03-backend-unit |
| performance-validation | not-applicable in this slice | none | not-applicable | none | none | owned by none (waived, QA-DEC-013) |

Per test case:

| Test Case ID | Automation Disposition | Asset |
|---|---|---|
| TC-050 | manual review of automated captures | portal captures in `tests/e2e/smoke.mjs` (login-desktop.png, login-mobile.png) |
| TC-051 | manual review of automated captures | portal captures in `tests/e2e/smoke.mjs` (login-desktop.png, login-mobile.png) |
| TC-052 | manual (deferred) | manual DEV screenshot protocol (not built) |
| TC-053 | manual (deferred) | manual DEV screenshot protocol (not built) |
| TC-054 | manual (deferred) | manual DEV screenshot protocol (not built) |
| TC-055 | manual (deferred) | manual DEV screenshot protocol (not built) |
| TC-056 | manual (deferred) | manual DEV screenshot protocol (not built) |
| TC-057 | manual (deferred) | manual DEV screenshot protocol (not built) |
| TC-058 | manual (deferred) | manual DEV screenshot protocol (not built) |
| TC-059 | manual (deferred) | manual DEV screenshot protocol (not built) |
| TC-060 | manual (deferred) | manual DEV screenshot protocol (not built) |
| TC-061 | manual (deferred) | manual DEV screenshot protocol (not built) |

## UI Contract Automation Mapping

Use this section when browser-e2e-validation or visual-parity-validation is in scope. Automation should verify screen mock and UI contract continuity, not only content presence.

| Mock ID | UI Contract Path | Route / State | Checks Implemented | Evidence Output | Status | Notes |
|---|---|---|---|---|---|---|
| SM-001 | `stages/design/ui-design/screen-mocks/SM-001-login.ui-contract.md` | `/` signed out; `/admin` deep link; 390 px | screenshot, responsive viewport | `adlc/qa-harness/tests/e2e/artifacts/login-desktop.png` | ready | sidecar present (produced by 02.08; refreshed 2026-12-14) |
| SM-002 to SM-011 | `stages/design/ui-design/screen-mocks/SM-0NN-*.ui-contract.md` | authenticated screens | none | none | blocked | DEV credentials (ENV-BLK-01) |

## Commands

| Command | Purpose | Scope Guard | Status | Notes |
|---|---|---|---|---|
| `npm run test:e2e` (portal captures) + `node tests/e2e/render-mock.mjs SM-001-login` + side-by-side human review | run TS-07-visual-parity | read-only against the portal; no password typed | blocked | HARNESS-OBS-01: do not rerun `npm run test:e2e` until the smoke blocks every Supabase request or builds with a DEV env; current evidence = recorded result |
| `npm run quality` | full harness gate (test + test:deno + test:e2e) | same | blocked | includes `test:e2e` (HARNESS-OBS-01); run `npm test` and `npm run test:deno` separately meanwhile |

## Evidence Capture

| Evidence Kind | Path / Convention | Produced By | Status |
|---|---|---|---|
| Command summary lines + timestamps | `stages/test/test-slices/TS-07-visual-parity/test-execution-record.md` (Evidence Inventory) | 05.05 | configured |
| Raw logs | session scratch area, summarised verbatim in the execution record | runner stdout | configured |
| Binary artifacts | `adlc/qa-harness/tests/e2e/artifacts/` (git-ignored) | `smoke.mjs` / `render-mock.mjs` | configured |

## Handoff To Execution

- Ready for `05.05 Execute Test Slice`: yes
- Known blockers: TC-052, TC-053, TC-054, TC-055, TC-056, TC-057, TC-058, TC-059, TC-060, TC-061 deferred (DEV credentials or not yet automated); RISK-ENV-01 (local `.env` targets PROD: never run authenticated cases from this workstation); HARNESS-OBS-01 (e2e build uses the PROD `.env` and only auth, function and non-GET Supabase requests are aborted: no rerun until fixed)
- Waivers / accepted risks: none; performance-validation waived (QA-DEC-013)
- Do not claim execution pass/fail from this record.
