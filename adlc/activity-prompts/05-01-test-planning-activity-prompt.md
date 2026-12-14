# Test Planning Activity Prompt

Use ADLC 2.1.0 Test activity `05.01 Test Planning` to create or revise the independent QA test plan.

Executable Activity Contract: this activity is governed by `activity-contracts/05-01-test-planning.contract.json`. Treat the contract as the Definition of Done for closure. Before reporting completion, verify the required outputs, run records, template headings, capability independence, source trace, and no-execution-claim rules with `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.01`.

## Objective

Create a test-cycle plan that consumes the approved QA Strategy, Build gate, Develop slice packages, QA Overlay reconciliation, project tool capability obligations, known blockers, and release risk posture.

## Required Output

- Test Plan: `stages/test/test-planning/test-plan.md`

## Rules

- This is Test-stage planning, not Develop QA Overlay reconciliation.
- Do not implement application code, revise slice code, or rerun implementation commands from this activity.
- Preserve slice-local implementation evidence as source evidence; do not recertify it as QA execution.
- Consume QA Strategy and Develop evidence together: QA Strategy defines required capabilities and evidence expectations; Develop artifacts provide slice obligations, implementation status, existing evidence, blockers, waivers, and pending gaps.
- Consume the QA Strategy `Required Stack-Aware QA Tooling Matrix` and `shared/qa-tooling-stack-matrix.md`; do not infer Node/Vitest, Playwright, MongoDB, PostgreSQL, Microsoft SQL, Python, .NET, Java, or any tool from methodology support alone.
- Use `docs/tech-stack-extension-verification-checklist.md` as the stack-extension anti-regression rubric when a non-MEAN/MERN backend/runtime or non-MongoDB datastore is selected or materially considered.
- Identify test scope, entry criteria, exit criteria, roles, environments, data, browser/tool matrix, selected capabilities, selection-pending capabilities, and risk-based priorities.
- Apply the Validation Capability Independence Rule: each validation capability must be satisfied by capability-specific evidence or explicitly marked `not-applicable`, `waived`, `blocked`, or `pending`; evidence from one capability must not be used to satisfy another capability.
- Preserve `unit-validation` and `component-validation` as independent obligations from browser E2E, API, visual parity, accessibility, security, and other validation capabilities.
- Explicitly list out-of-scope or deferred validation with owner, rationale, and downstream impact.
- Define how failed checks become defects, blockers, waivers, accepted risks, or retest work.

## Required Source Inputs

- `stages/design/architecture-hld/qa-strategy.md`
- `stages/develop/implementation-plan/implementation-plan.md`
- `stages/develop/prompt-library/prompt-index.md`
- `slices/*/implementation-evidence.md`
- `slices/*/latest-run.md`
- Build quality gate artifacts from `stages/build/`
- Screen mock inventory and generated mocks where UI parity applies
- Existing `stages/test/defect-register.md` and `stages/test/qa-status-dashboard.md` when present
- `docs/tech-stack-extension-verification-checklist.md`
- `activity-contracts/05-01-test-planning.contract.json`

## Acceptance Criteria

- Test scope is traceable to requirements, flows, slices, screen mocks, coverage IDs, and capability obligations.
- Test plan lists scope by validation capability and by Develop slice, including already-present Develop evidence and remaining Test-stage validation needs.
- Selected vs selection-pending capabilities remain distinct.
- Unit, component, API, browser E2E, visual parity, accessibility, security, and other capabilities remain independently tracked; no capability is closed by evidence from another capability.
- Playwright or any project tool is scoped only to capabilities selected in the QA Strategy.
- Runtime, framework, and datastore-specific test commands must match the selected stack and selected tool capability rows in QA Strategy.
- Entry and exit criteria are concrete enough for Test Execution and Exit Report to use.
- No independent QA execution is claimed from planning alone.
- `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.01` returns `contract-passed`.
