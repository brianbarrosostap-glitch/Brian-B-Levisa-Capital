# Skill: Feature Contract Structuring

## Purpose

Turn approved feature sources into one consistent implementation contract shape that an implementation agent can execute without reinterpretation.

## Rules

- Always emit the same prompt section order unless a governing source requires an additional section.
- Include both in-scope and out-of-scope boundaries.
- State the execution target explicitly for the owning implementation agent.
- Separate required behavior from implementation suggestions.
- Mark sections as non-applicable only when the feature truly does not need them.

## Success Criteria

- authored prompts are structurally consistent
- implementation handoff is predictable
- prompt readers can quickly find scope, behavior, and verification rules
