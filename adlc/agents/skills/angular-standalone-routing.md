# Skill: Angular Standalone Routing

## Purpose

Implement route structure and route-entry behavior in the approved standalone Angular style.

## Rules

- Use `*.routes.ts` conventions.
- Keep routes aligned to stable feature prefixes defined in `stages/design/solution/solution.md`.
- Prefer route-level metadata, guards, and resolvers when they simplify route-entry behavior.
- Do not duplicate resolver-loaded initialization inside page components without reason.
- Keep features inside the shared application shell.

## Success Criteria

- routes are predictable
- route-entry behavior is deterministic
- the feature does not recreate shell structure
