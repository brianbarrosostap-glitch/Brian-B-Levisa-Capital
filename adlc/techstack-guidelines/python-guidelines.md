---
artifact: Guidelines
ssot_version: '1.0'
iteration: 'ITER-000'
status: 'Starter'
last_updated: '2026-09-29'
owners:
  architect: 'python-solution-architect'
links:
  tech_stack_decision_contract: '../shared/adlc-tech-stack-decision-contract.md'
---

# Python Guidelines (Reusable Backend Standard)

## 1. Purpose

Stable, enforceable standards for Python backend services when `backend-python` is selected or materially considered in ADLC 2.1.0.

These guidelines extend `engineering-guidelines/core-engineering-guidelines.md` and the approved project `solution.md`. They do not make Python the default backend stack.

## 2. Activation

Use these guidelines only when:

- `02.02 Architecture Decisioning` selects or materially considers `backend-python`
- `02.05 Solution Design` records Python as the approved or recommended backend runtime
- a remediation, change, or slice refresh explicitly introduces Python backend scope

Do not apply these guidelines to Node, .NET, Java, or non-Python services unless an approved architecture decision says the service boundary is Python.

## 3. Service Structure

Python backend projects MUST adopt one canonical structure per service or repository. The default structure SHOULD follow this shape unless `solution.md` defines an approved variant:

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
tests/
  unit/
  integration/
  contract/
  e2e/
