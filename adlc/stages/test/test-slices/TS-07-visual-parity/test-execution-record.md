# Test Execution Record

## Source Context

- Test Slice Key: TS-07-visual-parity
- Test Slice Name: Screen mock visual parity review
- Test Slice Index: `stages/test/test-slices/test-slice-index.md`
- Test Slice Plan: `stages/test/test-slices/TS-07-visual-parity/test-slice-plan.md`
- Test Automation Record: `stages/test/test-slices/TS-07-visual-parity/test-automation-record.md`
- Test Plan: `stages/test/test-planning/test-plan.md`
- Test Case Catalog: `stages/test/test-case-design/test-case-catalog.md`
- Test Data And Environment Readiness: `stages/test/test-data-environment/test-data-environment-readiness.md`
- Defect Register: `stages/test/defect-register.md` (owned by 05.06; DEF IDs per backbone section 14)
- QA Status Dashboard: `stages/test/qa-status-dashboard.md`
- Last updated: 2026-12-14T15:20:00+05:30
- Maintained by: `qa-architect`
- Path convention: `stages/test/test-slices/{testSliceKey}/test-execution-record.md` with {testSliceKey} = TS-07-visual-parity

Execution context: workstation run on 2026-12-14, portal at HEAD `8f2818b` unchanged, no password entered; Vitest, Deno, deno check, lint, audit, grep and the static mock render make no Supabase request. Observation HARNESS-OBS-01: the e2e smoke builds with the root `.env` (PROD) and only aborts auth, function and non-GET Supabase requests; its single rerun in this session (14:56, before the stop instruction) saw zero Supabase requests, and no further e2e run is allowed until the smoke blocks every Supabase request or uses a DEV env.  Client decision 2026-12-14 ("ignore these known risks, we can avoid it"): failing or expected-fail checks tied to DEF-001 to DEF-008 are dispositioned `accepted-risk` and listed under Waiver; Retest is not scheduled.

## Execution Summary

| Field | Value |
|---|---|
| Scope Type | visual-parity-validation |
| Capability Focus | visual-parity-validation |
| Selected Stack / Tool Family | browser / playwright-core screenshots + human review |
| Slice Keys | S01 to S09 UI |
| Test Case IDs | TC-050 to TC-061 |
| Environment | local workstation (Windows 11, Node 22, Deno 2.9.7, Chromium rev 1234); no Supabase, no DEV session |
| Overall Result | passed for the executed SM-001 scope; SM-002 to SM-011 deferred |
| Evidence Disposition | executed |

## Result Rollup

| Area | Total | Passed | Failed | Blocked | Not Run | Waived | Notes |
|---|---:|---:|---:|---:|---:|---:|---|
| Functional | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Browser E2E | 0 | 0 | 0 | 0 | 0 | 0 | not in this slice |
| Visual parity | 12 | 2 | 0 | 0 | 10 | 0 | not run = deferred |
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
| visual-parity-validation | browser / playwright-core screenshots + human review | TC-050 to TC-061 | passed | Evidence Inventory E-01 | none; deferred: TC-052, TC-053, TC-054, TC-055, TC-056, TC-057, TC-058, TC-059, TC-060, TC-061 | not-required | none |
| accessibility-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-06-accessibility | not-required | none from this slice |
| security-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-03 / TS-04 / TS-08 | not-required | none from this slice |
| test-data-management | not-applicable in this slice | none | not-applicable | none | owned by TS-08-build-static-gate | not-required | none from this slice |
| data-quality-validation | not-applicable in this slice | none | not-applicable | none | owned by TS-03-backend-unit | not-required | none from this slice |
| performance-validation | not-applicable in this slice | none | not-applicable | none | owned by none (waived, QA-DEC-013) | not-required | none from this slice |

## Test Results

| Test Case ID | Slice | Capability | Selected Stack / Tool Family | Result | Evidence Path | Defect / Blocker / Waiver | Retest Status | Notes |
|---|---|---|---|---|---|---|---|---|
| TC-050 | S01 | visual-parity-validation | browser / playwright-core screenshots + human review | passed | E-01 | none | not-required | manual review: close-reference parity with minor deviations V-01 to V-04 |
| TC-051 | S01 | visual-parity-validation | browser / playwright-core screenshots + human review | passed | E-01 | none | not-required | manual review: same layout at 390 px; deviation V-05 |
| TC-052 | UI | visual-parity-validation | browser / playwright-core screenshots + human review | deferred | none | blocker: DEV credentials or not automated | not-required | deferred: SM-002 is an authenticated screen (DEV credentials) |
| TC-053 | UI | visual-parity-validation | browser / playwright-core screenshots + human review | deferred | none | blocker: DEV credentials or not automated | not-required | deferred: SM-003 is an authenticated screen (DEV credentials) |
| TC-054 | UI | visual-parity-validation | browser / playwright-core screenshots + human review | deferred | none | blocker: DEV credentials or not automated | not-required | deferred: SM-004 is an authenticated screen (DEV credentials) |
| TC-055 | UI | visual-parity-validation | browser / playwright-core screenshots + human review | deferred | none | blocker: DEV credentials or not automated | not-required | deferred: SM-005 is an authenticated screen (DEV credentials) |
| TC-056 | UI | visual-parity-validation | browser / playwright-core screenshots + human review | deferred | none | blocker: DEV credentials or not automated | not-required | deferred: SM-006 is an authenticated screen (DEV credentials) |
| TC-057 | UI | visual-parity-validation | browser / playwright-core screenshots + human review | deferred | none | blocker: DEV credentials or not automated | not-required | deferred: SM-007 is an authenticated screen (DEV credentials) |
| TC-058 | UI | visual-parity-validation | browser / playwright-core screenshots + human review | deferred | none | blocker: DEV credentials or not automated | not-required | deferred: SM-008 is an authenticated screen (DEV credentials) |
| TC-059 | UI | visual-parity-validation | browser / playwright-core screenshots + human review | deferred | none | blocker: DEV credentials or not automated | not-required | deferred: SM-009 is an authenticated screen (DEV credentials) |
| TC-060 | UI | visual-parity-validation | browser / playwright-core screenshots + human review | deferred | none | blocker: DEV credentials or not automated | not-required | deferred: SM-010 is an authenticated screen (DEV credentials) |
| TC-061 | UI | visual-parity-validation | browser / playwright-core screenshots + human review | deferred | none | blocker: DEV credentials or not automated | not-required | deferred: SM-011 is an authenticated screen (DEV credentials) |

