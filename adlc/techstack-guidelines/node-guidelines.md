---
artifact: Guidelines
ssot_version: '1.1'
iteration: 'ITER-000'
status: 'Starter'
last_updated: '2026-05-03'
owners:
  eng_lead: ''
links:
  solution: '../solution.md'
---

# Node Guidelines (Reusable Backend Standard)

## 1. Purpose

Stable, enforceable standards for Node.js backend structure, service consistency, runtime resilience, API delivery, worker behavior, integration mechanics, and operational readiness. These guidelines extend `engineering-guidelines/core-engineering-guidelines.md` and intentionally avoid restating stack-agnostic rules already covered there.

---

## 2. Service Delivery Standards

### 2.1 Core Node Guidelines

#### 2.1.0 Project Structure Standard

- Node backend projects MUST adopt one canonical structure per repository and MUST keep feature ownership discoverable from the filesystem.
- The default service structure SHOULD follow this pattern unless `solution.md` defines an approved variant:

```text
src/
  app/
    bootstrap/
    config/
    logging/
    observability/
    auth/
    transport/
      http/
      messaging/
      scheduling/
    persistence/
    integrations/
    shared/
  features/
    <feature>/
      transport/
      services/
      repositories/
      models/
      policies/
      events/
      jobs/
  scripts/
test/
  unit/
  integration/
  contract/
  e2e/
```

- Cross-cutting platform code MUST remain under approved app or platform locations and MUST NOT be recreated inside feature folders.
- Feature folders MUST contain the minimum set of transport, service, repository, model, and workflow artifacts required for that feature's behavior.
- Test layout MUST make it clear which tests are unit, integration, contract, and end-to-end so verification scope can be audited quickly.

#### 2.1.1 Application

- The application root MUST own process bootstrap, dependency wiring, shared middleware or plugin registration, configuration loading, and runtime lifecycle management.
- Feature modules MUST run inside the approved application bootstrap and MUST NOT create competing process-level startup paths for the same runtime role.
- Cross-cutting startup behavior such as configuration validation, logger initialization, tracing bootstrap, and graceful shutdown wiring MUST remain in application bootstrap rather than feature modules.
- Runtime roles such as HTTP API, queue worker, scheduler, or CLI task MUST be explicit and MUST NOT be inferred from incidental imports or environment side effects.
- Services MUST support deterministic startup and shutdown behavior, including cleanup of open connections, background work, and listeners.

#### 2.1.2 Routes, Transports, and Entry Points

- Transport entry points MUST be organized by protocol and user or system intent, with stable top-level prefixes for major application areas.
- HTTP route definitions MUST remain declarative and SHOULD be kept in dedicated route-registration files or transport modules rather than embedded inside business services.
- Message consumers, queue handlers, webhook receivers, and scheduled jobs MUST use explicit registration points equivalent in clarity to HTTP route registration.
- Resource identity MUST use route parameters, message keys, or typed payload fields rather than string parsing of raw request paths or bodies.
- Authorization-sensitive entry points SHOULD enforce access as early as possible through shared guards, middleware, hooks, or equivalent transport-level mechanisms.
- Entry points that require prevalidated resource context SHOULD use shared middleware, loaders, or equivalent adapter-layer hydration mechanisms before business execution begins.
- Transport metadata, auth enforcement, validation, and request context hydration SHOULD be used when route or message execution depends on known prerequisites, shared policies, or stable preloaded context.
- Handlers MAY perform direct orchestration after entry only when the context is optional, recoverable, or interaction-driven rather than required for safe execution.

#### 2.1.3 Handlers and Controllers

- Controllers or handlers MUST remain transport-orchestration-first and MUST NOT become the home for business rules, persistence access, or low-level integration calls.
- Handlers MUST own request parsing, validated input handoff, response shaping, status selection, and connection between transport context and application services.
- Handlers MUST preserve clear separation between transport contracts and domain or workflow contracts.
- Handlers SHOULD remain a single unit when the behavior is small, route-specific, and readable without hiding execution context.
- Handlers SHOULD be split by feature or workflow when reuse, readability, or independent testing materially improves.
- Handlers MUST NOT be split into extra layers solely to mirror every HTTP verb or message type when the added abstraction would remain a thin pass-through.

