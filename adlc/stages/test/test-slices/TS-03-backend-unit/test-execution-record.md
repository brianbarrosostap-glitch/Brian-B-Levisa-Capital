# Test Execution Record

## Source Context

- Test Slice Key: TS-03-backend-unit
- Test Slice Name: Edge-function shared module unit and data-quality tests
- Test Slice Index: `stages/test/test-slices/test-slice-index.md`
- Test Slice Plan: `stages/test/test-slices/TS-03-backend-unit/test-slice-plan.md`
- Test Automation Record: `stages/test/test-slices/TS-03-backend-unit/test-automation-record.md`
- Test Plan: `stages/test/test-planning/test-plan.md`
- Test Case Catalog: `stages/test/test-case-design/test-case-catalog.md`
- Test Data And Environment Readiness: `stages/test/test-data-environment/test-data-environment-readiness.md`
- Defect Register: `stages/test/defect-register.md` (owned by 05.06; DEF IDs per backbone section 14)
- QA Status Dashboard: `stages/test/qa-status-dashboard.md`
- Last updated: 2026-12-14T15:20:00+05:30
- Maintained by: `qa-architect`
- Path convention: `stages/test/test-slices/{testSliceKey}/test-execution-record.md` with {testSliceKey} = TS-03-backend-unit

Execution context: workstation run on 2026-12-14, portal at HEAD `8f2818b` unchanged, no password entered; Vitest, Deno, deno check, lint, audit, grep and the static mock render make no Supabase request.  Client decision 2026-12-14 ("ignore these known risks, we can avoid it"): failing or expected-fail checks tied to DEF-001 to DEF-008 are dispositioned `accepted-risk` and listed under Waiver; Retest is not scheduled.

## Execution Summary

| Field | Value |
|---|---|
| Scope Type | data-quality-validation |
| Capability Focus | unit-validation; data-quality-validation; security-validation |
| Selected Stack / Tool Family | Deno TypeScript / deno test 2.9.7 |
| Slice Keys | S02, S06, S08 |
| Test Case IDs | TC-025 to TC-035 |
| Environment | local workstation (Windows 11, Node 22, Deno 2.9.7, Chromium rev 1234); no Supabase, no DEV session |
| Overall Result | failed (every failed check is a known defect DEF-003, DEF-005 dispositioned accepted-risk by the client on 2026-12-14) |
| Evidence Disposition | executed |

## Result Rollup

| Area | Total | Passed | Failed | Blocked | Not Run | Waived | Notes |
|---|---:|---:|---:|---:|---:|---:|---|
| Functional | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Browser E2E | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Visual parity | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| API / contract | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Data / migration | 11 | 9 | 2 | 0 | 0 | 2 | failed cases = DEF-003, DEF-005 accepted-risk (Waiver column counts them) |
| Regression | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |

## Capability Result Rollup

| Capability | Selected Stack / Tool Family | Test Case IDs | Result | Evidence Path | Defect / Blocker / Waiver | Retest Status | Release Impact |
|---|---|---|---|---|---|---|---|
| unit-validation | Deno TypeScript / deno test 2.9.7 | TC-029 to TC-034 | failed | Evidence Inventory E-01 | Defect DEF-003, DEF-005; Waiver: accepted-risk (client waiver 2026-12-14) | waived (not scheduled) | accepted-risk, not a release blocker per client decision |
| component-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-02-frontend-component | not-required | none from this slice |
| api-contract-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-04-api-contract | not-required | none from this slice |
| browser-e2e-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-05-browser-e2e-smoke | not-required | none from this slice |
| visual-parity-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-07-visual-parity | not-required | none from this slice |
| accessibility-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-06-accessibility | not-required | none from this slice |
| security-validation | Deno TypeScript / deno test 2.9.7 | TC-035 | passed | Evidence Inventory E-01 | none | not-required | none |
| test-data-management | not-applicable in this slice | none | not-applicable | none | owned by TS-08-build-static-gate | not-required | none from this slice |
| data-quality-validation | Deno TypeScript / deno test 2.9.7 | TC-025 to TC-028 | passed | Evidence Inventory E-01 | none | not-required | none |
| performance-validation | not-applicable in this slice | none | not-applicable | none | owned by none (waived, QA-DEC-013) | not-required | none from this slice |

## Test Results