```

Project-specific framework choices such as FastAPI, Django, Flask, worker-only services, or CLI services MUST be selected in architecture artifacts rather than inferred from these guidelines.

## 4. Layering

- Transport handlers MUST own request parsing, response shaping, status mapping, and boundary validation.
- Services or use cases MUST own workflow orchestration, business rules, policy enforcement, transaction coordination, and operation outcomes.
- Repositories or data-access adapters MUST own persistence access and hide ORM, SQL, driver, cache, and filesystem details from services.
- Integration clients or adapters MUST own outbound API, SDK, message, file, and external dependency behavior.
- Feature modules MUST not create competing process bootstrap paths for the same runtime role.

## 5. Framework Posture

When FastAPI is selected:

- route functions SHOULD remain thin transport adapters
- Pydantic models SHOULD define request/response contracts and structural validation
- dependency injection SHOULD be used for request context, auth context, and service dependencies without hiding business rules in framework dependencies

When Django is selected:

- views, serializers, forms, models, and service modules MUST have clear responsibility boundaries
- business workflows SHOULD live outside views and serializers when they become multi-step or policy-heavy
- migrations MUST remain deterministic and reviewed as release artifacts

When Flask is selected:

- blueprints SHOULD group route families
- application factory and extension wiring MUST remain centralized
- validation, auth, configuration, logging, and error handling MUST not be recreated ad hoc per route

## 6. Contracts, Models, And Validation

- Use typed Python contracts for DTOs, commands, queries, persisted entities, operation results, events, and error models.
- Prefer Pydantic, dataclasses, TypedDict, Protocols, or project-approved equivalents for boundary clarity.
- Structural validation MUST be separate from business-rule validation.
- Services MUST define success, warning, validation-failure, authorization-failure, conflict, not-found, dependency-failure, and internal-error outcomes explicitly.
- Serialization rules for dates, decimals, enums, nullable values, identifiers, and binary payloads MUST be centralized and test-covered.

## 7. Persistence

- Persistence technology is selected separately from Python. Do not infer PostgreSQL, Microsoft SQL, MongoDB, SQLAlchemy, Django ORM, or a raw driver from the Python runtime alone.
- Database access MUST remain behind repository or data-access boundaries.
- ORM models, SQL statements, query builders, and driver calls MUST not leak into transport handlers.
- SQL MUST be parameterized and reviewed when raw SQL is used.
- Transactions MUST be explicit for multi-write workflows.
- Migrations, seed scripts, and data repair scripts MUST be deterministic, repeatable, and environment-aware.

## 8. Configuration And Dependencies

- Runtime configuration MUST be environment-driven, centrally loaded, and validated at startup.
- Secrets MUST come from approved secret-management mechanisms and must not be committed.
- Dependencies MUST be locked through an approved mechanism such as `requirements.txt` with hashes, `pip-tools`, Poetry, PDM, uv, or an enterprise standard selected in `solution.md`.
- Dependency groups for runtime, development, testing, linting, security, and migration tooling SHOULD be explicit.
- Import-time side effects MUST be avoided for configuration, network connections, database sessions, job startup, and external calls.

## 9. Async, Background Work, And Resource Management

- Async Python MUST use one clear concurrency model per runtime boundary.
- Blocking I/O MUST not run in an event loop without an approved offload strategy.
- Background jobs, schedulers, consumers, and long-running tasks MUST define idempotency, retry, timeout, cancellation, and dead-letter or failure disposition.
- Database sessions, HTTP clients, file handles, subscriptions, and workers MUST be opened and closed deterministically.
- Connection pools MUST have bounded size, timeout, and exhaustion behavior.

## 10. API And Integration

- Public HTTP APIs MUST use consistent route naming, status codes, pagination, filtering, sorting, versioning, and error envelopes.
- External API clients MUST centralize authentication, timeouts, retries, circuit-breaking, response normalization, and safe logging.
- Message, webhook, and event consumers MUST validate authenticity, schema, delivery metadata, idempotency keys, and replay behavior where relevant.
- Contract compatibility MUST be tested for API, event, file, and integration boundaries that have external consumers.

## 11. Observability And Operations

- Services MUST use a shared logging abstraction instead of direct `print` calls in application code.
- Logs SHOULD include correlation id, request id, feature, operation, severity, runtime role, and dependency context when available.
- Health checks MUST distinguish liveness and readiness when dependency startup or degraded mode matters.
- Metrics SHOULD cover request volume, latency, errors, saturation, queue depth, job throughput, retry exhaustion, and dependency health for critical workflows.
- Tracing SHOULD propagate correlation or trace identifiers across inbound and outbound calls where the selected tooling supports it.

## 12. Security

- Authentication and authorization MUST use approved shared platform mechanisms.
- Public endpoints, internal APIs, webhooks, and message consumers MUST validate identity, permission, and replay protections appropriate to risk.
- Input, file, shell, template, deserialization, and SQL boundaries MUST use safe APIs and strict validation.
- Sensitive data MUST be classified before storage and redacted from logs.
- Dependency vulnerability scanning and secret scanning MUST be part of the approved security gate for production services.

## 13. Testing Expectations

- Unit tests MUST cover business rules, validators, mappers, policy decisions, pure logic, and deterministic services.
- Component or module tests SHOULD cover route adapters, dependency wiring, request validation, response shaping, and framework integration at the appropriate boundary.
- API or contract tests MUST cover request/response schemas, auth behavior, negative cases, error envelopes, and compatibility requirements.
- Repository and migration tests MUST cover persistence behavior, transaction outcomes, idempotency, and data evolution when the slice changes those surfaces.
- Background worker tests MUST cover retries, duplicate delivery, dead-letter behavior, cancellation, and replay safety when in scope.
- E2E tests do not close unit or component validation obligations.

Common Python test tools may include pytest, unittest, tox, nox, coverage.py, pytest-cov, requests/httpx test clients, framework-native clients, Pact, and contract fixtures. Tool selection belongs in QA Strategy or project-level tooling decisions.

## 14. Static Analysis, Formatting, And Build

- Formatting and linting MUST be governed by selected project tooling such as Ruff, Black, isort, Flake8, or enterprise standards.
- Type checking SHOULD be used for production Python services through mypy, pyright, pyre, or an approved equivalent when feasible.
- CI SHOULD run formatting, linting, type checking, unit tests, contract/API tests, security checks, and build/package validation based on QA Strategy.
- Production deployment packages MUST be reproducible from committed source and locked dependency inputs.

## 15. Naming

- Use `snake_case` for Python files, modules, functions, variables, and test names.
- Use `PascalCase` for classes and typed models.
- Use `UPPER_SNAKE_CASE` for constants.
- Use clear suffixes where useful: `_service.py`, `_repository.py`, `_model.py`, `_schema.py`, `_client.py`, `_adapter.py`, `_policy.py`, `_job.py`, `_handler.py`, and `_test.py`.
- Names SHOULD describe business purpose rather than framework mechanics.

## 16. Evidence Expectations

When Python is selected, implementation evidence SHOULD record:

- Python runtime version and dependency manager
- framework or service style selected
- package/dependency lock status
- lint/format/type-check commands and results
- unit, component/module, API/contract, repository, migration, and worker test commands and results as applicable
- security/dependency scan command and result
- unresolved blockers, waivers, and not-applicable rationale
