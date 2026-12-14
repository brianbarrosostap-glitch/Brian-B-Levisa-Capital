# QA Tooling Stack Matrix

## Purpose

Use this matrix to recommend and confirm project-local QA tooling without bias toward any one backend/runtime or datastore stack.

This is guidance, not automatic approval. The QA Strategy must still obtain user confirmation for required validation capabilities and selected tools/tool families.

## Capability Independence

- `unit-validation`, `component-validation`, `api-contract-validation`, `browser-e2e-validation`, `visual-parity-validation`, `accessibility-validation`, `security-validation`, `test-data-management`, `data-quality-validation`, and `performance-validation` are independent obligations.
- Evidence from one capability must not close another capability unless the capability is explicitly marked `not-applicable`, `waived`, `blocked`, or `pending` with rationale.
- Browser E2E evidence does not close unit, component, API, data, security, or performance obligations.

## Stack-Aware Candidate Matrix

| Stack / Surface | Unit Validation Candidates | Component / Module Candidates | API / Contract Candidates | Data / Migration Candidates | Security / Quality Candidates | Performance Candidates |
|---|---|---|---|---|---|---|
| Angular frontend | Angular TestBed, Jasmine/Karma, Jest, Vitest where approved | Angular TestBed, Testing Library, Storybook, Cypress Component | N/A unless frontend owns API client contracts | Fixture builders, mock data factories | ESLint, TypeScript, dependency scanning, axe where UI is rendered | Lighthouse, browser performance smoke, bundle analysis |
| React frontend | Jest, Vitest, React Testing Library | React Testing Library, Storybook, Cypress Component, Playwright Component where approved | N/A unless frontend owns API client contracts | Fixture builders, mock data factories | ESLint, TypeScript, dependency scanning, axe where UI is rendered | Lighthouse, browser performance smoke, bundle analysis |
| Node / TypeScript backend | Vitest, Jest, Node test runner | Fastify inject, Express/Supertest harness, module tests | Supertest, Pact, OpenAPI/schema validation | Repository tests, migration dry runs, seed/reset scripts | ESLint, npm audit, Semgrep, gitleaks, CodeQL where approved | autocannon, k6, Artillery, query/load smoke |
| Python backend | pytest, unittest | framework-native app clients, FastAPI TestClient, Django test client, Flask test client | requests/httpx clients, Pact, OpenAPI/schema validation | repository tests, Alembic/Django migration checks, seed/reset scripts | Ruff, mypy/pyright, pip-audit, Bandit, Semgrep, gitleaks | Locust, k6, pytest-benchmark, query/load smoke |
| .NET backend | xUnit, NUnit, MSTest | WebApplicationFactory, TestServer, hosted service/module tests | ASP.NET Core integration tests, Pact, OpenAPI/schema validation | EF Core migration checks, Dapper/ADO.NET repository tests, seed/reset scripts | dotnet format/analyzers, Roslyn analyzers, Snyk/Dependabot/audit tooling, Semgrep, gitleaks | k6, NBomber, BenchmarkDotNet, query/load smoke |
| Java backend | JUnit, TestNG | Spring Boot Test, Quarkus/Micronaut/Jakarta test harnesses | RestAssured, MockMvc, WebTestClient, Pact, OpenAPI/schema validation | Flyway/Liquibase migration checks, repository tests, Testcontainers | Maven/Gradle static checks, Checkstyle, SpotBugs, PMD, OWASP Dependency-Check, Semgrep, gitleaks | JMeter, Gatling, k6, JMH, query/load smoke |
| MongoDB datastore | mapper/repository unit tests | repository/module tests | API tests only when API owns the data contract | MongoDB integration tests, Testcontainers, seed/reset scripts, aggregation checks | dependency/secrets scanning, least-privilege review | query plan checks, index checks, volume smoke |
| PostgreSQL datastore | mapper/query-builder unit tests | repository/module tests | API tests only when API owns the data contract | migration dry runs, Testcontainers, pgTAP, SQL linting, seed/reconciliation scripts | dependency/secrets scanning, least-privilege review, SQL injection review | query plan checks, index checks, k6/JMeter/Gatling workload checks |
| Microsoft SQL datastore | mapper/query-builder unit tests | repository/module tests | API tests only when API owns the data contract | migration dry runs, SQL Server containers, tSQLt, SQL linting, seed/reconciliation scripts | dependency/secrets scanning, least-privilege review, SQL injection review | query plan checks, index checks, wait/deadlock checks, k6/JMeter/Gatling workload checks |

## Browser And Visual Capabilities

| Capability | Candidate Tools / Families | Selection Notes |
|---|---|---|
| `browser-e2e-validation` | Playwright, Cypress, Selenium, WebdriverIO, manual route smoke | Select based on browser matrix, CI support, trace/screenshot evidence needs, app authentication model, and enterprise standards. |
| `visual-parity-validation` | Playwright screenshots, Storybook, visual diff service, manual design review | Screen mock parity requires UI contract trace; screenshots alone are insufficient unless the evidence maps to mocks, shell, tokens, layout, components, and approved deviations. |
| `accessibility-validation` | axe, Playwright Axe, Cypress Axe, Lighthouse, manual WCAG checklist | Automated tools supplement but do not replace keyboard, focus, semantic, and role/state review when required. |

## Selection Rules

- Recommend tools from the selected stack first, but do not treat observed dependencies as approved selections without user confirmation.
- If the selected stack is unresolved, recommend tool families and record `selection-pending` with the decision owner and downstream impact.
- If multiple stacks are selected, record one tool selection per affected runtime/surface where needed.
- If a capability is required, the QA Strategy must define evidence expectations even when tool selection is pending.
- If a capability is not applicable, keep the row and explain why.
