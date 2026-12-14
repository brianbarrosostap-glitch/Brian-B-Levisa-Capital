# Skill: Source Hierarchy And Conflict Resolution

## Purpose

Resolve source precedence correctly while keeping conflicts visible instead of silently flattened.

## Rules

- Use `stages/design/solution/solution.md` for architecture, routing, shell ownership, storage boundaries, and layering.
- Use the applicable stack guideline for engineering discipline, UX guardrails, accessibility, and verification expectations.
  - `techstack-guidelines/angular-guidelines.md` for Angular-led frontend work
  - `techstack-guidelines/react-guidelines.md` for React-led frontend work
  - `techstack-guidelines/node-guidelines.md` for Node-led backend work
  - `techstack-guidelines/mongodb-guidelines.md` for MongoDB-specific data guidance
- Use approved feature artifacts for feature-specific behavior and business rules.
- Use approved app-shell or navigation mocks as architecture inputs only after checking whether the UI designer has already translated them into `stages/design/solution/solution.md`.
- Use approved slice-level mocks as feature-reference inputs, not automatic architecture changes.
- Read the latest relevant upstream handoff before changing a downstream artifact so adopted decisions, deferred items, and unresolved conflicts stay visible.
- Treat handoff files as communication artifacts, not as higher authority than the governing sources.
- If governing documents conflict with feature or visual sources, apply the governing rule.
- If feature sources conflict with each other, record the conflict and stop for clarification when the conflict affects behavior or workflow rules.

## Success Criteria

- source precedence is explicit
- governing rules are not accidentally overridden
- handoff context is carried forward without creating a second source of truth
- behavior-affecting conflicts are surfaced early
