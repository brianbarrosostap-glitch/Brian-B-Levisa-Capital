---
artifact: Guidelines
ssot_version: '1.0'
iteration: 'ITER-000'
status: 'Starter'
last_updated: '2026-05-04'
owners:
  eng_lead: ''
links:
  solution: '../solution.md'
---

# MongoDB Guidelines (Reusable Data Platform Standard)

## 1. Purpose

Stable, enforceable standards for MongoDB data modeling, query design, indexing, consistency, governance, lifecycle management, performance, and operability across application, integration, analytics-supporting, and event-driven workloads. These guidelines extend `engineering-guidelines/core-engineering-guidelines.md` and intentionally avoid restating stack-agnostic rules already covered there.

---

## 2. Data Architecture Standards

### 2.1 Core MongoDB Guidelines

#### 2.1.1 Data Scope and Ownership

- Every collection MUST have a clearly named owning capability, bounded purpose, and approved lifecycle.
- Collections MUST NOT become shared dumping grounds for unrelated feature data, integration payloads, or convenience snapshots.
- Durable data ownership MUST be explicit between application-owned records, imported partner data, derived read models, and operational metadata.
- A collection SHOULD represent one coherent aggregate boundary, read model, event log, or operational concern rather than a mixture of unrelated record families.
- Data domains, collection ownership, retention expectations, and consumers SHOULD be documented before implementation begins.

#### 2.1.2 Databases and Collection Boundaries

- MongoDB projects MUST adopt one canonical database and collection naming strategy per environment.
- Collection names MUST be stable, lowercase, and semantically meaningful.
- Environment, tenant, customer, or workflow state MUST NOT be inferred from ad hoc naming patterns when an explicit field or approved database boundary is required instead.
- Separate collections SHOULD be used when records have materially different lifecycles, retention rules, access controls, indexing needs, write rates, or validation contracts.
- A collection MAY contain multiple document variants only when their shared access patterns, validation model, and operational handling are still clear and testable.

#### 2.1.3 Document Modeling

- Document structures MUST be designed from approved read and write access patterns, not from a relational table-first mindset.
- Documents MUST keep the fields required for the dominant workflow close to the aggregate they serve.
- Embedded documents SHOULD be used when child data is tightly owned by the parent, read together, and updated within the same aggregate boundary.
- References SHOULD be used when related data has an independent lifecycle, independent write frequency, separate access control needs, or would cause unsafe document growth if embedded.
- Denormalization MAY be used when it reduces critical read cost or simplifies workflow correctness, but duplicated fields MUST have an explicit refresh or reconciliation strategy.
- Document models MUST keep identifiers, status fields, timestamps, audit metadata, and version or schema markers explicit when those concerns matter operationally.
- Unbounded arrays MUST NOT be used for workloads where growth, update churn, or partial access would cause document-size, write-amplification, or contention problems.

#### 2.1.4 Relationship and Aggregate Rules

- Aggregate boundaries MUST optimize for the most important transactional and query behavior of the application.
- Embed when atomic parent-child updates are required and the child does not need an independent identity outside the parent workflow.
- Reference when the related entity must be queried independently, retained independently, permissioned independently, or updated at meaningfully different rates.
- Precomputed or materialized views SHOULD be used when repeated aggregation cost would otherwise dominate critical reads.
- Relationship choices MUST be driven by consistency requirements, query shape, and operational scale rather than by abstract normalization preference alone.

#### 2.1.5 Schema Flexibility and Evolution

- Schema flexibility MUST be intentional and bounded; it MUST NOT be treated as permission for uncontrolled field drift.
- Required fields, field naming, type expectations, enum values, and document-shape invariants MUST be defined explicitly.
- New fields MUST be backward compatible with existing readers until a coordinated migration or cutover is approved.
- Deprecated fields MUST have a removal strategy, not just a stop-writing strategy.
- Documents SHOULD include an explicit schema or record version when multiple live shapes may coexist during migration or long-lived retention windows.
- Softly evolving document structures MAY coexist temporarily, but readers and writers MUST define how mixed versions are interpreted and upgraded.

