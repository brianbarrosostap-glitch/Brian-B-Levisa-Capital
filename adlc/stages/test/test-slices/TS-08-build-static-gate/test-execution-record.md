# Test Execution Record

## Source Context

- Test Slice Key: TS-08-build-static-gate
- Test Slice Name: Build, lint baseline, deno check, dependency audit, fixture hygiene and portal-unchanged guard
- Test Slice Index: `stages/test/test-slices/test-slice-index.md`
- Test Slice Plan: `stages/test/test-slices/TS-08-build-static-gate/test-slice-plan.md`
- Test Automation Record: `stages/test/test-slices/TS-08-build-static-gate/test-automation-record.md`
- Test Plan: `stages/test/test-planning/test-plan.md`
- Test Case Catalog: `stages/test/test-case-design/test-case-catalog.md`
- Test Data And Environment Readiness: `stages/test/test-data-environment/test-data-environment-readiness.md`
- Defect Register: `stages/test/defect-register.md` (owned by 05.06; DEF IDs per backbone section 14)
- QA Status Dashboard: `stages/test/qa-status-dashboard.md`
- Last updated: 2026-12-14T15:20:00+05:30
- Maintained by: `qa-architect`
- Path convention: `stages/test/test-slices/{testSliceKey}/test-execution-record.md` with {testSliceKey} = TS-08-build-static-gate

Execution context: workstation run on 2026-12-14, portal at HEAD `8f2818b` unchanged, no password entered; Vitest, Deno, deno check, lint, audit, grep and the static mock render make no Supabase request. Observation HARNESS-OBS-01: the e2e smoke builds with the root `.env` (PROD) and only aborts auth, function and non-GET Supabase requests; its single rerun in this session (14:56, before the stop instruction) saw zero Supabase requests, and no further e2e run is allowed until the smoke blocks every Supabase request or uses a DEV env.  Client decision 2026-12-14 ("ignore these known risks, we can avoid it"): failing or expected-fail checks tied to DEF-001 to DEF-008 are dispositioned `accepted-risk` and listed under Waiver; Retest is not scheduled.

## Execution Summary

| Field | Value |
|---|---|
| Scope Type | regression |
| Capability Focus | build/static gate; security-validation; test-data-management |
| Selected Stack / Tool Family | Vite 8, ESLint, deno check, npm audit, grep, git |
| Slice Keys | S00, S02, S06, S08, S09, CS-001 |
| Test Case IDs | TC-062 to TC-067 |
| Environment | local workstation (Windows 11, Node 22, Deno 2.9.7, Chromium rev 1234); no Supabase, no DEV session |
| Overall Result | failed (every failed check is a known defect DEF-008 dispositioned accepted-risk by the client on 2026-12-14) |
| Evidence Disposition | executed |

## Result Rollup

| Area | Total | Passed | Failed | Blocked | Not Run | Waived | Notes |
|---|---:|---:|---:|---:|---:|---:|---|
| Functional | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Browser E2E | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Visual parity | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| API / contract | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Data / migration | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Regression | 6 | 5 | 1 | 0 | 0 | 1 | failed cases = DEF-008 accepted-risk (Waiver column counts them) |

## Capability Result Rollup

| Capability | Selected Stack / Tool Family | Test Case IDs | Result | Evidence Path | Defect / Blocker / Waiver | Retest Status | Release Impact |
|---|---|---|---|---|---|---|---|
| unit-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-01-frontend-unit / TS-03-backend-unit | not-required | none from this slice |
| component-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-02-frontend-component | not-required | none from this slice |
| api-contract-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-04-api-contract | not-required | none from this slice |
| browser-e2e-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-05-browser-e2e-smoke | not-required | none from this slice |
| visual-parity-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-07-visual-parity | not-required | none from this slice |
| accessibility-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-06-accessibility | not-required | none from this slice |
| security-validation | Vite 8, ESLint, deno check, npm audit, grep, git | TC-065 | failed | Evidence Inventory E-01 | Defect DEF-008; Waiver: accepted-risk (client waiver 2026-12-14) | waived (not scheduled) | accepted-risk, not a release blocker per client decision |
| test-data-management | Vite 8, ESLint, deno check, npm audit, grep, git | TC-066 | passed | Evidence Inventory E-01 | none | not-required | none |
| data-quality-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-03-backend-unit | not-required | none from this slice |
| performance-validation | not-applicable in this slice | none | not-applicable | none | owned by none (waived, QA-DEC-013) | not-required | none from this slice |
| build/static gate | Vite / ESLint / Deno / git | TC-062, TC-063, TC-064, TC-067 | passed | E-01 to E-05 | none (lint 84 errors = baseline debt) | not-required | none |

## Test Results

