# Test Slice Index

## Source Context

- Test Plan: `stages/test/test-planning/test-plan.md`
- Test Case Catalog: `stages/test/test-case-design/test-case-catalog.md`
- Test Data And Environment Readiness: `stages/test/test-data-environment/test-data-environment-readiness.md`
- QA Strategy: `stages/design/architecture-hld/qa-strategy.md`
- Harness: `adlc/qa-harness/` (CR-001, change slice CS-001-automated-quality-gate)
- Last updated: 2026-12-14T15:20:00+05:30 (refreshed by 05.05 after execution)
- Maintained by: `qa-architect`

Client decision 2026-12-14 ("ignore these known risks, we can avoid it"): every failed or expected-fail check tied to DEF-001 to DEF-008 is dispositioned `accepted-risk` (client waiver); retest is not scheduled (`waived`), and the owning test slice stays the retest path if the client reopens the risk. The planning `status` column keeps the planning vocabulary (planned / ready / blocked / deferred / waived); execution outcomes live in `executionStatus`.

## Test Slices

| testSliceKey | testSliceName | scopeType | sourceTrace | capabilityFocus | selectedStackOrToolFamily | sliceKeys | testCaseIds | environment | status | automationStatus | executionStatus | testSlicePath | automationRecordPath | executionRecordPath | defectIds | retestStatus | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TS-01-frontend-unit | Frontend pure-logic unit tests | functional | COV-003, COV-004, COV-006, COV-010, COV-012, COV-018; REQ-003 to REQ-027 subset | unit-validation | React / Vitest 5.1.2 + jsdom | S00, S02, S03, S04, S05, S07, S09 | TC-001 to TC-014 | local Node 22, jsdom, offline | ready | ready | failed | `stages/test/test-slices/TS-01-frontend-unit/test-slice-plan.md` | `stages/test/test-slices/TS-01-frontend-unit/test-automation-record.md` | `stages/test/test-slices/TS-01-frontend-unit/test-execution-record.md` | DEF-001, DEF-002 | waived | 117 of 119 assertions green; 2 expected fail = DEF-001, DEF-002 accepted-risk |
| TS-02-frontend-component | Shared UI component tests | functional | REQ-001, REQ-007, REQ-011, REQ-013, REQ-014, NFR-003 | component-validation | React / Vitest + @testing-library/react 16.3.3 | S00, S01, S04 | TC-015 to TC-024 | local Node 22, jsdom, offline | ready | ready | passed | `stages/test/test-slices/TS-02-frontend-component/test-slice-plan.md` | `stages/test/test-slices/TS-02-frontend-component/test-automation-record.md` | `stages/test/test-slices/TS-02-frontend-component/test-execution-record.md` | none | not-required | 28 of 28 green for TC-015 to TC-023; TC-024 deferred (not automated) |
| TS-03-backend-unit | Edge-function shared module unit + data-quality tests | data-quality-validation | COV-004, COV-005, COV-008, COV-013, COV-016, COV-017; REQ-004, REQ-005, REQ-010, REQ-020, REQ-024, REQ-025, NFR-004 | unit-validation; data-quality-validation; security-validation | Deno TypeScript / deno test 2.9.7 | S02, S06, S08 | TC-025 to TC-035 | local Deno, offline | ready | ready | failed | `stages/test/test-slices/TS-03-backend-unit/test-slice-plan.md` | `stages/test/test-slices/TS-03-backend-unit/test-automation-record.md` | `stages/test/test-slices/TS-03-backend-unit/test-execution-record.md` | DEF-003, DEF-005 | waived | 46 green, 2 ignored = DEF-003, DEF-005 accepted-risk |
| TS-04-api-contract | Auth guard and request contract checks + reconciled security probes | api-contract-validation | COV-011, COV-021, COV-022; REQ-023 to REQ-028, REQ-033, NFR-001, NFR-008 | api-contract-validation; security-validation | Deno TypeScript / deno test; reconciled review and probe | S00, S01, S08, S09, S13 | TC-036 to TC-041 | local Deno, offline; DEV for TC-041 | ready | ready | failed | `stages/test/test-slices/TS-04-api-contract/test-slice-plan.md` | `stages/test/test-slices/TS-04-api-contract/test-automation-record.md` | `stages/test/test-slices/TS-04-api-contract/test-execution-record.md` | DEF-006, DEF-007 | waived | 7 guard tests green; TC-039 / TC-040 failed (reconciled) accepted-risk; TC-041 deferred |
| TS-05-browser-e2e-smoke | Unauthenticated login smoke in Chromium | browser-e2e-validation | COV-001, COV-002; REQ-001, REQ-002, NFR-001, NFR-002; FLOW-001 | browser-e2e-validation | browser / playwright-core 1.62.1 + Chromium rev 1234 | S01 | TC-042 to TC-046 | local temp-dir portal build, 127.0.0.1 static server, Supabase writes aborted | ready | ready | passed | `stages/test/test-slices/TS-05-browser-e2e-smoke/test-slice-plan.md` | `stages/test/test-slices/TS-05-browser-e2e-smoke/test-automation-record.md` | `stages/test/test-slices/TS-05-browser-e2e-smoke/test-execution-record.md` | none | not-required | 10 of 10 smoke checks PASS; TC-046 authenticated UAT deferred |
| TS-06-accessibility | axe-core on the login screen | accessibility | COV-001; SM-001; REQ-001 | accessibility-validation | browser / axe-core 4.14.1 via playwright-core | S01 | TC-047 to TC-049 | same run as TS-05 | ready | ready | failed | `stages/test/test-slices/TS-06-accessibility/test-slice-plan.md` | `stages/test/test-slices/TS-06-accessibility/test-automation-record.md` | `stages/test/test-slices/TS-06-accessibility/test-execution-record.md` | DEF-004 | waived | critical button-name + serious color-contrast = DEF-004 accepted-risk; TC-049 deferred |
| TS-07-visual-parity | Screen mock parity review | visual-parity-validation | SM-001 to SM-011; NFR-002, NFR-003 | visual-parity-validation | browser / playwright-core screenshots + human review | S01 to S09 UI | TC-050 to TC-061 | local screenshots; DEV for SM-002 to SM-011 | ready | ready | passed | `stages/test/test-slices/TS-07-visual-parity/test-slice-plan.md` | `stages/test/test-slices/TS-07-visual-parity/test-automation-record.md` | `stages/test/test-slices/TS-07-visual-parity/test-execution-record.md` | none | not-required | passed for the executed SM-001 scope (TC-050, TC-051, manual); TC-052 to TC-061 deferred |
| TS-08-build-static-gate | Build, lint baseline, deno check, dependency audit, fixture hygiene, portal-unchanged guard | regression | COV-024; NFR-004, NFR-008; CR-001 | build/static gate; security-validation; test-data-management | Vite 8, ESLint, deno check, npm audit, grep, git | S00, S02, S06, S08, S09, CS-001 | TC-062 to TC-067 | local repo root (read-only commands) | ready | ready | failed | `stages/test/test-slices/TS-08-build-static-gate/test-slice-plan.md` | `stages/test/test-slices/TS-08-build-static-gate/test-automation-record.md` | `stages/test/test-slices/TS-08-build-static-gate/test-execution-record.md` | DEF-008 | waived | 5 of 6 green; TC-065 npm audit 1 high + 1 moderate = DEF-008 accepted-risk |

