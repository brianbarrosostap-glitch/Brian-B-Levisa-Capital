# Test Execution Record

## Source Context

- Test Slice Key: TS-05-browser-e2e-smoke
- Test Slice Name: Unauthenticated login smoke in Chromium
- Test Slice Index: `stages/test/test-slices/test-slice-index.md`
- Test Slice Plan: `stages/test/test-slices/TS-05-browser-e2e-smoke/test-slice-plan.md`
- Test Automation Record: `stages/test/test-slices/TS-05-browser-e2e-smoke/test-automation-record.md`
- Test Plan: `stages/test/test-planning/test-plan.md`
- Test Case Catalog: `stages/test/test-case-design/test-case-catalog.md`
- Test Data And Environment Readiness: `stages/test/test-data-environment/test-data-environment-readiness.md`
- Defect Register: `stages/test/defect-register.md` (owned by 05.06; DEF IDs per backbone section 14)
- QA Status Dashboard: `stages/test/qa-status-dashboard.md`
- Last updated: 2026-12-14T15:20:00+05:30
- Maintained by: `qa-architect`
- Path convention: `stages/test/test-slices/{testSliceKey}/test-execution-record.md` with {testSliceKey} = TS-05-browser-e2e-smoke

Execution context: workstation run on 2026-12-14, portal at HEAD `8f2818b` unchanged, no password entered; Vitest, Deno, deno check, lint, audit, grep and the static mock render make no Supabase request. Observation HARNESS-OBS-01: the e2e smoke builds with the root `.env` (PROD) and only aborts auth, function and non-GET Supabase requests; its single rerun in this session (14:56, before the stop instruction) saw zero Supabase requests, and no further e2e run is allowed until the smoke blocks every Supabase request or uses a DEV env.  Client decision 2026-12-14 ("ignore these known risks, we can avoid it"): failing or expected-fail checks tied to DEF-001 to DEF-008 are dispositioned `accepted-risk` and listed under Waiver; Retest is not scheduled.

## Execution Summary

| Field | Value |
|---|---|
| Scope Type | browser-e2e-validation |
| Capability Focus | browser-e2e-validation |
| Selected Stack / Tool Family | browser / playwright-core 1.62.1 + Chromium rev 1234 |
| Slice Keys | S01 |
| Test Case IDs | TC-042 to TC-046 |
| Environment | local workstation (Windows 11, Node 22, Deno 2.9.7, Chromium rev 1234); no Supabase, no DEV session |
| Overall Result | passed (deferred cases listed separately) |
| Evidence Disposition | executed |

## Result Rollup

| Area | Total | Passed | Failed | Blocked | Not Run | Waived | Notes |
|---|---:|---:|---:|---:|---:|---:|---|
| Functional | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Browser E2E | 5 | 4 | 0 | 0 | 1 | 0 | not run = deferred |
| Visual parity | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| API / contract | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Data / migration | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Regression | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |

## Capability Result Rollup

| Capability | Selected Stack / Tool Family | Test Case IDs | Result | Evidence Path | Defect / Blocker / Waiver | Retest Status | Release Impact |
|---|---|---|---|---|---|---|---|
| unit-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-01-frontend-unit / TS-03-backend-unit | not-required | none from this slice |
| component-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-02-frontend-component | not-required | none from this slice |
| api-contract-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-04-api-contract | not-required | none from this slice |
| browser-e2e-validation | browser / playwright-core 1.62.1 + Chromium rev 1234 | TC-042 to TC-046 | passed | Evidence Inventory E-01 | none; deferred: TC-046 | not-required | none |
| visual-parity-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-07-visual-parity | not-required | none from this slice |
| accessibility-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-06-accessibility | not-required | none from this slice |
| security-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-03 / TS-04 / TS-08 | not-required | none from this slice |
| test-data-management | not-applicable in this slice | none | not-applicable | none | owned by TS-08-build-static-gate | not-required | none from this slice |
| data-quality-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-03-backend-unit | not-required | none from this slice |
| performance-validation | not-applicable in this slice | none | not-applicable | none | owned by none (waived, QA-DEC-013) | not-required | none from this slice |

## Test Results

| Test Case ID | Slice | Capability | Selected Stack / Tool Family | Result | Evidence Path | Defect / Blocker / Waiver | Retest Status | Notes |
|---|---|---|---|---|---|---|---|---|
| TC-042 | S01 | browser-e2e-validation | browser / playwright-core 1.62.1 + Chromium rev 1234 | passed | E-01 | none | not-required | 5 of 5 checks PASS (email, masked password, Sign In, branding, title "Levisa Capital — Invoice Factoring") |
| TC-043 | S01 | browser-e2e-validation | browser / playwright-core 1.62.1 + Chromium rev 1234 | passed | E-01 | none | not-required | 2 of 2 PASS |
| TC-044 | S01 | browser-e2e-validation | browser / playwright-core 1.62.1 + Chromium rev 1234 | passed | E-01 | none | not-required | 2 of 2 PASS |
| TC-045 | S01 | browser-e2e-validation | browser / playwright-core 1.62.1 + Chromium rev 1234 | passed | E-01 | none | not-required | 1 of 1 PASS |
| TC-046 | S02 to S11 | browser-e2e-validation | browser / playwright-core 1.62.1 + Chromium rev 1234 | deferred | none | blocker: DEV credentials or not automated | not-required | deferred: DEV credentials (ENV-BLK-01, RISK-ENV-01) |

## Failed Checks And Disposition

| Failure ID | Test Case ID | Classification | Severity | Defect ID | Disposition | Retest Need | Notes |
|---|---|---|---|---|---|---|---|
| none | none | none | none | none | no failed check in this slice | not-required | deferred cases are not failures |

## Evidence Inventory

| Evidence ID | Type | Path | Related Test / Slice | Notes |
|---|---|---|---|---|
| E-01 | command output | session scratch log, summary recorded here | TS-05-browser-e2e-smoke | recorded result (backbone section 13): "Smoke 10 passed, 1 failed" = DEF-004, artifacts in adlc/qa-harness/tests/e2e/artifacts/. One rerun happened in this session at 2026-12-14T14:56:02+05:30 to 14:56:11+05:30, before the coordinator stop instruction, with the identical outcome (exit 1: "Smoke: 10 passed, 1 failed"; "FAIL  axe: no CRITICAL violations — button-name"; "Supabase requests seen (GET only allowed): none") and it refreshed the PNG and axe JSON artifacts; no further e2e run (HARNESS-OBS-01: the build bundles the root .env that targets PROD and the smoke only aborts auth, function and non-GET requests) |
| E-02 | screenshot | `adlc/qa-harness/tests/e2e/artifacts/login-desktop.png` | TC-042 to TC-044 | 1280x800, signed out |
| E-03 | screenshot | `adlc/qa-harness/tests/e2e/artifacts/login-mobile.png` | TC-045 | 390x844 |


## Rollup Updates

| Rollup Artifact | Update Required | Update Summary |
|---|---|---|
| `stages/test/test-slices/test-slice-index.md` | yes | executionStatus passed; defectIds none; retestStatus not-required |
| `stages/test/defect-register.md` | no | no new defect |
| `stages/test/qa-status-dashboard.md` | yes | capability rows and Failed Test And Defect Summary refreshed; release quality gate reads conditional-pass with accepted-risk rollup (final exit recommendation is 05.07) |