#### 2.1.4 Services and Use Cases

- Services MUST own business workflows, validation orchestration, policy enforcement, transaction coordination, mapping, and cross-repository mutation behavior.
- Use-case or workflow services SHOULD own multi-step operations such as create-and-publish, validate-and-commit, import-and-reconcile, or approve-and-notify flows.
- Simple read services MAY call repositories directly for straightforward query hydration.
- Services MUST NOT leak transport primitives such as raw request or response objects into domain execution paths.
- Existing services SHOULD be extended when the new behavior stays within the same business capability, dependency set, and workflow contract; a new service SHOULD be created when adding the behavior would blur ownership or mix unrelated workflows.
- Services MUST define success, warning, validation-failure, and operational-failure outcomes explicitly rather than relying on ambiguous booleans or strings.

#### 2.1.5 Repositories and Data Access

- Repositories or data-access adapters MUST own durable storage access, query composition, record hydration, persistence-safe normalization, and low-level transaction boundaries.
- Repositories MUST mediate database, cache, blob, and filesystem access rather than allowing handlers or business services to call storage clients directly.
- Query builders, ORM models, SQL statements, and raw driver calls MUST remain behind repository or data-access boundaries.
- Repositories SHOULD expose domain-meaningful operations rather than leaking storage-specific query details into service layers.
- Read-only query services MAY be introduced when reporting or aggregation concerns differ materially from mutation-oriented repositories.
- Repositories MUST NOT contain transport mapping, HTTP status decisions, or user-facing message construction.
- Repository contracts MUST make transaction participation explicit whenever a workflow can span multiple writes or consistency boundaries.
- Approved data-access technologies such as ORM, query builder, raw SQL, or driver-level APIs MUST be chosen per repository based on correctness, performance, and auditability rather than team preference alone.
- Raw SQL MAY be used when query clarity, performance, or database-specific behavior warrants it, but it MUST remain encapsulated, parameterized, reviewed, and test-covered.

#### 2.1.6 Validation and Contract Boundaries

- Input validation MUST occur at the transport boundary before business execution proceeds.
- Business-rule validation MUST remain service-owned rather than being fully delegated to schema validation libraries.
- Validation layers MUST distinguish malformed input, failed preconditions, domain-rule violations, authorization failures, and operational errors.
- Canonicalization, coercion, and defaulting rules MUST be explicit and MUST NOT silently reshape ambiguous client input without documented contract behavior.
- Boundary mappers MUST normalize inbound and outbound payloads at the edge before deeper layers consume them.
- Validation libraries MAY be used for structural checks, but business services MUST remain authoritative for workflow rules and invariant enforcement.

#### 2.1.7 Models and Types

- Models MUST define typed contracts for DTOs, commands, queries, persisted entities, domain objects, events, validation outcomes, error contracts, and operation results as appropriate.
- MUST use strongly typed models and MUST NOT use `any` for domain, integration, persistence, or transport flows.
- MUST separate transport DTOs, persisted entities, and domain-facing or response-facing models when their shapes differ materially.
- Dedicated `*.model.ts`, `*.dto.ts`, `*.types.ts`, or `*.schema.ts` files SHOULD be created when a contract is reused across files, represents a durable boundary, or materially improves clarity.
- File-local types MAY remain inside a service or repository file when they are tightly local, not reused, and small enough that extraction would add navigation cost without improving clarity.
- Persisted entities SHOULD be extended only when the new fields belong to the durable record itself; workflow-only fields, warnings, temporary state, or response metadata SHOULD use separate contracts.

#### 2.1.8 Shared vs Feature Ownership

