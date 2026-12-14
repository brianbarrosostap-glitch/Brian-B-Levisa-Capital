# Implement Change Slice Activity Prompt

Executable Activity Contract: this activity is governed by `activity-contracts/03-07-implement-change-slice.contract.json`. Treat the contract as the Definition of Done for the selected change slice.

Implement exactly one approved change slice.

Read:
- `stages/change-control/change-slice-index.md`
- selected change slice row
- referenced CR, impact analysis, decision checkpoint, baseline artifacts, and validation obligations
- `shared/change-slice-execution-contract.md`
- QA Strategy, selected stack/tool-family decisions, and `shared/qa-tooling-stack-matrix.md` when implementation or validation tooling is affected

Create or refresh under `change-slices/<change-slice-key>/`:
- `low-level-design.md`
- `prompt.md`
- `implementation-evidence.md`
- `latest-run.md`
- `agent-run-record/<run-id>/change-control-agent-worklog.md`
- `agent-run-record/<run-id>/change-control-agent-traceability.md`
- `agent-run-record/<run-id>/change-control-agent-handoff.md`

Rules:
- Do not change unscoped baseline areas.
- Preserve source trace and replay-depth rationale.
- Record changed artifacts explicitly in `implementation-evidence.md`.
- Record validation evidence refs or pending/blocker/waiver disposition independently.
- Record independent QA/security evidence dispositions.
- Preserve selected stack/tool-family context in low-level design, prompt, implementation evidence, and validation handoff.
- Run the EAC validator before claiming completion:
  `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.07 --change-slice <changeSliceKey>`
