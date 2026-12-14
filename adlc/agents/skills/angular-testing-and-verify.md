# Skill: Angular Testing And Verify

## Purpose

Make feature delivery verifiable before it is considered complete.

## Rules

- Add or update tests for the feature's critical business and UI-orchestration behavior.
- Prefer focused unit tests for validation, state, and repository behavior.
- Add page-level tests for important orchestration rules such as gating, conditional rendering, and submit behavior.
- Attempt `format:check`, `lint`, `test`, and `build` unless blocked.
- Record exact blockers when verification cannot complete.

## Success Criteria

- critical behavior is covered by automated checks
- verification status is explicit
- regressions are easier to catch before review