#### 2.1.6 Naming and Field Conventions

- Identifier fields MUST be named consistently across the codebase and contracts.
- Foreign-reference fields SHOULD use stable semantic names rather than storage-specific shorthand.
- Timestamps MUST use one approved convention per repository, such as `createdAt`, `updatedAt`, `deletedAt`, `archivedAt`, and event-effective timestamps when needed.
- Boolean flags MUST represent durable state clearly and MUST NOT be overloaded to encode multiple workflow meanings.
- Operational metadata, audit fields, and reconciliation markers SHOULD be grouped predictably so downstream readers can discover them quickly.

---

## 3. Query, Index, and Access Standards

### 3.1 Access Pattern-First Design

- Collections and indexes MUST be designed from known query paths, sort patterns, update paths, and write volume expectations.
- Critical reads and writes MUST be identifiable before a collection design is approved.
- Queries MUST use selective predicates and approved indexes for dominant production paths.
- Full collection scans MUST NOT be accepted for steady-state production behavior unless the data volume is bounded and the exception is documented.
- Pagination strategy MUST be explicit for list-heavy collections; offset pagination MUST NOT be the default for large or frequently changing datasets when cursor-based paging is safer.

### 3.2 Indexing Standards

- Every material query path MUST have an intentional index strategy.
- Compound indexes MUST align with actual filter and sort order rather than theoretical field importance alone.
- Unique indexes MUST enforce durable business uniqueness where duplicate writes would create correctness problems.
- TTL indexes SHOULD be used for expirable operational data, caches, sessions, or short-lived reconciliation artifacts when automatic expiry is appropriate.
- Partial indexes SHOULD be used when sparse active subsets dominate queries and full indexing would waste memory or write cost.
- Text, wildcard, and geospatial indexes MAY be used only when the access pattern warrants them and the operational cost is understood.
- Index count, size, and write amplification MUST be reviewed when adding new indexes to high-write collections.
- Obsolete indexes MUST be removed through explicit migration and verification, not left indefinitely after access patterns change.

### 3.3 Aggregation and Read Models

- Aggregation pipelines MUST be owned, reviewed, and tested as first-class query logic.
- Pipelines MUST keep stage order intentional, with early filtering and projection where practical.
- Expensive aggregations that support critical user or operational workflows SHOULD be materialized, cached, or precomputed when on-demand execution would create unstable latency.
- Aggregation pipelines MUST NOT become the hidden home of business-rule interpretation that belongs in the service or workflow layer.
- Reporting or analytics-style pipelines SHOULD be separated from transactional record repositories when their shape and performance profile differ materially.

### 3.4 Update and Write Behavior

- Write patterns MUST be explicit about whether they replace full documents, patch fields, mutate arrays, or perform conditional updates.
- Updates MUST avoid accidental field removal, ambiguous partial replacements, and ad hoc operators that obscure intent.
- Conditional updates SHOULD use version, status, timestamp, or other invariant-aware filters when optimistic concurrency matters.
- Bulk writes MAY be used for high-volume mutation workflows, but failure-isolation and retry behavior MUST be explicit.
- Application code MUST NOT rely on accidental field order, implicit null semantics, or undocumented missing-field behavior.

---

## 4. Consistency, Transactions, and Integrity

### 4.1 Consistency Model

- Each workflow MUST declare whether single-document atomicity is sufficient or whether cross-document consistency is required.
- Single-document atomic updates SHOULD be the default integrity mechanism when the aggregate can be modeled that way.
- Multi-document transactions MUST be used only when correctness truly requires them and aggregate redesign would not solve the problem more safely.
- Eventual consistency MAY be used when latency, scale, or bounded context separation warrants it, but reconciliation behavior MUST be explicit.
- Duplicate handling, ordering expectations, replay behavior, and stale-read tolerance MUST be defined for integration-driven or asynchronous flows.