- Feature-specific logic MUST remain inside the owning feature slice or module.
- Cross-cutting concerns such as auth, logging, tracing, configuration, metrics, shared validation helpers, and transport infrastructure belong in approved platform locations.
- Shared utilities MUST NOT become a dumping ground for business logic that lacks a clear owner.
- Features MUST NOT introduce ad hoc cross-cutting helpers, global state, or framework wrappers without an approved architectural decision.

#### 2.1.9 Background Work, Events, and Scheduling

- Background jobs, event handlers, and schedulers MUST use explicit ownership boundaries equivalent to route-based features.
- Job handlers MUST remain orchestration-first and MUST delegate business behavior to the same service or use-case layer used by synchronous transports where feasible.
- Event publication MUST use typed contracts and version-aware event names or schemas whenever events cross service, deployment, or storage boundaries.
- Background execution MUST define idempotency, retry, timeout, concurrency, and dead-letter behavior explicitly.
- Scheduled tasks MUST be safe to rerun and MUST NOT rely on singleton assumptions unless runtime locking or leader-election strategy is defined.

---

## 3. Integration Standards

### 3.1 External API and SDK Consumption Conventions

- All outbound API, SDK, and third-party integration calls MUST be centralized in dedicated integration clients or adapters.
- Services MUST NOT call raw HTTP, SDK, or driver clients directly unless the call is isolated to a private implementation detail that will not be reused and does not weaken shared observability, auth, timeout, or retry policy enforcement.
- Base URLs, credentials, regions, topics, queue names, and vendor-specific identifiers MUST come from validated configuration.
- Backend hostnames, tokens, and roots MUST NOT be hardcoded in feature code.
- Outbound request and inbound response DTOs MUST be strongly typed.
- Authentication headers, retries, timeouts, circuit-breaking behavior, and error normalization MUST be handled through shared integration infrastructure where possible.
- Safe or idempotent outbound operations SHOULD define explicit retry and timeout policies.
- Request cancellation or deadline propagation SHOULD be supported where the runtime and transport allow it.

### 3.2 Eventing and Messaging Conventions

- Message publication and consumption MUST be mediated through dedicated messaging adapters or infrastructure services.
- Published events MUST have stable contract names, versioning rules, and ownership boundaries.
- Consumers MUST validate message shape, authenticity when relevant, and delivery metadata before business execution.
- Handlers MUST distinguish retriable delivery failure from non-retriable business rejection.
- Batch consumers SHOULD support item-level isolation unless explicit all-or-nothing processing is required.

---

## 4. Data & Persistence Standards

### 4.1 Data Standards

- MUST use strongly typed models and MUST NOT use `any` for domain, integration, transport, or persistence flows.
- MUST normalize inbound integration data and storage data at the boundary before service or response use.
- MUST represent validation outcomes, warnings, domain failures, and operational failures with typed contracts rather than ad hoc string parsing.
- MUST keep serialization and deserialization rules explicit for dates, decimals, enums, nullable values, and identifiers.
- SHOULD use ISO 8601 for API and event date boundaries unless an approved external contract requires another format.
- Response models SHOULD be shaped for direct client consumption rather than exposing raw persistence records when the API requires derived, normalized, or policy-filtered structure.

### 4.2 Persistence Standards

- Durable storage MUST be treated as shared infrastructure rather than ad hoc feature code.
- Repositories MUST keep database, cache, blob, and filesystem access behind approved abstractions.
- Schema names, table or collection names, index names, cache keys, and retention rules MUST be centralized or discoverable through one authoritative location per persistence technology.
- Services MUST persist only the data required to satisfy the approved business contract, audit requirement, or recovery behavior.
- Persisted data classifications and approved storage locations MUST be explicit before implementation.
- In-memory cache, distributed cache, and source-of-truth persistence responsibilities MUST remain distinct and MUST NOT be blurred in service logic.
- Data-access layers SHOULD distinguish transient computed values from persisted state and SHOULD version schemas and serialized payloads where evolution is expected.

### 4.3 Transactions, Migrations, Seeding, and Recovery

