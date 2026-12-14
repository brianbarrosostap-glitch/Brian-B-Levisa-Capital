---
artifact: Guidelines
ssot_version: '1.0'
iteration: 'ITER-000'
status: 'Starter'
last_updated: '2026-09-29'
owners:
  architect: 'mssql-data-architect'
links:
  tech_stack_decision_contract: '../shared/adlc-tech-stack-decision-contract.md'
---

# Microsoft SQL Guidelines (Reusable Data Platform Standard)

## 1. Purpose

Stable, enforceable standards for Microsoft SQL data architecture when `datastore-mssql` is selected or materially considered in ADLC 2.1.0.

These guidelines extend `engineering-guidelines/core-engineering-guidelines.md` and the approved project `solution.md`. They do not make Microsoft SQL the default datastore.

## 2. Activation

Use these guidelines only when:

- `02.02 Architecture Decisioning` selects or materially considers `datastore-mssql`
- `02.05 Solution Design` records Microsoft SQL as the approved or recommended datastore
- Data Scripts, Develop, Test, Govern, remediation, or change-control refreshes need Microsoft SQL-specific interpretation of approved data architecture

Do not apply these guidelines to MongoDB, PostgreSQL, or non-Microsoft SQL stores unless an approved architecture decision says the persistence boundary is Microsoft SQL.

## 3. Schema Ownership

- Every database, schema, table, view, indexed view, synonym, function, stored procedure, trigger, and migration MUST have a clear owning capability and lifecycle.
- Schemas MUST separate bounded contexts, application-owned data, integration staging, reporting/read models, audit/history, and operational metadata when ownership or lifecycle differs.
- Tables MUST represent durable business entities, associations, events, reference data, or operational records with explicit purpose.
- Shared tables MUST not become dumping grounds for unrelated feature state.
- Data ownership, stewardship, classification, retention, and permitted consumers SHOULD be documented before implementation begins.

## 4. Relational Modeling

- Tables, keys, constraints, and relationships MUST be designed from approved business rules, write workflows, query patterns, and reporting needs.
- Primary keys MUST be stable and intentional; surrogate, natural, and composite keys must be selected based on business identity, integration needs, and operational safety.
- Foreign keys SHOULD enforce durable relationships unless an approved performance, ingestion, or lifecycle reason prevents enforcement.
- Many-to-many relationships MUST use explicit join tables with ownership and lifecycle rules.
- JSON columns MAY be used for flexible or sparse attributes, but they MUST NOT be used to avoid modeling known relational structure.
- Denormalization MAY be used for performance or read-model needs, but refresh, reconciliation, and source-of-truth rules MUST be explicit.
- Temporal tables, computed columns, filtered indexes, and indexed views MAY be used when the approved access pattern or audit need warrants them.

## 5. Constraints And Integrity

- Use database constraints to protect durable invariants where Microsoft SQL owns the record contract.
- NOT NULL, UNIQUE, CHECK, FOREIGN KEY, DEFAULT, filtered unique indexes, and computed-column constraints SHOULD be used when they enforce approved business or data-quality rules.
- Constraint naming MUST be stable and discoverable.
- Application validation MUST complement database constraints; it must not be the only protection for durable integrity when the database can safely enforce the rule.
- Cascading behavior and delete/update actions MUST be intentional and documented when used.

## 6. Transactions And Concurrency

- Transaction boundaries MUST be service-owned and explicit.
- Multi-write workflows MUST define atomicity, isolation, retry, rollback, and compensation expectations.
- Isolation level choices, including read committed snapshot, snapshot isolation, serializable, or explicit locking hints, MUST be documented when stale reads, write skew, phantom rows, or lock contention matter.
- Optimistic concurrency SHOULD use rowversion, timestamps, or invariant-aware update predicates when overwrite risk matters.
- Pessimistic locks, application locks, and queue-consumption patterns MAY be used when justified, but lock scope, timeout, and failure behavior MUST be explicit.
- Long-running user interaction and external calls MUST NOT remain inside open database transactions.

## 7. Indexing And Query Performance

- Every material query path MUST have an intentional index strategy.
- Indexes MUST align with actual filter, join, sort, uniqueness, and pagination patterns.
- Clustered, nonclustered, filtered, covering, columnstore, and full-text indexes MAY be used when the access pattern warrants them.
- Query plans for critical operations SHOULD be verified during implementation or performance validation.
- Parameter sniffing risk, statistics freshness, missing-index guidance, and high-cardinality filters SHOULD be considered for critical workloads.
- Full table scans MUST not be accepted for steady-state production paths unless data volume is bounded and documented.

## 8. Migrations And Schema Evolution

- Migrations MUST be deterministic, ordered, repeatable, reviewable, and environment-aware.
- Migrations MUST define forward behavior, rollback or forward-fix posture, and mixed-version compatibility.
- Destructive changes MUST be phased unless an approved maintenance window or data-disposition decision permits otherwise.
- Backfills MUST be resumable or repeatable when volume or operational risk warrants it.
- Index builds, computed-column changes, temporal-table changes, partition changes, view changes, and constraint validation MUST be planned for production impact.

## 9. T-SQL And Stored Procedure Posture

- T-SQL, stored procedures, functions, triggers, and views MUST have explicit ownership, purpose, versioning, and test expectations when used.
- Stored procedures MAY own durable business workflows only when approved by Solution Design; otherwise application services own business orchestration.
- Dynamic SQL MUST be parameterized and reviewed for injection and permission risk.
- Triggers MUST be avoided unless they are explicitly approved for audit, integrity, or integration behavior that cannot safely live elsewhere.
- Database code MUST be source-controlled, migration-managed, reviewable, and traceable to requirements or operational needs.

## 10. Seed, Reference, And Reconciliation Data

- Seed data MUST come from approved artifacts or seed modules, not incidental runtime code.
- Reference data MUST have ownership, versioning, promotion, and correction rules.
- Reconciliation flows MUST define expected counts, duplicate handling, missing-record handling, exception disposition, and correction ownership.
- Staging and quarantine tables SHOULD be used when inbound data quality or trust level differs from canonical application data.
- Import batches SHOULD record provenance, control totals, timestamps, source identifiers, and replay markers when operationally useful.

## 11. Security, Privacy, And Governance

- Application identities, migration identities, reporting identities, and operator identities SHOULD use distinct roles when their permissions differ.
- Privileges MUST follow least privilege and should be granted through roles rather than user-specific grants.
- Row-level security MAY be used when it is part of the approved tenant or data-access model.
- Sensitive fields MUST be classified and protected through approved encryption, masking, redaction, logging exclusion, export controls, and retention rules.
- Direct human access to production data MUST be limited, auditable, and approved.
- Transparent Data Encryption, Always Encrypted, dynamic data masking, auditing, and Microsoft identity integration SHOULD be considered when regulatory or enterprise standards require them.

## 12. Backup, Recovery, And Operations

- Backup, restore, point-in-time recovery, retention, and recovery-time expectations MUST be explicit for production data classes.
- Connection pooling MUST be configured intentionally per service role and deployment model.
- Index fragmentation, statistics, blocking, deadlocks, wait stats, transaction log growth, tempdb pressure, replication lag, and disk growth concerns SHOULD be observable for production workloads.
- Partitioning MAY be used for high-volume or lifecycle-sensitive tables when query patterns and retention behavior justify it.
- Archival and purge behavior MUST be explicit for long-lived, regulated, or high-volume data.

## 13. Integration And Reporting

- API-facing DTOs, event payloads, and exports MUST not expose internal table shape by accident.
- Reporting/read models SHOULD be separated from transactional write models when shape, refresh cadence, or performance differs materially.
- Views, indexed views, data marts, and extract tables MUST define refresh ownership, cadence, invalidation, and failure behavior.
- External integrations MUST define source-of-truth precedence, mapping rules, validation rules, duplicate handling, and replay behavior.

## 14. Testing Expectations

- Unit tests MUST cover data mappers, validators, query builders, and persistence-adjacent pure logic.
- Repository and integration tests MUST cover critical SQL, constraints, transaction outcomes, pagination, sorting, filtering, concurrency, and error mapping.
- Migration tests MUST cover forward execution, repeatability where applicable, and compatibility with mixed-version readers or writers.
- Seed and reference-data tests MUST cover first-run setup, idempotency, controlled values, and correction behavior.
- Reconciliation tests MUST cover duplicates, missing records, mismatched totals, partial failure, and correction paths.
- Stored procedure, function, trigger, and view tests MUST be included when database code owns behavior.
- E2E tests do not close repository, migration, or data-quality validation obligations.

Common Microsoft SQL test tools may include framework-native database tests, Testcontainers, SQL Server containers, tSQLt, migration tool dry runs, SQL linters, query-plan checks, and reconciliation scripts. Tool selection belongs in QA Strategy or project-level tooling decisions.

## 15. Evidence Expectations

When Microsoft SQL is selected, implementation evidence SHOULD record:

- Microsoft SQL version/edition and hosting/runtime posture
- schema, migration, seed, and database-code tooling selected
- migration execution or dry-run results
- repository/data-access test commands and results
- constraint, index, transaction, stored procedure, function, trigger, and data-quality validation evidence
- reconciliation evidence where imports, dashboards, reporting, or derived read models are in scope
- backup/recovery, operational, blocker, waiver, and not-applicable dispositions where relevant
