# Design System

Use this template to create or refresh the generated UI-design system artifact under `stages/design/ui-design/DESIGN.md`.

## Source Context

- Scope target: `<project or scope>`
- Design scenario: `<scenario-1-external-design-generation | scenario-2-approved-imported-design>`
- Source artifacts:
  - `<design input or approved mock>`
- Intake source paths:
  - `<stages/00-project-intake/...>`
- Last updated: `<date>`
- Maintained by: `agents/frontend-ui-designer.md`

## Design Principles

- `<principle>`

## Token Families

### Color

| Token | Value | Usage |
|---|---|---|
| `<token>` | `<value>` | `<usage>` |

### Typography

| Token | Font | Size | Weight | Line Height | Usage |
|---|---|---|---|---|---|
| `<token>` | `<font>` | `<size>` | `<weight>` | `<line-height>` | `<usage>` |

### Spacing, Radius, And Elevation

- Spacing scale:
- Radius scale:
- Elevation scale:

## Layout System

- App shell:
- Navigation:
- Content regions:
- Responsive behavior:

## Shared Experience Coverage

- Shell and layout structure:
- Navigation model:
- Responsive behavior:
- Design-system expectations:
- Theming and token usage:
- Accessibility expectations:
- Legacy interactions preserved:
- Legacy interactions modernized:
- Recommended upstream requirement or flow refinements:
- Shared architecture decisions:
- Slice-local decisions:
- Design conflicts, unresolved ambiguities, and `TBD` items:

## Component Guidance

- Buttons:
- Forms:
- Tables and lists:
- Cards and panels:
- Feedback and status:

## Mock Adoption Notes

- Authoritative shared-shell parity:
- Authoritative shared-navigation parity:
- Authoritative shared-shell structure only:
- Route-local composition reference:
- Required parity:
- Close reference:
- Inspiration-only:
- Deferred:

## Token Adoption Decisions

| Token Family | Decision | Reason | Downstream Artifact |
|---|---|---|---|
| `colors` | `<adopted | deferred | blocked>` | `<reason>` | `<artifact>` |
| `typography roles` | `<adopted | deferred | blocked>` | `<reason>` | `<artifact>` |
| `spacing rhythm` | `<adopted | deferred | blocked>` | `<reason>` | `<artifact>` |
| `radii` | `<adopted | deferred | blocked>` | `<reason>` | `<artifact>` |
| `elevation` | `<adopted | deferred | blocked>` | `<reason>` | `<artifact>` |
| `shell component rules` | `<adopted | deferred | blocked>` | `<reason>` | `<artifact>` |
| `responsive shell transformations` | `<adopted | deferred | blocked>` | `<reason>` | `<artifact>` |

## Shared Shell Contract

- Parity-critical shared shell regions, controls, and placements:
- Allowed deviations and rationale:
- Deferred or intentionally excluded elements:
- Bootstrap acceptance dependency:
- Outcome-level obligations:

## UI Contract Continuity

Use this section to define the concrete UI contract that screen mocks, implementation slices, and Test-stage visual parity checks must inherit. Screen mocks may be standalone HTML for review, but they must not invent a separate design system.

| Contract Area | Canonical Source | Required Downstream Use | Allowed Local Deviation |
|---|---|---|---|
| Design tokens | `<DESIGN.md token family>` | `<screen mocks and implementation must use or map to this>` | `<none / approved deviation>` |
| Shell regions | `<global-shell.html region>` | `<screen mocks and routes must preserve this region>` | `<none / approved local region>` |
| Layout primitives | `<page grid / form grid / table layout / toolbar / etc.>` | `<screen mocks and implementation must map to this>` | `<none / approved deviation>` |
| Component patterns | `<button / field / table / panel / modal / status chip / etc.>` | `<screen mocks and implementation must reuse this pattern>` | `<none / approved deviation>` |
| Status and feedback language | `<approved language>` | `<screen mocks and implementation must reuse>` | `<none / approved deviation>` |
| Responsive behavior | `<desktop/tablet/mobile rule>` | `<screen mocks and implementation must preserve>` | `<none / approved deviation>` |

## Component And Layout Primitive Catalog

Screen mocks and implementation should reference these names instead of inventing one-off visual systems.

| Primitive / Component Name | Type | Required Structure / Classes / Tokens | Usage Rules | Implementation Mapping Notes |
|---|---|---|---|---|
|  | `<layout | component | token bundle | shell region>` |  |  |  |

## Implementation Notes

- CSS variables or tokens:
- Framework-specific mapping:
- Accessibility requirements:
