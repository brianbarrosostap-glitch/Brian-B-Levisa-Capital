# Execute Test Slice Activity Prompt

Use ADLC 2.1.0 repeatable Test activity `05.05 Execute Test Slice` to execute or reconcile exactly one selected row from the Test Slice Index.

Executable Activity Contract: this activity is governed by `activity-contracts/05-05-execute-test-slice.contract.json`. Treat the contract as the Definition of Done for closure. Before reporting completion, verify the selected test-slice execution record, run records, result dispositions, evidence paths, defect/waiver/retest status, rollup updates, and no-release-certification rule with `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.05 --test-slice <testSliceKey>`.

## Objective

Run or reconcile only the assigned `testSliceKey` according to the Test Slice Plan, Automation Record, Test Plan, Test Case Catalog, and Test Data And Environment Readiness artifact. Capture results, evidence, failures, blockers, waivers, accepted risks, and retest needs for that test slice.

## Required Outputs

- Per-slice Test Execution Record: `stages/test/test-slices/<testSliceKey>/test-execution-record.md`
- Test Slice Index updates: `stages/test/test-slices/test-slice-index.md`
- Defect Register updates: `stages/test/defect-register.md`
- QA Status Dashboard updates: `stages/test/qa-status-dashboard.md`

## Rules

- Execute only tests in scope for the selected `testSliceKey`, or clearly record why execution is blocked/deferred.
- Execute or reconcile results by capability and by test case. A shared command can produce evidence for multiple capabilities only when the execution record separates the evidence, result, defect/waiver/blocker, and retest status for each capability.
- Execute with the selected-stack command/tool family recorded in QA Strategy and the test automation record. If the command does not match the approved runtime, framework, datastore, or capability selection, stop and record a blocker instead of substituting a familiar tool.
- Do not modify product code, implementation slice artifacts, or build new automation harnesses from this activity unless explicitly authorized.
- If required automation assets are missing, record a blocker against `05.04 Implement Test Slice Automation`.
- Do not claim Playwright, API, component, data, security, accessibility, performance, or migration evidence unless the relevant check was actually executed or the evidence is explicitly reconciled from a prior Test run.
- Do not translate evidence across stack families; for example, a browser E2E pass cannot close backend unit, repository, migration, data-quality, SQL, or component/module validation obligations.
- Apply the Validation Capability Independence Rule: each validation capability must have capability-specific execution evidence or an explicit `not-applicable`, `waived`, `blocked`, or `pending` disposition. Evidence from one capability must not be used to satisfy another capability.
- Do not close `unit-validation` or `component-validation` execution obligations using browser E2E, API, visual parity, or manual evidence.
- Failed required checks must create or update a defect, blocker, waiver, deferred scope decision, or accepted-risk disposition.
- Preserve evidence paths for screenshots, traces, reports, logs, command output, database evidence, and manual observations.
- Keep `unit-validation` and `component-validation` separate in result reporting.
- Keep the Test Slice Index, Defect Register, and QA Status Dashboard aligned with the per-slice execution record.
- Do not make a release exit recommendation from an individual test slice.

## Required Source Inputs

- `stages/test/test-planning/test-plan.md`
- `stages/test/test-case-design/test-case-catalog.md`
- `stages/test/test-data-environment/test-data-environment-readiness.md`
- `stages/test/test-slices/test-slice-index.md`
- `stages/test/test-slices/<testSliceKey>/test-slice-plan.md`
- `stages/test/test-slices/<testSliceKey>/test-automation-record.md`
- `stages/test/defect-register.md`
- `stages/test/qa-status-dashboard.md`
- `activity-contracts/05-05-execute-test-slice.contract.json`
- QA Strategy, implementation slice evidence, screen mocks, and selected tool configuration
- UI contract sidecars for mapped screen mocks when visual-parity-validation is in scope

## Acceptance Criteria

- Every in-scope test case for the selected test slice has a status: passed, failed, blocked, not run, not applicable, waived, or deferred.
- Every in-scope capability for the selected test slice has a result or explicit disposition: passed, failed, blocked, not run, not applicable, waived, or deferred.
- Visual parity execution evidence distinguishes content presence from UI contract continuity: shell, tokens/classes/primitives, layout, components, responsive behavior, accessibility, and approved deviations.
- Every failure has disposition and traceability.
- The per-slice execution record path matches the selected `testSliceKey`.
- QA Status Dashboard reflects latest execution results.
- No Test exit recommendation is made from this activity alone.
- `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.05 --test-slice <testSliceKey>` returns `contract-passed`.
