# Skill: Angular Feature Slicing

## Purpose

Keep Angular feature implementation inside the correct slice boundaries.

## Rules

- Put route-entry page orchestration in `pages/`.
- Put reusable feature-local UI fragments in `components/`.
- Put feature-owned workflow state in `state/`.
- Put repositories, lookups, mapping, and submit orchestration in `services/`.
- Put typed contracts in `models/`.
- Do not move feature-specific logic into `core/` or `shared/` unless it is truly cross-cutting.

## Success Criteria

- page files stay thin
- business logic is testable outside templates
- feature ownership is obvious from file placement
