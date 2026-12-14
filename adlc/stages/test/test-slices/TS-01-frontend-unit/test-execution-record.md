# Test Execution Record

## Source Context

- Test Slice Key: TS-01-frontend-unit
- Test Slice Name: Frontend pure-logic unit tests
- Test Slice Index: `stages/test/test-slices/test-slice-index.md`
- Test Slice Plan: `stages/test/test-slices/TS-01-frontend-unit/test-slice-plan.md`
- Test Automation Record: `stages/test/test-slices/TS-01-frontend-unit/test-automation-record.md`
- Test Plan: `stages/test/test-planning/test-plan.md`
- Test Case Catalog: `stages/test/test-case-design/test-case-catalog.md`
- Test Data And Environment Readiness: `stages/test/test-data-environment/test-data-environment-readiness.md`
- Defect Register: `stages/test/defect-register.md` (owned by 05.06; DEF IDs per backbone section 14)
- QA Status Dashboard: `stages/test/qa-status-dashboard.md`
- Last updated: 2026-12-14T15:20:00+05:30
- Maintained by: `qa-architect`
- Path convention: `stages/test/test-slices/{testSliceKey}/test-execution-record.md` with {testSliceKey} = TS-01-frontend-unit

Execution context: workstation run on 2026-12-14, portal at HEAD `8f2818b` unchanged, no password entered; Vitest, Deno, deno check, lint, audit, grep and the static mock render make no Supabase request.  Client decision 2026-12-14 ("ignore these known risks, we can avoid it"): failing or expected-fail checks tied to DEF-001 to DEF-008 are dispositioned `accepted-risk` and listed under Waiver; Retest is not scheduled.

## Execution Summary

| Field | Value |
|---|---|
| Scope Type | functional |
| Capability Focus | unit-validation |
| Selected Stack / Tool Family | React / Vitest 5.1.2 + jsdom |
| Slice Keys | S00, S02, S03, S04, S05, S07, S09 |
| Test Case IDs | TC-001 to TC-014 |
| Environment | local workstation (Windows 11, Node 22, Deno 2.9.7, Chromium rev 1234); no Supabase, no DEV session |
| Overall Result | failed (every failed check is a known defect DEF-001, DEF-002 dispositioned accepted-risk by the client on 2026-12-14) |
| Evidence Disposition | executed |

## Result Rollup

| Area | Total | Passed | Failed | Blocked | Not Run | Waived | Notes |
|---|---:|---:|---:|---:|---:|---:|---|
| Functional | 14 | 12 | 2 | 0 | 0 | 2 | failed cases = DEF-001, DEF-002 accepted-risk (Waiver column counts them) |
| Browser E2E | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Visual parity | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| API / contract | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Data / migration | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Regression | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |

## Capability Result Rollup

| Capability | Selected Stack / Tool Family | Test Case IDs | Result | Evidence Path | Defect / Blocker / Waiver | Retest Status | Release Impact |
|---|---|---|---|---|---|---|---|
| unit-validation | React / Vitest 5.1.2 + jsdom | TC-001 to TC-014 | failed | Evidence Inventory E-01 | Defect DEF-001, DEF-002; Waiver: accepted-risk (client waiver 2026-12-14) | waived (not scheduled) | accepted-risk, not a release blocker per client decision |
| component-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-02-frontend-component | not-required | none from this slice |
| api-contract-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-04-api-contract | not-required | none from this slice |
| browser-e2e-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-05-browser-e2e-smoke | not-required | none from this slice |
| visual-parity-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-07-visual-parity | not-required | none from this slice |
| accessibility-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-06-accessibility | not-required | none from this slice |
| security-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-03 / TS-04 / TS-08 | not-required | none from this slice |
| test-data-management | not-applicable in this slice | none | not-applicable | none | owned by TS-08-build-static-gate | not-required | none from this slice |
| data-quality-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-03-backend-unit | not-required | none from this slice |
| performance-validation | not-applicable in this slice | none | not-applicable | none | owned by none (waived, QA-DEC-013) | not-required | none from this slice |

## Test Results

