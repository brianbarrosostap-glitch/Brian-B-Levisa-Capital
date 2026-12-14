# Skill: Mapping, Orchestration, And Reconciliation

## Purpose

Define how data moves, transforms, coordinates, and reconciles across systems so cross-system behavior is architecturally explicit.

## Rules

- Record source-to-target mappings, transformation rules, validation expectations, enrichment logic, canonical models, and lookup dependencies where they materially shape delivery.
- Define whether flows are orchestrated, choreographed, point-to-point, brokered, or workflow-driven.
- Specify ordering, duplicate handling, eventual consistency, control totals, reconciliation reporting, correction paths, and audit expectations where relevant.
- Separate durable integration architecture from low-level implementation mapping code.
- Record deferred mappings, unresolved canonical-model choices, and reconciliation limitations explicitly rather than assuming they will be solved downstream.

## Success Criteria

- mapping and coordination expectations are explicit
- reconciliation and consistency behavior is visible
- downstream planning, QA, and implementation can honor the same cross-system model
