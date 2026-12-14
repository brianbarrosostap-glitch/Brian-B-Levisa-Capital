# Worklog Template

Use this template for generated worklog artifacts.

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

## Source Review

- Reviewed artifacts:
  - `<artifact>`
- Key context captured:
  - `<note>`

## Run Metrics

- Start time: `<date-time>`
- End time: `<date-time>`
- Elapsed:
- Prompt tokens:
- Completion tokens:
- Total tokens:
- Token source:
- Notes:

## Unit Test Metrics

- Applies to this run: `<yes | no>`
- Unit test generation status: `<generated | updated | reused-existing | not-applicable | blocked>`
- Unit tests generated count:
- Unit tests updated count:
- Unit tests deleted count:
- Unit test scope:
- First run command:
- First run passed count:
- First run failed count:
- First run skipped count:
- Final run command:
- Final run passed count:
- Final run failed count:
- Final run skipped count:
- Fix iterations after first run:
- Coverage available:
- Line coverage percent:
- Branch coverage percent:
- Gap or blocker reason:
- Evidence path:
- Central rollup update needed: `stages/test/unit-test-metrics.md`

## Phase Notes

- Review:
- Analyze:
- Dialog impact analysis:
- Reconcile:
- Update:
- Record:
- Handoff:

## Dialog Decisions And Proposals

| Proposal ID     | Scope Lane    | Target Artifact    | Decision               | Rationale               | Follow-Up  |
| --------------- | ------------- | ------------------ | ---------------------- | ----------------------- | ---------- |
| `<proposal-id>` | `<stage-local | declared-companion | cross-stage-proposal>` | `<stage/artifact/path>` | `<approved | rejected | deferred | pending | not-applicable>` | `<why>` | `<next action>` |

## Adaptive Decision Closure

- Governance mode: `<checkpoint-governed | review-governed | standard-closure | not-applicable>`
- Checkpoint status: `<not-applicable | awaiting-user | user-confirmed | overridden | deferred | externally-blocked | not-applicable>`
- Checkpoint ids:
  - `<checkpoint-id or none>`
- User response disposition:
  - `<confirm | override | defer | mark-externally-blocked | not-applicable | none>`
- Review Focus Summary:
  - `<required for review-governed activities; otherwise not-applicable>`
- Decision evidence notes:
  - `<source review, options considered, recommendation rationale, and downstream impact>`

## Outputs Updated

- `<artifact>`

## Open Questions, Risks, And Blockers

- `<item>`
