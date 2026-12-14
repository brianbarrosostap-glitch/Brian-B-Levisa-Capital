# Agent Run Record Templates

This folder contains the reusable contract and templates for Code Studio agent run record artifacts.

Agent run record covers the shared coordination triplet used across stages and slice execution:

- `worklog`
- `traceability`
- `handoff`

Dialog-aware runs use the same triplet and add dialog session id, active action key, scope lane, proposal decision, and downstream refresh fields. Direct/default runs should set those fields to `not-applicable`.

Use `agent-run-record-contract.md` as the canonical rule source. Use the template files when creating a new generated agent run record artifact.

## Files

- `agent-run-record-contract.md`: rules that every handoff, traceability, and worklog artifact must follow.
- `worklog-template.md`: reusable worklog artifact structure.
- `traceability-template.md`: reusable traceability artifact structure.
- `handoff-template.md`: reusable handoff artifact structure.

## Placement

- These files are reusable templates and contracts, so they live under `templates/agent-run-record/`.
- Each stage folder MUST include an `agent-run-record/` folder.
- Generated stage-owned agent run record artifacts live under `stages/<stage>/agent-run-record/<run-timestamp>/`.
- Each feature slice folder MUST include an `agent-run-record/` folder once an agent run record is recorded for that slice.
- The basic feature slice folder structure is `slices/<slice-key>/low-level-design.md`, `slices/<slice-key>/prompt.md`, and `slices/<slice-key>/agent-run-record/`.
- Slice-local generated agent run record artifacts live under `slices/<slice-key>/agent-run-record/<run-timestamp>/`.
- `stages/<stage>/latest-run.md` and `slices/<slice-key>/latest-run.md` point to the latest run folder and its worklog, traceability, and handoff files when at least one run exists.
