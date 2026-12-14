# Feature Prompt Index

Use this file as the canonical prompt backlog and orchestration index for approved implementation-plan slices.

## Source Context

- Governing plan:
- Last updated:
- Maintained by: `agents/application-prompt-librarian.md`
- Status evidence sources: slice-local prompt-author, implementer, and verification handoffs plus the latest relevant planner and solution handoffs

## Ownership Rules

- `stages/develop/prompt-library/prompt-index.md` is owned only by `agents/application-prompt-librarian.md`.
- Other agents should not edit this file directly.
- Prompt creation, implementation, and verification progress should be recorded in slice-local handoff artifacts under `slices/<slice-key>/agent-run-record/<run-timestamp>/`.
- The prompt librarian reconciles those handoffs into `ready`, `blocked`, `drafted`, `implemented`, and `verified` statuses.

## Lifecycle Status Rules

- Status values are cumulative markers, not a single mutually exclusive field. Record all applicable values in chronological progression separated by commas.
- `ready`: the slice is approved for prompt authoring and has no unresolved plan-level block that prevents prompt creation
- `blocked`: the slice cannot be authored yet because dependencies, missing source detail, or explicit plan blockers remain unresolved
- `drafted`: an active executable feature prompt exists for the slice under `slices/<slice-key>/`
- `implemented`: the slice has named implementation outputs beyond the prompt itself
- `verified`: the slice has named verification evidence for the delivered implementation and every required validation capability is independently evidenced or explicitly dispositioned
- `blocked` should not be combined with `ready` until the blocking condition is explicitly removed.
- A typical progression is `ready`, then `ready, drafted`, then `ready, drafted, implemented`, then `ready, drafted, implemented, verified`.
- Significant status promotions should cite named handoff or evidence artifacts in the row's `Gating and Notes` column.

## Prompt Backlog

| Slice ID | Slice Name | Outcome Summary | Status | Prompt File | Delivery Surface | Required Screen Mock IDs | Required Mock Paths | Required UI Contract Paths | Mock Authority | Implementation Evidence | Plan Reference | Gating and Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|

For UI-bearing slices, preserve the planner-owned screen mock and UI contract mapping exactly unless later evidence proves it obsolete. Do not collapse required mocks into generic text such as `see screen mocks`; list the exact mock IDs, mock paths, UI contract paths, and authority level that `03.03 Implement Slice` must consume.

## Project Tool Capability Obligations

| Slice ID | Capability | Applicability | Selected Tool | Selected Stack / Tool Family | Required Tests / Checks | Required Test Data | Evidence Paths | Status | Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|---|
| `<Sx>` | `<unit-validation | component-validation | api-contract-validation | browser-e2e-validation | accessibility-validation | visual-parity-validation | security-static-analysis | other>` | `<required | recommended | not-applicable | blocked>` | `<tool | TBD | not-applicable>` | `<Angular | React | Node | Python | .NET | Java | MongoDB | PostgreSQL | Microsoft SQL | browser | security | performance | mixed | not-applicable | selection-pending>` | `<tests/checks>` | `<fixtures/seeds/masked data/etc.>` | `<paths>` | `<ready | selection-pending | blocked | satisfied | waived | not-applicable>` | `<waiver/blocker/rationale>` |

Capability obligation rules:

- Preserve capability mappings from `stages/develop/implementation-plan/implementation-plan.md`.
- Preserve `Selected Stack / Tool Family` exactly from the implementation plan and QA Strategy. Do not infer a different stack/tool family during backlog curation.
- Preserve explicit rows for every QA Strategy capability selected, required, selection-pending, deferred, or marked not-applicable by the plan; do not omit rows because a capability appears irrelevant.
- Apply the Validation Capability Independence Rule: each validation capability must have capability-specific evidence or an explicit `not-applicable`, `waived`, `blocked`, or `pending` disposition. Evidence from one capability must not be used to satisfy another capability.
- Keep `unit-validation` and `component-validation` as independent obligations when applicable; do not mark them satisfied because browser E2E, API, visual parity, or manual checks exist.
- Do not mark a slice ready when a required capability is blocked or selection-pending and QA Strategy treats that capability as an implementation gate.
- Do not mark a slice `verified` unless every required capability row has capability-specific evidence or an explicit `waived`, `blocked`, `pending`, or `not-applicable` disposition with rationale, owner, and downstream impact.
- Required capabilities must be copied into `slices/<slice-key>/low-level-design.md`, `slices/<slice-key>/prompt.md`, and `slices/<slice-key>/implementation-evidence.md`.
