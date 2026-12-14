# Change Slice Execution Contract

## Purpose

This contract governs `03.07 Implement Change Slice`. A change slice is a scoped update to an approved baseline. It must not become a broad reimplementation pass.

## Required Slice Package

Each executed change slice must create or refresh:

- `change-slices/<change-slice-key>/low-level-design.md`
- `change-slices/<change-slice-key>/prompt.md`
- `change-slices/<change-slice-key>/implementation-evidence.md`
- `change-slices/<change-slice-key>/latest-run.md`
- `change-slices/<change-slice-key>/agent-run-record/<run-id>/*-worklog.md`
- `change-slices/<change-slice-key>/agent-run-record/<run-id>/*-traceability.md`
- `change-slices/<change-slice-key>/agent-run-record/<run-id>/*-handoff.md`

## Closure Rules

- Execute exactly one selected change slice.
- Read the source row from `stages/change-control/change-slice-index.md`.
- Preserve CR ID, replay depth, source trace, implementation scope, validation scope, and QA/security obligations.
- Record changed artifacts explicitly.
- Record validation evidence refs or pending/blocker/waiver disposition independently.
- Do not change unscoped baseline areas.
- Do not claim closure when required evidence is only implied by narrative.
