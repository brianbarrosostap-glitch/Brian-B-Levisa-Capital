# Skill: Prompt Traceability

## Purpose

Keep implementation decisions grounded in the active feature prompt, its local handoff, and governing documents.

## Rules

- Extract the required outcome, scope, validation, warnings, persistence, verification rules, and visual-reference expectations before coding.
- Treat prompt sections as implementation commitments, not loose suggestions, unless marked otherwise.
- Read the slice-local prompt-author handoff when present to catch unresolved gaps, stricter interpretations, and mock-usage notes.
- When prompt language is ambiguous, prefer the stricter interpretation from `stages/design/solution/solution.md` and the applicable stack guideline.
- Surface unresolved gaps as `TBD` rather than filling them with unsupported assumptions.

## Success Criteria

- code can be traced back to prompt requirements
- feature behavior drifts less across iterations
- source ambiguities are visible instead of hidden
- handoff guidance is carried into implementation without replacing the prompt
