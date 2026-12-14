# Data Architecture

Use this file as the canonical project-level data architecture artifact.

This template is datastore-neutral. The filename remains `mongodb-data-architecture-template.md` for backward compatibility until the methodology path is renamed in a later migration. Do not treat the filename as approval for MongoDB.

## Source Context

- Source artifacts:
- Intake source paths:
- Governing architecture:
- Stack decision source:
- Governing guidelines:
- Last updated:
- Maintained by: `agents/data-architect.md`
- Selected datastore status: `selected / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable`

## Purpose

Document the approved data architecture for the current project, including logical data scope, datastore selection status, physical persistence model, indexing or access strategy, validation, consistency, retention, ingestion, reconciliation, migration, seed/setup needs, and operational database behavior.

## Datastore Decision Summary

Use canonical datastore IDs from `shared/adlc-tech-stack-decision-contract.md`.

| Decision Area | Recommended / Selected Option | Options Considered | Tool / Technology Names | Selection Status | Source / Rationale | Downstream Impact |
|---|---|---|---|---|---|---|
| Datastore / persistence |  | `datastore-mongodb`; `datastore-postgres`; `datastore-mssql`; `datastore-selection-pending` |  | `selected / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable` |  |  |
| Migration / setup approach |  |  |  | `selected / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable` |  |  |
| Data-quality evidence approach |  |  |  | `selected / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable` |  |  |

## Suggested Coverage

1. data context and source set
2. data scope
3. datastore selection and rationale
4. logical domain/data model
5. physical persistence model for the selected datastore
6. relationships, references, joins, embedding, or normalization approach as applicable
7. query and access patterns
8. indexing, constraints, and performance posture
9. consistency, transaction, and concurrency model
10. validation and governance rules
11. integration, ingestion, and export model
12. migration, seed, bootstrap, and reconciliation expectations
13. operational, performance, retention, and archival expectations
14. downstream testing implications
15. risks, constraints, assumptions, and `TBD` gaps

## Persistence Contract Coverage

- In-scope data entities:
- Logical fields and identifiers:
- Physical persistence artifacts:
- Identifier and key fields:
- Relationship or reference choices:
- Index, constraint, or access strategy:
- Validation or schema expectations:
- Read and write responsibilities by workflow or capability:
- Mapping from persistence shape to API or application DTOs:
- Retention, lifecycle, and operational constraints:
- Required bootstrap, migration, seed, reconciliation, or setup scripts:
- Script location and execution intent:

## Data Modeling Detail

- Entity/table/collection names:
- Field-level design:
- Indexes and constraints:
- Relationships, references, joins, embedding, or normalization choices:
- Persistence-to-contract mapping decisions:

## Data Scripts Detail

- Executable-ready schema, collection, table, index, or bootstrap scripts:
- Migration or backfill scripts:
- Seed-data scripts required for delivery readiness, demos, local verification, or baseline environment setup:
- Transformation or operational setup scripts:

## Source Trace Notes

- Add `Source trace:` notes to sections materially shaped by the current data architecture run.
