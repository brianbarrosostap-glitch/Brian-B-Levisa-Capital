# Target-State Delta

Use this template to define the approved delta from current state to target state for brownfield, modernization, and support or maintenance work.

## Source Context

- Engagement mode: `<brownfield | support-maintenance | modernization | mixed>`
- Current-state architecture: `stages/design/architecture-hld/current-state-architecture.md`
- Codebase intake sources: `stages/00-project-intake/codebase/<artifact>.md`
- Governing requirements or flows: `stages/plan/requirements/<artifact>.md`, `stages/design/flow/<artifact>.md`
- Related request, ticket, incident, or change: `<reference>`
- Last updated: `<timestamp>`
- Owner: `<applicable solution architect>`

## Delta Summary

`<Concise summary of what changes, what remains preserved, and why.>`

## Delta Matrix

| Delta ID | Area | Current State | Target State | Change Type | Rationale | Governing Source | Impact | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|
| `<DELTA-001>` | `<feature | flow | API | data | integration | UI | security | quality | runtime>` | `<current>` | `<target>` | `<add | modify | remove | deprecate | preserve>` | `<why>` | `<source>` | `<low | medium | high>` | `<owner>` | `<proposed | approved | implemented | deferred>` |

## Preservation Rules

| Rule ID | Existing Behavior To Preserve | Scope | Evidence | Exception Source | Notes |
|---|---|---|---|---|---|
| `<PRES-001>` | `<behavior>` | `<area/slice>` | `<evidence>` | `<approved exception or n/a>` | `<notes>` |

## Architecture, Code, Data, UI, Security, And Quality Impacts

| Impact Area | Required Change | Downstream Artifact Or Owner | Notes |
|---|---|---|---|
| `<architecture | code | data | UI | integration | security | quality | deployment>` | `<required change>` | `<artifact/owner>` | `<notes>` |

## Non-Goals

- `<Explicitly out-of-scope current behavior, target behavior, or cleanup item.>`

## Open Questions And Risks

| ID | Question Or Risk | Impact | Owner | Resolution Needed Before |
|---|---|---|---|---|
| `<TSD-001>` | `<question/risk>` | `<impact>` | `<owner>` | `<stage/slice/release>` |

## Downstream Instructions

- Planners must sequence slices from approved deltas and preservation rules.
- Low-level design and feature prompts must cite applicable delta IDs.
- Implementers must record which delta IDs were implemented, deferred, blocked, or found not applicable.
- Verifiers must reconcile delivered behavior against this artifact and the regression-risk assessment.
