# Remediate Defect Activity Prompt

Use ADLC 2.1.0 repeatable Develop activity `03.05 Remediate Defect` to execute exactly one remediation item from the Remediation Index.

Executable Activity Contract: this activity is governed by `activity-contracts/03-05-remediate-defect.contract.json`. Treat the contract as the Definition of Done for closure. Before reporting completion, verify the remediation folder, low-level design, prompt, evidence, run records, capability disposition, and fixed-pending-retest handoff with `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.05 --remediation <remediationId>`.

## Objective

Implement the approved fix for one selected `remediationId`, preserve unrelated behavior, update remediation evidence, and hand the fix back to Test for retest. This activity does not close defects.

## Required Outputs

- `remediations/<remediationId>/low-level-design.md`
- `remediations/<remediationId>/prompt.md`
- `remediations/<remediationId>/remediation-evidence.md`
- `remediations/<remediationId>/latest-run.md`
- remediation-local run record triplet
- activity-level latest run and run record triplet under `stages/develop/remediate-defect/`

## Rules

- Execute only one remediation item.
- Do not widen scope beyond the approved defect/remediation group.
- Do not close defects. Mark fixed work as `fixed-pending-retest`.
- Preserve existing feature behavior unless the remediation plan explicitly authorizes a change.
- Add or update unit/component/API/security/data checks required by the remediation evidence.
- Use the selected stack/tool-family from the remediation index, affected implementation slice, QA Strategy, and `shared/qa-tooling-stack-matrix.md`; do not replace a Python, .NET, Java, PostgreSQL, Microsoft SQL, MongoDB, Angular, React, or Node-specific obligation with a familiar but unapproved tool.
- Record any failed or blocked remediation checks as blocker, waiver, deferred item, or accepted risk.
- Retest remains owned by `05.05 Execute Test Slice`.

## Required Source Inputs

- `stages/develop/remediation-records/remediation-index.md`
- `stages/test/defect-triage/remediation-plan.md`
- `stages/test/defect-register.md`
- `stages/test/test-slices/test-slice-index.md`
- affected implementation slice artifacts under `slices/<sliceKey>/`
- relevant code/tests/configuration in the application runtime
- `stages/design/architecture-hld/qa-strategy.md`
- `shared/qa-tooling-stack-matrix.md`
- `templates/stage-artifacts/develop/remediation-record-template.md`
- `activity-contracts/03-05-remediate-defect.contract.json`

## Acceptance Criteria

- The selected remediation is implemented or explicitly blocked.
- Remediation evidence links defect IDs, affected slice, changed files, validation results, and retest slices.
- Remediation evidence preserves selected stack/tool-family context for every validation result and retest handoff.
- Defect status is no stronger than `fixed-pending-retest` until Test retests it.
- `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.05 --remediation <remediationId>` returns `contract-passed`.
