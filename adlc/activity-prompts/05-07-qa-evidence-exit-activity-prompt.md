# QA Evidence And Exit Report Activity Prompt

Use ADLC 2.1.0 Test activity `05.07 QA Evidence And Exit Report` to consolidate QA evidence and produce the Test-stage recommendation after execution, triage, remediation, and retest are dispositioned.

Executable Activity Contract: this activity is governed by `activity-contracts/05-07-qa-evidence-exit.contract.json`. Treat the contract as the Definition of Done for closure. Before reporting completion, verify the QA Status Dashboard, Test Exit Report, run records, recommendation vocabulary, capability evidence rollup, defects, waivers, blockers, retest status, release impact, and Govern/Deploy handoff with `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.07`.

## Objective

Roll up QA traceability, test case and slice planning, automation readiness, execution results, defect posture, remediation status, waiver/accepted-risk decisions, retest status, project tool capability readiness, and release-quality gate status into a clear Test exit recommendation.

## Required Outputs

- QA Status Dashboard updates: `stages/test/qa-status-dashboard.md`
- Test Exit Report: `stages/test/test-exit-report.md`
- Defect Register updates: `stages/test/defect-register.md`

## Rules

- Do not execute new tests from this activity unless explicitly directed and recorded as a Test Slice Execution update.
- Do not mark Test passed when open critical/high defects remain unless explicit accepted-risk authority and rationale are recorded.
- Distinguish QA recommendation from deployment approval. Deploy/Release still owns release approval.
- Preserve selected vs selection-pending project tool capability status.
- Preserve the QA Strategy `Required Stack-Aware QA Tooling Matrix` decisions in the exit rollup, including selected, selection-pending, blocked, waived, and not-applicable tool families by stack.
- Roll up QA status by requirement, flow, implementation slice, remediation item, test slice, validation capability, defect, waiver, blocker, pending evidence, retest status, and release impact.
- Treat missing required capability evidence as visible pending, blocked, waived, or not-applicable; do not hide it inside an aggregate pass.
- Record open blockers, waivers, accepted risks, deferred validation, retest queue, and recommendation basis.
- Ensure Govern can trace results back to requirements, flows, implementation slices, remediation IDs, test slices, screen mocks, coverage IDs, defects, and evidence paths.

## Required Source Inputs

- `stages/test/test-planning/test-plan.md`
- `stages/test/test-case-design/test-case-catalog.md`
- `stages/test/test-data-environment/test-data-environment-readiness.md`
- `stages/test/test-slices/test-slice-index.md`
- `stages/test/test-slices/*/test-execution-record.md`
- `stages/test/defect-triage/remediation-plan.md`
- `stages/develop/remediation-records/remediation-index.md`
- `remediations/*/remediation-evidence.md`
- `stages/test/defect-register.md`
- `stages/design/architecture-hld/qa-strategy.md`
- `stages/develop/implementation-plan/implementation-plan.md`
- `stages/develop/prompt-library/prompt-index.md`
- Build, implementation slice, remediation, retest, and screen mock evidence
- `activity-contracts/05-07-qa-evidence-exit.contract.json`

## Acceptance Criteria

- QA status dashboard gives current readiness by requirement/flow/implementation slice/remediation/test slice/capability/defect posture.
- QA status dashboard identifies satisfied, failed, blocked, waived, not-applicable, and pending evidence per validation capability.
- Exit report summarizes release impact for open defects, remediations, waivers, blockers, retest queue, pending evidence, and selection-pending capabilities.
- Exit report states one recommendation: pass, conditional pass, blocked, or fail.
- Recommendation is backed by evidence, defects, remediation status, waivers, retest status, and open risk posture.
- Outputs are ready for Govern traceability and Deploy release-readiness consumption.
- `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.07` returns `contract-passed`.
