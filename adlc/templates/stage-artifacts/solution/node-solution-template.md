---
artifact: Solution Template
template_version: '1.0'
status: 'Reusable'
last_updated: '2026-05-03'
owners:
  architect: ''
---

# Node Solution Template

Use this template to create a project-specific `stages/design/solution/solution.md` for a Node.js application.

Purpose:

- capture architecture decisions that are specific to the application
- define approved patterns that implementation must follow for this project
- separate project architecture from reusable implementation standards in `techstack-guidelines/node-guidelines.md`
- preserve lightweight source traceability for architecture sections materially shaped by approved source artifacts

What belongs here:

- project-specific architecture decisions
- approved platform choices for this app
- approved transport families, runtime roles, persistence strategy, and feature boundaries
- approved integration, deployment, and operational decisions when they are specific to this application

What does not belong here:

- reusable Node coding standards
- generic handler/service/repository/model rules that apply across projects
- feature-prompt authoring rules

Traceability rule:

- when an approved architecture run materially shapes a `stages/design/solution/solution.md` section, add a short `Source trace:` note to that section naming the relevant run and source artifacts
- record the matching decision entry in the solution-stage traceability artifact used by the project

---

## 1. Solution Context

### 1.1 Application Context

Document the application identity and scope.

Include:

- service or application name
- business domain or product area
- runtime role summary such as API, worker, scheduler, webhook processor, or hybrid service
- high-level scope statement

Template:

```md
## 1. Solution Context

### 1.1 Application Context

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- Service or application name: `<service-name>`
- Product or domain context: `<domain>`
- Runtime role summary: `<http-api | worker | scheduler | webhook-processor | hybrid>`
- Scope summary: `<one or two sentences>`
```

### 1.2 Deployment Context

Document where and how the service runs.

Include:

- deployment model
- major runtime environments
- whether the service is single-process, horizontally scaled, event-driven, or mixed

Template:

```md
### 1.2 Deployment Context

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- Deployment model: `<containerized service | serverless | worker fleet | mixed>`
- Runtime environments: `<dev | test | staging | prod>`
- Scaling model: `<single instance | horizontal scale | queue-driven concurrency | mixed>`
```

---

## 2. Delivery & Engineering Architecture

Define the project's delivery shape and implementation boundaries.

### 2.1 Project Structure Standard

Document the approved service structure for this project.

Include:

- root Node app structure
- `app/`, `features/`, `transport/`, `integrations/`, and persistence expectations
- any project-specific folder conventions

Template:

````md
## 2. Delivery & Engineering Architecture

### 2.1 Project Structure Standard

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

```text
src/
  app/
    bootstrap/
    config/
    logging/
    observability/
    auth/
    transport/
    persistence/
    integrations/
    shared/
  features/
  scripts/
test/
```
````

````

### 2.2 Feature Implementation Contract

Document project-specific implementation constraints.

Include:
- who or what defines feature behavior
- where implementers may add code
- what kinds of architectural changes are out of scope by default

Template:

```md
### 2.2 Feature Implementation Contract

Source trace:
- `<solution-architecture run reference and source artifacts when applicable>`

- Feature prompts or approved implementation artifacts MUST describe feature behavior.
- This document MUST define where code belongs and which architectural patterns are approved.
- Implementers MAY create or update files inside the owning feature slice and perform the minimum required transport wiring.
- Implementers MUST NOT introduce new cross-cutting architecture, persistence mechanisms, deployment patterns, or shared platform primitives unless explicitly approved.
````

### 2.3 Runtime Roles

Document the approved runtime roles for this application.

Include:

- API vs worker vs scheduler separation
- whether roles share a codebase or deploy independently
- ownership boundaries between runtime roles

Template:

```md
### 2.3 Runtime Roles

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- Approved runtime roles:
  - `<role-a>`
  - `<role-b>`
- Runtime roles `<do | do not>` share the same deployable artifact.
- Role-specific startup, shutdown, and dependency wiring MUST remain explicit.
```

---

## 3. Shared Platform Architecture

Define service-wide platform boundaries that apply to all features.

### 3.1 Core Platform Boundaries

Include:

- what belongs in app-level platform code
- approved shared infrastructure zones
- cross-cutting service placement

Template:

```md
## 3. Shared Platform Architecture

