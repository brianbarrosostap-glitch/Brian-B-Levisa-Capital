# Current-State Architecture

Use this template to describe the architecture that exists now for brownfield, modernization, and support or maintenance work. This artifact records current-state evidence only; it does not define approved target-state behavior by itself.

## Source Context

- Engagement mode: `<greenfield | brownfield | support-maintenance | mixed>`
- Codebase intake sources: `stages/00-project-intake/codebase/<artifact>.md`
- Repository or revision inspected: `<repo | branch | commit | tag | n/a>`
- Related request, ticket, incident, or change: `<reference>`
- Last updated: `<timestamp>`
- Owner: `<applicable solution architect>`

## Current-State Summary

`<Concise summary of the current architecture, runtime, boundaries, and major constraints.>`

## Current Runtime And Deployment Shape

| Area | Current Observation | Evidence | Confidence | Notes |
|---|---|---|---|---|
| `<runtime | build | deployment | config | data | integration>` | `<observation>` | `<path, command, manifest, or run note>` | `<high | medium | low>` | `<notes>` |

## Module And Boundary Map

| Area | Current Path Or Component | Responsibility | Interfaces | Dependencies | Evidence | Confidence |
|---|---|---|---|---|---|---|
| `<area>` | `<path/component>` | `<responsibility>` | `<API/event/file/UI/state/etc.>` | `<dependencies>` | `<evidence>` | `<high | medium | low>` |

## Current Behavior Alignment

| Behavior Or Area | Current Behavior | Intended Source | Alignment | Evidence | Notes |
|---|---|---|---|---|---|
| `<behavior>` | `<current observed behavior>` | `<requirement/flow/ticket/source or unknown>` | `<aligned | divergent | defective | unknown>` | `<evidence>` | `<notes>` |

## Current Risks, Constraints, And Unknowns

| ID | Type | Description | Evidence | Impact | Owner | Status |
|---|---|---|---|---|---|---|
| `<CSA-001>` | `<risk | constraint | unknown | defect>` | `<description>` | `<evidence>` | `<impact>` | `<owner>` | `<open | resolved | deferred>` |

## Promotion Guidance

- Findings promoted into `high-level-design.md`, `stages/design/solution/solution.md`, or downstream stage artifacts must cite this artifact and the underlying evidence.
- Existing code and behavior should be preserved by default unless an approved source authorizes a change.
- Defective behavior must be labeled as defective behavior, not normalized as intended target state.
