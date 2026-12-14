# Change Govern Rollup Activity Prompt

Executable Activity Contract: this activity is governed by `activity-contracts/09-02-change-govern-rollup.contract.json`. Treat the contract as the Definition of Done for closure.

Consolidate Change Control evidence for Govern and release readiness.

Read:
- Change register, impact analysis, decision checkpoint, change slice, validation, defect, waiver, blocker, retest, and release evidence
- Govern traceability artifacts when present
- selected stack/tool-family decisions, stack-aware QA tooling matrix, and change slice stack evidence when present
- `templates/stage-artifacts/change-control/change-traceability-template.md`

Create or refresh:
- `stages/govern/change-control/change-traceability.md`
- `stages/govern/change-control/latest-run.md`
- `stages/govern/change-control/agent-run-record/<run-id>/governance-agent-worklog.md`
- `stages/govern/change-control/agent-run-record/<run-id>/governance-agent-traceability.md`
- `stages/govern/change-control/agent-run-record/<run-id>/governance-agent-handoff.md`

Rules:
- Show what changed, why, what it touched, how it was validated, and what risk remains.
- Keep first-build, remediation, and change-control evidence distinguishable.
- Trace CR ID to requirement/flow/mock/slice/test/evidence/waiver/defect/release impact where applicable.
- Preserve selected stack/tool-family context for changed artifacts, validation evidence, residual risk, and release impact.
- Use `not-applicable` with rationale rather than leaving trace surfaces blank.
- Do not close unresolved defects, waivers, blockers, or pending evidence by assertion.
