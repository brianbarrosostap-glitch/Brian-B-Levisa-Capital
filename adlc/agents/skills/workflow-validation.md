# Skill: Workflow Validation

## Purpose

Separate blocking validation, warnings, and final submission behavior for workflow-style features.

## Rules

- Model blocking validation and warning-with-acknowledgment as distinct typed outcomes.
- Keep validation rules outside templates.
- Require explicit acknowledgment for warnings that are allowed to proceed.
- Do not let acknowledged warnings bypass blocking validation failures.
- Keep submit eligibility, confirmation gating, and final mutation sequencing explicit.

## Success Criteria

- validation behavior is predictable
- warning flows are testable
- submit logic is not hidden in template conditions
