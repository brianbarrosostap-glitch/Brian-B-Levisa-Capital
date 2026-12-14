# Test Data And Environment Readiness Activity Prompt

Use ADLC 2.1.0 Test activity `05.03 Test Data And Environment Readiness` to verify whether QA has the data, users, environments, tools, and evidence capture setup needed to run the approved test cases.

Executable Activity Contract: this activity is governed by `activity-contracts/05-03-test-data-environment-readiness.contract.json`. Treat the contract as the Definition of Done for closure. Before reporting completion, verify the required outputs, run records, readiness headings, readiness dispositions, and no-execution-claim rules with `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.03`.

## Objective

Create a readiness record for QA execution, including environment availability, browser/tool readiness, credentials/personas, seeded or masked data, database state, reset approach, external dependency constraints, CI limitations, and evidence capture expectations.

## Required Output

- Test Data And Environment Readiness: `stages/test/test-data-environment/test-data-environment-readiness.md`

## Rules

- Do not execute the full QA suite from this activity.
- Readiness checks may inspect availability and prior evidence, but must not convert pending validation into passed Test execution.
- Record blockers explicitly when environments, data, roles, browser support, selected tools, or dependency access are unavailable.
- Validate readiness against the QA Strategy `Required Stack-Aware QA Tooling Matrix`; selected runtime, framework, datastore, browser, and security tool families must have installation/configuration/execution readiness or an explicit blocker/deferred/not-applicable disposition.
- Record readiness by validation capability and by test slice. A capability/test slice can proceed only when required data, environment, credentials, tool installation, execution command, and evidence capture path are ready or explicitly dispositioned.
- Preserve regulated evidence and masking requirements.
- Identify retest/reset strategy for any stateful workflow.

## Required Source Inputs

- `stages/test/test-planning/test-plan.md`
- `stages/test/test-case-design/test-case-catalog.md`
- `stages/design/architecture-hld/qa-strategy.md`
- `stages/develop/implementation-plan/implementation-plan.md`
- `stages/develop/prompt-library/prompt-index.md`
- Relevant slice evidence and build evidence
- `activity-contracts/05-03-test-data-environment-readiness.contract.json`

## Acceptance Criteria

- Every test case family has data/environment/tool readiness recorded as ready, blocked, partial, not applicable, or deferred.
- Every planned test slice has readiness recorded for data, environment, selected tool, credentials/personas, reset/isolation, and evidence capture.
- Missing data, roles, source files, browser/tool setup, or environment constraints have an owner and next action.
- Readiness does not falsely claim QA execution completion.
- `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.03` returns `contract-passed`.