| Test Case ID | Slice | Capability | Selected Stack / Tool Family | Result | Evidence Path | Defect / Blocker / Waiver | Retest Status | Notes |
|---|---|---|---|---|---|---|---|---|
| TC-062 | S00 | build/static gate | Vite 8, ESLint, deno check, npm audit, grep, git | passed | E-01 | none | not-required | portal vite build into OS temp dir exit 0 (chunk-size warning only) |
| TC-063 | S00 | build/static gate | Vite 8, ESLint, deno check, npm audit, grep, git | passed | E-01 | none | not-required | 84 errors, 2 warnings = baseline, not exceeded |
| TC-064 | S02, S06, S08, S09 | build/static gate | Vite 8, ESLint, deno check, npm audit, grep, git | passed | E-01 | none | not-required | 16 of 16 modules, exit 0 |
| TC-065 | S00 | security-validation | Vite 8, ESLint, deno check, npm audit, grep, git | failed | E-01 | Defect DEF-008; Waiver: accepted-risk (client waiver 2026-12-14) | waived (not scheduled) | 1 high + 1 moderate via react-router / react-router-dom |
| TC-066 | CS-001 | test-data-management | Vite 8, ESLint, deno check, npm audit, grep, git | passed | E-01 | none | not-required | no match (grep exit 1 = nothing found) |
| TC-067 | CS-001 | build/static gate | Vite 8, ESLint, deno check, npm audit, grep, git | passed | E-01 | none | not-required | only "?? adlc/"; HEAD 8f2818b |

## Failed Checks And Disposition

| Failure ID | Test Case ID | Classification | Severity | Defect ID | Disposition | Retest Need | Notes |
|---|---|---|---|---|---|---|---|
| TS-08-F1 | TC-065 | product defect | medium (security) | DEF-008 | accepted-risk (client waiver 2026-12-14); REM REM-008 waived | Retest not scheduled; rerun protocol: (1) portal build inside `npm run test:e2e`; (2) `npm run lint` at repo root; (3) `deno check --config adlc/qa-harness/tests/deno/deno.json --no-lock supabase/functions/_shared/*.ts`; (4) `npm audit --omit=dev`; (5) grep of `adlc/qa-harness/tests` for JWT-shaped strings and project refs; (6) `git status --short` + `git rev-parse --short HEAD` if the client reopens the risk | not fixed: portal is live |

## Evidence Inventory

| Evidence ID | Type | Path | Related Test / Slice | Notes |
|---|---|---|---|---|
| E-01 | command output | session scratch log, summary recorded here | TS-08-build-static-gate | recorded result (backbone section 13): "Smoke 10 passed, 1 failed" = DEF-004, artifacts in adlc/qa-harness/tests/e2e/artifacts/. One rerun happened in this session at 2026-12-14T14:56:02+05:30 to 14:56:11+05:30, before the coordinator stop instruction, with the identical outcome (exit 1: "Smoke: 10 passed, 1 failed"; "FAIL  axe: no CRITICAL violations — button-name"; "Supabase requests seen (GET only allowed): none") and it refreshed the PNG and axe JSON artifacts; no further e2e run (HARNESS-OBS-01: the build bundles the root .env that targets PROD and the smoke only aborts auth, function and non-GET requests) |
| E-02 | command output | session scratch log, summary recorded here | TS-08-build-static-gate | portal lint 2026-12-14T14:57:45+05:30, exit 1: "86 problems (84 errors, 2 warnings)" |
| E-03 | command output | session scratch log, summary recorded here | TS-08-build-static-gate | deno check 2026-12-14T14:57:58+05:30, exit 0: 16 of 16 supabase/functions/_shared modules checked, no type errors |
| E-04 | command output | session scratch log, summary recorded here | TS-08-build-static-gate | npm audit 2026-12-14T14:57:51+05:30, exit 1: "2 vulnerabilities (1 moderate, 1 high)" (react-router 6.0.0 - 7.18.4 high; react-router-dom depends on it) |
| E-05 | command output | session scratch log, summary recorded here | TS-08-build-static-gate | git 2026-12-14T14:57:53+05:30: "git status --short" = "?? adlc/" only; HEAD 8f2818b |


## Rollup Updates

| Rollup Artifact | Update Required | Update Summary |
|---|---|---|
| `stages/test/test-slices/test-slice-index.md` | yes | executionStatus failed; defectIds DEF-008; retestStatus waived |
| `stages/test/defect-register.md` | yes | DEF-008 evidence for 05.06 (register owned by 05.06; status accepted-risk per client decision) |
| `stages/test/qa-status-dashboard.md` | yes | capability rows and Failed Test And Defect Summary refreshed; release quality gate reads conditional-pass with accepted-risk rollup (final exit recommendation is 05.07) |
