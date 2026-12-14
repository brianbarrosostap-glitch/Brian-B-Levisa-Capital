# SAA Adaptive Decision Closure Regression Checklist

Use this checklist before validating a new `codestudioSAA` project such as `YASH-SL-L2C-V4`.

## Scope

This checklist verifies SAA behavior for Adaptive Decision Closure without relying on platform Project Dialog runtime.

## Reference Activities

| Activity | Governance Mode | Expected Result |
|---|---|---|
| `02.02 Architecture Decisioning` | `checkpoint-governed` | Foundational architecture decisions are resolved, user-confirmed, explicitly deferred, externally blocked, or marked not applicable before normal completion. |
| `02.03 QA Strategy` | `checkpoint-governed` | Testing types, validation capability classes, and concrete tools/tool families are run through a Decision Checkpoint before normal completion. |
| `02.05 Solution Design` | `review-governed` | The solution artifact completes from approved sources and safe inference, with a `Review Focus Summary` instead of noisy micro-decision prompts. |

## Manual Checks

| Check | Pass Criteria |
|---|---|
| ADC assets present | `agent-guidelines/adaptive-decision-closure-guidelines.md`, `adaptive-decision-closure-contract.md`, and `decision-vocabulary-guidelines.md` exist and are referenced by the three activities. |
| SAA checkpoint block | Open checkpoints use the exact `Decision Checkpoint` and `Requested User Response` block from the contract. |
| Open checkpoint does not claim completion | A run with `status: awaiting-user` does not report normal completion or downstream readiness. |
| User response closes checkpoint | A follow-up run records `user-confirmed`, `overridden`, `deferred`, `externally-blocked`, or `not-applicable` in the artifact and run records. |
| Review focus is present | `02.05` emits `Review Focus Summary` in the response, `latest-run.md`, and handoff when no checkpoint escalation is needed. |
| Run triplets preserve ADC state | Worklog, handoff, and traceability contain governance mode, checkpoint ids/status, user response disposition, and downstream impact. |
| Dashboard folds ADC state into activity status | `cs-dashboard/stage-workspace.html` shows open checkpoints as activity status/next action, while resolved checkpoints remain in run records without a separate ADC Signals panel. |
| Source hashes refresh | `source-hash-manifest.json` changes after methodology asset edits and validates against current files. |
| Platform package parity | Matching guidance exists in `platform-storage/methodology/code-studio-adlc/2.1.0/`. |

## Suggested Validation Sequence

1. Run `02.02 Architecture Decisioning` with at least one stack/tooling decision not explicitly approved.
2. Confirm the agent emits a Decision Checkpoint and stops normal completion.
3. Reply with `Confirm <checkpointId>` or `Override <checkpointId>: <option and rationale>`.
4. Continue or rerun `02.02` and verify the final artifacts and run triplets record the decision.
5. Run `02.03 QA Strategy` and verify testing types plus concrete tool/tool-family selection are checkpointed before completion.
6. Run `02.05 Solution Design` and verify it completes with `Review Focus Summary`.
7. Regenerate `codestudioSAA/cs-dashboard` and inspect the Design stage workspace for activity status/next-action handling of open checkpoints.
