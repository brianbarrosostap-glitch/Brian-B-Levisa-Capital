# Code Studio SAA Workbench Guide

## Purpose

Use `codestudioSAA/` when you want to run the SAA-native Code Studio ADLC with Codex directly in VSCode.

The workbench is useful for:

- exercising ADLC 2.1.0 without creating a platform project
- evolving methodology assets before promoting them to the platform registry
- testing activity prompts and templates with real project material
- running slice execution using `slices/<slice-key>/`

## Working Rule

Treat reusable assets and generated artifacts differently:

- reusable assets live in `agents/`, `activity-prompts/`, `templates/`, and guidelines folders
- generated project artifacts live in `stages/`
- slice-local execution artifacts live in `slices/<slice-key>/`

Do not edit reusable methodology assets during an ordinary project execution unless the user explicitly asks for methodology changes.

## Activity Execution

For each activity:

1. Read `methodology.json` for the activity contract.
2. Read the matching prompt in `activity-prompts/`.
3. Read the referenced templates and guidelines.
4. Produce or revise only the artifacts owned by that activity.
5. Record blockers when required inputs are missing.

## Slice Execution

Use `03.03 - Implement Slice` for one ready slice at a time.

Slice folders should use:

```text
slices/<slice-key>/
  low-level-design.md
  prompt.md
  implementation-evidence.md
  agent-run-record/
    <run-timestamp>/
      <owner>-worklog.md
      <owner>-traceability.md
      <owner>-handoff.md
  latest-run.md
```

Do not use `feature-prompts/Sx/` for new SAA workbench slice execution.
