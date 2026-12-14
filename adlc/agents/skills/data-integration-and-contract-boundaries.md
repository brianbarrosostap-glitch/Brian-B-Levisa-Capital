# Skill: Data Integration And Contract Boundaries

## Purpose

Define how the Angular frontend consumes APIs, shapes data, validates contracts, and handles integration failures.

## Rules

- Identify backend APIs, repositories, DTOs, UI models, and adapter boundaries explicitly.
- Require normalization and validation before external or persisted data reaches templates.
- Define error handling, retry, timeout, and caching behavior at the service or repository boundary.
- Keep component-facing contracts stable even when transport or storage details evolve.

## Success Criteria

- integration boundaries are explicit
- UI models are separated from transport contracts
- resilience expectations are clear
