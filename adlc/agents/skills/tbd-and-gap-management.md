# Skill: TBD And Gap Management

## Purpose

Handle ambiguity safely by recording gaps precisely and stopping when missing information would make the prompt unsafe to execute.

## Rules

- Use `TBD` only for resolvable gaps that do not block safe implementation planning.
- Stop and request clarification when missing information affects workflow behavior, business rules, validation, warning policy, persistence, or transaction semantics.
- Record the exact missing input, why it matters, and which prompt section it blocks.
- Do not convert ambiguity into vague prose that appears definitive.
- Keep authoring notes short, explicit, and traceable to the missing source.

## Success Criteria

- blockers are easy to resolve
- non-blocking ambiguity stays visible
- prompts do not hide unsupported assumptions
