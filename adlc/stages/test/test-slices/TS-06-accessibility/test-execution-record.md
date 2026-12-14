# Test Execution Record

## Source Context

- Test Slice Key: TS-06-accessibility
- Test Slice Name: axe-core accessibility smoke on the login screen
- Test Slice Index: `stages/test/test-slices/test-slice-index.md`
- Test Slice Plan: `stages/test/test-slices/TS-06-accessibility/test-slice-plan.md`
- Test Automation Record: `stages/test/test-slices/TS-06-accessibility/test-automation-record.md`
- Test Plan: `stages/test/test-planning/test-plan.md`
- Test Case Catalog: `stages/test/test-case-design/test-case-catalog.md`
- Test Data And Environment Readiness: `stages/test/test-data-environment/test-data-environment-readiness.md`
- Defect Register: `stages/test/defect-register.md` (owned by 05.06; DEF IDs per backbone section 14)
- QA Status Dashboard: `stages/test/qa-status-dashboard.md`
- Last updated: 2026-12-14T15:20:00+05:30
- Maintained by: `qa-architect`
- Path convention: `stages/test/test-slices/{testSliceKey}/test-execution-record.md` with {testSliceKey} = TS-06-accessibility

Execution context: workstation run on 2026-12-14, portal at HEAD `8f2818b` unchanged, no password entered; Vitest, Deno, deno check, lint, audit, grep and the static mock render make no Supabase request. Observation HARNESS-OBS-01: the e2e smoke builds with the root `.env` (PROD) and only aborts auth, function and non-GET Supabase requests; its single rerun in this session (14:56, before the stop instruction) saw zero Supabase requests, and no further e2e run is allowed until the smoke blocks every Supabase request or uses a DEV env.  Client decision 2026-12-14 ("ignore these known risks, we can avoid it"): failing or expected-fail checks tied to DEF-001 to DEF-008 are dispositioned `accepted-risk` and listed under Waiver; Retest is not scheduled.

## Execution Summary

| Field | Value |
|---|---|
| Scope Type | accessibility |
| Capability Focus | accessibility-validation |
| Selected Stack / Tool Family | browser / axe-core 4.14.1 via playwright-core |
| Slice Keys | S01 |
| Test Case IDs | TC-047 to TC-049 |
| Environment | local workstation (Windows 11, Node 22, Deno 2.9.7, Chromium rev 1234); no Supabase, no DEV session |
| Overall Result | failed (every failed check is a known defect DEF-004 dispositioned accepted-risk by the client on 2026-12-14) |
| Evidence Disposition | executed |

## Result Rollup

| Area | Total | Passed | Failed | Blocked | Not Run | Waived | Notes |
|---|---:|---:|---:|---:|---:|---:|---|
| Functional | 3 | 0 | 2 | 0 | 1 | 2 | failed cases = DEF-004 accepted-risk (Waiver column counts them) |
| Browser E2E | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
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
| browser-e2e-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-05-browser-e2e-smoke | not-required | none from this slice |
| visual-parity-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-07-visual-parity | not-required | none from this slice |
| accessibility-validation | browser / axe-core 4.14.1 via playwright-core | TC-047, TC-048, TC-049 | failed | Evidence Inventory E-01 | Defect DEF-004; Waiver: accepted-risk (client waiver 2026-12-14); deferred: TC-049 | waived (not scheduled) | accepted-risk, not a release blocker per client decision |
| security-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-03 / TS-04 / TS-08 | not-required | none from this slice |
| test-data-management | not-applicable in this slice | none | not-applicable | none | owned by TS-08-build-static-gate | not-required | none from this slice |
| data-quality-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-03-backend-unit | not-required | none from this slice |
| performance-validation | not-applicable in this slice | none | not-applicable | none | owned by none (waived, QA-DEC-013) | not-required | none from this slice |

## Test Results

| Test Case ID | Slice | Capability | Selected Stack / Tool Family | Result | Evidence Path | Defect / Blocker / Waiver | Retest Status | Notes |
|---|---|---|---|---|---|---|---|---|
| TC-047 | S01 | accessibility-validation | browser / axe-core 4.14.1 via playwright-core | failed | E-01 | Defect DEF-004; Waiver: accepted-risk (client waiver 2026-12-14) | waived (not scheduled) | critical button-name on the show/hide-password button (1 node) |
| TC-048 | S01 | accessibility-validation | browser / axe-core 4.14.1 via playwright-core | failed | E-01 | Defect DEF-004; Waiver: accepted-risk (client waiver 2026-12-14) | waived (not scheduled) | serious color-contrast 2.61:1 (#8fa3b0 on white) on "Need access? Contact"; moderate landmark-one-main, page-has-heading-one, region (7 nodes) recorded as observations |
| TC-049 | S01 to S09 | accessibility-validation | browser / axe-core 4.14.1 via playwright-core | deferred | none | blocker: DEV credentials or not automated | not-required | deferred: DEV credentials |

## Failed Checks And Disposition

| Failure ID | Test Case ID | Classification | Severity | Defect ID | Disposition | Retest Need | Notes |
|---|---|---|---|---|---|---|---|
| TS-06-F1 | TC-047 | product defect | high (a11y critical) | DEF-004 | accepted-risk (client waiver 2026-12-14); REM REM-004 waived | Retest not scheduled; rerun `npm run test:e2e` (axe step of `tests/e2e/smoke.mjs`) if the client reopens the risk | not fixed: portal is live |
| TS-06-F2 | TC-048 | product defect | high (a11y critical) | DEF-004 | accepted-risk (client waiver 2026-12-14); REM REM-004 waived | Retest not scheduled; rerun `npm run test:e2e` (axe step of `tests/e2e/smoke.mjs`) if the client reopens the risk | not fixed: portal is live |

## Evidence Inventory

| Evidence ID | Type | Path | Related Test / Slice | Notes |
|---|---|---|---|---|
| E-01 | command output | session scratch log, summary recorded here | TS-06-accessibility | recorded result (backbone section 13): "Smoke 10 passed, 1 failed" = DEF-004, artifacts in adlc/qa-harness/tests/e2e/artifacts/. One rerun happened in this session at 2026-12-14T14:56:02+05:30 to 14:56:11+05:30, before the coordinator stop instruction, with the identical outcome (exit 1: "Smoke: 10 passed, 1 failed"; "FAIL  axe: no CRITICAL violations — button-name"; "Supabase requests seen (GET only allowed): none") and it refreshed the PNG and axe JSON artifacts; no further e2e run (HARNESS-OBS-01: the build bundles the root .env that targets PROD and the smoke only aborts auth, function and non-GET requests) |
| E-02 | axe JSON | `adlc/qa-harness/tests/e2e/artifacts/axe-report.json` | TC-047, TC-048 | 5 violation rules: button-name (critical), color-contrast (serious), landmark-one-main, page-has-heading-one, region (moderate) |


## Rollup Updates

| Rollup Artifact | Update Required | Update Summary |
|---|---|---|
| `stages/test/test-slices/test-slice-index.md` | yes | executionStatus failed; defectIds DEF-004; retestStatus waived |
| `stages/test/defect-register.md` | yes | DEF-004 evidence for 05.06 (register owned by 05.06; status accepted-risk per client decision) |
| `stages/test/qa-status-dashboard.md` | yes | capability rows and Failed Test And Defect Summary refreshed; release quality gate reads conditional-pass with accepted-risk rollup (final exit recommendation is 05.07) |
