# Skill: Route And Slice Mapping

## Purpose

Translate feature requirements into the Angular route pattern and owning slice shape expected by the implementation agent.

## Rules

- Identify the owning feature slice and keep the contract inside that slice unless governing sources require minimal shared wiring.
- State target route or route family explicitly.
- Describe the expected file placement across `pages/`, `components/`, `state/`, `services/`, `models/`, and `resolvers/` when applicable.
- Keep page responsibilities orchestration-first and service or state responsibilities behavior-first.
- Avoid prescribing files that are not justified by the feature behavior.

## Success Criteria

- prompt routing expectations are concrete
- slice boundaries are implementation-ready
- handoff aligns with repository structure
