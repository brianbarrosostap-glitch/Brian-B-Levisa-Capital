---
artifact: Guidelines
ssot_version: '1.0'
iteration: 'ITER-000'
status: 'Starter'
last_updated: '2026-09-29'
owners:
  architect: 'dotnet-solution-architect'
links:
  tech_stack_decision_contract: '../shared/adlc-tech-stack-decision-contract.md'
---

# .NET Guidelines (Reusable Backend Standard)

## 1. Purpose

Stable, enforceable standards for .NET backend services when `backend-dotnet` is selected or materially considered in ADLC 2.1.0.

These guidelines extend `engineering-guidelines/core-engineering-guidelines.md` and the approved project `solution.md`. They do not make .NET the default backend stack.

## 2. Activation

Use these guidelines only when:

- `02.02 Architecture Decisioning` selects or materially considers `backend-dotnet`
- `02.05 Solution Design` records .NET as the approved or recommended backend runtime
- a remediation, change, or slice refresh explicitly introduces .NET backend scope

Do not apply these guidelines to Node, Python, Java, or non-.NET services unless an approved architecture decision says the service boundary is .NET.

## 3. Solution And Project Structure

.NET backend projects MUST adopt one canonical structure per solution or service. The default structure SHOULD follow this shape unless `solution.md` defines an approved variant:

```text
src/
  <App>.Api/
  <App>.Application/
  <App>.Domain/
  <App>.Infrastructure/
  <App>.Worker/
tests/
  <App>.UnitTests/
  <App>.ComponentTests/
  <App>.ContractTests/
  <App>.IntegrationTests/
scripts/
```

Project-specific choices such as ASP.NET Core Web API, minimal APIs, MVC, background worker services, Azure Functions, gRPC, or CLI services MUST be selected in architecture artifacts rather than inferred from these guidelines.

## 4. Layering

- API controllers, minimal API endpoints, function handlers, or transport adapters MUST own request parsing, response shaping, status mapping, auth context, and boundary validation.
- Application services, command handlers, query handlers, or use cases MUST own workflow orchestration, business rules, policy enforcement, transaction coordination, and operation outcomes.
- Domain models and domain services MUST remain independent of transport and infrastructure concerns when domain complexity warrants separation.
- Infrastructure adapters MUST own persistence, messaging, external APIs, filesystem, cache, identity provider, and runtime dependency details.
- Repositories or data-access services MUST hide Entity Framework Core, Dapper, ADO.NET, SDK, cache, and filesystem details from application services.

## 5. Framework Posture

When ASP.NET Core Web API or minimal APIs are selected:

- endpoint definitions SHOULD remain thin transport adapters
- model binding and structural validation SHOULD not replace application-layer business validation
- middleware, filters, endpoint filters, and authorization policies SHOULD centralize cross-cutting behavior
- dependency injection MUST be used for services, repositories, clients, options, logging, and policy components

When worker services or hosted services are selected:

- background execution MUST define idempotency, retry, timeout, cancellation, and failure disposition
- hosted service startup MUST not hide unbounded work in application boot
- job status, dead-letter, replay, and monitoring behavior MUST be explicit when operationally material

When Azure Functions or serverless .NET is selected:

- trigger contracts, binding behavior, retry policy, identity, and cold-start implications MUST be recorded in `solution.md`
- function handlers SHOULD delegate business workflows to application services

## 6. Contracts, Models, And Validation

- Use strongly typed C# contracts for DTOs, commands, queries, persisted entities, domain models, events, errors, and operation results.
- Nullable reference type posture MUST be explicit and enforced consistently.
- Request/response DTOs, domain objects, and persistence entities MUST be separated when their shapes differ materially.
- Structural validation MAY use DataAnnotations, FluentValidation, framework filters, or project-approved equivalents.
- Business-rule validation MUST remain application/domain owned.
- Serialization rules for dates, decimals, enums, nullable values, identifiers, and binary payloads MUST be centralized and test-covered.

## 7. Persistence

- Persistence technology is selected separately from .NET. Do not infer Microsoft SQL, PostgreSQL, MongoDB, EF Core, Dapper, or raw ADO.NET from the .NET runtime alone.
- Database access MUST remain behind repository, query, unit-of-work, or data-access boundaries approved in `solution.md`.
- Raw SQL MUST be parameterized, reviewed, and encapsulated.
- Transaction boundaries MUST be explicit for multi-write workflows.
- EF Core migrations, SQL migrations, seed scripts, and data repair scripts MUST be deterministic, ordered, repeatable, and environment-aware.
- Query performance, loading strategy, indexes, transaction isolation, and concurrency tokens MUST be addressed when the slice affects persistence behavior.

