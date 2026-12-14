# Skill: Test Data And Environment Strategy

## Purpose

Define durable test-data and environment expectations so quality execution does not depend on unstable or implicit setup assumptions.

## Rules

- Specify which environments are needed for unit, integration, end-to-end, performance, security, accessibility, or release-gate validation where applicable.
- Define whether synthetic, masked, seeded, generated, or reusable datasets are required and why.
- Record environment dependencies such as databases, queues, APIs, browsers, devices, service virtualization, or external systems.
- Define cleanup, reset, refresh, and environment-readiness expectations when quality execution depends on predictable state.
- Separate durable test-data strategy from slice-local test setup details.
- Record environment limitations, unavailable dependencies, and temporary test doubles explicitly rather than implying full readiness.

## Success Criteria

- test environments and data assumptions are explicit
- downstream roles know what dependencies must exist before quality execution
- environment readiness and data reuse are more predictable
- hidden setup risk is reduced