- Mutation workflows MUST define transaction boundaries explicitly.
- Multi-write operations MUST use database transactions, compensating actions, or equivalent integrity strategies appropriate to the storage model.
- Migrations MUST be deterministic, ordered, repeatable, and safe to run in deployment automation.
- Seed data MUST come from approved artifacts or seed modules rather than hardcoded test-like data inside runtime services.
- Seed transformation, normalization, and validation logic MUST remain in dedicated seed or mapper layers.
- Cache invalidation, backfill, replay, and reseeding rules MUST be service-owned rather than embedded ad hoc in handlers.
- Idempotency requirements for create, import, webhook, and job flows MUST be explicit and MUST be enforced at the appropriate boundary.
- Recovery behavior for partial failure, duplicate delivery, replay, and stale version conflicts MUST be documented in the workflow contract.

### 4.4 Testing Expectations For Persistence

- Repositories, mappers, migrations, seed logic, and persistence adapters that read, write, validate, reseed, or migrate durable data MUST be unit-tested or integration-tested at the correct boundary.
- Transactional workflows MUST be tested for success, partial failure, rollback or compensation, and idempotent retry behavior.
- Tests MUST cover first-run initialization, reload behavior where relevant, and migration or upgrade execution paths.
- Schema-upgrade, backfill, and reset behavior SHOULD be tested when the system owns those responsibilities.
- Persistence tests MUST remain deterministic by controlling timestamps, seed versions, identifiers, and external state setup.

---

## 5. Verification Standards

### 5.1 General Test Strategy

- Every backend feature MUST define verification at the correct boundary rather than relying on end-to-end coverage alone.
- Unit tests MUST cover business rules, policy decisions, mapping, validation helpers, and deterministic pure logic.
- Service or use-case tests MUST cover workflow orchestration, success paths, warning outcomes, failure paths, transaction behavior, and idempotency behavior where relevant.
- Handler or controller tests MUST cover request validation, status mapping, error mapping, response shaping, and auth or policy integration at the transport boundary.
- Integration-client tests MUST cover outbound request construction, response normalization, timeout behavior, and error classification.
- Consumer, worker, webhook, and scheduler tests MUST cover replay safety, retry behavior, duplicate delivery handling, and dead-letter or rejection behavior where relevant.
- End-to-end tests SHOULD be reserved for critical user or system flows that require proof of cross-layer integration.
- Test suites MUST remain deterministic and MUST NOT rely on shared mutable environment state, live third-party services, or wall-clock timing when a controlled substitute is possible.

### 5.2 Contract and Compatibility Testing

- Public HTTP, event, webhook, and queue contracts MUST have explicit compatibility verification.
- Contract tests MUST verify request and response shapes, required fields, enum behavior, error envelopes, and serialization rules for supported consumers.
- Consumer-driven contract testing SHOULD be used when multiple independently deployed consumers depend on the same service contract.
- Backward-compatible and backward-incompatible contract changes MUST be distinguishable in tests and release review.
- Versioned event schemas and message contracts MUST be validated against both current producers and supported consumers where relevant.

### 5.3 Quality Gates

- CI MUST run formatting, static analysis, automated tests, and build validation before merge.
- Linting MUST enforce import hygiene, unsafe type restrictions, and banned patterns such as direct secret logging or uncontrolled `process.env` access when tooling supports it.
- Type checking MUST run as a required gate for TypeScript-based services.
- Coverage thresholds MAY be used, but they MUST NOT replace workflow-critical test expectations.
- Migration, seed, and contract verification MUST run in CI when the change scope affects those artifacts.

---

## 6. Resilience & Observability

### 6.1 Error Handling Conventions

- All application errors MUST normalize to the canonical error model:
  - `{ code, userMessage, technicalMessage?, correlationId?, severity?, retryable?, details? }`
