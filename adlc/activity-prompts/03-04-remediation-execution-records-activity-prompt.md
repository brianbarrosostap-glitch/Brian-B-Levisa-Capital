# Remediation Execution Records Activity Prompt

Use ADLC 2.1.0 Develop activity `03.04 Remediation Execution Records` to materialize executable remediation records from the approved Test remediation plan.

Executable Activity Contract: this activity is governed by `activity-contracts/03-04-remediation-execution-records.contract.json`. Treat the contract as the Definition of Done for closure. Before reporting completion, verify the remediation index, remediation folder records, source trace, status vocabulary, run records, and no-fix-claim rule with `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.04`.

## Objective

Consume `stages/test/defect-triage/remediation-plan.md` and create or refresh the remediation backlog used by `03.05 Remediate Defect`.

## Required Outputs

- `stages/develop/remediation-records/remediation-index.md`
- one folder per fixable remediation item under `remediations/<remediationId>/`
- initial remediation record files where practical:
  - `remediations/<remediationId>/low-level-design.md`
  - `remediations/<remediationId>/prompt.md`
  - `remediations/<remediationId>/remediation-evidence.md`

## Rules

- Do not implement code fixes in this activity.
- Preserve the Test-owned disposition decisions from `05.06`.
- Create stable remediation IDs exactly as approved or assign stable IDs when the plan omitted them.
- Register only fixable remediation work. Waivers, accepted risks, deferred items, and blocked items remain visible but must not become executable remediation work unless the decision changes.
- Keep affected implementation slice, defect IDs, failed test slices, capability obligations, and retest slices explicit.
- Preserve selected stack/tool-family from the defect triage plan, test slice index, affected implementation slice, QA Strategy, and `shared/qa-tooling-stack-matrix.md`; do not register remediation work against a generic or MEAN/MERN-default tool family unless that is the selected project stack.

## Required Source Inputs

- `stages/test/defect-triage/remediation-plan.md`
- `stages/test/defect-register.md`
- `stages/test/test-slices/test-slice-index.md`
- `stages/develop/implementation-plan/implementation-plan.md`
- `stages/develop/prompt-library/prompt-index.md`
- `stages/design/architecture-hld/qa-strategy.md`
- `shared/qa-tooling-stack-matrix.md`
- `templates/stage-artifacts/develop/remediation-index-template.md`
- `templates/stage-artifacts/develop/remediation-record-template.md`
- `activity-contracts/03-04-remediation-execution-records.contract.json`

## Acceptance Criteria

- `remediation-index.md` has one row per executable remediation item.
- Every executable remediation row has `remediationId`, defect IDs, affected slice, failed test slices, decision, status, paths, and retest slices.
- Every executable remediation row preserves capability obligations and selected stack/tool-family context for the affected defect group.
- Fix execution is not claimed.
- `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.04` returns `contract-passed`.
