# Agent Run Record Contract

This document defines the canonical contract for the three shared coordination artifact families used across Code Studio stages and feature slices:

- handoff
- traceability
- worklog

All stage-owned and slice-owned artifacts in those families MUST follow these schemas. Agents MUST NOT invent role-specific top-level headings for those files.

Dialog-aware runs MUST also record the stage dialog session id, active action key, scope lane for each material artifact change, proposal ids, proposal decisions, and downstream refresh recommendations. When a run is not using Stage Dialog, use `not-applicable` for dialog fields rather than omitting the section.

## Agent Run Record Placement

Every stage folder MUST contain an `agent-run-record/` folder. Agents MUST write each run's triplet files to a new timestamped folder and MUST NOT overwrite a prior run's triplet.

```text
stages/
  <stage-number>-<stage-name>/
    <primary-stage-artifact>.md
    <other-stage-artifacts>.md
    agent-run-record/
      <run-timestamp>/
        <owner>-worklog.md
        <owner>-traceability.md
        <owner>-handoff.md
    latest-run.md
```

Each feature slice folder MUST also contain an `agent-run-record/` folder once an agent run record is recorded for that slice. Agents MUST write each slice run's triplet files to a new timestamped folder and MUST NOT overwrite a prior slice run's triplet.

The basic feature slice folder structure is:

```text
slices/
  <slice-name>/
    low-level-design.md
    prompt.md
    agent-run-record/
```

```text
slices/
  <slice-name>/
    prompt.md
    low-level-design.md
    agent-run-record/
      <run-timestamp>/
        <owner>-worklog.md
        <owner>-traceability.md
        <owner>-handoff.md
    latest-run.md
```

Rules:

- `<run-timestamp>` MUST be a filesystem-safe timestamp, such as `2026-07-01T04-42-18+05-30`.
- `Run id` in each triplet's `Run Summary` MUST match the containing run folder name.
- A new agent run MUST create a new `agent-run-record/<run-timestamp>/` folder rather than editing a previous run folder.
- After a run completes or blocks, the agent MUST update `latest-run.md` in the owning stage or slice folder to point to the latest run folder and triplet files.
- Stage root artifacts remain the current generated stage state; `agent-run-record/` preserves the audit trail, comparison history, token/runtime metrics, and handoff lineage.
- Slice root artifacts remain the current executable slice state; slice `agent-run-record/` preserves the audit trail, comparison history, token/runtime metrics, and handoff lineage.

## Latest Run Pointer

Each stage or slice SHOULD contain `latest-run.md` after its first recorded run. The file MUST use this structure:

```md
# Latest Run

- Run id: `<run-timestamp>`
- Run folder: `agent-run-record/<run-timestamp>/`
- Worklog: `agent-run-record/<run-timestamp>/<owner>-worklog.md`
- Traceability: `agent-run-record/<run-timestamp>/<owner>-traceability.md`
- Handoff: `agent-run-record/<run-timestamp>/<owner>-handoff.md`
```

When a single run produces triplets for multiple owners, `latest-run.md` MAY group those links by owner, but each owner group MUST still name the worklog, traceability, and handoff paths.

## Canonical Run Summary

Every handoff, traceability, and worklog artifact MUST contain this exact section:

```md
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
```

Rules:

- `Owner` MUST identify the responsible agent or persona.
- `Stage` MUST use the stage name for the artifact.
- `Primary artifact` MUST point to the main canonical file for the run.
- `Dialog session id` and `Active action key` MUST be populated for Stage Dialog runs and set to `not-applicable` for direct/default runs.
- `Scope lanes used` MUST identify each material `stage-local`, `declared-companion`, or `cross-stage-proposal` impact.
- `Source artifacts` MUST list materially used upstream inputs.
- `Upstream handoffs reviewed` MUST list the handoffs materially consumed for the run.
- `Status` MUST describe the run state, not the project lifecycle as a whole.
- `Last updated` MUST record a full timestamp, not a date-only value.
- For Adaptive Decision Closure activities, `Status` MUST NOT be `complete` while a required Decision Checkpoint is still `awaiting-user`.

## Adaptive Decision Closure Run Record Rules

When an activity carries `adcGovernance` metadata or uses the ADC guideline assets:

