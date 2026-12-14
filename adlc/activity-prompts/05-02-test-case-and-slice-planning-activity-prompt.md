# Test Case And Slice Planning Activity Prompt

Use ADLC 2.1.0 Test activity `05.02 Test Case And Slice Planning` to create or revise the independent QA test case catalog and the executable test slice inventory.

Executable Activity Contract: this activity is governed by `activity-contracts/05-02-test-case-and-slice-planning.contract.json`. Treat the contract as the Definition of Done for closure. Before reporting completion, verify the required outputs, run records, catalog/index headings, test-slice plan links, capability independence, and no-execution-claim rules with `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.02`.

## Objective

Design independent QA test cases and group them into stable executable test slices. This activity defines what must be validated and how validation work is packaged for automation and execution. It does not build automation assets, execute tests, or claim pass/fail evidence.

## Required Outputs

- Test Case Catalog: `stages/test/test-case-design/test-case-catalog.md`
- Test Slice Index: `stages/test/test-slices/test-slice-index.md`
- Per-slice Test Slice Plans: `stages/test/test-slices/<testSliceKey>/test-slice-plan.md`
- Defect Register updates, only when planning discovers known open defects or blockers: `stages/test/defect-register.md`
- QA Status Dashboard updates: `stages/test/qa-status-dashboard.md`

## Rules

- Do not implement product code, slice-local tests, or Test automation from this activity.
- Do not run Playwright, API tests, database checks, accessibility tools, security tools, or performance tools from this activity.
- Do not mark test cases or test slices as executed unless execution evidence already exists in Test-stage evidence and is explicitly reconciled.
- Treat Develop evidence as source context and candidate regression support, not as independent QA certification.
- Create the Test Case Catalog by validation capability. Every test case must have a capability focus such as `unit-validation`, `component-validation`, `api-contract-validation`, `browser-e2e-validation`, `visual-parity-validation`, `accessibility-validation`, `security-validation`, `test-data-management`, `data-quality-validation`, `performance-validation`, regression, or project-specific capability.
- Use the QA Strategy `Required Stack-Aware QA Tooling Matrix` to select stack-appropriate test case patterns and test slice groupings. Do not default to Node/Vitest, Angular TestBed, Playwright, MongoDB, PostgreSQL, Microsoft SQL, Python, .NET, or Java tooling unless the QA Strategy selected or explicitly marked it pending for that capability.
- Include functional, negative, role/RBAC, data/state, visual parity, browser journey, API/contract, regression, migration-readiness, accessibility, security, and non-functional cases where applicable.
- For visual parity coverage, map test cases to screen mock IDs and UI contract sidecar paths. Visual parity cases should check shell inheritance, token/component/layout continuity, route/state placement, required fields/actions/states, responsive behavior, and accessibility expectations when those are in scope.
- Group test cases into test slices by executable validation scope: capability, implementation slice, feature/flow, persona, environment, dependency, automation owner, execution command, evidence flow, and retest need.
- Do not create a test slice that mixes unrelated capabilities merely for convenience. Mixed-capability test slices are allowed only when the execution command, fixture, environment, and evidence flow are genuinely shared and each capability remains separately reported.
- Preserve capability boundaries through the Validation Capability Independence Rule: each validation capability must have capability-specific evidence or an explicit `not-applicable`, `waived`, `blocked`, or `pending` disposition.
- Keep `unit-validation` and `component-validation` separate from browser E2E, API, visual parity, accessibility, security, and other capabilities. Do not plan to close unit/component obligations with browser E2E, API, visual parity, or manual evidence.
- Playwright applies only to selected browser E2E and visual parity capabilities unless QA Strategy explicitly selects Playwright for another capability; even then, the evidence must still be recorded under that capability's own row.
- Unit, component/module, API/contract, repository, migration, data-quality, security, and performance test cases must use the selected-stack tool family from QA Strategy or remain `selection-pending`/blocked with owner and downstream impact.
- Use stable `testSliceKey` values; do not rename a key once automation or execution has begun.
- Prompt for material TBDs when execution scope, environment, selected tool capability, data readiness, or ownership cannot be determined from approved artifacts.

## Required Source Inputs

- `stages/test/test-planning/test-plan.md`
- `stages/design/architecture-hld/qa-strategy.md`
- `stages/plan/requirements/requirements.md`
- `stages/design/flow/flow.md`
- `stages/design/ui-design/screen-mocks/screen-mock-inventory.md`
- generated screen mock UI contract sidecars under `stages/design/ui-design/screen-mocks/**/*.ui-contract.md`
- `stages/develop/implementation-plan/implementation-plan.md`
- `stages/develop/prompt-library/prompt-index.md`
- `slices/*/prompt.md`, `slices/*/low-level-design.md`, and `slices/*/implementation-evidence.md`
- `activity-contracts/05-02-test-case-and-slice-planning.contract.json`

## Acceptance Criteria

- The Test Case Catalog covers approved Test Plan scope or records explicit gaps.
- Test cases map back to requirements, flows, mocks, implementation slices, coverage IDs, and capabilities.
- The Test Case Catalog has capability-specific grouping or rollup so missing unit/component/API/E2E/visual/accessibility/security/data evidence is visible.
- Visual parity test cases map to UI contract sidecars where required-parity mocks exist.
- Every executable test case is assigned to at least one test slice or explicitly marked deferred, waived, not applicable, blocked, or pending clarification.
- The Test Slice Index contains one stable row per independently executable test slice.
- Each test slice row includes `testSliceKey`, `testSliceName`, `scopeType`, `sourceTrace`, `capabilityFocus`, `sliceKeys`, `testCaseIds`, `environment`, `status`, `automationStatus`, `executionStatus`, `testSlicePath`, `automationRecordPath`, `executionRecordPath`, `defectIds`, `retestStatus`, and notes.
- Each per-slice plan states scope, source traceability, tool capability obligations, data/environment prerequisites, automation expectations, execution commands or manual steps, evidence expectations, blockers, waivers, and pass/fail rules.
- Test slices are organized by executable validation scope, not just by feature name, and preserve capability independence in automation and execution reporting.
- Test data and environment needs are explicit for `05.03 Test Data And Environment Readiness`.
- No unexecuted test case or test slice is represented as passed.
- `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.02` returns `contract-passed`.
