# Skill: Component And Layout Architecture

## Purpose

Define the page, container, presentational, shared-component, and layout responsibilities that shape the frontend UI architecture.

## Rules

- Separate page orchestration from reusable UI composition.
- Identify which concerns belong in layout shells versus feature pages.
- Use approved app-shell mocks to define shared navigation, shell regions, and top-level layout ownership when those patterns are durable.
- Keep slice-specific section ordering and page composition in feature prompts unless the pattern is intentionally shared across the app.
- Define shared components only when reuse or consistency justifies them.
- Preserve accessibility and responsive composition requirements in the architecture contract.
- Keep framework-specific implementation implications explicit when layout decisions affect Angular or React composition differently.

## Success Criteria

- component roles are clear
- layout ownership is explicit
- shell-level and slice-level layout concerns are separated cleanly
- UI composition rules support downstream implementation
