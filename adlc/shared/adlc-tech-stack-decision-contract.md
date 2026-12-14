# ADLC 2.1.0 Tech Stack Decision Contract

## Purpose

This contract defines the ADLC 2.1.0 technology stack taxonomy and decision model. It is the canonical source for the Tech Stack Extension tranche.

The goal is to remove implicit MEAN/MERN and MongoDB bias while preserving a coherent architecture lifecycle. Later slices may add specialist agents, prompts, templates, dashboard behavior, and runtime validation, but they must preserve this decision model.

## Scope

In scope:

- Backend/runtime stack decision vocabulary.
- Datastore stack decision vocabulary.
- Generalist and specialist architect responsibility split.
- Required decision fields for `02.02 Architecture Decisioning`.
- Downstream consumption rules for `02.05 Solution Design`, Develop, Test, Govern, dashboard, and evidence.
- Phase 1 support for Node/TypeScript, Python, .NET, Java, MongoDB, PostgreSQL, and Microsoft SQL.

Out of scope:

- Replacing the Code Studio platform technology stack.
- Full code generation guidance for each framework.
- Detailed stack-specific implementation patterns beyond the specialist capabilities already delivered by TSE slices.
- External provider/tool integration.

## Core Principle

ADLC 2.1.0 must select the stack from source context, standards, and human-confirmed architecture decisions. It must not default to MEAN/MERN, Node, or MongoDB unless those choices are explicit, strongly inferred, or user-confirmed.

## Architecture Ownership Model

| Role | Responsibility | Decision Authority |
|---|---|---|
| `solution-architect` | Owns overall architecture coherence and integrates specialist contributions. | Primary owner for `02.02 Architecture Decisioning` and `02.05 Solution Design`. |
| `data-architect` | Owns data architecture coherence across datastore options. | Primary owner for datastore posture and data architecture integration. |
| `integration-architect` | Owns integration style, contracts, resilience, and external system boundaries. | Contributor to HLD and Solution Design. |
| `security-agent` or later `security-architect` | Owns security posture, identity, session, authorization, secrets, and audit implications. | Contributor to HLD and Solution Design. |
| `qa-architect` | Owns validation capability, evidence, and tool-selection implications. | Contributor to HLD and Solution Design. |
| Stack specialist architects | Provide selected-stack rigor after a stack is selected or materially considered. | Contributors only; they do not own lifecycle activities. |

Generalist architects own artifacts. Specialist architects provide depth.

## Phase 1 Stack Families

### Backend / Runtime

| Stack Family | Canonical ID | Common Options | Selection Notes |
|---|---|---|---|
| Node / TypeScript | `backend-node-typescript` | Node.js, Fastify, Express, NestJS | Supported option, not default. Use when TypeScript service runtime is selected or inherited. |
| Python | `backend-python` | FastAPI, Django, Flask, worker/service Python | Use when Python ecosystem, data/AI adjacency, or enterprise standards point to Python. |
| .NET | `backend-dotnet` | ASP.NET Core, .NET worker services | Use when Microsoft enterprise stack, C#, SQL Server, or .NET standards are selected. |
| Java | `backend-java` | Spring Boot, Jakarta EE, Quarkus, Micronaut | Use when JVM, enterprise Java, Spring, or Java standards are selected. |
| Selection Pending | `backend-selection-pending` | none | Use only when the backend decision is explicitly deferred, externally blocked, or intentionally open. |

### Datastore

| Datastore Family | Canonical ID | Common Options | Selection Notes |
|---|---|---|---|
| MongoDB | `datastore-mongodb` | MongoDB collections, document model, aggregation/read models | Supported option, not default. Use when document-first storage is selected. |
| PostgreSQL | `datastore-postgres` | PostgreSQL relational schema, constraints, indexes, migrations, JSONB where justified | Use when relational integrity, SQL, reporting, or open-source RDBMS posture is selected. |
| Microsoft SQL | `datastore-mssql` | SQL Server, Azure SQL, T-SQL, constraints, indexes, migrations, stored procedure posture | Use when Microsoft SQL Server/Azure SQL or Microsoft enterprise data standards are selected. |
| Selection Pending | `datastore-selection-pending` | none | Use only when the datastore decision is explicitly deferred, externally blocked, or intentionally open. |

## Specialist Contributor Model

| Specialist | Activates When | Contribution Scope |
|---|---|---|
| `node-solution-architect` or existing MEAN/MERN specialist | Node/TypeScript or MEAN/MERN is selected or materially considered. | Service layering, package/runtime conventions, TypeScript contracts, Node testing/build posture. |
| `python-solution-architect` | Python backend is selected or materially considered. | Python service structure, dependency management, validation, API layering, testing/build posture. |
| `dotnet-solution-architect` | .NET backend is selected or materially considered. | ASP.NET/.NET layering, dependency injection, configuration, validation, testing/build posture. |
| `java-solution-architect` | Java backend is selected or materially considered. | Java/Spring-style layering where selected, dependency management, validation, transaction, testing/build posture. |
| `mongodb-data-architect` | MongoDB is selected or materially considered. | Document modeling, indexing, aggregation, consistency, migration, seed/reconciliation posture. |
| `postgres-data-architect` | PostgreSQL is selected or materially considered. | Schema, constraints, indexing, migrations, JSONB posture, transactions, query performance, seed/reconciliation posture. |
| `mssql-data-architect` | Microsoft SQL is selected or materially considered. | SQL Server/Azure SQL schema, constraints, indexing, T-SQL/stored procedure posture, transactions, security, seed/reconciliation posture. |