- The canonical error model MUST be extended whenever needed so retryability, field context, entity context, downstream dependency context, and rollback outcome can be conveyed without inventing feature-local shapes.
- Errors MUST be classified consistently using approved categories such as validation, precondition, unauthorized, forbidden, not-found, conflict, concurrency, rate-limit, persistence, rollback, integration, and internal failures.
- Warning-with-confirmation outcomes MUST remain distinct from blocking validation or fatal operational errors.
- Low-level transport, SDK, queue, and storage failures MUST be translated into application-level error contracts before they reach controllers or public responses.
- Error responses SHOULD provide a safe fallback message and stable machine-readable codes.
- Retryable and non-retryable failure classes MUST remain explicit and MUST NOT be guessed by callers from text messages.

### 6.2 Logging Conventions

- Logging MUST occur through a single shared logging abstraction.
- Application code MUST NOT call `console.*` directly outside the logger implementation, bootstrap diagnostics, or narrowly approved local scripts.
- Logs MUST include consistent metadata such as `correlationId`, `requestId`, `feature`, `operation`, `severity`, and runtime role when available.
- Audit or business-significant events MUST remain distinct from diagnostic logs where regulatory or operational requirements apply.
- Rollback failure, retry exhaustion, dead-letter placement, and integrity-threatening conditions MUST log at elevated severity.
- HTTP, queue, and integration logging SHOULD be centralized in shared middleware, hooks, or adapters.

### 6.3 Metrics, Tracing, and Runtime Signals

- Services MUST expose health endpoints or equivalent health signals appropriate to the runtime role.
- Liveness and readiness checks MUST be distinct when startup dependencies or degraded modes matter operationally.
- Metrics MUST cover request volume, latency, error rate, saturation indicators, and background throughput for critical workflows.
- Distributed tracing SHOULD propagate correlation or trace identifiers across inbound and outbound calls where supported.
- Long-running jobs, retries, queue lag, dead-letter counts, and scheduled task failures SHOULD emit first-class metrics.
- Observability instrumentation MUST remain cross-cutting infrastructure rather than ad hoc feature logging.

### 6.4 Failure Handling and Recovery

- Storage, queue, cache, and integration failures MUST be treated as recoverable application scenarios where possible.
- Services MUST fail safely when dependent state is invalid, stale, unavailable, or unreadable.
- Multi-step mutations MUST support transactional handling or compensating rollback semantics appropriate to the storage model.
- Rollback failure MUST be treated as a distinct higher-severity operational condition rather than merged silently into the originating error.
- Batch and bulk workflows MUST support item-level failure isolation unless explicit policy requires all-or-nothing behavior.
- Automatic retry MUST be explicit, bounded, and limited to transient or contention-oriented failures.
- Automatic retry MUST NOT be applied blindly to non-idempotent operations without a compensating integrity strategy.
- Timeout and retry exhaustion MUST surface as first-class application outcomes and MUST be logged through the shared observability path.
- Queue redelivery, webhook replay, and client retry scenarios MUST preserve integrity through idempotency or deduplication controls.

---

## 7. API & Runtime Experience Standards

### 7.1 API Design

- APIs MUST use consistent resource naming, verb semantics, and status-code behavior across the service boundary.
- Public contracts MUST favor stable nouns and explicit action endpoints over ambiguous overloaded routes.
- Create, update, delete, action, and bulk-operation semantics MUST be distinguishable from one another in route shape or command contract.
- Pagination, filtering, sorting, cursoring, and expansion conventions SHOULD be standardized across resource families.
- APIs MUST return predictable envelope and error patterns when the service defines shared response standards.
- Backward-incompatible contract changes MUST be versioned or otherwise governed through an explicit compatibility strategy.
- Additive changes SHOULD preserve existing consumer behavior without requiring coordinated rollout.
- Deprecations MUST define owner, rationale, consumer impact, communication path, and removal timing before removal work begins.
- Breaking changes MUST document migration expectations and deployment sequencing for affected consumers.

### 7.2 Validation, Output Shaping, and Serialization

