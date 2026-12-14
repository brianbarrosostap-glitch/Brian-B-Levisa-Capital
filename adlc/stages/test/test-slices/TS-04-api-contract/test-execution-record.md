# Test Execution Record

## Source Context

- Test Slice Key: TS-04-api-contract
- Test Slice Name: Auth guard and request contract checks with reconciled security probes
- Test Slice Index: `stages/test/test-slices/test-slice-index.md`
- Test Slice Plan: `stages/test/test-slices/TS-04-api-contract/test-slice-plan.md`
- Test Automation Record: `stages/test/test-slices/TS-04-api-contract/test-automation-record.md`
- Test Plan: `stages/test/test-planning/test-plan.md`
- Test Case Catalog: `stages/test/test-case-design/test-case-catalog.md`
- Test Data And Environment Readiness: `stages/test/test-data-environment/test-data-environment-readiness.md`
- Defect Register: `stages/test/defect-register.md` (owned by 05.06; DEF IDs per backbone section 14)
- QA Status Dashboard: `stages/test/qa-status-dashboard.md`
- Last updated: 2026-12-14T15:20:00+05:30
- Maintained by: `qa-architect`
- Path convention: `stages/test/test-slices/{testSliceKey}/test-execution-record.md` with {testSliceKey} = TS-04-api-contract

Execution context: workstation run on 2026-12-14, portal at HEAD `8f2818b` unchanged, no password entered; Vitest, Deno, deno check, lint, audit, grep and the static mock render make no Supabase request.  Client decision 2026-12-14 ("ignore these known risks, we can avoid it"): failing or expected-fail checks tied to DEF-001 to DEF-008 are dispositioned `accepted-risk` and listed under Waiver; Retest is not scheduled.

## Execution Summary

| Field | Value |
|---|---|
| Scope Type | api-contract-validation |
| Capability Focus | api-contract-validation; security-validation |
| Selected Stack / Tool Family | Deno TypeScript / deno test; reconciled code review and probe |
| Slice Keys | S00, S01, S08, S09, S13 |
| Test Case IDs | TC-036 to TC-041 |
| Environment | local workstation (Windows 11, Node 22, Deno 2.9.7, Chromium rev 1234); no Supabase, no DEV session |
| Overall Result | failed (every failed check is a known defect DEF-006, DEF-007 dispositioned accepted-risk by the client on 2026-12-14) |
| Evidence Disposition | executed (TC-036 to TC-038) and reconciled (TC-039, TC-040) |

## Result Rollup

| Area | Total | Passed | Failed | Blocked | Not Run | Waived | Notes |
|---|---:|---:|---:|---:|---:|---:|---|
| Functional | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Browser E2E | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Visual parity | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| API / contract | 6 | 3 | 2 | 0 | 1 | 2 | failed cases = DEF-006, DEF-007 accepted-risk (Waiver column counts them) |
| Data / migration | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Regression | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |

## Capability Result Rollup

| Capability | Selected Stack / Tool Family | Test Case IDs | Result | Evidence Path | Defect / Blocker / Waiver | Retest Status | Release Impact |
|---|---|---|---|---|---|---|---|
| unit-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-01-frontend-unit / TS-03-backend-unit | not-required | none from this slice |
| component-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-02-frontend-component | not-required | none from this slice |
| api-contract-validation | Deno TypeScript / deno test; reconciled code review and probe | TC-036, TC-037, TC-038, TC-041 | passed | Evidence Inventory E-01 | none; deferred: TC-041 | not-required | none |
| browser-e2e-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-05-browser-e2e-smoke | not-required | none from this slice |
| visual-parity-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-07-visual-parity | not-required | none from this slice |
| accessibility-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-06-accessibility | not-required | none from this slice |
| security-validation | Deno TypeScript / deno test; reconciled code review and probe | TC-039, TC-040 | failed | Evidence Inventory E-01 | Defect DEF-007, DEF-006; Waiver: accepted-risk (client waiver 2026-12-14) | waived (not scheduled) | accepted-risk, not a release blocker per client decision |
| test-data-management | not-applicable in this slice | none | not-applicable | none | owned by TS-08-build-static-gate | not-required | none from this slice |
| data-quality-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-03-backend-unit | not-required | none from this slice |
| performance-validation | not-applicable in this slice | none | not-applicable | none | owned by none (waived, QA-DEC-013) | not-required | none from this slice |

