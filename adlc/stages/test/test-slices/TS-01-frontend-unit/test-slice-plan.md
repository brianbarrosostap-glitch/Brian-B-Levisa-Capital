# Test Slice Plan

## Slice Identity

- Test Slice Key: TS-01-frontend-unit
- Test Slice Name: Frontend pure-logic unit tests
- Status: ready
- Owner: `qa-architect` (automation: `qa-automation-engineer`)
- Source Test Slice Index: `stages/test/test-slices/test-slice-index.md`

Sources: `stages/test/test-planning/test-plan.md`, `stages/test/test-case-design/test-case-catalog.md`, `stages/design/architecture-hld/qa-strategy.md`, `stages/develop/implementation-plan/implementation-plan.md`, `stages/develop/prompt-library/prompt-index.md`. Written by 05.02 on 2026-12-14T15:05:00+05:30 (planning only; no execution claimed here).

## Scope And Traceability

| Trace Type | References | Notes |
|---|---|---|
| Test cases | TC-001 to TC-014 | see the Test Case Catalog for steps and expected results |
| Requirements / acceptance criteria | REQ-003, REQ-004, REQ-006, REQ-007, REQ-011, REQ-013, REQ-015, REQ-018, REQ-021, REQ-022, REQ-027; AC-003-3, AC-011-2, AC-013-3, AC-018-1, AC-027-1, AC-027-2; NFR-001, NFR-003 | |
| Flows | FLOW-001, FLOW-002, FLOW-003, FLOW-007, FLOW-008, FLOW-009, FLOW-010 | |
| Implementation slices | S00, S02, S03, S04, S05, S07, S09 | brownfield as-built at HEAD `8f2818b` |
| Screen mocks | not-applicable (logic only; SM-009, SM-010, SM-011 labels rely on it) | |
| Coverage IDs | COV-003, COV-004, COV-006, COV-010, COV-012, COV-018 | from QA Strategy coverage model |
| Risks / defects / blockers | DEF-001, DEF-002; RISK-ENV-01 | known defects from backbone section 14; client decision 2026-12-14 = accepted-risk |

## Capability Obligations

| Capability | Selected Tool | Selected Stack / Tool Family | Applicability | Automation Expectation | Execution Expectation | Evidence Required | Status | Notes |
|---|---|---|---|---|---|---|---|---|
| unit-validation | React / Vitest 5.1.2 + jsdom | React / Vitest 5.1.2 + jsdom | required | automated | run | command log summary + per-case counts | ready | TC-001 to TC-014 |
| component-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-02-frontend-component |
| api-contract-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-04-api-contract |
| browser-e2e-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-07-visual-parity |
| accessibility-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-06-accessibility |
| security-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-03 / TS-04 / TS-08 |
| test-data-management | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-08-build-static-gate |
| data-quality-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-03-backend-unit |
| performance-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by none (waived, QA-DEC-013) |

Capability rules:

- Preserve capability independence. Evidence from one capability must not close another capability.
- Preserve selected stack/tool-family from QA Strategy, Develop evidence, and the test slice index. Do not substitute stack-specific tools unless approved.
- For mixed-capability test slices, each capability must have separate evidence, result, defect/waiver/blocker, and retest status.
- Do not mark a capability ready for execution unless its data, environment, selected tool, command/manual protocol, and evidence path are defined or explicitly dispositioned.

## Test Data And Environment

| Need | Source | Required State | Readiness | Blocker / Waiver |
|---|---|---|---|---|
| jsdom + localStorage cleared per test | `tests/setup.js` | clean per test | ready | none |
| Synthetic statuses, alerts rows, file refs; mocked supabase client | inline fixtures | offline | ready | none |
| Timezone variants UTC, America/New_York, Asia/Kolkata | `useDateRange.test.js` | process TZ per suite | ready | none |
| Portal unchanged, no Supabase request | CR-001 constraint | `git status --short` shows only `?? adlc/` | ready | RISK-ENV-01 (local `.env` targets PROD) |

## Automation Scope

- Automation assets to create or refresh: `adlc/qa-harness/tests/unit/tokens.test.js`; `tests/unit/documentJobs.test.js`; `tests/unit/errors.test.js`; `tests/unit/files.test.js`; `tests/unit/masterFilters.test.js`; `tests/unit/alerts.test.js`; `tests/unit/usePersistentState.test.js`; `tests/unit/useDateRange.test.js`; `adlc/qa-harness/vitest.config.js` + `tests/setup.js`
- Commands expected after automation implementation: `npm test` in `adlc/qa-harness` (files under `tests/unit/`)
- Manual steps, if any: none
- Evidence paths:  command summary lines recorded in `stages/test/test-slices/TS-01-frontend-unit/test-execution-record.md`

## Execution Rules

- Entry criteria: harness installed; entry criteria of the Test Plan met for the needed environment; portal at HEAD `8f2818b` with no local change.
- Pass criteria: every automated case in scope green; manual cases reviewed with notes; deferred cases dispositioned.
- Fail criteria: any assertion of correct product behaviour fails (including expected-fail / ignored defect probes, which stay failed while the defect exists).
- Blocked criteria: tooling or environment failure (for example Chromium not found, DEV credentials missing) with no product finding.
- Retest criteria: rerun the same command after a client-approved fix; for DEF IDs under the client accepted-risk decision of 2026-12-14 retest is not scheduled (waived) until the client reopens the risk.

## Open Items

| Item | Owner | Disposition | Target |
|---|---|---|---|
| DEF-001, DEF-002 (product defects, not fixed: portal is live) | client (Brian) | accepted-risk (client waiver 2026-12-14) | reopen trigger: client reopens the risk |
| Deferred cases: none | `qa-architect` | not-applicable | next DEV UAT cycle |