- Requests MUST be validated before service execution and responses MUST be shaped before they leave the transport boundary.
- Input coercion MUST be narrow, deterministic, and documented.
- Response serialization MUST avoid leaking internal-only fields, transport-irrelevant nulls where prohibited, or persistence implementation details.
- Date, decimal, bigint, enum, and binary serialization rules MUST be centralized and consistent.
- Partial-update semantics MUST define nullability, omission, clear, replace, and merge behavior explicitly.

### 7.3 Configuration and Feature Flags

- Configuration MUST be environment-driven, centrally loaded, and validated at startup.
- Missing or malformed required configuration MUST fail fast during bootstrap.
- Configuration access MUST occur through shared config abstractions rather than ad hoc `process.env` reads throughout feature code.
- Feature flags MUST have explicit ownership, default behavior, lifecycle expectations, and removal criteria.
- Sensitive configuration MUST come from approved secret-management mechanisms rather than committed files.
- Secret rotation expectations MUST be defined for credentials whose compromise or expiry would create operational risk.

### 7.4 Concurrency, Deadlines, and Resource Management

- Services MUST define timeouts or deadlines for outbound calls, locks, queue operations, and long-running jobs where indefinite wait would threaten reliability.
- Shared mutable in-memory state MUST NOT be used as the source of truth for cross-request workflow coordination.
- Concurrency-sensitive workflows MUST define locking, optimistic concurrency, deduplication, or sequencing behavior explicitly.
- Stream, file, socket, and subscription resources MUST be closed or released deterministically.
- CPU-heavy or blocking work MUST NOT run on the main event loop when it would threaten service responsiveness.
- Connection pools MUST define bounded size, timeout, and exhaustion behavior appropriate to the dependency and deployment model.
- Streaming and large-payload workflows MUST define backpressure, chunking, and memory-safety behavior explicitly.
- Worker-thread, child-process, or out-of-process offload SHOULD be used when CPU-intensive work would threaten request latency or queue throughput on the main event loop.

### 7.5 Background Work and Scheduling UX

- Long-running operations SHOULD expose asynchronous workflow patterns when synchronous transport deadlines would be exceeded.
- Job submission, status tracking, cancellation, and completion signaling MUST be explicit when background execution is user-visible or operationally important.
- Scheduled maintenance, cleanup, and synchronization tasks MUST publish clear failure signals and last-success state where practical.
- Operators SHOULD have a safe replay, retry, or requeue path for supported background workflows.

---

## 8. Delivery & Release Standards

### 8.1 CI, Build, and Artifact Discipline

- Every deployable Node service MUST produce a repeatable build artifact or reproducible deployment package.
- CI MUST verify that the artifact can be built from committed source using the approved toolchain and locked dependency graph.
- Production deployment artifacts MUST be immutable after build completion.
- Build pipelines MUST fail on formatting, type-check, test, or security-gate violations required by the service risk profile.

### 8.2 Deployment and Rollout Safety

- Deployment plans MUST account for schema, contract, and background-worker compatibility across old and new versions during rollout.
- Database and message-contract changes MUST be rolled out in a backward-compatible sequence unless an approved maintenance window allows otherwise.
- Services MUST support safe rollback or roll-forward strategy for failed deployments.
- Migrations that are not safely reversible MUST document forward-fix expectations before release.
- Readiness checks MUST prevent traffic cutover before required dependencies and startup work complete successfully.

### 8.3 Environment Promotion and Change Governance

- Environment promotion MUST follow an explicit path such as development to test to staging to production, or an approved equivalent.
- Production configuration changes, feature-flag flips, schema changes, and secret changes MUST be auditable.
- High-risk releases SHOULD include rollout monitoring, error-budget awareness, and owner-visible recovery steps.
- Changes that affect public contracts, persistence schemas, or security posture MUST include explicit release notes or operational handoff.

---

## 9. Coding Standards

### 9.1 Naming Conventions

