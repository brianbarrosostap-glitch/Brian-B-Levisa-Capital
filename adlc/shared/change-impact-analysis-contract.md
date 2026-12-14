# ADLC 2.1.0 Change Impact Analysis Contract

## Purpose

Change Impact Analysis maps a registered change request to affected lifecycle surfaces before a CR can be accepted for planning or execution. It is the source-grounded bridge between the Change Request Register and downstream change slices, validation scope, and Govern traceability.

This contract depends on:

- `shared/change-control-architecture-contract.md`
- `shared/change-request-register-contract.md`

## Canonical Location

For a change request `CR-###`, the canonical artifact path is:

`stages/change-control/impact-analysis/CR-###/change-impact-analysis.md`

Supporting run records should live under:

`stages/change-control/impact-analysis/CR-###/agent-run-record/<run-id>/`

## Required Sections

The impact analysis artifact must include:

- `## Source Context`
- `## Change Request Summary`
- `## Impacted Requirements`
- `## Impacted Flows`
- `## Impacted Design Artifacts`
- `## Impacted Screen Mocks And UI Contracts`
- `## Impacted Implementation Slices`
- `## Impacted Test Cases And Test Slices`
- `## QA And Security Obligations`
- `## Data And Integration Assumptions`
- `## Release Risk`
- `## Recommended Replay Depth`
- `## Decision Checkpoint Recommendation`
- `## Traceability Handoff`

## Impact Surface Vocabulary

Use these impact surface types:

- `requirement`
- `flow`
- `design-artifact`
- `screen-mock`
- `implementation-slice`
- `test-slice`
- `qa-obligation`
- `security-obligation`
- `data-assumption`
- `integration-assumption`
- `release-risk`

## Replay Depth Recommendation

The artifact must recommend one replay depth from the architecture contract:

- `artifact-only`
- `design-replay`
- `mock-replay`
- `develop-replay`
- `test-replay`
- `govern-replay`
- `full-replay`

The recommendation must include rationale. If more than one replay depth appears plausible, select the highest required lifecycle depth and route the choice through a Decision Checkpoint.

## Decision Checkpoint Rules

A Decision Checkpoint recommendation is required when:

- replay depth is `design-replay` or `full-replay`
- release risk is `high` or `critical`
- impacted sources conflict
- owner, scope, validation obligation, waiver, or accepted risk is unresolved
- the CR should be rejected, deferred, split, merged, or escalated

## Evidence Rules

- Do not mark impact analysis complete from generic prose.
- Every impacted surface must cite at least one artifact path, slice ID, mock ID, test ID, or explicit `not-known-yet` blocker.
- Unknown impact is allowed only as `blocked` or `decision-required`.
- QA, security, data, integration, and release implications must be separate rows.
- The analysis must not create or execute change slices. It only prepares the decision and planning handoff.

## Platform API Alignment

The platform impact-analysis API stores the same core fields:

- `changeRequestKey`
- `impactedSurfaces`
- `qaSecurityObligations`
- `dataIntegrationAssumptions`
- `releaseRisk`
- `recommendedReplayDepth`
- `decisionRequired`
- `decisionRationale`
- audit metadata