## Test Results

| Test Case ID | Slice | Capability | Selected Stack / Tool Family | Result | Evidence Path | Defect / Blocker / Waiver | Retest Status | Notes |
|---|---|---|---|---|---|---|---|---|
| TC-036 | S08, S09 | api-contract-validation | Deno TypeScript / deno test; reconciled code review and probe | passed | E-01 | none | not-required | 3 of 3 |
| TC-037 | S01, S04 | api-contract-validation | Deno TypeScript / deno test; reconciled code review and probe | passed | E-01 | none | not-required | 2 of 2 |
| TC-038 | S00 | api-contract-validation | Deno TypeScript / deno test; reconciled code review and probe | passed | E-01 | none | not-required | 2 of 2 |
| TC-039 | S13 | security-validation | Deno TypeScript / deno test; reconciled code review and probe | failed | E-01 | Defect DEF-007; Waiver: accepted-risk (client waiver 2026-12-14) | waived (not scheduled) | reconciled: isServiceRole decodes the JWT payload without verifying the signature (code-confirmed, not exploited) |
| TC-040 | S00 | security-validation | Deno TypeScript / deno test; reconciled code review and probe | failed | E-01 | Defect DEF-006; Waiver: accepted-risk (client waiver 2026-12-14) | waived (not scheduled) | reconciled: anon key saw v_invoices 361, v_cheques 211, v_audit_logs 5631 rows while table invoices returned 0 (orchestrator probe 2026-12-14; no new request from Test) |
| TC-041 | S08, S13 | api-contract-validation | Deno TypeScript / deno test; reconciled code review and probe | deferred | none | blocker: DEV credentials or not automated | not-required | deferred: needs DEV service key and user JWTs (ENV-BLK-02) |

## Failed Checks And Disposition

| Failure ID | Test Case ID | Classification | Severity | Defect ID | Disposition | Retest Need | Notes |
|---|---|---|---|---|---|---|---|
| TS-04-F1 | TC-039 | product defect | high (security) | DEF-007 | accepted-risk (client waiver 2026-12-14); REM REM-007 waived | Retest not scheduled; rerun `npm run test:deno` (`tests/deno/auth_test.ts`) plus reconciliation of DEF-006 / DEF-007 evidence if the client reopens the risk | not fixed: portal is live |
| TS-04-F2 | TC-040 | product defect | critical (security) | DEF-006 | accepted-risk (client waiver 2026-12-14); REM REM-006 waived | Retest not scheduled; rerun `npm run test:deno` (`tests/deno/auth_test.ts`) plus reconciliation of DEF-006 / DEF-007 evidence if the client reopens the risk | not fixed: portal is live |

## Evidence Inventory

| Evidence ID | Type | Path | Related Test / Slice | Notes |
|---|---|---|---|---|
| E-01 | command output | session scratch log, summary recorded here | TS-04-api-contract | Deno run 2026-12-14T14:56:01+05:30 to 14:56:02+05:30, exit 0: "ok | 53 passed | 0 failed | 2 ignored (538ms)" |


## Rollup Updates

| Rollup Artifact | Update Required | Update Summary |
|---|---|---|
| `stages/test/test-slices/test-slice-index.md` | yes | executionStatus failed; defectIds DEF-006, DEF-007; retestStatus waived |
| `stages/test/defect-register.md` | yes | DEF-006, DEF-007 evidence for 05.06 (register owned by 05.06; status accepted-risk per client decision) |
| `stages/test/qa-status-dashboard.md` | yes | capability rows and Failed Test And Defect Summary refreshed; release quality gate reads conditional-pass with accepted-risk rollup (final exit recommendation is 05.07) |