Specialists may challenge weak defaults and identify risks, but the generalist owner integrates final decisions.

## `02.02` Required Decision Fields

`02.02 Architecture Decisioning` must record these fields when stack posture is in scope:

| Field | Required Values |
|---|---|
| Capability / Component | Human-readable component name, such as Backend / Service Layer or Datastore / Persistence. |
| Decision Class | `backend-runtime`, `datastore`, `frontend`, `integration`, `identity-access`, `hosting-deployment`, `security`, `qa-testability`, or `tooling`. |
| Recommended Option | Selected or recommended stack option, or a controlled pending state. |
| Options Considered | Material alternatives evaluated. |
| Tool / Technology Names | Concrete technology names when selected or materially considered. |
| Selection Status | `selected`, `recommended-pending-confirmation`, `selection-pending`, `deferred`, `externally-blocked`, or `not-applicable`. |
| Rationale | Source-grounded reason for the recommendation or selected decision. |
| Decision Owner | Role or human owner needed to confirm or resolve the decision. |
| Downstream Impact | Activities, artifacts, slices, tests, and evidence affected by the decision. |
| Specialist Contributors | Specialist roles that should contribute after selection. |

## Decision Status Semantics

| Status | Meaning | Downstream Behavior |
|---|---|---|
| `selected` | Decision is approved or explicit in authoritative sources. | Downstream activities must treat it as binding. |
| `recommended-pending-confirmation` | Agent recommends an option but human confirmation is required. | Decision Checkpoint must be resolved before final artifact generation when material. |
| `selection-pending` | Decision is intentionally open. | Downstream activities must record blockers or conditional paths instead of silently defaulting. |
| `deferred` | Decision is postponed by approved choice. | Downstream impact and owner must be recorded. |
| `externally-blocked` | Decision depends on unavailable external input. | Blocker must identify owner, needed input, and affected activities. |
| `not-applicable` | Capability does not apply. | Rationale must be recorded. |

## Decision Checkpoint Table

When the stack decision is checkpoint-governed, present concise decision rows in this shape:

| Capability / Component | Recommended Option | Options Considered | Tool / Technology Names |
|---|---|---|---|
| Backend / Service Layer | Java backend, recommended pending confirmation | Node/TypeScript; Python; .NET; Java | Java, Spring Boot |
| Datastore / Persistence | PostgreSQL, recommended pending confirmation | MongoDB; PostgreSQL; Microsoft SQL | PostgreSQL |

Richer rationale may appear below the table. The table is the user-facing decision surface.

## Downstream Consumption Contract

| Downstream Activity | Obligation |
|---|---|
| `02.05 Solution Design` | Consume selected stack decisions as binding. Bring in selected stack specialists as contributors. Do not reopen stack choices unless sources conflict or user requests revision. |
| `03.01 Develop Slice Execution Plan` | Map selected backend/datastore stack to slice-level implementation constraints, package structure, test expectations, and evidence paths. |
| `03.02 Slice Execution Records` | Preserve selected stack obligations per slice. Mark unresolved stack decisions as blockers or conditional obligations. |
| `03.03 Implement Slice` | Implement with selected stack conventions. Do not substitute Node/MongoDB defaults unless selected. |
| `05 Test` | Select stack-appropriate unit, component, API, integration, migration, data-quality, security, performance, and evidence tooling. |
| `09 Govern` | Trace stack decision, specialist contribution, implementation evidence, test evidence, waivers, blockers, and release impact. |
| Dashboard | Display selected stack and unresolved stack decisions without implying completion where selection remains pending. |

## Evidence Rules

- Generated HLD and Solution artifacts must explicitly state selected backend/runtime and datastore status.
- `selection-pending` is allowed only with owner, reason, downstream impact, and resolution path.
- Specialist contribution must be cited when specialist guidance is used.
- If a project selects Python, .NET, Java, PostgreSQL, or Microsoft SQL, downstream prompts must not default to Node, MEAN/MERN, or MongoDB.
- If a project selects Node or MongoDB, downstream prompts may use those specialist conventions but must still record them as selected choices.

## Later Slice Obligations

Later TSE slices must:

- preserve the canonical IDs and status vocabulary in this contract
- add specialist agents and guidelines without changing lifecycle ownership
- update `02.02` and `02.05` prompts to use this decision model
- update QA, Develop, Test, Govern, dashboard, and source-hash manifests when stack decisions become executable inputs
- keep platform and `codestudioSAA` copies aligned