## 8. Configuration And Dependency Injection

- Configuration MUST be centrally loaded, environment-aware, and validated at startup through options validation or an approved equivalent.
- Secrets MUST come from approved secret-management mechanisms and must not be committed.
- Dependency injection MUST be used consistently for application services, repositories, clients, loggers, options, clocks, and external dependencies.
- Service lifetimes MUST be explicit and appropriate: singleton, scoped, and transient misuse must be avoided.
- Runtime startup must fail fast on missing required configuration.

## 9. Async, Background Work, And Resource Management

- Asynchronous code MUST use `async`/`await` correctly and avoid sync-over-async blocking.
- Cancellation tokens SHOULD be propagated through long-running, I/O, database, queue, and outbound HTTP operations where supported.
- `HttpClient` usage MUST follow approved factory or typed-client patterns.
- Disposable resources, streams, database contexts, clients, subscriptions, and background scopes MUST be disposed deterministically.
- Background jobs and consumers MUST define bounded retry, timeout, duplicate handling, and poison-message behavior.

## 10. API And Integration

- Public APIs MUST use consistent route naming, status codes, pagination, filtering, sorting, versioning, and error envelopes.
- OpenAPI/Swagger generation SHOULD reflect the actual contract when HTTP APIs are public or used for downstream testing.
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

- Authentication and authorization MUST use approved shared platform mechanisms such as ASP.NET Core authentication/authorization policies when applicable.
- Public endpoints, internal APIs, webhooks, and message consumers MUST validate identity, permission, and replay protections appropriate to risk.
- Input, file, shell, template, deserialization, and SQL boundaries MUST use safe APIs and strict validation.
- Sensitive data MUST be classified before storage and redacted from logs.
- Dependency vulnerability scanning and secret scanning MUST be part of the approved security gate for production services.

## 13. Testing Expectations

- Unit tests MUST cover business rules, validators, mappers, policy decisions, pure logic, domain services, and deterministic application services.
- Component/module tests SHOULD cover endpoint adapters, dependency injection wiring, request validation, response shaping, middleware, filters, and framework integration at the appropriate boundary.
- API or contract tests MUST cover request/response schemas, auth behavior, negative cases, error envelopes, and compatibility requirements.
- Repository and migration tests MUST cover persistence behavior, transaction outcomes, concurrency, idempotency, and data evolution when the slice changes those surfaces.
- Background worker tests MUST cover retries, duplicate delivery, dead-letter behavior, cancellation, and replay safety when in scope.
- E2E tests do not close unit or component validation obligations.

Common .NET test tools may include xUnit, NUnit, MSTest, FluentAssertions, Moq, NSubstitute, WebApplicationFactory, Testcontainers, Pact, coverlet, and framework-native test hosts. Tool selection belongs in QA Strategy or project-level tooling decisions.

## 14. Static Analysis, Formatting, And Build

- Formatting and linting MUST be governed by selected project tooling such as `dotnet format`, analyzers, StyleCop, Roslyn analyzers, or enterprise standards.
- Nullable reference type and analyzer warning posture SHOULD be defined in project configuration.
- CI SHOULD run restore, format/analyzer checks, build, unit tests, contract/API tests, security checks, and package validation based on QA Strategy.
- Production deployment packages MUST be reproducible from committed source and locked dependency inputs.

## 15. Naming

- Use `PascalCase` for public types, methods, properties, and namespaces following approved C# conventions.
- Use `camelCase` for local variables and parameters.
- Use clear suffixes where useful: `Controller`, `Endpoint`, `Handler`, `Service`, `Repository`, `Client`, `Adapter`, `Policy`, `Options`, `Validator`, `Worker`, and `Tests`.
- Names SHOULD describe business purpose rather than framework mechanics.
- Namespace and folder layout SHOULD make feature ownership discoverable.

## 16. Evidence Expectations

When .NET is selected, implementation evidence SHOULD record:

- .NET SDK/runtime version and package management posture
- framework or service style selected
- dependency restore/lock status
- format/analyzer/build commands and results
- unit, component/module, API/contract, repository, migration, and worker test commands and results as applicable
- security/dependency scan command and result
- unresolved blockers, waivers, and not-applicable rationale