### 4.2 Transaction Standards

- Transaction boundaries MUST be service-owned and explicit.
- Transactions MUST remain short-lived and scoped to the minimum necessary work.
- Long-running user interaction, remote API calls, and non-database side effects MUST NOT remain inside an open transaction.
- Workflows that cannot be fully transactional MUST define compensation, retry, idempotency, or reconciliation behavior explicitly.
- Transaction failure, retry exhaustion, and partial side-effect risk MUST be surfaced as first-class operational conditions.

### 4.3 Concurrency and Versioning

- Hot documents and high-churn aggregates MUST define concurrency behavior before implementation.
- Optimistic concurrency SHOULD use explicit document version, revision token, or invariant-aware conditional updates when overwrite risk matters.
- Retry loops MUST be bounded and limited to retryable contention or transient availability failures.
- Distributed workflows MUST NOT assume last-write-wins is acceptable unless that business decision is explicit and approved.

### 4.4 Reconciliation and Auditability

- Cross-system flows MUST define how duplicates, missing records, stale records, and mismatched totals are detected and corrected.
- Control totals, reconciliation markers, sync timestamps, import batch ids, or source offsets SHOULD be persisted where they improve recovery and supportability.
- Audit trails MUST capture approved business-critical changes, actor identity when available, and effective timestamps where required by domain or compliance needs.
- Correction workflows MUST be explicit about whether they amend, supersede, replay, or manually reconcile incorrect data.

---

## 5. Validation, Governance, and Lifecycle Standards

### 5.1 Validation Standards

- MongoDB collections MUST use explicit validation rules when the repository owns the schema contract.
- JSON schema validators SHOULD enforce required fields, type rules, enum rules, nested structure, and safe defaults for durable records.
- Validation at the database boundary MUST complement, not replace, application-layer business validation.
- Validation rules MUST evolve through reviewed migration steps and MUST NOT be changed ad hoc in production without compatibility review.
- Documents that intentionally bypass strict validation for staged ingestion or quarantine flows MUST live in explicitly approved collections with separate lifecycle rules.

### 5.2 Governance and Metadata

- Data classification, retention class, ownership, and permitted consumers SHOULD be explicit for each collection.
- Sensitive fields MUST be identifiable and MUST have approved handling for masking, encryption, logging exclusion, and export behavior.
- Lineage markers SHOULD be captured for imported, derived, or synchronized data when troubleshooting or compliance needs require them.
- Soft-delete, archive, quarantine, or correction flags MUST have consistent meaning across collections that use them.

### 5.3 Retention and Archival

- Every durable collection MUST have an approved retention or archival posture.
- TTL expiry MAY be used for ephemeral data, but MUST NOT be used where legal hold, audit preservation, or business-history retention requires stronger controls.
- Soft deletes MUST NOT be used as an excuse to avoid real archival or purge strategy where data volume or compliance rules demand it.
- Archival flows MUST define recoverability expectations, restore ownership, and downstream-reader implications.
- Purge behavior MUST be explicit for test data, temporary imports, reconciliation artifacts, and expired operational records.

### 5.4 Schema Change and Migration Standards

- Collection creation, validation changes, index changes, backfills, and data-shape migrations MUST be deterministic and reviewable.
- Migrations MUST define forward behavior, rollback posture, and mixed-version handling.
- Backfills MUST be resumable or repeatable when volume or operational risk warrants it.
- Large migrations SHOULD be phased so readers and writers remain compatible during rollout.
- Data fixes performed outside the normal application path MUST still be scripted, reviewed, and auditable.

---

## 6. Integration and Event Data Standards

### 6.1 Ingestion and Synchronization

