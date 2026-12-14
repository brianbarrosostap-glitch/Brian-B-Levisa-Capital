# Skill: Workflow Contract Extraction

## Purpose

Extract the behavior contract for workflow-style features so the implementation agent does not invent missing rules.

## Rules

- Capture required inputs, defaults, lookups, and route-entry context.
- Separate blocking validation from warnings that may proceed with acknowledgment.
- Capture confirmation behavior before mutation when the sources require it.
- Record submit outcomes, failure classes, recovery paths, and transaction intent when defined.
- If key workflow behavior is missing or underspecified, stop and request clarification.
- Do not use prior prompts as behavioral precedent to fill gaps.

## Success Criteria

- workflow prompts contain executable behavior
- validation and warning flows are explicit
- missing workflow rules trigger clarification instead of guesswork
