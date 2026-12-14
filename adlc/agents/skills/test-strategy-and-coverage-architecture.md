# Skill: Test Strategy And Coverage Architecture

## Purpose

Define the right mix of test layers, coverage priorities, and traceability expectations for the approved scope.

## Rules

- Identify the business-critical journeys, APIs, integrations, workflows, and negative paths that must shape the test strategy.
- Specify the intended mix of unit, component, API, integration, end-to-end, regression, smoke, exploratory, accessibility, performance, resilience, and security testing where applicable.
- Distinguish strategy-level coverage expectations from execution-level test implementation details.
- Define test-layer boundaries clearly enough that downstream roles know what belongs in each layer and who should own it.
- Trace major requirements, risks, and acceptance criteria to coverage expectations and mark unsupported areas explicitly.
- Record quality gaps, deferred coverage, and assumptions as `TBD`, risks, or constraints instead of silently narrowing scope.

## Success Criteria

- test coverage expectations align with actual product and operational risk
- test-layer boundaries are explicit
- requirement-to-coverage traceability is visible
- downstream roles can implement tests without inventing the coverage model
