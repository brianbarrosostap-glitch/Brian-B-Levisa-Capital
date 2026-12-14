---
artifact: Guidelines
ssot_version: '1.0'
iteration: 'ITER-000'
status: 'Starter'
last_updated: '2026-09-29'
owners:
  architect: 'java-solution-architect'
links:
  tech_stack_decision_contract: '../shared/adlc-tech-stack-decision-contract.md'
---

# Java Guidelines (Reusable Backend Standard)

## 1. Purpose

Stable, enforceable standards for Java backend services when `backend-java` is selected or materially considered in ADLC 2.1.0.

These guidelines extend `engineering-guidelines/core-engineering-guidelines.md` and the approved project `solution.md`. They do not make Java the default backend stack.

## 2. Activation

Use these guidelines only when:

- `02.02 Architecture Decisioning` selects or materially considers `backend-java`
- `02.05 Solution Design` records Java as the approved or recommended backend runtime
- a remediation, change, or slice refresh explicitly introduces Java backend scope

Do not apply these guidelines to Node, Python, .NET, or non-Java services unless an approved architecture decision says the service boundary is Java.

## 3. Service Structure

Java backend projects MUST adopt one canonical structure per service or repository. The default structure SHOULD follow this shape unless `solution.md` defines an approved variant:

```text
src/
  main/
    java/
      <base-package>/
        app/
        config/
        transport/
        application/
        domain/
        infrastructure/
        integration/
    resources/
  test/
    java/
      <base-package>/
        unit/
        component/
        contract/
        integration/
scripts/
```

Project-specific choices such as Spring Boot, Jakarta EE, Quarkus, Micronaut, worker services, serverless Java, batch jobs, or CLI services MUST be selected in architecture artifacts rather than inferred from these guidelines.

## 4. Layering

- Controllers, resource classes, handlers, or transport adapters MUST own request parsing, response shaping, status mapping, auth context, and boundary validation.
- Application services, command handlers, query handlers, or use cases MUST own workflow orchestration, business rules, policy enforcement, transaction coordination, and operation outcomes.
- Domain models and domain services MUST remain independent of transport and infrastructure concerns when domain complexity warrants separation.
- Infrastructure adapters MUST own persistence, messaging, external APIs, filesystem, cache, identity provider, and runtime dependency details.
- Repositories or data-access services MUST hide JPA, JDBC, jOOQ, MyBatis, SDK, cache, and filesystem details from application services.

## 5. Framework Posture

When Spring Boot is selected:

- controllers SHOULD remain thin transport adapters
- dependency injection SHOULD be constructor-based unless project standards approve another pattern
- configuration properties SHOULD be typed and validated
- business workflows SHOULD live outside controllers, filters, interceptors, and persistence entities
- transaction boundaries SHOULD be explicit at application-service or use-case boundaries

When Quarkus, Micronaut, or Jakarta EE is selected:

- framework annotations SHOULD not obscure domain ownership or transaction behavior
- runtime-specific build, reflection, native-image, dependency injection, and configuration constraints MUST be recorded in `solution.md` when material

When worker, batch, or scheduled services are selected:

- job ownership, idempotency, retries, timeout, cancellation, checkpointing, restart behavior, and failure disposition MUST be explicit

## 6. Contracts, Models, And Validation

- Use strongly typed Java contracts for DTOs, commands, queries, persisted entities, domain models, events, errors, and operation results.
- Request/response DTOs, domain objects, and persistence entities MUST be separated when their shapes differ materially.
- Structural validation MAY use Bean Validation, framework validators, schema validation, or project-approved equivalents.
- Business-rule validation MUST remain application/domain owned.
- Serialization rules for dates, decimals, enums, nullable values, identifiers, and binary payloads MUST be centralized and test-covered.
- Error models MUST distinguish validation, precondition, authorization, conflict, not-found, dependency, persistence, and internal failures.

## 7. Persistence

- Persistence technology is selected separately from Java. Do not infer PostgreSQL, Microsoft SQL, MongoDB, JPA, Hibernate, JDBC, jOOQ, MyBatis, or a raw driver from the Java runtime alone.
- Database access MUST remain behind repository, query, unit-of-work, or data-access boundaries approved in `solution.md`.
- Raw SQL MUST be parameterized, reviewed, and encapsulated.
- Transaction boundaries and propagation behavior MUST be explicit for multi-write workflows.
- Migrations, seed scripts, and data repair scripts MUST be deterministic, ordered, repeatable, and environment-aware.
- Query performance, loading strategy, indexes, transaction isolation, locking, optimistic concurrency, and N+1 risk MUST be addressed when the slice affects persistence behavior.

## 8. Configuration And Dependencies

- Configuration MUST be centrally loaded, environment-aware, and validated at startup.
- Secrets MUST come from approved secret-management mechanisms and must not be committed.
- Dependency management MUST use the selected project standard such as Maven, Gradle, or enterprise build tooling.
- Runtime, test, annotation-processing, build-plugin, security, and migration dependencies SHOULD be explicit and auditable.
- Application startup must fail fast on missing required configuration.
- Profile, environment, or feature-flag behavior MUST not hide production defaults inside local-only configuration.

