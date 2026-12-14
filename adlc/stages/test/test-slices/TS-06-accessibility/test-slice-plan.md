# Test Slice Plan

## Slice Identity

- Test Slice Key: TS-06-accessibility
- Test Slice Name: axe-core accessibility smoke on the login screen
- Status: ready
- Owner: `qa-architect` (automation: `qa-automation-engineer`)
- Source Test Slice Index: `stages/test/test-slices/test-slice-index.md`

Sources: `stages/test/test-planning/test-plan.md`, `stages/test/test-case-design/test-case-catalog.md`, `stages/design/architecture-hld/qa-strategy.md`, `stages/develop/implementation-plan/implementation-plan.md`, `stages/develop/prompt-library/prompt-index.md`. Written by 05.02 on 2026-12-14T15:05:00+05:30 (planning only; no execution claimed here).

## Scope And Traceability

| Trace Type | References | Notes |
|---|---|---|
| Test cases | TC-047 to TC-049 | see the Test Case Catalog for steps and expected results |
| Requirements / acceptance criteria | REQ-001 | |
| Flows | FLOW-001 | |
| Implementation slices | S01 | brownfield as-built at HEAD `8f2818b` |
| Screen mocks | SM-001 | |
| Coverage IDs | COV-001 | from QA Strategy coverage model |
| Risks / defects / blockers | DEF-004; RISK-ENV-01 | known defects from backbone section 14; client decision 2026-12-14 = accepted-risk |

## Capability Obligations

| Capability | Selected Tool | Selected Stack / Tool Family | Applicability | Automation Expectation | Execution Expectation | Evidence Required | Status | Notes |
|---|---|---|---|---|---|---|---|---|
| unit-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-01-frontend-unit / TS-03-backend-unit |
| component-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-02-frontend-component |
| api-contract-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-04-api-contract |
| browser-e2e-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-07-visual-parity |
| accessibility-validation | browser / axe-core 4.14.1 via playwright-core | browser / axe-core 4.14.1 via playwright-core | required | automated | run | command log summary + per-case counts | ready | TC-047, TC-048, TC-049 |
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
| Same login page as TS-05 | `smoke.mjs` | per run | ready | none |
| Portal unchanged, no Supabase request | CR-001 constraint | `git status --short` shows only `?? adlc/` | ready | RISK-ENV-01 (local `.env` targets PROD) |

## Automation Scope

- Automation assets to create or refresh: axe-core injection and critical gate in `adlc/qa-harness/tests/e2e/smoke.mjs`; manual keyboard protocol on DEV (not built)
- Commands expected after automation implementation: `npm run test:e2e` (axe step of `tests/e2e/smoke.mjs`)
- Manual steps, if any: TC-049 (deferred manual / DEV)
- Evidence paths: `adlc/qa-harness/tests/e2e/artifacts/` plus command summary lines recorded in `stages/test/test-slices/TS-06-accessibility/test-execution-record.md`

## Execution Rules

- Entry criteria: harness installed; entry criteria of the Test Plan met for the needed environment; portal at HEAD `8f2818b` with no local change.
- Pass criteria: every automated case in scope green; manual cases reviewed with notes; deferred cases dispositioned.
- Fail criteria: any assertion of correct product behaviour fails (including expected-fail / ignored defect probes, which stay failed while the defect exists).
- Blocked criteria: tooling or environment failure (for example Chromium not found, DEV credentials missing) with no product finding.
- Retest criteria: rerun the same command after a client-approved fix; for DEF IDs under the client accepted-risk decision of 2026-12-14 retest is not scheduled (waived) until the client reopens the risk.

## Open Items

| Item | Owner | Disposition | Target |
|---|---|---|---|
| DEF-004 (product defects, not fixed: portal is live) | client (Brian) | accepted-risk (client waiver 2026-12-14) | reopen trigger: client reopens the risk |
| Deferred cases: TC-049 | `qa-architect` | deferred | next DEV UAT cycle |
