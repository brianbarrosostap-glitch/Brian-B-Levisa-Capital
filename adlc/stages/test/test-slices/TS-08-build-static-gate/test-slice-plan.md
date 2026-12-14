# Test Slice Plan

## Slice Identity

- Test Slice Key: TS-08-build-static-gate
- Test Slice Name: Build, lint baseline, deno check, dependency audit, fixture hygiene and portal-unchanged guard
- Status: ready
- Owner: `qa-architect` (automation: `qa-automation-engineer`)
- Source Test Slice Index: `stages/test/test-slices/test-slice-index.md`

Sources: `stages/test/test-planning/test-plan.md`, `stages/test/test-case-design/test-case-catalog.md`, `stages/design/architecture-hld/qa-strategy.md`, `stages/develop/implementation-plan/implementation-plan.md`, `stages/develop/prompt-library/prompt-index.md`. Written by 05.02 on 2026-12-14T15:05:00+05:30 (planning only; no execution claimed here).

## Scope And Traceability

| Trace Type | References | Notes |
|---|---|---|
| Test cases | TC-062 to TC-067 | see the Test Case Catalog for steps and expected results |
| Requirements / acceptance criteria | NFR-004, NFR-008; CR-001 constraint | |
| Flows | not-applicable | |
| Implementation slices | S00, S02, S06, S08, S09, CS-001 | brownfield as-built at HEAD `8f2818b` |
| Screen mocks | not-applicable | |
| Coverage IDs | COV-024 | from QA Strategy coverage model |
| Risks / defects / blockers | DEF-008; RISK-ENV-01 | known defects from backbone section 14; client decision 2026-12-14 = accepted-risk |

## Capability Obligations

| Capability | Selected Tool | Selected Stack / Tool Family | Applicability | Automation Expectation | Execution Expectation | Evidence Required | Status | Notes |
|---|---|---|---|---|---|---|---|---|
| unit-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-01-frontend-unit / TS-03-backend-unit |
| component-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-02-frontend-component |
| api-contract-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-04-api-contract |
| browser-e2e-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-07-visual-parity |
| accessibility-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-06-accessibility |
| security-validation | Vite 8, ESLint, deno check, npm audit, grep, git | Vite 8, ESLint, deno check, npm audit, grep, git | required | automated | run | command log summary + per-case counts | ready | TC-065 |
| test-data-management | Vite 8, ESLint, deno check, npm audit, grep, git | Vite 8, ESLint, deno check, npm audit, grep, git | required | automated | run | command log summary + per-case counts | ready | TC-066 |
| data-quality-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by TS-03-backend-unit |
| performance-validation | not used here | not-applicable in this slice | not-applicable | not-applicable | not-run | none here | waived | owned by none (waived, QA-DEC-013) |
| build/static gate | Vite build, ESLint, deno check, git | Vite 8 / ESLint / Deno / git | required | automated | run | command logs | ready | TC-062, TC-063, TC-064, TC-067 |

Capability rules:

- Preserve capability independence. Evidence from one capability must not close another capability.
- Preserve selected stack/tool-family from QA Strategy, Develop evidence, and the test slice index. Do not substitute stack-specific tools unless approved.
- For mixed-capability test slices, each capability must have separate evidence, result, defect/waiver/blocker, and retest status.
- Do not mark a capability ready for execution unless its data, environment, selected tool, command/manual protocol, and evidence path are defined or explicitly dispositioned.

## Test Data And Environment

| Need | Source | Required State | Readiness | Blocker / Waiver |
|---|---|---|---|---|
| Repo-root lockfile and node_modules | portal install | read-only | ready | none |
| Harness test folder | `adlc/qa-harness/tests` | read-only | ready | none |
| Portal unchanged, no Supabase request | CR-001 constraint | `git status --short` shows only `?? adlc/` | ready | RISK-ENV-01 (local `.env` targets PROD) |

## Automation Scope

- Automation assets to create or refresh: portal `vite build --outDir` temp (inside `smoke.mjs`); `npm run lint` (portal ESLint config, read-only); `deno check` with the harness import map; `npm audit --omit=dev`; grep hygiene command; `git status --short`
- Commands expected after automation implementation: protocol: (1) portal build inside `npm run test:e2e`; (2) `npm run lint` at repo root; (3) `deno check --config adlc/qa-harness/tests/deno/deno.json --no-lock supabase/functions/_shared/*.ts`; (4) `npm audit --omit=dev`; (5) grep of `adlc/qa-harness/tests` for JWT-shaped strings and project refs; (6) `git status --short` + `git rev-parse --short HEAD`
- Manual steps, if any: none
- Evidence paths:  command summary lines recorded in `stages/test/test-slices/TS-08-build-static-gate/test-execution-record.md`

## Execution Rules

- Entry criteria: harness installed; entry criteria of the Test Plan met for the needed environment; portal at HEAD `8f2818b` with no local change.
- Pass criteria: every automated case in scope green; manual cases reviewed with notes; deferred cases dispositioned.
- Fail criteria: any assertion of correct product behaviour fails (including expected-fail / ignored defect probes, which stay failed while the defect exists).
- Blocked criteria: tooling or environment failure (for example Chromium not found, DEV credentials missing) with no product finding.
- Retest criteria: rerun the same command after a client-approved fix; for DEF IDs under the client accepted-risk decision of 2026-12-14 retest is not scheduled (waived) until the client reopens the risk.

## Open Items

| Item | Owner | Disposition | Target |
|---|---|---|---|
| DEF-008 (product defects, not fixed: portal is live) | client (Brian) | accepted-risk (client waiver 2026-12-14) | reopen trigger: client reopens the risk |
| Deferred cases: none | `qa-architect` | not-applicable | next DEV UAT cycle |