## 9. Async, Background Work, And Resource Management

- Asynchronous code MUST use an approved concurrency model such as executor services, framework async support, reactive runtime, messaging consumers, or batch framework semantics.
- Blocking I/O MUST not run on event-loop or reactive threads without an approved offload strategy.
- Thread pools, connection pools, schedulers, streams, transactions, and clients MUST have bounded lifecycle, timeout, and shutdown behavior.
- Background jobs and consumers MUST define bounded retry, timeout, duplicate handling, poison-message behavior, and replay safety.
- Long-running workflows SHOULD expose status and recovery behavior when user-visible or operationally material.

## 10. API And Integration

- Public APIs MUST use consistent route naming, status codes, pagination, filtering, sorting, versioning, and error envelopes.
- OpenAPI generation SHOULD reflect the actual contract when HTTP APIs are public or used for downstream testing.
- External API clients MUST centralize authentication, timeouts, retries, circuit-breaking, response normalization, and safe logging.
- Message, webhook, gRPC, and event consumers MUST validate authenticity, schema, delivery metadata, idempotency keys, and replay behavior where relevant.
- Contract compatibility MUST be tested for API, event, file, and integration boundaries that have external consumers.

## 11. Observability And Operations

- Services MUST use the approved logging abstraction and structured logging.
- Logs SHOULD include correlation id, request id, feature, operation, severity, runtime role, tenant/user context when safe, and dependency context.
- Health checks MUST distinguish liveness and readiness when dependency startup or degraded mode matters.
- Metrics SHOULD cover request volume, latency, errors, saturation, queue depth, job throughput, retry exhaustion, and dependency health for critical workflows.
- Distributed tracing SHOULD propagate trace context across inbound and outbound calls where the selected tooling supports it.

## 12. Security

- Authentication and authorization MUST use approved shared platform mechanisms such as framework security filters/policies when applicable.
- Public endpoints, internal APIs, webhooks, and message consumers MUST validate identity, permission, and replay protections appropriate to risk.
- Input, file, shell, template, deserialization, XML, JSON, and SQL boundaries MUST use safe APIs and strict validation.
- Sensitive data MUST be classified before storage and redacted from logs.
- Dependency vulnerability scanning and secret scanning MUST be part of the approved security gate for production services.

## 13. Testing Expectations

- Unit tests MUST cover business rules, validators, mappers, policy decisions, pure logic, domain services, and deterministic application services.
- Component/module tests SHOULD cover endpoint adapters, dependency injection wiring, request validation, response shaping, filters/interceptors, framework configuration, and transaction behavior at the appropriate boundary.
- API or contract tests MUST cover request/response schemas, auth behavior, negative cases, error envelopes, and compatibility requirements.
- Repository and migration tests MUST cover persistence behavior, transaction outcomes, concurrency, idempotency, and data evolution when the slice changes those surfaces.
- Background worker tests MUST cover retries, duplicate delivery, dead-letter behavior, cancellation, checkpoint/restart behavior, and replay safety when in scope.
- E2E tests do not close unit or component validation obligations.

Common Java test tools may include JUnit, TestNG, AssertJ, Mockito, Spring Boot Test, RestAssured, MockMvc, WebTestClient, Testcontainers, Pact, JaCoCo, and framework-native test hosts. Tool selection belongs in QA Strategy or project-level tooling decisions.

## 14. Static Analysis, Formatting, And Build

- Formatting and linting MUST be governed by selected project tooling such as Maven/Gradle plugins, Checkstyle, Spotless, PMD, Error Prone, SpotBugs, or enterprise standards.
- CI SHOULD run dependency resolution, format/static-analysis checks, build, unit tests, contract/API tests, security checks, and package validation based on QA Strategy.
- Production deployment packages MUST be reproducible from committed source and locked dependency inputs.
- Build profiles and generated sources MUST be deterministic and auditable.

## 15. Naming

- Use `PascalCase` for public types and `camelCase` for methods, fields, variables, and parameters following approved Java conventions.
- Use clear suffixes where useful: `Controller`, `Resource`, `Handler`, `Service`, `Repository`, `Client`, `Adapter`, `Policy`, `Configuration`, `Properties`, `Validator`, `Worker`, and `Test`.
- Package names SHOULD be lowercase and stable.
- Names SHOULD describe business purpose rather than framework mechanics.
- Package and folder layout SHOULD make feature ownership discoverable.

## 16. Evidence Expectations

When Java is selected, implementation evidence SHOULD record:

- Java runtime version and build tool
- framework or service style selected
- dependency resolution/lock or bill-of-material posture
- format/static-analysis/build commands and results
- unit, component/module, API/contract, repository, migration, and worker test commands and results as applicable
- security/dependency scan command and result
- unresolved blockers, waivers, and not-applicable rationale
