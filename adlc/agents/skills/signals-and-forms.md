# Skill: Signals And Forms

## Purpose

Model workflow-style Angular features with Signals-backed state and forms that stay manageable under validation and warning flows.

## Rules

- Use Angular Signals for feature-owned interaction state.
- Prefer reactive forms for complex workflows with conditional validation or confirmation behavior.
- Keep derived UI state in computed signals or equivalent state helpers rather than scattering logic in templates.
- Preserve entered values when validation fails, unless the state would become unsafe or misleading.

## Success Criteria

- state transitions are explicit
- templates stay readable
- form and workflow behavior remain testable
