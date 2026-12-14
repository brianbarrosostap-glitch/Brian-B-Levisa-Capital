# Quality Overlay Guidelines

Use this guideline when quality obligations apply to an ADLC 2.1.0 phase or slice.

## Rules

- Apply quality checks where relevant to the phase or slice impact.
- Record evidence in phase artifacts, slice records, or overlay evidence files.
- Escalate unresolved quality blockers through the Project Dialog or approval flow.
- Do not create a standalone Quality stage unless a future methodology version explicitly requires it.

## Validation Capability Independence

- Treat each selected validation capability as an independent obligation.
- `unit-validation` and `component-validation` are first-class capabilities.
- Evidence from one capability must not be used to satisfy another capability.
- Browser E2E, API, visual parity, accessibility, security, manual, or review evidence must not close `unit-validation` or `component-validation`.
- Missing capability evidence must be recorded as `pending`, `blocked`, `waived`, or `not-applicable` with rationale, owner, and downstream impact.