- `latest-run.md` MUST include governance mode, checkpoint status, checkpoint ids, user response disposition, and whether downstream work may proceed.
- Worklog MUST include an `Adaptive Decision Closure` section with source review, options considered, recommendation rationale, user interaction, and downstream impact.
- Handoff `Status Signals` MUST include governance mode, decision checkpoint status, checkpoint ids, user response disposition, and review focus summary when applicable.
- Traceability `Decision Ledger` MUST map each material decision or checkpoint id to source evidence, disposition, target artifact or section, rationale, and follow-up.
- Review-governed runs MUST record the `Review Focus Summary` block when no checkpoint escalation is required.
- Checkpoint-governed runs MUST record the `Decision Checkpoint` block and stop normal completion while status is `awaiting-user`.
- User confirmation MUST NOT be inferred from the recommendation itself; record `user-confirmed` only when the user explicitly confirms, or `overridden`, `deferred`, `externally-blocked`, or `not-applicable` when the user gives one of those responses.

## Handoff Contract

Every handoff artifact MUST use the structure in `handoff-template.md` after `Run Summary`.

Rules:

- `Status Signals` is the only approved location for planner path, bootstrap, reconciliation, and readiness signaling.
- Unused fields MAY remain blank, but the section and labels MUST still exist.
- `Downstream Guidance` MUST use consumer-prefixed bullets rather than role-specific headings.
- `Traceability And Evidence Continuity` MUST preserve requirement, flow, feature, screen, slice, and evidence path references needed by Govern. Use explicit `not-applicable` or `none`; do not omit the section.

## Traceability Contract

Every traceability artifact MUST use the structure in `traceability-template.md` after `Run Summary`.

Rules:

- `Decision Ledger` is the canonical structured traceability surface.
- `Disposition` MUST use `adopted`, `rejected`, `deferred`, `already-covered`, `user-confirmed`, `overridden`, `externally-blocked`, or `not-applicable`.
- `Notes` is for run-level context that does not fit a single row.
- `Govern Rollup Signals` MUST list every requirement, flow, feature, screen mock, slice, and evidence path materially touched by the run. Use explicit `not-applicable` when a category does not apply.

## Worklog Contract

Every worklog artifact MUST use the structure in `worklog-template.md` after `Run Summary`.

Rules:

- `Run Metrics` is the canonical location for per-run elapsed-time and token-usage tracking.
- `Unit Test Metrics` is the canonical worklog location for per-run unit-test generation and execution metrics when the run implements or changes testable code.
- `Start time` and `End time` MUST record full timestamps, not date-only values.
- Timestamps SHOULD use a consistent machine-readable format such as ISO 8601 with timezone offset.
- If the runtime exposes token metrics, `Prompt tokens`, `Completion tokens`, and `Total tokens` SHOULD be recorded numerically.
- If token metrics are not exposed by the runtime, the worklog MUST record that explicitly rather than guessing.
- `Token source` SHOULD identify where the numbers came from, such as runtime metadata, API usage logs, or manual reconciliation.
- `Elapsed` SHOULD be recorded even when token metrics are unavailable.
- Implementation worklogs MUST populate `Unit Test Metrics` with generated, updated, deleted, first-run, final-run, fix-iteration, coverage, gap, and evidence-path fields.
- If unit tests are not applicable, not generated, or not executed, the worklog MUST state that explicitly in `Unit Test Metrics` rather than leaving the section blank.
- Unit-test metrics in worklogs are source evidence for the central QA/QE rollup at `stages/test/unit-test-metrics.md`; the rollup MUST cite the source implementation evidence or run-record path.
- `Phase Notes` MUST keep the canonical phase labels from `worklog-template.md` even when the agent has role-specific internal phases.
- Agent-specific nuance belongs in the bullet values, not in renamed headings.
- `Outputs Updated` MUST list files materially changed in the run.

## Dashboard Contract

The dashboard parser and detector rely on these schemas.

Implications:

- Template-only detection SHOULD treat untouched files that still match the canonical placeholder schema as unstarted.
- Runtime parsing for active plan path, bootstrap status, and similar signals SHOULD read only from canonical sections, especially `Run Summary` and `Status Signals`.
- New stage-owned handoff, traceability, or worklog artifacts MUST adopt these schemas before the dashboard is extended to read them.