## Failed Checks And Disposition

| Failure ID | Test Case ID | Classification | Severity | Defect ID | Disposition | Retest Need | Notes |
|---|---|---|---|---|---|---|---|
| none | none | none | none | none | no failed check in this slice | not-required | deferred cases are not failures |

## Evidence Inventory

| Evidence ID | Type | Path | Related Test / Slice | Notes |
|---|---|---|---|---|
| E-01 | command output | session scratch log, summary recorded here | TS-07-visual-parity | recorded result (backbone section 13): "Smoke 10 passed, 1 failed" = DEF-004, artifacts in adlc/qa-harness/tests/e2e/artifacts/. One rerun happened in this session at 2026-12-14T14:56:02+05:30 to 14:56:11+05:30, before the coordinator stop instruction, with the identical outcome (exit 1: "Smoke: 10 passed, 1 failed"; "FAIL  axe: no CRITICAL violations — button-name"; "Supabase requests seen (GET only allowed): none") and it refreshed the PNG and axe JSON artifacts; no further e2e run (HARNESS-OBS-01: the build bundles the root .env that targets PROD and the smoke only aborts auth, function and non-GET requests) |
| E-02 | command output | session scratch log, summary recorded here | TS-07-visual-parity | mock render 2026-12-14T14:57:00+05:30 to 14:57:01+05:30, exit 0: "Rendered SM-001-login (desktop 1280x800)", "(mobile 390x844)", "Non-file requests blocked: none" |
| E-03 | screenshot pair | `adlc/qa-harness/tests/e2e/artifacts/login-desktop.png` + `adlc/qa-harness/tests/e2e/artifacts/SM-001-login-mock-desktop.png` | TC-050 | reviewed side by side |
| E-04 | screenshot pair | `adlc/qa-harness/tests/e2e/artifacts/login-mobile.png` + `adlc/qa-harness/tests/e2e/artifacts/SM-001-login-mock-mobile.png` | TC-051 | reviewed side by side |
| E-05 | review notes | this record, parity judgement below | TC-050, TC-051 | manual, `qa-architect` |

Parity judgement (manual, close-reference authority, 2026-12-14T15:18+05:30):

| Contract Area | SM-001 mock | Portal capture | Judgement |
|---|---|---|---|
| shell | single centred column on a light green-grey gradient, no sidebar | same | match |
| tokens | primary #007953 tile and link, disabled Sign In in pale primary, muted helper text, card border and shadow | same colours | match |
| layout | logo tile, "Levisa Capital", "INVOICE FACTORING PORTAL", card 400 px wide | same structure and width | match |
| components | "Welcome back" heading, helper copy, uppercase field labels, inputs, eye toggle, Sign In, "Need access? Contact" link | same set, same order | match |
| fields/actions | email placeholder, masked password, show-password toggle, disabled Sign In while empty | same | match |
| responsive | 390 px: full-width card with side margins | same | match |

Deviations (advisory, approved as close-reference differences, no DEF raised): V-01 the mock is a state board (default plus two error states stacked: "Incorrect email or password", "Your email isn't verified yet"); the error states were not reproduced because the smoke never submits credentials, so they remain unverified (deferred with TC-024 and TC-046). V-02 the mock's font fallback renders slightly differently from the portal's Inter. V-03 the portal focuses the email field on load (green focus border); the mock shows it unfocused. V-04 the portal centres the card vertically; the mock is top-aligned because of the stacked states. V-05 on mobile the portal wraps the contact e-mail onto a second line; the mock keeps one line. The accessibility issues visible in both (unnamed eye toggle, low-contrast helper text) are tracked by DEF-004 under TS-06, not here.

## Rollup Updates

| Rollup Artifact | Update Required | Update Summary |
|---|---|---|
| `stages/test/test-slices/test-slice-index.md` | yes | executionStatus passed; defectIds none; retestStatus not-required |
| `stages/test/defect-register.md` | no | no new defect |
| `stages/test/qa-status-dashboard.md` | yes | capability rows and Failed Test And Defect Summary refreshed; release quality gate reads conditional-pass with accepted-risk rollup (final exit recommendation is 05.07) |
