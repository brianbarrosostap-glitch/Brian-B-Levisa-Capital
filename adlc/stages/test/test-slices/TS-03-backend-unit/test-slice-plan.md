# Test Slice Plan

## Slice Identity

- Test Slice Key: TS-03-backend-unit
- Test Slice Name: Edge-function shared module unit and data-quality tests
- Status: ready
- Owner: `qa-architect` (automation: `qa-automation-engineer`)
- Source Test Slice Index: `stages/test/test-slices/test-slice-index.md`

Sources: `stages/test/test-planning/test-plan.md`, `stages/test/test-case-design/test-case-catalog.md`, `stages/design/architecture-hld/qa-strategy.md`, `stages/develop/implementation-plan/implementation-plan.md`, `stages/develop/prompt-library/prompt-index.md`. Written by 05.02 on 2026-12-14T15:05:00+05:30 (planning only; no execution claimed here).

## Scope And Traceability

| Trace Type | References | Notes |
|---|---|---|
| Test cases | TC-025 to TC-035 | see the Test Case Catalog for steps and expected results |
| Requirements / acceptance criteria | REQ-004, REQ-005, REQ-006, REQ-009, REQ-010, REQ-020, REQ-023, REQ-024, REQ-025; AC-005-1, AC-005-2, AC-005-3, AC-006-1, AC-010-1, AC-010-2, AC-020-3, AC-025-2; NFR-004 | |
| Flows | FLOW-002, FLOW-003, FLOW-004, FLOW-005, FLOW-006, FLOW-007 | |
| Implementation slices | S02, S06, S08 | brownfield as-built at HEAD `8f2818b` |
| Screen mocks | not-applicable (server logic) | |
| Coverage IDs | COV-004, COV-005, COV-008, COV-013, COV-016, COV-017 | from QA Strategy coverage model |
| Risks / defects / blockers | DEF-003, DEF-005; RISK-ENV-01 | known defects from backbone section 14; client decision 2026-12-14 = accepted-risk |

## Capability Obligations

| Capability | Selected Tool | Selected Stack / Tool Family | Applicability | Automation Expectation | Execution Expectation | Evidence Required | Status | Notes |
|---|---|---|---|---|---|---|---|---|
| unit-validation | Deno TypeScript / deno test 2.9.7 | Deno TypeScript / deno test 2.9.7 | required | automated | run | command log summary + per-case counts | ready | TC-029 to TC-034 |
| component-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-02-frontend-component |
| api-contract-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-04-api-contract |
| browser-e2e-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-07-visual-parity |
| accessibility-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-06-accessibility |
| security-validation | Deno TypeScript / deno test 2.9.7 | Deno TypeScript / deno test 2.9.7 | required | automated | run | command log summary + per-case counts | ready | TC-035 |
| test-data-management | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-08-build-static-gate |
| data-quality-validation | Deno TypeScript / deno test 2.9.7 | Deno TypeScript / deno test 2.9.7 | required | automated | run | command log summary + per-case counts | ready | TC-025 to TC-028 |
| performance-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by none (waived, QA-DEC-013) |

Capability rules:

- Preserve capability independence. Evidence from one capability must not close another capability.
- Preserve selected stack/tool-family from QA Strategy, Develop evidence, and the test slice index. Do not substitute stack-specific tools unless approved.
- For mixed-capability test slices, each capability must have separate evidence, result, defect/waiver/blocker, and retest status.
- Do not mark a capability ready for execution unless its data, environment, selected tool, command/manual protocol, and evidence path are defined or explicitly dispositioned.

## Test Data And Environment

| Need | Source | Required State | Readiness | Blocker / Waiver |
|---|---|---|---|---|
| Synthetic AI JSON, sheet rows, cheque JSON | inline in `extract_test.ts` | pure, no reset | ready | none |
| Synthetic reply emails and Docufree subjects | inline in `mailParse_test.ts` | pure | ready | none |
| Env stubs EMAIL_ALLOWED_DOMAINS / EMAIL_REDIRECT_TO | `mailer_test.ts` | restored per test | ready | none |
| Portal unchanged, no Supabase request | CR-001 constraint | `git status --short` shows only `?? adlc/` | ready | RISK-ENV-01 (local `.env` targets PROD) |

## Automation Scope

- Automation assets to create or refresh: `adlc/qa-harness/tests/deno/extract_test.ts`; `tests/deno/files_test.ts`; `tests/deno/mailParse_test.ts`; `tests/deno/templates_test.ts`; `tests/deno/mailer_test.ts`; `tests/deno/deno.json` (import map, no lock)
- Commands expected after automation implementation: `npm run test:deno` in `adlc/qa-harness`
- Manual steps, if any: none
- Evidence paths:  command summary lines recorded in `stages/test/test-slices/TS-03-backend-unit/test-execution-record.md`

## Execution Rules

- Entry criteria: harness installed; entry criteria of the Test Plan met for the needed environment; portal at HEAD `8f2818b` with no local change.
- Pass criteria: every automated case in scope green; manual cases reviewed with notes; deferred cases dispositioned.
- Fail criteria: any assertion of correct product behaviour fails (including expected-fail / ignored defect probes, which stay failed while the defect exists).
- Blocked criteria: tooling or environment failure (for example Chromium not found, DEV credentials missing) with no product finding.
- Retest criteria: rerun the same command after a client-approved fix; for DEF IDs under the client accepted-risk decision of 2026-12-14 retest is not scheduled (waived) until the client reopens the risk.

## Open Items

| Item | Owner | Disposition | Target |
|---|---|---|---|
| DEF-003, DEF-005 (product defects, not fixed: portal is live) | client (Brian) | accepted-risk (client waiver 2026-12-14) | reopen trigger: client reopens the risk |
| Deferred cases: none | `qa-architect` | not-applicable | next DEV UAT cycle |
