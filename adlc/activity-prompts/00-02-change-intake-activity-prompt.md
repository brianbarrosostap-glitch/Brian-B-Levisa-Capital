# Change Intake Activity Prompt

Executable Activity Contract: this activity is governed by `activity-contracts/00-02-change-intake.contract.json`. Treat the contract as the Definition of Done for closure.

Capture or refresh the Change Request Register for post-baseline enhancements and CRs.

Read:
- `shared/change-control-architecture-contract.md`
- `shared/change-request-register-contract.md`
- existing `stages/change-control/change-register.md` when present

Create or refresh:
- `stages/change-control/change-register.md`
- `stages/change-control/latest-run.md`
- `stages/change-control/agent-run-record/<run-id>/change-control-agent-worklog.md`
- `stages/change-control/agent-run-record/<run-id>/change-control-agent-traceability.md`
- `stages/change-control/agent-run-record/<run-id>/change-control-agent-handoff.md`

Rules:
- Use `CR-###` keys.
- Do not accept implementation instructions without a register entry.
- Keep missing owner, rationale, priority, urgency, status, or disposition visible as blocker or pending.
- Do not perform impact analysis, decisioning, planning, implementation, validation, or Govern rollup in this activity.