- Source-system data ingestion MUST define source-of-truth ownership, mapping rules, validation rules, and duplicate handling.
- Raw partner or source payloads MUST NOT be mixed into application-owned collections without an explicit canonicalization boundary.
- Staging, quarantine, raw-ingest, or replay collections SHOULD be used when inbound quality, trust level, or replay needs differ from application-owned records.
- Synchronization jobs MUST define cursoring, watermarking, replay behavior, and partial-failure handling.
- Change-stream, CDC, or event-driven synchronization MUST define ordering assumptions, resume behavior, and idempotent reprocessing rules.

### 6.2 Canonical and Derived Data

- Canonical collection ownership MUST be explicit when MongoDB stores both source records and derived read models.
- Derived documents MUST record enough provenance to support refresh, invalidation, replay, or reconciliation.
- Materialized read models SHOULD be rebuilt or repaired from canonical sources when corruption or drift is detected.
- Application code MUST NOT silently choose between multiple competing record sources without an approved precedence rule.

### 6.3 External Contract Boundaries

- Exported documents, published events, and API-facing response shapes MUST NOT expose internal persistence shape by accident.
- Mapping from MongoDB document structure to outbound DTOs or events MUST remain explicit in service or mapper boundaries.
- Repository internals such as index hints, partial storage fields, or maintenance metadata MUST NOT leak into consumer contracts unless explicitly approved.

---

## 7. Security Standards

### 7.1 Access and Authentication

- MongoDB deployments MUST use authenticated connections and environment-appropriate least-privilege roles.
- Application identities, migration identities, analytics readers, and operator accounts SHOULD have distinct roles when their permissions differ materially.
- Direct human access to production data MUST be limited, auditable, and approved.

### 7.2 Authorization and Data Exposure

- Collections containing sensitive or tenant-scoped data MUST define explicit access boundaries in the application layer and, where applicable, infrastructure layer.
- Multi-tenant data models MUST define tenant isolation fields, query enforcement, and administrative override behavior explicitly.
- Field-level redaction, masking, or exclusion MUST be applied for logs, exports, support tooling, and lower-trust consumers as required.
- Query helpers and repositories MUST NOT provide unconstrained access patterns that bypass tenant, status, or lifecycle filters required for correctness or security.

### 7.3 Encryption and Network Controls

- Encryption in transit MUST be enabled for production and non-local sensitive environments.
- Encryption at rest SHOULD be enabled wherever platform support allows and data sensitivity warrants it.
- Network exposure MUST be minimized through approved allowlists, private networking, or equivalent controls.
- Client connection strings MUST NOT embed insecure defaults, broad administrative users, or environment-specific secrets in source control.

---

## 8. Performance, Scale, and Operability

### 8.1 Performance Standards

- Performance targets for critical read and write paths MUST be defined before scale-sensitive collections are approved.
- Query plans for critical operations MUST be verified against expected indexes.
- High-cardinality filters, sorts, and aggregations MUST be reviewed for memory, disk, and latency cost.
- Document growth, array growth, and index growth MUST be reviewed for hot collections.
- Caching MAY be used when it improves critical latency, but cache ownership, staleness tolerance, and invalidation rules MUST be explicit.

### 8.2 Sharding and Distribution

- Sharding MUST NOT be adopted by default; it MUST be justified by measured scale, distribution, or operational needs.
- Shard key selection MUST be driven by write distribution, query targeting, cardinality, and growth expectations.
- Monotonic or hotspot-prone shard keys MUST NOT be used without a documented mitigation strategy.
- Collections likely to require sharding later SHOULD avoid designs that make future key selection or repartitioning unsafe.

### 8.3 Replica Sets, Read/Write Concerns, and Availability

- Read concern and write concern choices MUST be explicit for workflows where durability, latency, or stale-read tolerance matters.
- Read preference MUST align with correctness expectations; secondary reads MUST NOT be used for workflows that require fresh primary state unless staleness tolerance is explicit.
- Replica-set topology, failover behavior, and recovery expectations SHOULD be understood and documented for production workloads.
- Backup, restore, and point-in-time recovery expectations MUST be explicit for every production data class.

