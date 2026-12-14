# Change Decision Checkpoint Activity Prompt

Executable Activity Contract: this activity is governed by `activity-contracts/01-03-change-decision-checkpoint.contract.json`. Treat the contract as the Definition of Done for closure.

Record material disposition and replay-depth decisions for a change request.

Read:
- `shared/change-decision-checkpoint-contract.md`
- `stages/change-control/change-register.md`
- `stages/change-control/impact-analysis/<cr-id>/change-impact-analysis.md`

Create or refresh:
- `stages/change-control/decisions/<cr-id>/decision-checkpoint.md`
- `stages/change-control/decisions/<cr-id>/latest-run.md`
- `stages/change-control/decisions/<cr-id>/agent-run-record/<run-id>/change-control-agent-worklog.md`
- `stages/change-control/decisions/<cr-id>/agent-run-record/<run-id>/change-control-agent-traceability.md`
- `stages/change-control/decisions/<cr-id>/agent-run-record/<run-id>/change-control-agent-handoff.md`

Rules:
- Record accepted, rejected, deferred, split, merged, escalated, waived, or cancelled.
- Record approved replay depth when the CR is accepted, waived, or escalated.
- Record waiver or accepted-risk owner, rationale, expiry/follow-up, and release impact when applicable.
- Do not plan or execute change slices here.

