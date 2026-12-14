# Change Slice Planning Activity Prompt

Executable Activity Contract: this activity is governed by `activity-contracts/03-06-change-slice-planning.contract.json`. Treat the contract as the Definition of Done for closure.

Create one executable row per approved change slice from accepted CRs, impact analysis, and decisions.

Read:
- Change register, impact analysis, and decision checkpoint artifacts
- affected baseline Plan, Design, Develop, Test, and Govern artifacts
- QA Strategy, selected stack/tool-family decisions, and `shared/qa-tooling-stack-matrix.md` when the change affects implementation or validation tooling

Create or refresh:
- `stages/change-control/change-slice-plan.md`
- `stages/change-control/change-slice-index.md`
- `stages/change-control/change-slice-planning/latest-run.md`
- `stages/change-control/change-slice-planning/agent-run-record/<run-id>/change-control-agent-worklog.md`
- `stages/change-control/change-slice-planning/agent-run-record/<run-id>/change-control-agent-traceability.md`
- `stages/change-control/change-slice-planning/agent-run-record/<run-id>/change-control-agent-handoff.md`

Rules:
- Do not execute change slices.
- Every ready row must cite CR ID, replay depth, source trace, implementation scope, validation scope, QA/security obligations, owner, status, and next action.
- Every ready row must preserve selected stack/tool-family context for implementation and validation obligations; do not infer MEAN/MERN defaults unless selected by the project.

