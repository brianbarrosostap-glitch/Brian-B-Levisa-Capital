# ADLC 2.1.0 Reference Parity Rubric

Use this rubric when evaluating whether ADLC 2.1.0 output from the Platform ADLC Package or SAA Workbench Companion is at parity or better than the Reference Companion.

## Scope

The rubric applies to generated stage artifacts, slice-local artifacts, implementation evidence, and run records. It is especially strict for Implement Slice because deterioration there directly affects generated code quality.

## Reference Baseline

Reference Companion slice output commonly includes:

- a slice-local `low-level-design.md`
- an executable `prompt.md`
- `implementation-evidence.md`
- `verification-evidence.md` when independent verification is performed
- source-grounded files-changed and scope notes
- explicit out-of-scope boundaries
- verification commands or blocker rationale
- status reconciliation back to planning and prompt-library artifacts

ADLC 2.1.0 output may use the newer `slices/<slice-key>/` structure and richer evidence templates, but it must not lose those baseline qualities.

## Required Parity Dimensions

| Dimension                      | Required Evidence                                                                                                                                                                                                                                                                                                                                                                                | Fails Parity When                                                                                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source grounding               | Material upstream artifacts, handoffs, templates, and slice inputs are listed with paths.                                                                                                                                                                                                                                                                                                        | Output relies on uncited assumptions or broad repository scanning when narrower approved sources exist.                                                                      |
| Slice design depth             | `slices/<slice-key>/low-level-design.md` resolves route, API, service, repository, persistence, state, validation, data setup, security, and observability decisions that apply to the slice.                                                                                                                                                                                                    | The design only restates the goal or leaves applicable implementation decisions as vague TBDs.                                                                               |
| Executable prompt quality      | `slices/<slice-key>/prompt.md` names objective, inputs, scope, out-of-scope work, security requirements, verification, and done criteria. For Reference-parity regeneration, the prompt preserves explicit markdown headings named `Objective`, `Inputs`, `Scope`, `Out of Scope`, `Security Requirements`, `Verification`, and `Done Criteria`, even when richer ADLC 2.1.0 sections are added. | The prompt is too generic for another implementer to execute without rereading all upstream artifacts, or it renames away the canonical Reference Companion prompt headings. |
| Implementation discipline      | Code changes stay inside the selected slice and approved shared wiring paths, with deviations recorded.                                                                                                                                                                                                                                                                                          | The run changes unrelated surfaces, mixes multiple slices, or omits deviation notes.                                                                                         |
| Test and verification evidence | Implementation evidence records commands attempted, results, generated or updated tests, first/final run status, and blocker rationale.                                                                                                                                                                                                                                                          | Evidence says tests passed without command details, or skips applicable tests without rationale.                                                                             |
| QA and security reconciliation | Review and verification evidence separates implementer checks from QA, security, defect, accepted-risk, and prompt-library status reconciliation.                                                                                                                                                                                                                                                | A slice is marked `verified` by implementer assertion alone.                                                                                                                 |
| Run-record integrity           | Worklog, traceability, handoff, and `latest-run.md` follow the canonical agent-run-record contract with matching run id and current paths.                                                                                                                                                                                                                                                       | Run records are missing, overwritten, stored in the wrong folder, or omit materially used sources.                                                                           |
| Planning reconciliation        | Slice Execution Records, prompt index, and central quality/security/test artifacts are updated or explicitly listed as pending/blocking.                                                                                                                                                                                                                                                         | Implementation completes without status impact or downstream reconciliation guidance.                                                                                        |

## Minimum Implement Slice Output Set

For a non-blocked implementation run, expect:

- `slices/<slice-key>/low-level-design.md`
- `slices/<slice-key>/prompt.md`
- `slices/<slice-key>/implementation-evidence.md`
- `slices/<slice-key>/agent-run-record/<run-timestamp>/<agentKey>-worklog.md`
- `slices/<slice-key>/agent-run-record/<run-timestamp>/<agentKey>-traceability.md`
- `slices/<slice-key>/agent-run-record/<run-timestamp>/<agentKey>-handoff.md`
- `slices/<slice-key>/latest-run.md`
- `stages/develop/implement-slice/latest-run.md`
- `stages/develop/implement-slice/agent-run-record/<run-timestamp>/<agentKey>-worklog.md`
- `stages/develop/implement-slice/agent-run-record/<run-timestamp>/<agentKey>-traceability.md`
- `stages/develop/implement-slice/agent-run-record/<run-timestamp>/<agentKey>-handoff.md`

If the run blocks before implementation, it must still record the blocker, source review, and run-record triplet for the activity scope reached.

## Better-Than-Reference Expectations

ADLC 2.1.0 should improve on Reference Companion output by adding:

- acceptance criteria and UAT planning or evidence
- functional, integration, performance, and regression test case planning or evidence
- test environment and tooling readiness
- explicit security assurance planning and evidence
- central defect, test-gate, unit-test, regression, and acceptance matrix reconciliation notes
- package-boundary and slice-boundary checks

## Evaluation Result

Record one of:

- `parity-met`: all required dimensions are satisfied
- `better-than-reference`: all required dimensions are satisfied and ADLC 2.1.0 richer evidence is materially populated
- `parity-gap`: one or more required dimensions are incomplete
- `blocked`: source or environment gaps prevent a fair parity evaluation

Do not record `parity-met` or `better-than-reference` from structure alone; the content must be specific, source-grounded, and executable.