### 8.4 Connection and Runtime Behavior

- Connection pooling MUST be configured intentionally per service role and deployment model.
- Serverless, worker, API, and batch runtimes MUST each define how connections are created, reused, and closed.
- Long-running cursors, unbounded batch sizes, and memory-heavy client-side post-processing MUST be avoided for production paths.
- Operational jobs SHOULD use bounded batching and resumable checkpoints for large data movement or backfill workloads.

### 8.5 Observability Standards

- MongoDB-related operations MUST be observable through shared logging, metrics, tracing, or equivalent telemetry.
- Slow-query detection, index-miss analysis, replication health, storage growth, backup status, and critical error signals SHOULD be available to operators.
- Correlation identifiers, batch ids, sync ids, or source offsets SHOULD be captured for integration-heavy and reconciliation-heavy flows.

---

## 9. Verification Standards

### 9.1 Data Model and Validation Testing

- Collection validators, schema-evolution logic, and document-model mappers MUST be tested.
- Tests MUST cover valid records, invalid records, deprecated-shape handling, and mixed-version behavior where relevant.
- Document-shape tests MUST verify optional-field handling, missing-field handling, enum behavior, and nested-structure correctness.

### 9.2 Query and Index Testing

- Critical repository queries MUST be tested against realistic fixture shapes and expected filter or sort behavior.
- Query-heavy features SHOULD verify that index assumptions remain true for dominant production paths.
- Aggregation pipelines MUST be tested for shape correctness, edge cases, and stable handling of sparse or unexpected data.
- Pagination logic MUST be tested for duplicates, missing rows, ordering stability, and cursor correctness.

### 9.3 Migration, Reconciliation, and Volume Testing

- Migrations MUST be tested for forward execution, repeatability where applicable, and compatibility with mixed-version readers or writers.
- Backfill and repair routines MUST be tested for restart safety and duplicate handling.
- Reconciliation workflows MUST be tested for missing records, duplicate records, partial failure, and correction behavior.
- High-volume collections or write-heavy workflows SHOULD be tested for latency, contention, and index cost before production rollout.

### 9.4 Failover and Recovery Testing

- Recovery expectations for backup restore, replay, or rebuild from canonical sources MUST be tested at the appropriate cadence.
- Failover-sensitive workflows SHOULD be tested for retry behavior, stale-read tolerance, and duplicate-write protection.
- Data-corruption detection or repair paths SHOULD be exercised when the domain depends on long-lived or imported records.

---

## 10. Delivery and Change-Control Standards

### 10.1 Deployment and Release Discipline

- Schema changes, index changes, and application changes MUST be sequenced so mixed-version deployments remain safe.
- Breaking data-shape changes MUST NOT be rolled out without compatibility strategy, migration strategy, and rollback posture.
- Index builds, backfills, and archival jobs MUST be planned with production load impact in mind.
- Release readiness for data-intensive changes MUST consider storage growth, migration duration, rollback complexity, and reconciliation needs.

### 10.2 Documentation and Decision Traceability

- Collection purpose, model rationale, index rationale, retention posture, and consistency model SHOULD be documented for materially important data assets.
- Rejected modeling alternatives and operational tradeoffs SHOULD be recorded when the choice materially affects cost, correctness, or scale.
- When a project needs stricter MongoDB rules than this reusable standard, those stricter rules MUST be recorded in `solution.md`.

### 10.3 Anti-Patterns

- MUST NOT model MongoDB collections as if they were relational tables without re-evaluating access patterns and aggregate boundaries.
- MUST NOT rely on schema flexibility to avoid modeling discipline.
- MUST NOT add indexes reactively in production without reviewing write cost, memory cost, and query intent.
- MUST NOT store unbounded operational history inside hot transactional documents when a separate collection or event log is more appropriate.
- MUST NOT expose raw MongoDB document shape directly as a public API contract by accident.
- MUST NOT leave retention, archival, or reconciliation behavior undefined for durable production data.