- MUST use `kebab-case` for file and folder names.
- MUST use Node and TypeScript dot-suffix naming such as `feature.type.ts`.
- MUST NOT introduce ad hoc abbreviations such as `.ctrl.ts`, `.svc.ts`, or `.repo.ts` unless a documented project rule explicitly approves them.

Approved file suffixes:

- Routes: `*.routes.ts`
- Controllers or handlers: `*.controller.ts` or `*.handler.ts`, used consistently per transport style
- Services: `*.service.ts`
- Repositories: `*.repository.ts`
- Models: `*.model.ts`
- DTOs: `*.dto.ts`
- Types: `*.types.ts`
- Schemas or validators: `*.schema.ts`
- Middleware: `*.middleware.ts`
- Guards or policies: `*.guard.ts` or `*.policy.ts`, used consistently
- Clients or adapters: `*.client.ts` or `*.adapter.ts`
- Jobs: `*.job.ts`
- Events: `*.event.ts`
- Config: `*.config.ts`
- Constants: `*.constants.ts`
- Tests: `*.spec.ts` or `*.test.ts`, used consistently

- Primary exported symbol names MUST align with filenames.
- Classes, interfaces, enums, and types MUST use `PascalCase`.
- Interfaces MUST NOT use an `I` prefix.
- Variables, functions, methods, and parameters MUST use `camelCase`.
- Exported constants MUST use `UPPER_SNAKE_CASE`.
- Promise-returning helpers SHOULD use verb-oriented names that describe the operation rather than implementation detail.

### 9.2 Formatting Rules

- Prettier MUST be the single source of truth for formatting.
- Formatting MUST NOT be manually overridden outside Prettier configuration.
- Formatting MUST run before commit, and CI MUST fail on formatting violations.
- One blank line MUST separate the import block from executable code.
- Unused imports MUST NOT be allowed.
- Braces MUST be used for all control statements.

Authoritative Prettier configuration:

- `printWidth`: `100`
- `tabWidth`: `2`
- `useTabs`: `false`
- `singleQuote`: `true`
- `semi`: `true`
- `trailingComma`: `all`
- `arrowParens`: `always`
- `endOfLine`: `lf`

### 9.3 Artifact Naming Patterns

- HTTP controllers SHOULD use names ending in `Controller`.
- Non-HTTP transport handlers SHOULD use names ending in `Handler`.
- Workflow orchestration services SHOULD use names that describe the business workflow and end in `Service`.
- Repository classes SHOULD use names ending in `Repository`.
- Integration clients SHOULD use names ending in `Client` or `Adapter`.
- Workflow model files SHOULD use stable nouns that describe the workflow or contract family rather than generic placeholders such as `request.model.ts`.

---

## 10. Security Standards

- Authentication and authorization MUST be enforced through shared platform mechanisms rather than duplicated feature-local checks.
- Public endpoints, internal APIs, webhooks, and message consumers MUST validate authenticity, authorization, and replay protections appropriate to their risk profile.
- Raw SQL, shell execution, filesystem access, template rendering, and serialization boundaries MUST use injection-safe patterns and approved abstractions.
- Filesystem, child-process, and network capabilities MUST use least-privilege configuration and MUST NOT execute user-controlled input without strict validation and escaping.
- Sensitive data classification and approved storage location MUST be documented before introducing new persisted data categories.
- Sensitive data retention, deletion, masking, and redaction rules MUST be defined before storing regulated, personal, or operationally sensitive data.
- Public or partner-facing APIs SHOULD define rate limiting, abuse detection, and request-size protection appropriate to their risk profile.
- Browser-facing backends MUST define CORS, cookie, session, and CSRF policy explicitly when those mechanisms are in use.
- Secret rotation, revocation, and emergency credential replacement procedures SHOULD be documented for production services.
- Dependency provenance and vulnerability scanning MUST be part of the approved security gate for production services.
- Security-relevant failures such as repeated auth rejection, signature mismatch, permission escalation attempts, and secret-access misconfiguration SHOULD produce observable signals.