| Test Case ID | Slice | Capability | Selected Stack / Tool Family | Result | Evidence Path | Defect / Blocker / Waiver | Retest Status | Notes |
|---|---|---|---|---|---|---|---|---|
| TC-001 | S00 | unit-validation | React / Vitest 5.1.2 + jsdom | passed | E-01 | none | not-required | 14 of 14 assertions |
| TC-002 | S03 | unit-validation | React / Vitest 5.1.2 + jsdom | passed | E-01 | none | not-required | 17 of 17 |
| TC-003 | S03 | unit-validation | React / Vitest 5.1.2 + jsdom | failed | E-01 | Defect DEF-001; Waiver: accepted-risk (client waiver 2026-12-14) | waived (not scheduled) | expected fail executed: Ready for Payment returned raw |
| TC-004 | S04 | unit-validation | React / Vitest 5.1.2 + jsdom | passed | E-01 | none | not-required | 4 of 4 |
| TC-005 | S02, S07 | unit-validation | React / Vitest 5.1.2 + jsdom | passed | E-01 | none | not-required | 24 of 24 |
| TC-006 | S02 | unit-validation | React / Vitest 5.1.2 + jsdom | passed | E-01 | none | not-required | 6 of 6 |
| TC-007 | S00 | unit-validation | React / Vitest 5.1.2 + jsdom | passed | E-01 | none | not-required | 6 of 6 |
| TC-008 | S02 | unit-validation | React / Vitest 5.1.2 + jsdom | passed | E-01 | none | not-required | 5 of 5 |
| TC-009 | S02, S06 | unit-validation | React / Vitest 5.1.2 + jsdom | passed | E-01 | none | not-required | 13 of 13 |
| TC-010 | S04 | unit-validation | React / Vitest 5.1.2 + jsdom | passed | E-01 | none | not-required | 8 of 8 |
| TC-011 | S09 | unit-validation | React / Vitest 5.1.2 + jsdom | passed | E-01 | none | not-required | 6 of 6 |
| TC-012 | S00 | unit-validation | React / Vitest 5.1.2 + jsdom | passed | E-01 | none | not-required | 6 of 6 |
| TC-013 | S05 | unit-validation | React / Vitest 5.1.2 + jsdom | passed | E-01 | none | not-required | 8 of 8 |
| TC-014 | S05 | unit-validation | React / Vitest 5.1.2 + jsdom | failed | E-01 | Defect DEF-002; Waiver: accepted-risk (client waiver 2026-12-14) | waived (not scheduled) | expected fail executed: Asia/Kolkata presets one day early |

## Failed Checks And Disposition

| Failure ID | Test Case ID | Classification | Severity | Defect ID | Disposition | Retest Need | Notes |
|---|---|---|---|---|---|---|---|
| TS-01-F1 | TC-003 | product defect | low | DEF-001 | accepted-risk (client waiver 2026-12-14); REM REM-001 waived | Retest not scheduled; rerun `npm test` in `adlc/qa-harness` (files under `tests/unit/`) if the client reopens the risk | not fixed: portal is live |
| TS-01-F2 | TC-014 | product defect | medium | DEF-002 | accepted-risk (client waiver 2026-12-14); REM REM-002 waived | Retest not scheduled; rerun `npm test` in `adlc/qa-harness` (files under `tests/unit/`) if the client reopens the risk | not fixed: portal is live |

## Evidence Inventory

| Evidence ID | Type | Path | Related Test / Slice | Notes |
|---|---|---|---|---|
| E-01 | command output | session scratch log, summary recorded here | TS-01-frontend-unit | Vitest run 2026-12-14T14:55:57+05:30 to 14:56:01+05:30, exit 0: "Test Files  10 passed (10)" and "Tests  145 passed | 2 expected fail (147)"; JSON reporter rerun about 14:58 gave the same 147 per-file counts |


## Rollup Updates

| Rollup Artifact | Update Required | Update Summary |
|---|---|---|
| `stages/test/test-slices/test-slice-index.md` | yes | executionStatus failed; defectIds DEF-001, DEF-002; retestStatus waived |
| `stages/test/defect-register.md` | yes | DEF-001, DEF-002 evidence for 05.06 (register owned by 05.06; status accepted-risk per client decision) |
| `stages/test/qa-status-dashboard.md` | yes | capability rows and Failed Test And Defect Summary refreshed; release quality gate reads conditional-pass with accepted-risk rollup (final exit recommendation is 05.07) |