## Executable Validation Scope

Use this section to prove each test slice has a coherent execution scope. Mixed-capability slices must preserve separate results per capability.

| Test Slice Key | Capability Focus | Selected Stack / Tool Family | Execution Command Or Manual Protocol | Shared Fixture / Environment | Evidence Flow | Mixed-Capability Rationale |
|---|---|---|---|---|---|---|
| TS-01-frontend-unit | unit-validation | React / Vitest + jsdom | `npm test` in `adlc/qa-harness` (unit files) | jsdom, localStorage cleared per test, mocked supabase client | Vitest summary + JSON per-file counts | single capability |
| TS-02-frontend-component | component-validation | React / Vitest + @testing-library/react | `npm test` in `adlc/qa-harness` (component files) | jsdom, repo-root React | Vitest summary + JSON per-file counts | single capability; shares the `npm test` command with TS-01 but results are split by folder |
| TS-03-backend-unit | unit-validation; data-quality-validation; security-validation | Deno TypeScript / deno test | `npm run test:deno` | synthetic payloads, env stubs restored | Deno summary + per-file counts | one Deno run; data-quality rows (TC-025 to TC-028) and security row (TC-035) reported separately |
| TS-04-api-contract | api-contract-validation; security-validation | deno test; reconciled review/probe | `npm run test:deno` (`auth_test.ts`); reconciliation of DEF-006 / DEF-007 evidence | env stubs; no network | Deno summary; backbone section 14 references | probes are security-validation rows, guards are api-contract rows |
| TS-05-browser-e2e-smoke | browser-e2e-validation | playwright-core + Chromium | `npm run test:e2e` | temp-dir build, local server, request guard | e2e log + screenshots | single capability; the run also feeds TS-06 and TS-07 under their own rows |
| TS-06-accessibility | accessibility-validation | axe-core via playwright-core | `npm run test:e2e` (axe step) | same page as TS-05 | `axe-report.json` + log | shared run with TS-05, separate result |
| TS-07-visual-parity | visual-parity-validation | screenshots + human review | `npm run test:e2e` (captures) + `node tests/e2e/render-mock.mjs SM-001-login` + side-by-side review | local PNGs | four PNGs + review notes | single capability |
| TS-08-build-static-gate | build/static gate; security-validation; test-data-management | Vite, ESLint, deno check, npm audit, grep, git | protocol in the TS-08 test slice plan | repo root, read-only | command logs | each command is its own row; audit is security-validation, grep is test-data-management |

## Rollup

| Status | Count | Notes |
|---|---:|---|
| Planned | 0 | |
| Ready | 8 | planning status of all eight slices |
| Automation Ready | 8 | automationStatus ready for all eight |
| In Progress | 0 | |
| Passed | 3 | executionStatus: TS-02, TS-05, TS-07 (SM-001 scope) |
| Failed | 5 | executionStatus: TS-01, TS-03, TS-04, TS-06, TS-08; every failure is a DEF-001 to DEF-008 check dispositioned accepted-risk |
| Blocked | 0 | slice level; individual TCs deferred for DEV credentials |
| Deferred | 0 | slice level; 14 TCs deferred (TC-024, TC-041, TC-046, TC-049, TC-052 to TC-061) |
| Waived | 5 | retestStatus waived (accepted-risk) on TS-01, TS-03, TS-04, TS-06, TS-08 |

## Governance Notes

- Register one row per independently executable test slice.
- Keep `testSliceKey` stable once assigned.
- Preserve selected stack/tool-family from QA Strategy and Develop evidence through automation and execution records.
- Use only statuses listed in the Test Slices table.
- Do not mark a test slice passed unless its execution record contains executed or reconciled evidence.
