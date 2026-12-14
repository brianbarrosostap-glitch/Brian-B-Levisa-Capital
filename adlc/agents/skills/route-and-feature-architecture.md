# Skill: Route And Feature Architecture

## Purpose

Map requirements into route families, page ownership, implementation slices, shell composition, service boundaries, and lazy-loading or deployment strategy.

## Rules

- Define stable top-level route families aligned to user journeys and navigation structure.
- Identify which features own which pages, route children, guards, and resolvers.
- Keep the shared shell contract explicit when the experience depends on a common layout.
- Use lazy loading and feature boundaries intentionally, not mechanically.
- When backend, API, integration, or data responsibilities are in scope, identify which slices own those surfaces and how they relate to frontend slices.

## Success Criteria

- route or service structure is implementation-ready
- slice ownership is unambiguous
- shell, navigation, and cross-surface boundaries stay coherent
