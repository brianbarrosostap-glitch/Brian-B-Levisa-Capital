# Change Impact Analysis Activity Prompt

Executable Activity Contract: this activity is governed by `activity-contracts/01-02-change-impact-analysis.contract.json`. Treat the contract as the Definition of Done for closure.

Analyze the selected registered change request and produce source-grounded impact analysis.

Read:
- `shared/change-control-architecture-contract.md`
- `shared/change-request-register-contract.md`
- `shared/change-impact-analysis-contract.md`
- `stages/change-control/change-register.md`
- relevant Plan, Design, Develop, Test, and Govern artifacts referenced by the CR

Create or refresh:
- `stages/change-control/impact-analysis/<cr-id>/change-impact-analysis.md`
- `stages/change-control/impact-analysis/<cr-id>/latest-run.md`
- `stages/change-control/impact-analysis/<cr-id>/agent-run-record/<run-id>/change-control-agent-worklog.md`
- `stages/change-control/impact-analysis/<cr-id>/agent-run-record/<run-id>/change-control-agent-traceability.md`
- `stages/change-control/impact-analysis/<cr-id>/agent-run-record/<run-id>/change-control-agent-handoff.md`

Rules:
- Map impacted requirements, flows, design artifacts, screen mocks, implementation slices, tests, QA/security obligations, data/integration assumptions, and release risk.
- Recommend replay depth.
- Recommend whether a Decision Checkpoint is required.
- Do not create change slices or execute implementation.

