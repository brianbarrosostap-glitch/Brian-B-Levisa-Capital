# Implement Test Slice Automation Activity Prompt

Use ADLC 2.1.0 repeatable Test activity `05.04 Implement Test Slice Automation` to create or refresh the project-local automation assets needed for exactly one selected test slice.

Executable Activity Contract: this activity is governed by `activity-contracts/05-04-implement-test-slice-automation.contract.json`. Treat the contract as the Definition of Done for closure. Before reporting completion, verify the selected test-slice automation record, run records, capability boundaries, commands, evidence capture paths, and no-execution-claim rules with `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.04 --test-slice <testSliceKey>`.

## Objective

Build the scripts, fixtures, helpers, selectors, data setup hooks, evidence capture wiring, and command documentation required to execute the assigned `testSliceKey`. This activity is the QA automation build equivalent of implementing a feature slice; it may smoke-load or list the harness, but it must not claim formal Test execution pass/fail.

## Required Outputs

- Per-slice Automation Record: `stages/test/test-slices/<testSliceKey>/test-automation-record.md`
- Test Slice Index updates: `stages/test/test-slices/test-slice-index.md`
- Defect Register updates: `stages/test/defect-register.md`
- QA Status Dashboard updates: `stages/test/qa-status-dashboard.md`

## Rules

- Implement only automation assets required by the selected `testSliceKey`.
- Build automation according to the selected test slice's executable validation scope. The automation record must state which capability rows are automated, manual, blocked, deferred, waived, or not automatable.
- Build automation with the selected-stack tool family from the QA Strategy `Required Stack-Aware QA Tooling Matrix`; do not create Node/Vitest, Angular TestBed, Playwright, MongoDB, PostgreSQL, Microsoft SQL, Python, .NET, or Java-specific automation unless that stack/tool is selected, selection-pending with explicit build authorization, or already approved for the test slice.
- Do not reimplement product features or modify implementation slice artifacts unless explicitly authorized.
- Use Playwright only where QA Strategy selected it for `browser-e2e-validation` or `visual-parity-validation`.
- Preserve non-Playwright capabilities as separate obligations; do not force API, data, migration, security, accessibility, performance, unit, or component validation into Playwright unless the QA Strategy selected that route.
- For backend/runtime or datastore-specific slices, use the selected stack's native test harness or record a blocker when the selected tool family is missing.
- Apply the Validation Capability Independence Rule: each validation capability must have capability-specific automation/evidence or an explicit `not-applicable`, `waived`, `blocked`, or `pending` disposition. Evidence from one capability must not be used to satisfy another capability.
- Do not close `unit-validation` or `component-validation` automation obligations using browser E2E, API, visual parity, or manual evidence.
- If automation cannot be created because data, environment, selector, credential, dependency, or tool decisions are missing, record a blocker instead of inventing evidence.
- Harness smoke/list checks are allowed as build validation for automation assets; full test execution belongs to `05.05 Execute Test Slice`.
- Do not claim functional pass/fail, release readiness, or independent QA evidence from this activity.
- Keep `unit-validation` and `component-validation` separate in result reporting.
- Keep the Test Slice Index, Defect Register, and QA Status Dashboard aligned with the automation record.

## Required Source Inputs

- `stages/test/test-planning/test-plan.md`
- `stages/test/test-case-design/test-case-catalog.md`
- `stages/test/test-data-environment/test-data-environment-readiness.md`
- `stages/test/test-slices/test-slice-index.md`
- `stages/test/test-slices/<testSliceKey>/test-slice-plan.md`
- `stages/test/defect-register.md`
- `stages/test/qa-status-dashboard.md`
- QA Strategy, Develop slice evidence, screen mocks, and selected tool configuration
- UI contract sidecars for mapped screen mocks when visual-parity-validation is in scope
- `activity-contracts/05-04-implement-test-slice-automation.contract.json`

## Acceptance Criteria

- Every in-scope test case for the selected test slice has an automation disposition: automated, manual, blocked, not automatable, deferred, or waived.
- Automation disposition is reported per capability and per test case; one automation asset may support multiple capabilities only when each capability has its own evidence mapping.
- Automation assets include traceability tags or metadata for test case IDs, requirements, flows, implementation slices, screen mocks, coverage IDs, and capability obligations.
- Visual parity automation records screen mock IDs, UI contract sidecar paths, routes/states, checks implemented, and evidence output paths.
- Commands to execute the test slice are documented and scoped to the selected `testSliceKey`.
- Evidence capture paths are defined for reports, logs, screenshots, traces, videos, database evidence, manual observations, defects, blockers, and waivers.
- QA Status Dashboard reflects automation readiness, not execution pass/fail.
- No Test exit recommendation is made.
- `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.04 --test-slice <testSliceKey>` returns `contract-passed`.
