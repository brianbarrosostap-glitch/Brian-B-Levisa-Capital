# Test Slice Plan

## Slice Identity

- Test Slice Key: TS-04-api-contract
- Test Slice Name: Auth guard and request contract checks with reconciled security probes
- Status: ready
- Owner: `qa-architect` (automation: `qa-automation-engineer`)
- Source Test Slice Index: `stages/test/test-slices/test-slice-index.md`

Sources: `stages/test/test-planning/test-plan.md`, `stages/test/test-case-design/test-case-catalog.md`, `stages/design/architecture-hld/qa-strategy.md`, `stages/develop/implementation-plan/implementation-plan.md`, `stages/develop/prompt-library/prompt-index.md`. Written by 05.02 on 2026-12-14T15:05:00+05:30 (planning only; no execution claimed here).

## Scope And Traceability

| Trace Type | References | Notes |
|---|---|---|
| Test cases | TC-036 to TC-041 | see the Test Case Catalog for steps and expected results |
| Requirements / acceptance criteria | REQ-023 to REQ-028 (internal calls), REQ-033; AC-033-1, AC-033-2, AC-033-3, AC-024-1; NFR-001, NFR-008 | |
| Flows | FLOW-004, FLOW-005, FLOW-010, FLOW-011 | |
| Implementation slices | S00, S01, S08, S09, S13 | brownfield as-built at HEAD `8f2818b` |
| Screen mocks | not-applicable | |
| Coverage IDs | COV-011, COV-021, COV-022 | from QA Strategy coverage model |
| Risks / defects / blockers | DEF-006, DEF-007; RISK-ENV-01 | known defects from backbone section 14; client decision 2026-12-14 = accepted-risk |

## Capability Obligations

| Capability | Selected Tool | Selected Stack / Tool Family | Applicability | Automation Expectation | Execution Expectation | Evidence Required | Status | Notes |
|---|---|---|---|---|---|---|---|---|
| unit-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-01-frontend-unit / TS-03-backend-unit |
| component-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-02-frontend-component |
| api-contract-validation | Deno TypeScript / deno test; reconciled code review and probe | Deno TypeScript / deno test; reconciled code review and probe | required | automated | run | command log summary + per-case counts | ready | TC-036, TC-037, TC-038, TC-041 |
| browser-e2e-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-07-visual-parity |
| accessibility-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-06-accessibility |
| security-validation | Deno TypeScript / deno test; reconciled code review and probe | Deno TypeScript / deno test; reconciled code review and probe | required | manual | run | command log summary + per-case counts | ready | TC-039, TC-040 |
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
| INTERNAL_SECRET env stubs (fake) | `auth_test.ts` | restored per test | ready | none |
| DEV keys and JWTs | DEV project | n/a | blocked | see readiness record ENV-BLK items |
| Portal unchanged, no Supabase request | CR-001 constraint | `git status --short` shows only `?? adlc/` | ready | RISK-ENV-01 (local `.env` targets PROD) |

## Automation Scope

- Automation assets to create or refresh: `adlc/qa-harness/tests/deno/auth_test.ts`; reconciliation: `supabase/functions/ingest-invoice/index.ts` lines 51-65 (02.02 security review); reconciliation: backbone section 14 DEF-006 PROD read-only probe (orchestrator); DEV manual protocol (not built)
- Commands expected after automation implementation: `npm run test:deno` (`tests/deno/auth_test.ts`) plus reconciliation of DEF-006 / DEF-007 evidence
- Manual steps, if any: TC-041 (deferred manual / DEV)
- Evidence paths:  command summary lines recorded in `stages/test/test-slices/TS-04-api-contract/test-execution-record.md`

## Execution Rules

- Entry criteria: harness installed; entry criteria of the Test Plan met for the needed environment; portal at HEAD `8f2818b` with no local change.
- Pass criteria: every automated case in scope green; manual cases reviewed with notes; deferred cases dispositioned.
- Fail criteria: any assertion of correct product behaviour fails (including expected-fail / ignored defect probes, which stay failed while the defect exists).
- Blocked criteria: tooling or environment failure (for example Chromium not found, DEV credentials missing) with no product finding.
- Retest criteria: rerun the same command after a client-approved fix; for DEF IDs under the client accepted-risk decision of 2026-12-14 retest is not scheduled (waived) until the client reopens the risk.

## Open Items

| Item | Owner | Disposition | Target |
|---|---|---|---|
| DEF-006, DEF-007 (product defects, not fixed: portal is live) | client (Brian) | accepted-risk (client waiver 2026-12-14) | reopen trigger: client reopens the risk |
| Deferred cases: TC-041 | `qa-architect` | deferred | next DEV UAT cycle |