### 3.1 Core Platform Boundaries

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- App-level platform code MUST contain cross-cutting concerns and shared infrastructure.
- Shared infrastructure such as `<auth | logging | observability | config | persistence | messaging>` MUST live under the approved app-level paths.
```

Optional subsections when needed:

- `3.2 Bootstrap and Dependency Wiring`
- `3.3 Shared Libraries and Internal Packages`
- `3.4 Environment and Configuration Ownership`

---

## 4. Service Runtime Architecture

Define how requests, messages, jobs, and workflows enter and move through the service.

### 4.1 Transport Architecture

Include:

- approved entry-point families such as HTTP, messaging, webhook, CLI, scheduler
- transport ownership boundaries
- whether multiple transports share the same business services

Template:

```md
## 4. Service Runtime Architecture

### 4.1 Transport Architecture

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- Approved transport families:
  - `<http>`
  - `<messaging>`
  - `<scheduler>`
- Transport handlers MUST remain thin and delegate business execution to approved service layers.
- Shared business workflows `<may | may not>` be invoked from multiple transports.
```

### 4.2 Routing and Endpoint Architecture

Include:

- approved top-level route families
- resource families or functional boundaries
- any project-specific endpoint organization rules

Template:

```md
### 4.2 Routing and Endpoint Architecture

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- Routing SHOULD use stable top-level prefixes aligned to approved resource or capability boundaries:
  - `/`
  - `/<area-a>`
  - `/<area-b>`
- Endpoint ownership MUST align to the owning feature slice.
```

### 4.3 Handler, Service, and Repository Boundaries

Include:

- what handlers own
- what service or use-case layers own
- what repositories or data-access adapters own

Template:

```md
### 4.3 Handler, Service, and Repository Boundaries

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- Handlers MUST own transport parsing, validation handoff, and response shaping.
- Services MUST own business workflows, policy enforcement, and transaction orchestration.
- Repositories or adapters MUST own durable storage and low-level integration access.
```

Optional subsections when needed:

- `4.4 Background Job Architecture`
- `4.5 Event Publication and Consumption Model`
- `4.6 Request Context and Correlation Model`

---

## 5. Domain, State, and Workflow Architecture

Define the application's domain ownership, in-memory behavior, and workflow boundaries.

### 5.1 Feature and Capability Boundaries

Include:

- approved business capability slices
- ownership lines between modules or domains
- cross-feature coordination expectations

### 5.2 In-Memory State and Caching Strategy

Include:

- what state may remain process-local
- cache ownership and invalidation strategy
- whether distributed cache is in scope

### 5.3 Long-Running Workflow Model

Include:

- sync vs async workflow decisions
- background job orchestration
- idempotency, replay, or resumability expectations

Template:

```md
## 5. Domain, State, and Workflow Architecture

### 5.1 Feature and Capability Boundaries

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- Feature-specific business logic MUST remain inside the owning feature slice.

### 5.2 In-Memory State and Caching Strategy

- Process-local state MUST NOT become the source of truth for cross-request coordination.
- Caching MUST distinguish between `<in-memory | distributed cache | durable persistence>` ownership.

### 5.3 Long-Running Workflow Model

- Long-running or retry-prone workflows SHOULD move to approved asynchronous execution paths when synchronous deadlines would be unreliable.
```

Optional subsections when needed:

- `5.4 Consistency and Concurrency Model`
- `5.5 Draft, Replay, or Recovery Strategy`

---

## 6. Data & Integration Architecture

Define how the service consumes, shapes, validates, persists, and publishes data.

### 6.1 Persistence Model

Include:

- approved databases, caches, blob stores, or other durable stores
- source-of-truth rules
- ownership of schema and migration strategy

### 6.2 Domain, DTO, and Event Mapping

Include:

- where mapping occurs
- whether normalization or translation layers are required
- response shaping rules when they are app-specific

### 6.3 Validation Boundaries

Include:

- where inbound external data is validated
- where business-rule validation occurs
- whether payload shaping or canonicalization is required before service use

### 6.4 External System Adapters

Include:

- approved integration clients
- external dependency ownership
- timeout, retry, and failure policy decisions that are app-specific

Template:

```md
## 6. Data & Integration Architecture

### 6.1 Persistence Model

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- Durable data MUST be stored in approved persistence technologies only.
- Source-of-truth ownership MUST be explicit for each major record family.

### 6.2 Domain, DTO, and Event Mapping

- External, persisted, and published records MUST be normalized at approved mapping boundaries before deeper workflow use.

### 6.3 Validation Boundaries

- Transport-level input validation and service-level business validation MUST remain distinct.

### 6.4 External System Adapters

