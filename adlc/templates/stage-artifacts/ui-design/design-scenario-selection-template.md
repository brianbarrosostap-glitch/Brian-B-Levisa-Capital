# Design Scenario Selection

Use this file to declare the active UI design input mode for the current scope before the UI-design stage produces authoritative downstream outputs.

## Current Selection

- Scope target: `<project or scope>`
- Design scenario: `<scenario-1-external-design-generation | scenario-2-approved-imported-design>`
- Status: `<draft | active | superseded>`
- Reason:
  - `<why this scenario is the correct mode for the current scope>`
- Last updated: `<date>`

## Scenario Rules

- `scenario-1-external-design-generation`
  - `frontend-ui-designer` must create `stages/design/ui-design/external-design-handoff.md`.
  - External tool returns remain draft inputs until the UI designer and applicable solution architect approve them in durable stage artifacts.
  - Downstream stages must not treat returned artifacts as authoritative until approval is recorded.
- `scenario-2-approved-imported-design`
  - Approved imported design markdown, page-shell guidance, and approved mocks may be analyzed directly as authoritative according to the governing source set.

## UI-Design Activity Coverage

- Design system activity:
  - authoritative design-system package
  - implementation token targets such as Tailwind config, CSS variables, fonts, spacing, radii, elevation, and shared primitives
- Shared shell activity:
  - app shell
  - header, navigation, footer, and shared utility regions
  - responsive shell transformations
- Slice mock activity:
  - slice-local references that should be handed to the screen-mock stage for formal organization and classification

## Notes

- `<note>`
