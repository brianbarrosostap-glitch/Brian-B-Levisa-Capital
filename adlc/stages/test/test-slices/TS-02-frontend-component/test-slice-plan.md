# Test Slice Plan

## Slice Identity

- Test Slice Key: TS-02-frontend-component
- Test Slice Name: Shared UI component tests
- Status: ready
- Owner: `qa-architect` (automation: `qa-automation-engineer`)
- Source Test Slice Index: `stages/test/test-slices/test-slice-index.md`

Sources: `stages/test/test-planning/test-plan.md`, `stages/test/test-case-design/test-case-catalog.md`, `stages/design/architecture-hld/qa-strategy.md`, `stages/develop/implementation-plan/implementation-plan.md`, `stages/develop/prompt-library/prompt-index.md`. Written by 05.02 on 2026-12-14T15:05:00+05:30 (planning only; no execution claimed here).

## Scope And Traceability

| Trace Type | References | Notes |
|---|---|---|
| Test cases | TC-015 to TC-024 | see the Test Case Catalog for steps and expected results |
| Requirements / acceptance criteria | REQ-001, REQ-003, REQ-007, REQ-011, REQ-013, REQ-014; AC-001-2 (TC-024); NFR-003 | |
| Flows | FLOW-001, FLOW-008 | |
| Implementation slices | S00, S01, S04 | brownfield as-built at HEAD `8f2818b` |
| Screen mocks | SM-001 (TC-024), SM-003, SM-004 components | |
| Coverage IDs | COV-001, COV-006, COV-010 | from QA Strategy coverage model |
| Risks / defects / blockers | none; RISK-ENV-01 | known defects from backbone section 14; client decision 2026-12-14 = accepted-risk |

## Capability Obligations

| Capability | Selected Tool | Selected Stack / Tool Family | Applicability | Automation Expectation | Execution Expectation | Evidence Required | Status | Notes |
|---|---|---|---|---|---|---|---|---|
| unit-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-01-frontend-unit / TS-03-backend-unit |
| component-validation | React / Vitest + @testing-library/react 16.3.3 | React / Vitest + @testing-library/react 16.3.3 | required | automated | run | command log summary + per-case counts | ready | TC-015 to TC-024 |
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
| jsdom with the single repo-root React copy | `vitest.config.js` alias + repo `node_modules` | clean DOM per test | ready | none |
| Mocked `src/lib/supabase.js` for Login (TC-024) | not created | n/a | pending | see readiness record ENV-BLK items |
| Portal unchanged, no Supabase request | CR-001 constraint | `git status --short` shows only `?? adlc/` | ready | RISK-ENV-01 (local `.env` targets PROD) |

## Automation Scope

- Automation assets to create or refresh: `adlc/qa-harness/tests/component/StatusPill.test.jsx`; `adlc/qa-harness/tests/component/ui.test.jsx`; Login component test (not yet written)
- Commands expected after automation implementation: `npm test` in `adlc/qa-harness` (files under `tests/component/`)
- Manual steps, if any: TC-024 (deferred manual / DEV)
- Evidence paths:  command summary lines recorded in `stages/test/test-slices/TS-02-frontend-component/test-execution-record.md`

## Execution Rules

- Entry criteria: harness installed; entry criteria of the Test Plan met for the needed environment; portal at HEAD `8f2818b` with no local change.
- Pass criteria: every automated case in scope green; manual cases reviewed with notes; deferred cases dispositioned.
- Fail criteria: any assertion of correct product behaviour fails (including expected-fail / ignored defect probes, which stay failed while the defect exists).
- Blocked criteria: tooling or environment failure (for example Chromium not found, DEV credentials missing) with no product finding.
- Retest criteria: rerun the same command after a client-approved fix; for DEF IDs under the client accepted-risk decision of 2026-12-14 retest is not scheduled (waived) until the client reopens the risk.

## Open Items

| Item | Owner | Disposition | Target |
|---|---|---|---|
| No known defect in scope | `qa-architect` | not-applicable | none |
| Deferred cases: TC-024 | `qa-architect` | deferred | next DEV UAT cycle |