| Test Case ID | Slice | Capability | Selected Stack / Tool Family | Result | Evidence Path | Defect / Blocker / Waiver | Retest Status | Notes |
|---|---|---|---|---|---|---|---|---|
| TC-025 | S02 | data-quality-validation | Deno TypeScript / deno test 2.9.7 | passed | E-01 | none | not-required | 6 of 6 |
| TC-026 | S02 | data-quality-validation | Deno TypeScript / deno test 2.9.7 | passed | E-01 | none | not-required | 3 of 3 |
| TC-027 | S02, S07 | data-quality-validation | Deno TypeScript / deno test 2.9.7 | passed | E-01 | none | not-required | 4 of 4 |
| TC-028 | S06 | data-quality-validation | Deno TypeScript / deno test 2.9.7 | passed | E-01 | none | not-required | 4 of 4 |
| TC-029 | S02 | unit-validation | Deno TypeScript / deno test 2.9.7 | passed | E-01 | none | not-required | 5 of 5 |
| TC-030 | S08 | unit-validation | Deno TypeScript / deno test 2.9.7 | passed | E-01 | none | not-required | 7 of 7 |
| TC-031 | S08 | unit-validation | Deno TypeScript / deno test 2.9.7 | failed | E-01 (ignored), E-02 (probe) | Defect DEF-003; Waiver: accepted-risk (client waiver 2026-12-14) | waived (not scheduled) | ignored in the harness run; fresh probe 15:04 reproduced the failure on 4 of 4 variants |
| TC-032 | S08 | unit-validation | Deno TypeScript / deno test 2.9.7 | failed | E-01 (ignored), E-02 (probe) | Defect DEF-005; Waiver: accepted-risk (client waiver 2026-12-14) | waived (not scheduled) | ignored in the harness run; fresh probe 15:04 reproduced double decoding |
| TC-033 | S08 | unit-validation | Deno TypeScript / deno test 2.9.7 | passed | E-01 | none | not-required | 3 of 3 |
| TC-034 | S08 | unit-validation | Deno TypeScript / deno test 2.9.7 | passed | E-01 | none | not-required | 8 of 8 |
| TC-035 | S08 | security-validation | Deno TypeScript / deno test 2.9.7 | passed | E-01 | none | not-required | 6 of 6 |

## Failed Checks And Disposition

| Failure ID | Test Case ID | Classification | Severity | Defect ID | Disposition | Retest Need | Notes |
|---|---|---|---|---|---|---|---|
| TS-03-F1 | TC-031 | product defect | medium | DEF-003 | accepted-risk (client waiver 2026-12-14); REM REM-003 waived | Retest not scheduled; rerun `npm run test:deno` in `adlc/qa-harness` if the client reopens the risk | not fixed: portal is live |
| TS-03-F2 | TC-032 | product defect | low | DEF-005 | accepted-risk (client waiver 2026-12-14); REM REM-005 waived | Retest not scheduled; rerun `npm run test:deno` in `adlc/qa-harness` if the client reopens the risk | not fixed: portal is live |

## Evidence Inventory

| Evidence ID | Type | Path | Related Test / Slice | Notes |
|---|---|---|---|---|
| E-01 | command output | session scratch log, summary recorded here | TS-03-backend-unit | Deno run 2026-12-14T14:56:01+05:30 to 14:56:02+05:30, exit 0: "ok | 53 passed | 0 failed | 2 ignored (538ms)" |
| E-02 | command output | session scratch log, summary recorded here | TS-03-backend-unit | DEF probe 2026-12-14T15:04:03+05:30 (session scratch script re-running the two ignored harness test bodies against current code, no portal change): DEF-005 decodeEntities on the doubly escaped input decoded twice (expected single decode) -> FAIL; DEF-003 isApproval returned true for 4 of 4 quoted-only reply variants (expected false) -> FAIL |


## Rollup Updates

| Rollup Artifact | Update Required | Update Summary |
|---|---|---|
| `stages/test/test-slices/test-slice-index.md` | yes | executionStatus failed; defectIds DEF-003, DEF-005; retestStatus waived |
| `stages/test/defect-register.md` | yes | DEF-003, DEF-005 evidence for 05.06 (register owned by 05.06; status accepted-risk per client decision) |
| `stages/test/qa-status-dashboard.md` | yes | capability rows and Failed Test And Defect Summary refreshed; release quality gate reads conditional-pass with accepted-risk rollup (final exit recommendation is 05.07) |
