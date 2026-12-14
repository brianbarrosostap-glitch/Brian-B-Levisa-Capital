# Change Validation Activity Prompt

Executable Activity Contract: this activity is governed by `activity-contracts/05-08-change-validation.contract.json`. Treat the contract as the Definition of Done for closure.

Plan and reconcile direct validation plus impacted regression for implemented change slices.

Read:
- change slice index and change slice evidence
- Test-stage artifacts and impacted test slices
- defects, waivers, blockers, retests, and QA status dashboard when present
- `shared/change-validation-contract.md`

Create or refresh:
- `stages/test/change-validation/change-validation-rollup.md`
- `stages/test/change-validation/latest-run.md`
- `stages/test/change-validation/agent-run-record/<run-id>/qa-engineer-worklog.md`
- `stages/test/change-validation/agent-run-record/<run-id>/qa-engineer-traceability.md`
- `stages/test/change-validation/agent-run-record/<run-id>/qa-engineer-handoff.md`

Rules:
- Keep direct validation and impacted regression separate.
- Do not claim passed evidence that was not executed.
- Map each validation row to CR ID, change slice key, test slice refs, defect refs, waiver refs, and release impact.
- Record pending, blocked, waived, failed, passed, and retest status independently.
- Run the EAC validator before claiming completion:
  `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.08`
