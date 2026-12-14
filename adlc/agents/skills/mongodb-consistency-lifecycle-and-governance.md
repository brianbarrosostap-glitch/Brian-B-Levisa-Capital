# Skill: MongoDB Consistency, Lifecycle, And Governance

## Purpose

Define MongoDB consistency, validation, retention, archival, and governance expectations so data behavior remains durable and auditable.

## Rules

- Specify where single-document atomicity is sufficient, where multi-document transactions are required, and where eventual consistency is acceptable.
- Define schema validation, required fields, metadata, audit fields, ownership, lineage, naming conventions, and data-quality expectations where relevant.
- Record retention periods, TTL rules, soft-delete behavior, archival destinations, purge rules, legal hold constraints, and recovery expectations when applicable.
- Identify ingestion, synchronization, reconciliation, and operational correction expectations when data may drift or arrive asynchronously.
- Separate durable lifecycle and governance decisions from implementation-level scripts or housekeeping jobs.
- Mark unresolved compliance, reporting, retention, or recovery assumptions explicitly rather than implying approval.

## Success Criteria

- consistency and lifecycle behavior are explicit
- governance and retention rules are durable
- downstream QA, operations, and implementation can verify the same MongoDB data rules
