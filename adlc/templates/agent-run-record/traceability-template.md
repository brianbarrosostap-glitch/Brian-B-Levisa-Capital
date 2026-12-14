# Traceability Template

Use this template for generated traceability artifacts.

## Run Summary

- Run id: `<run-id>`
- Owner: `<agent-or-persona>`
- Stage: `<stage-name>`
- Scope target: `<project or scope>`
- Primary artifact: `<primary artifact path>`
- Dialog session id: `<stage-dialog-session-id | not-applicable>`
- Active action key: `<methodology-action-key>`
- Scope lanes used:
  - `<stage-local | declared-companion | cross-stage-proposal>: <artifact or proposal>`
- Source artifacts:
  - `<artifact>`
- Upstream handoffs reviewed:
  - `<handoff>`
- Status: `<not-started | in-progress | complete | blocked>`
- Last updated: `<date-time>`

## Decision Ledger

| Source Artifact | Decision / Checkpoint ID | Decision Summary | Disposition | Target Artifact Or Section | Rationale / Notes | Follow-Up |
| --------------- | ------------------------ | ---------------- | ----------- | -------------------------- | ----------------- | --------- |
| `<artifact>`    | `<decision-id or checkpoint-id>` | `<summary>` | `<adopted | rejected | deferred | already-covered | user-confirmed | overridden | externally-blocked | not-applicable>` | `<target>` | `<why>` | `<follow-up>` |

## Dialog Proposal Ledger

| Proposal ID     | Finding ID     | Scope Lane    | Operation          | Target Artifact Or Path | Approval Required | Decision | Evidence |
| --------------- | -------------- | ------------- | ------------------ | ----------------------- | ----------------- | -------- | -------- |
| `<proposal-id>` | `<finding-id>` | `<stage-local | declared-companion | cross-stage-proposal>`  | `<create          | update   | replace  | delete>` | `<target>` | `<yes | no>` | `<approved | rejected | deferred | pending>` | `<source ref>` |

## Notes

- `<note>`

## Govern Rollup Signals

- Requirement IDs touched:
  - `<id or not-applicable>`
- Flow IDs touched:
  - `<id or not-applicable>`
- Feature IDs touched:
  - `<id or not-applicable>`
- Screen mock IDs touched:
  - `<id or not-applicable>`
- Slice IDs touched:
  - `<id or not-applicable>`
- Evidence paths for Govern:
  - `<path>`
