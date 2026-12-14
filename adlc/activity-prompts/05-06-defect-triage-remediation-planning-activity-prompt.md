# Defect Triage And Remediation Planning Activity Prompt

Use ADLC 2.1.0 Test activity `05.06 Defect Triage And Remediation Planning` to convert test failures into governed remediation work.

Executable Activity Contract: this activity is governed by `activity-contracts/05-06-defect-triage-remediation-planning.contract.json`. Treat the contract as the Definition of Done for closure. Before reporting completion, verify the remediation plan, defect mapping, disposition decisions, retest handoff, run records, and dashboard/register updates with `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.06`.

## Objective

Review `05.05 Execute Test Slice` outcomes, group defects by affected implementation slice, selected stack/tool family, and capability, decide the remediation path for each defect group, and produce a remediation plan that Develop can materialize through `03.04 Remediation Execution Records`.

## Required Outputs

- `stages/test/defect-triage/remediation-plan.md`
- `stages/test/defect-register.md` updates when applicable
- `stages/test/qa-status-dashboard.md` updates when applicable

## Rules

- Do not implement fixes in this activity.
- Do not close defects in this activity unless the defect was invalid and the rationale is explicit.
- Group by affected implementation slice or remediation unit, not merely by failed test slice.
- Preserve stack/tool-family context from QA Strategy and the failing test execution record. A Python, .NET, Java, Node, MongoDB, PostgreSQL, Microsoft SQL, browser, accessibility, security, or performance failure must remain tied to the selected stack/tool family that produced the failure.
- Decide one path for each defect group: `fix-existing-slice`, `new-remediation-slice`, `waive`, `accepted-risk`, `defer`, or `blocked`.
- Assign stable `remediationId` values for all fixable remediation groups.
- Record retest test slices for every fixable remediation group.
- Develop may later mark defects `fixed-pending-retest`; Test owns closure after retest.

## Required Source Inputs

- `stages/test/test-slices/test-slice-index.md`
- `stages/test/test-slices/*/test-execution-record.md`
- `stages/test/defect-register.md`
- `stages/test/qa-status-dashboard.md`
- `stages/test/test-case-design/test-case-catalog.md`
- `stages/design/architecture-hld/qa-strategy.md`
- `stages/develop/implementation-plan/implementation-plan.md`
- `stages/develop/prompt-library/prompt-index.md`
- `templates/stage-artifacts/test/defect-triage-remediation-plan-template.md`
- `activity-contracts/05-06-defect-triage-remediation-planning.contract.json`

## Acceptance Criteria

- Every open defect has a triage disposition.
- Every fixable defect group has a stable `remediationId`.
- Every remediation row maps defects to failed test slices, capabilities, affected implementation slices, decision, owner, retest slices, status, and release impact.
- Every remediation row preserves selected stack/tool-family context where it affects the fix path, evidence expectation, or retest command.
- Waived, accepted-risk, deferred, or blocked items include rationale and owner.
- No implementation fix is claimed.
- `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.06` returns `contract-passed`.