- Outbound integrations MUST go through approved clients or adapters rather than feature-local raw SDK usage.
```

Optional subsections when needed:

- `6.5 Eventing / Messaging Model`
- `6.6 Import / Export Model`
- `6.7 Search, Reporting, and Query Model`

---

## 7. Resilience & Observability Architecture

Define the service's operational behavior under failure, degraded dependency conditions, replay, or partial outage.

### 7.1 Error Handling Architecture

Include:

- canonical application error behavior
- translation of low-level errors to application-level outcomes
- retryable vs non-retryable failure categories when app-specific

### 7.2 Timeout, Retry, and Circuit Strategy

Include:

- outbound timeout strategy
- retry ownership and limits
- circuit breaker or bulkhead decisions when applicable

### 7.3 Logging, Metrics, and Tracing

Include:

- approved observability stack
- correlation and trace propagation model
- required runtime signals that are specific to this service

### 7.4 Health, Readiness, and Recovery

Include:

- liveness vs readiness model
- startup dependency behavior
- rollback, replay, or operator recovery expectations

Template:

```md
## 7. Resilience & Observability Architecture

### 7.1 Error Handling Architecture

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- Low-level dependency and persistence failures MUST be translated into approved application error contracts.

### 7.2 Timeout, Retry, and Circuit Strategy

- Timeouts, retries, and failure isolation MUST be explicit for critical dependencies and workflows.

### 7.3 Logging, Metrics, and Tracing

- The service MUST use the approved shared observability stack and correlation model.

### 7.4 Health, Readiness, and Recovery

- Readiness and startup behavior MUST fail safely when critical dependencies are unavailable.
```

Optional subsections when needed:

- `7.5 Dead-Letter and Replay Operations`
- `7.6 Degraded Mode Behavior`

---

## 8. Delivery, Deployment, and Operations Architecture

Define the project's build, release, and runtime-operating decisions.

### 8.1 Build and Artifact Model

Include:

- approved build outputs
- artifact reproducibility rules
- whether the app produces one or many deployable units

### 8.2 Deployment and Rollout Strategy

Include:

- deployment model
- compatibility sequencing for contracts and migrations
- rollback or roll-forward expectations

### 8.3 Environment and Secret Strategy

Include:

- environment promotion path
- configuration ownership
- secret delivery and rotation approach

Template:

```md
## 8. Delivery, Deployment, and Operations Architecture

### 8.1 Build and Artifact Model

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- The service MUST produce approved repeatable build artifacts for deployment.

### 8.2 Deployment and Rollout Strategy

- Rollout sequencing MUST preserve compatibility across supported service, consumer, and schema versions.

### 8.3 Environment and Secret Strategy

- Configuration and secrets MUST be delivered through approved environment and secret-management paths.
```

Optional subsections when needed:

- `8.4 Worker Scaling and Queue Operations`
- `8.5 Scheduled Task Operations`
- `8.6 Runbooks and Operator Handoffs`

---

## Optional Sections

Add these only when the application needs them:

- `9. Authentication & Authorization Architecture`
- `10. Security Architecture`
- `11. Reporting / Analytics Architecture`
- `12. Internationalization / Localization`
- `13. Multi-Tenant Architecture`
- `14. Performance Architecture`
- `15. Testing Strategy`
- `16. Monorepo / Shared Package Architecture`

These sections should be included when they represent real project architecture decisions, not generic best practices.

---

## Authoring Notes

Use this template with the following split of responsibility:

- `stages/design/solution/solution.md`
  - project-specific architecture and approved patterns
  - lightweight source trace notes on materially affected sections
- `stages/design/solution/agent-run-record/<run-timestamp>/node-solution-architect-worklog.md`
  - lightweight per-run architecture working log
- `stages/design/solution/agent-run-record/<run-timestamp>/node-solution-architect-traceability.md`
  - append-only requirements-to-solution and decision history for architecture runs
- `stages/design/solution/agent-run-record/<run-timestamp>/node-solution-architect-handoff.md`
  - curated end-of-run architecture summary for downstream agents
- `techstack-guidelines/node-guidelines.md`
  - reusable implementation standards
- project or repo prompt-authoring guidance
  - how to author implementation-ready backend prompts when prompt-driven delivery is used

If a rule is true for nearly every Node project, it probably belongs in `techstack-guidelines/node-guidelines.md`.
If a rule is true for this app because of its domain, runtime role, persistence model, transport mix, or deployment constraints, it belongs in `stages/design/solution/solution.md`.
