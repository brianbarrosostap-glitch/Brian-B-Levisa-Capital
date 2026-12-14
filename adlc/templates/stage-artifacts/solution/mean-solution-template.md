---
artifact: Solution Template
template_version: '1.0'
status: 'Reusable'
last_updated: '2026-05-08'
owners:
  architect: 'mean-mern-solution-architect'
---

# MEAN Solution Template

Use this template to create a project-specific `stages/design/solution/solution.md` for a full-stack MEAN engagement.

Purpose:

- translate `stages/design/architecture-hld/high-level-design.md` into the main implementation-governing architecture contract
- converge frontend, backend, integration, MongoDB, security, runtime, and quality decisions into one project-specific source of truth
- preserve lightweight traceability back to approved requirements, flows, design inputs, and specialist handoffs
- give planners, prompt authors, and implementers enough architectural structure that they do not invent foundational decisions locally

What belongs here:

- project-specific implementation architecture decisions
- approved workspace topology, route families, API families, feature boundaries, persistence boundaries, and integration boundaries
- shared UI architecture adopted from approved UI-design artifacts
- quality-critical operational, security, and resilience posture specific to the project
- open decisions, risks, and constraints that downstream stages must honor

What does not belong here:

- reusable Angular, Node, or MongoDB coding standards that belong in `techstack-guidelines/`
- feature-local request and response detail that belongs in slice low-level design
- prompt-authoring instructions
- implementation evidence

Traceability rule:

- when an approved run or source artifact materially shapes a section, add a short `Source trace:` note to that section
- record the matching decision in the applicable solution-stage traceability artifact

Recommended source inputs before authoring:

- `stages/00-project-intake/` when checking provenance, approved promotion, or unresolved source gaps
- `stages/design/architecture-hld/high-level-design.md`
- approved requirements under `stages/plan/requirements/`
- approved flows under `stages/design/flow/`
- approved UI design outputs under `stages/design/ui-design/`
- approved screen-mock references under `stages/design/ui-design/screen-mocks/`
- `stages/design/solution/integration-architecture.md`
- `stages/design/solution/mongodb-data-architecture.md`
- `stages/test/qa-strategy.md`
- latest relevant handoff artifacts for the current engagement

Authoring rule:

- if a major decision belongs in HLD, do not silently re-decide it here
- if a decision belongs in `stages/design/solution/solution.md`, do not defer it into planning or prompt authoring unless it is genuinely unresolved and marked `TBD`

Adaptive Decision Closure rule:

- record material solution decisions in the Decision Log section
- consume HLD and specialist architecture decisions as governing inputs unless an approved source explicitly changes them
- resolve solution-level choices from approved sources and guidelines where possible
- leave unresolved decisions only when they are externally blocked, explicitly deferred, selection-pending, or require user confirmation
- every unresolved item must identify owner, resolution trigger, and downstream impact

---

## 1. Solution Context

### 1.1 Application Context

Document the application identity, domain, and high-level scope.

Include:

- workspace name
- app display name
- business or product domain
- high-level scope summary

Template:

```md
## 1. Solution Context

### 1.1 Application Context

Source trace:

- `<solution-stage run reference and source artifacts when applicable>`

- Workspace name: `<workspace-name>`
- App display name / HTML title: `<display-name>`
- Product or domain context: `<domain>`
- Scope summary: `<one or two sentences describing what the application is and is not>`
```

### 1.2 Engagement Shape And Architecture Posture

Document the engagement shape and top-level architecture posture inherited from HLD.

Include:

- engagement shape
- frontend architecture style
- backend architecture style
- persistence posture
- integration posture

Template:

```md
### 1.2 Engagement Shape And Architecture Posture

Source trace:

- `stages/design/architecture-hld/high-level-design.md`

- Engagement shape: `full-stack MEAN`
- Frontend architecture style: `<Angular SPA posture>`
- Backend architecture style: `<Node.js modular monolith | service topology>`
- Persistence posture: `<MongoDB role>`
- Integration posture: `<adapter-based sync | event-driven | mixed>`
```

### 1.3 Decision Log

Record material implementation-governing solution decisions. Do not use this section to reopen HLD decisions unless sources conflict or the HLD is incomplete.

`Status` must use one of: `resolved`, `inferred`, `user-confirmed`, `selection-pending`, `externally-blocked`, `deferred`, `not-applicable`.

Template:

```md
### 1.3 Decision Log

Source trace:

- `<solution-stage run reference and source artifacts when applicable>`

| Decision ID | Decision Area | Decision | Options Considered | Recommendation | Final Decision | Status | Source / Rationale | Owner / Resolution Trigger | Downstream Impact |
|---|---|---|---|---|---|---|---|---|---|
| `SOL-DEC-001` | `<workspace | shell | route | API | service | data access | integration | security | observability | quality | bootstrap | design-system>` | `<decision to make>` | `<options>` | `<recommended option>` | `<final decision or unresolved item>` | `<status>` | `<source paths and rationale>` | `<owner or trigger when unresolved>` | `<affected plans/prompts/slices/tests>` |
```

## 2. Delivery & Engineering Architecture

### 2.1 Workspace Structure Standard

Document the approved multi-package workspace topology for this project.

Include:

- root workspace shape
- `client/`, `server/`, `shared/`, and project artifact workspace ownership
- workspace tooling expectations

Template:

````md
## 2. Delivery & Engineering Architecture

### 2.1 Workspace Structure Standard

Source trace:

- `<solution-stage run reference and source artifacts when applicable>`

```text
/
  client/
    src/
      app/
        core/
        shared/
        features/
    public/
  server/
    src/
      app/
        bootstrap/
        config/
        logging/
        observability/
        auth/
        transport/
          http/
          scheduling/
        persistence/
        integrations/
        shared/
      features/
      scripts/
    test/
  shared/
    contracts/
    schemas/
    types/
    constants/
  platform-storage/
    projects/
      <project-key>/
```
````

- `client/` MUST contain Angular runtime code, frontend assets, and frontend-local tests only.
- `server/` MUST contain Node runtime code, workers, schedulers, integration adapters, and backend-local tests only.
- `shared/` MUST contain cross-stack DTOs, schemas, enums, constants, and runtime-neutral helpers only.
- The project artifact workspace MUST contain generated ADLC stage artifacts, support records, evidence, and project-scoped package sidecars only.
- Root workspace tooling SHOULD use `<npm workspaces | other approved workspace orchestration>`.

````

### 2.2 Feature Implementation Contract

Document how feature work is allowed to extend the codebase.

Include:
- what defines feature behavior
- what implementers may change
- what remains architecture-owned

Template:

```md
### 2.2 Feature Implementation Contract

Source trace:
- `code-studio-adlc-methodology.md`
- `agents.md`

- This document is the implementation-governing architecture contract for the project.
- Feature prompts MUST define slice behavior, acceptance scope, and exact delivery expectations.
- Implementers MAY create or revise code inside the owning feature slice and the minimum cross-stack wiring needed to register that slice.
- Implementers MUST NOT introduce new persistence technologies, direct source-system contracts, alternate shells, or alternate integration paths unless `stages/design/solution/solution.md` is revised first.
- Shared architecture changes such as new top-level route families, new collections, new upstream adapters, or new runtime roles MUST be treated as architecture work.
````

### 2.3 Slice Architecture Visual Map

Use this when the project warrants a companion slice-to-layer map.

Template:

```md
### 2.3 Slice Architecture Visual Map

Source trace:

- `<implementation-plan or feature-blueprint references when applicable>`

- The current slice-to-layer placement and shared-platform interaction map lives in `stages/design/solution/<artifact-name>.md`.
- That map SHOULD be used as the quick visual reference for:
  - where each feature slice sits
  - which runtime or package owns the slice
  - how Angular, Node, shared contracts, and MongoDB interact for the slice families
```

### 2.4 Feature End-To-End Architecture Reference

Use this when the project has multiple feature families or non-trivial cross-stack dependencies.

Template:

```md
### 2.4 Feature End-To-End Architecture Reference

Source trace:

- `<feature-end-to-end blueprint references when applicable>`

- The feature-by-feature frontend-to-shared-to-backend-to-data blueprint lives in `stages/design/solution/<feature-end-to-end-artifact>.md`.
- That document SHOULD be used when teams need:
  - the expected artifact families for a feature across all layers
  - the end-to-end read and write path for a feature
  - the dependencies and blockers that sit between a route family and its data-backed experience
```

---

## 3. Shared Platform Architecture

### 3.1 Core Platform Boundaries

Template:

```md
## 3. Shared Platform Architecture

### 3.1 Core Platform Boundaries

Source trace:

- `<solution-stage run reference and source artifacts when applicable>`

- `client/src/app/core/` MUST own app bootstrap, shell composition, theme bootstrap, route guards, HTTP interceptors, environment-aware configuration, and cross-cutting frontend infrastructure.
- `client/src/app/shared/` MUST own reusable UI primitives, shared presentation helpers, and non-feature-specific frontend utilities.
- `server/src/app/` MUST own process bootstrap, configuration loading, auth infrastructure, shared middleware, logging, observability, persistence bootstrap, and shared integration infrastructure.
- `server/src/features/` MUST own business capability slices and their transports, services, repositories, models, policies, and jobs.
- `shared/` MUST be the canonical home for cross-stack contracts and schemas. Angular runtime code, Node runtime code, and MongoDB driver code MUST NOT live there.
```

### 3.2 Shared Contract Layer

Template:

```md
### 3.2 Shared Contract Layer

Source trace:

- `<integration architecture references when applicable>`

- `shared/contracts/` MUST contain stable consumer-facing DTOs used between frontend and backend.
- `shared/schemas/` MUST contain runtime validation schemas for API requests, API responses, worker commands, and integration mapping boundaries when runtime validation is required.
- `shared/types/` MUST contain reusable domain and contract-level TypeScript types that do not depend on Angular or Node runtime APIs.
- `shared/constants/` MUST contain approved cross-stack constants such as route ids, role ids, query parameter names, sync status enums, and freshness classes.
```

### 3.3 Runtime Roles

Template:

```md
### 3.3 Runtime Roles

Source trace:

- `stages/design/architecture-hld/high-level-design.md`
- `<integration architecture references when applicable>`

The solution defines the following runtime roles:

1. `<Angular web client>`
2. `<Node hub API>`
3. `<Node integration/materialization worker>`
4. `<Node scheduler>`

- The API runtime serves authenticated hub APIs only.
- The worker runtime owns source sync, canonical mapping, read-model refresh, reconciliation, and other asynchronous platform workflows defined by the project.
- The scheduler runtime triggers periodic jobs only and MUST NOT duplicate API or worker business logic.
```

### 3.4 Bootstrap Constraints

Template:

```md
### 3.4 Bootstrap Constraints

Source trace:

- `stages/design/solution/project-bootstrap.md`

- Project bootstrap is `<in scope | not in scope>`.
- Bootstrap status is `<pending | in-progress | complete | blocked | not-in-scope>`.
- Bootstrap MUST follow this document and the project-specific bootstrap procedure in `stages/design/solution/project-bootstrap.md` when bootstrap is in scope.
```

---

## 4. UI / Experience Architecture

### 4.1 Routing Architecture

Document the approved top-level route families backed by requirements and architecture, not just mock labels.

Template:

```md
## 4. UI / Experience Architecture

### 4.1 Routing Architecture

Source trace:

- `<ui-design handoff and requirements references when applicable>`

Routing MUST use stable top-level prefixes aligned to the approved capability set:

- `/<route-family-a>`
- `/<route-family-b>`
- `/<route-family-c>`

Navigation labeling rules for the shared shell:

- The shell MUST use the canonical route-family contract above as the durable routing authority.
- Visual navigation labels MAY follow approved mock language where it improves parity, but mock labels are information-architecture cues, not alternate route contracts.

Angular routing rules for this project:

- Top-level route families MUST be defined in `client/src/app/app.routes.ts`.
- Each major route family MUST own a feature folder under `client/src/app/features/<feature>/`.
- Detail routes such as `/<feature>/:id` MUST use route parameters for resource identity.
- Authorization-sensitive routes MUST use route guards at the route-entry level.
```

### 4.2 Layout Architecture

Template:

```md
### 4.2 Layout Architecture

Source trace:

- `<ui-design handoff and mock references when applicable>`

- The application MUST use a single shared application shell.
- The shell MUST be composed once at the Angular app-root level and host all routed feature content.
- Feature pages MUST render inside the shared routed content region.
- Feature pages MUST NOT create competing application shells, duplicate left navigation, or replace the top utility bar.
- Global overlays such as search overlays, notifications panels, or assistant-launch surfaces MUST be rooted in shared shell infrastructure rather than feature pages.
- The section is incomplete unless it states the shell scroll-ownership model for:
  - routed content
  - left navigation overflow
  - top-bar or overlay interactions when those surfaces can exceed the viewport
- The section is incomplete unless it states whether the shell uses document-level scroll or shell-region scroll for day-one delivery.
```

### 4.2.1 Canonical Shell Composition

Use this when a specific shell visual or structural parity target exists.

Template:

```md
### 4.2.1 Canonical Shell Composition

Source trace:

- `<approved screen-mock references and UI handoff references>`

- The canonical shell MUST preserve the approved app-shell visual parity:
  - `<top utility bar>`
  - `<left navigation rail>`
  - `<routed content canvas>`
- The top utility bar MUST own:
  - `<identity>`
  - `<global search>`
  - `<notifications>`
  - `<profile or utility actions>`
- The left rail MUST own:
  - `<primary navigation>`
  - `<secondary utilities>`
- The routed content canvas MUST preserve:
  - `<content surface behavior>`
  - `<page padding and hierarchy>`
  - `<single-shell layout contract>`
- Visual parity does not require literal reuse of reference HTML dependencies. Angular standards override raw HTML implementation details.
- This section MUST also lock parity-critical shell behavior rather than only naming shell parts:
  - top-bar density posture: `<compact | standard | spacious>`
  - bounded global-search width posture: `<target width or explicit bounded rule>`
  - left-rail overflow ownership: `<internal rail scroll | page scroll>`
  - routed-content overflow ownership: `<internal canvas scroll | document scroll>`
  - sticky-region behavior: `<what stays fixed and what yields when the viewport shrinks>`
- Do not defer these shell-runtime decisions into prompt authoring when the shell is part of shared architecture.
```

### 4.3 Design System Integration

Template:

```md
### 4.3 Design System Integration

Source trace:

- `<design markdown and UI handoff references when applicable>`

- `Tailwind CSS` MUST be the primary frontend styling system unless a different stack is explicitly approved.
- Shared semantic tokens MUST be centralized in the client theme configuration and global styles.
- Shared shell tokens MUST be wired before feature-local visual systems.
- Icons MUST use inline SVG or an approved SVG-based icon wrapper. Icon fonts MUST NOT be used.
- Shared UI primitives such as cards, tables, chips, headers, filter bars, KPI tiles, and status indicators SHOULD live under `client/src/app/shared/ui/`.
- Dark-mode infrastructure MUST exist through shared tokens when theme flexibility is part of the approved architecture, even if only one visual mode is initially approved.
```

### 4.4 Accessibility And Responsive Architecture

Template:

```md
### 4.4 Accessibility And Responsive Architecture

Source trace:

- `<ui-design handoff and standards references when applicable>`

- Shared UI architecture MUST conform to `WCAG 2.2 AA`.
- The shell MUST provide semantic `header`, `nav`, and `main` landmarks.
- Shell, navigation, data tables, search, filters, and assistant entry points MUST all be keyboard navigable.
- Status indicators MUST not rely on color alone; text, icon, or shape reinforcement is required.
- Responsive and parity-critical shell sections MUST name how utility controls behave when horizontal space tightens:
  - which controls shrink first
  - which controls collapse, truncate, or move
  - whether the left rail remains persistent, compresses, or toggles
- Responsive behavior MUST preserve task clarity before density:
  - desktop: `<desktop shell posture>`
  - tablet: `<tablet shell posture>`
  - mobile/narrow view: `<mobile shell posture>`
- If no approved mobile-specific mock exists, mobile behavior MUST preserve the desktop shell mental model rather than invent a second navigation paradigm.
- Allowed `TBD`s MUST be explicit. For example, "mobile interaction pattern TBD because no approved mobile mock exists" is acceptable, but "responsive behavior handled during implementation" is not.
```

---

## 5. Frontend Feature Architecture

### 5.1 Angular Feature Slice Model

Template:

````md
## 5. Frontend Feature Architecture

### 5.1 Angular Feature Slice Model

Source trace:

- `<requirements and Angular standards references when applicable>`

Each route family MUST map to one feature slice:

```text
client/src/app/features/
  <feature-a>/
  <feature-b>/
  <feature-c>/
```
````

Each feature slice SHOULD contain:

```text
features/<feature>/
  pages/
  components/
  state/
  services/
  models/
  routes/
```

- `pages/` MUST own route orchestration and page composition.
- `components/` MUST own reusable presentation and local interaction within the slice.
- `state/` MUST own Angular Signal-based feature state services unless a different state model is explicitly approved.
- `services/` MUST own API-facing feature repositories and workflow orchestration services.
- `models/` MUST own feature-local view models that are not cross-stack contracts.
- `routes/` MAY own feature route definitions if the slice warrants sub-route composition.
- For shell-facing baseline slices, the section or downstream slice-local LLD MUST identify which artifacts own:
  - shell composition
  - left navigation rendering
  - top-bar rendering
  - shell state such as nav expansion, active route highlighting, and utility affordance state
  - placeholder or inert shell controls that are intentionally non-functional in the current slice

````

### 5.2 Frontend Data Access Placement

Template:

```md
### 5.2 Frontend Data Access Placement

Source trace:
- `<Angular standards and integration references when applicable>`

- Components and pages MUST NOT call `HttpClient` directly.
- Feature repositories under `features/<feature>/services/` MUST be the only feature-owned layer that speaks to hub APIs.
- DTO-to-view-model mapping MUST happen in feature services or mappers before template binding.
- The frontend MUST consume hub-owned APIs only. No frontend code may call upstream source systems directly.
````

### 5.2.1 Client-To-Server Transport Boundary

Template:

```md
### 5.2.1 Client-To-Server Transport Boundary

Source trace:

- `<Angular standards and integration references when applicable>`

- Browser-side API calls MUST use stable relative hub paths rather than hard-coded host-specific URLs.
- Local Angular development MUST provide an explicit proxy or equivalent environment-aware transport bridge from the browser origin to the Node API origin.
- The project-standard local development bridge is:
  - browser requests to `/api/*` proxy to the Node API runtime
  - browser requests to `/health/*` proxy to the Node API runtime
- Production deployment MAY use same-origin hosting or an upstream gateway, but the browser contract MUST remain stable at relative hub paths.
```

---

## 6. Backend Service Architecture

### 6.1 Node Runtime And Framework

Template:

```md
## 6. Backend Service Architecture

### 6.1 Node Runtime And Framework

Source trace:

- `stages/design/architecture-hld/high-level-design.md`
- `<node guideline references when applicable>`

- The Node backend MUST use `TypeScript`.
- The HTTP runtime MUST use `<Fastify | approved alternative>`.
- Runtime validation at the transport boundary SHOULD be driven by shared schemas and backend-local schema adapters rather than ad hoc request parsing.
- The backend MUST remain `<modular monolith | approved service topology>` unless the architecture baseline says otherwise.
```

### 6.2 Server Structure Standard

Template:

````md
### 6.2 Server Structure Standard

Source trace:

- `<node guideline references when applicable>`

```text
server/src/
  app/
    bootstrap/
    config/
    logging/
    observability/
    auth/
    transport/
      http/
      scheduling/
    persistence/
    integrations/
    shared/
  features/
    <feature-a>/
    <feature-b>/
  scripts/
```
````

Each backend feature SHOULD contain:

```text
features/<feature>/
  transport/
  services/
  repositories/
  models/
  policies/
  jobs/
```

````

### 6.3 API Placement And Contract Model

Template:

```md
### 6.3 API Placement And Contract Model

Source trace:
- `<integration architecture and QA references when applicable>`

- Consumer-facing APIs MUST be exposed under `/api/v1`.
- Public route families SHOULD mirror the frontend route families where the domain is shared.
- Handlers MUST stay transport-focused and delegate business behavior to services.
- Services MUST own business workflow orchestration, auth-sensitive decisioning, and multi-repository coordination.
- Repositories MUST own MongoDB access and query composition only.
- Shared error responses MUST normalize to a stable envelope with machine-readable `code`, safe `userMessage`, and `correlationId`.
````

### 6.4 Worker And Scheduler Placement

Template:

```md
### 6.4 Worker And Scheduler Placement

Source trace:

- `<integration architecture and MongoDB architecture references when applicable>`

- Source ingestion adapters MUST live under `server/src/app/integrations/<source>/`.
- Reusable orchestration or materialization logic SHOULD live in feature-owned `jobs/` or integration-owned worker services, depending on whether the job is domain-specific or cross-domain.
- Cross-cutting jobs such as source sync, materialization, derivation, reconciliation, and replay MUST be idempotent, watermark-aware, and safe to rerun.
```

---

## 7. State And Data Flow Architecture

### 7.1 Frontend State Model

Template:

```md
## 7. State And Data Flow Architecture

### 7.1 Frontend State Model

Source trace:

- `<Angular standards references when applicable>`

- Angular Signals MUST be the default feature-state mechanism unless a different model is explicitly approved.
- URL state MUST be the canonical home for bookmarkable context such as filters, selected periods, and active resource identity.
- Reactive Forms SHOULD be used for non-trivial user-input flows.
- Shared application state MUST be limited to session, theme preference, entitlement context, and shell-level UI state unless additional shared state is explicitly approved.
```

### 7.2 Request/Response Data Flow

Template:

```md
### 7.2 Request/Response Data Flow

Source trace:

- `<integration and MongoDB references when applicable>`

Primary steady-state data flow:

1. source adapters extract data from upstream systems
2. worker services normalize and map source records into canonical contracts
3. MongoDB projections and derived read models are refreshed
4. backend APIs read MongoDB-backed hub models
5. Angular feature repositories call hub APIs
6. feature state services expose UI-ready view models to pages and components

Required transport verification:

- Cross-stack slices that rely on browser-to-server calls MUST include at least one non-mocked connectivity verification step in local development.
```

### 7.3 Freshness And Degraded-Mode Behavior

Template:

```md
### 7.3 Freshness And Degraded-Mode Behavior

Source trace:

- `<QA and integration references when applicable>`

- Every hub-facing API response for aggregated or imported data MUST expose freshness metadata sufficient for the UI to show stale-state signals.
- The UI MUST display degraded-state messaging when important source-backed data is stale or partially unavailable.
- AI or assistant capabilities MUST refuse or qualify responses when required evidence is stale, missing, or unauthorized.
```

### 7.4 Client-Side Persistence Boundary

Template:

```md
### 7.4 Client-Side Persistence Boundary

Source trace:

- `<Angular standards references when applicable>`

- The application `<does | does not>` support offline-first workflow persistence.
- Durable browser storage is approved only for `<theme preference and other low-risk shell preferences | approved broader scope>`.
- Server state, business-sensitive data, and generated artifacts MUST NOT be cached durably in browser storage by default unless explicitly approved.
```

---

## 8. Data & Persistence Architecture

### 8.1 MongoDB Role And Boundaries

Template:

```md
## 8. Data & Persistence Architecture

### 8.1 MongoDB Role And Boundaries

Source trace:

- `stages/design/solution/mongodb-data-architecture.md`
- `<mongodb handoff references when applicable>`

- MongoDB is the canonical store for `<hub-owned read models, derived intelligence, operational metadata, or other approved project-specific data families>`.
- MongoDB is NOT the enterprise source of truth for `<upstream master systems that remain external>`.
- The server MUST access MongoDB through repositories and materialization services only.
- The frontend MUST never connect to MongoDB directly.
```

### 8.1.a Collection Boundary Contract

Template:

```md
### 8.1.a Collection Boundary Contract

The following collection families are approved at the solution-contract level:

- `<collection-a>`
- `<collection-b>`
- `<collection-c>`

Collection-level expectations:

- `<collection-a>` MUST own `<approved role>`.
- `<collection-b>` MUST remain `<lean | query-oriented | append-only | derived>`.
- Operational collections for replay, auditability, or quarantine MUST be explicit when required by the integration model.
```

### 8.1.b Persistence Scripts And Bootstrap Expectations

Template:

```md
### 8.1.b Persistence Scripts And Bootstrap Expectations

Source trace:

- `stages/design/solution/project-bootstrap.md`

- Bootstrap and later infrastructure work MUST create the approved MongoDB database, validators, and initial indexes as scripted, reproducible artifacts.
- Collection validators, index definitions, and schema-versioned migration or bootstrap scripts MUST live under the server-owned persistence and scripts boundaries.
- Prompt authors and implementers MUST assume that MongoDB schema creation and index creation are governed centrally, not ad hoc inside feature code.
```

### 8.2 Data Access And Mapping Boundaries

Template:

```md
### 8.2 Data Access And Mapping Boundaries

Source trace:

- `<integration and MongoDB references when applicable>`

- Source-specific payloads MUST terminate at adapter and mapping boundaries.
- Canonical integration contracts MUST bridge source adapters to MongoDB projections.
- API response DTOs MUST be shaped from MongoDB-backed domain or read-model data, not from raw source payloads.
- Derived scores and signals MUST carry lineage, freshness, and calculation-version metadata where user trust depends on them.
```

---

## 9. Integration Architecture

### 9.1 Source Adapter Model

Template:

```md
## 9. Integration Architecture

### 9.1 Source Adapter Model

Source trace:

- `stages/design/solution/integration-architecture.md`

Approved upstream source families:

- `<source-a>`
- `<source-b>`
- `<source-c>`

Integration rules:

- Each upstream system MUST have its own adapter boundary.
- Feature code MUST not embed source-specific DTOs or auth logic.
- Adapter outputs MUST map into canonical contracts before any feature or read-model logic consumes them.
- Source replacement or source-version change MUST be isolated to adapter and mapper layers whenever possible.
```

### 9.2 Canonical Contract And Orchestration Model

Template:

```md
### 9.2 Canonical Contract And Orchestration Model

Source trace:

- `stages/design/solution/integration-architecture.md`

The integration stack MUST enforce four layers:

1. source adapter contracts
2. canonical integration contracts
3. MongoDB read-model contracts
4. consumer-facing hub API contracts

Canonical contract families include:

- `<entity-family-a>`
- `<entity-family-b>`
- `<entity-family-c>`
```

### 9.3 Search And Assistant Grounding Boundary

Use this when search, retrieval, or AI grounding are architecturally in scope.

Template:

```md
### 9.3 Search And Assistant Grounding Boundary

Source trace:

- `<integration and MongoDB references when applicable>`

- Search and retrieval MUST use approved, access-filtered hub evidence stores and indexes.
- `<Atlas Search | approved search technology>` is the approved baseline search strategy for the project.
- Vector retrieval remains `<TBD | approved>` and MUST NOT be assumed unless explicitly settled.
- Assistant grounding MUST read only from approved, access-filtered hub evidence stores and read models.
```

---

## 10. Security Architecture

### 10.1 Authentication And Authorization

Template:

```md
## 10. Security Architecture

### 10.1 Authentication And Authorization

Source trace:

- `stages/design/architecture-hld/high-level-design.md`
- `<QA or security references when applicable>`

- `<identity provider>` is the primary user authentication boundary.
- The backend MUST enforce authorization server-side for all protected routes and data families.
- Authorization context MUST propagate into:
  - API query filters
  - MongoDB repository filters
  - search and retrieval filters
  - assistant grounding and response generation when applicable
- Frontend route guards MAY improve UX, but they MUST NOT be the only authorization enforcement point.
```

### 10.2 Secret, Config, And Boundary Protection

Template:

```md
### 10.2 Secret, Config, And Boundary Protection

Source trace:

- `<node guideline references when applicable>`

- Secrets and upstream credentials MUST be sourced from approved secret management and validated configuration.
- Config access MUST be centralized in backend config abstractions, not ad hoc environment reads.
- CORS, request-size limits, rate protection, and input validation MUST be defined in shared backend transport infrastructure.
- Sensitive business data, prompts, or raw source payloads MUST NOT be logged without explicit redaction controls.
```

---

## 11. Observability, Resilience, And Operational Architecture

### 11.1 Logging, Metrics, And Tracing

Template:

```md
## 11. Observability, Resilience, And Operational Architecture

### 11.1 Logging, Metrics, And Tracing

Source trace:

- `<QA and integration references when applicable>`

- The server MUST use a single structured logging abstraction.
- Logs MUST include `correlationId`, runtime role, feature, operation, and severity where applicable.
- Health endpoints or equivalent signals MUST distinguish liveness and readiness.
- Metrics MUST include:
  - API latency and error rate
  - sync success or failure by source
  - freshness age by read-model family
  - reconciliation failures
  - search or assistant grounding completeness when applicable
  - usage and adoption analytics when approved
- Tracing SHOULD propagate correlation identifiers across API handlers, jobs, adapter calls, and persistence operations.
```

### 11.2 Failure Handling Model

Template:

```md
### 11.2 Failure Handling Model

Source trace:

- `<integration and QA references when applicable>`

- Upstream source failures MUST be isolated behind adapters and worker orchestration.
- Retry behavior MUST be explicit, bounded, and limited to transient failures.
- Malformed or unmappable source records MUST go to quarantine rather than poisoning read models.
- The system MUST support serving last-success snapshots where business-safe, with visible stale-state messaging.
- Reconciliation incidents and stale-data conditions MUST be operator-visible.
```

---

## 12. Runtime, Deployment, And Performance Architecture

### 12.1 Deployment Shape

Template:

```md
## 12. Runtime, Deployment, And Performance Architecture

### 12.1 Deployment Shape

Source trace:

- `stages/design/architecture-hld/high-level-design.md`

- Deployment target: `<Azure | approved hosting platform>`
- Runtime roles MUST remain logically separable even if initially deployed within a small number of delivery units.
- Production deployment MUST include an ingress, reverse proxy, or equivalent edge-routing component such as `<nginx | platform ingress>` when that concern is in scope.
- API gateway posture MUST be explicit:
  - `<included | not required at this stage | deferred>`
  - rationale: `<short explanation>`
- The deployment architecture MUST support:
  - independent scaling of API and worker-heavy behavior when needed
  - environment-specific configuration for client, API, worker, and scheduler roles
  - secure connectivity to MongoDB and upstream services
```

### 12.2 Performance And Scale Expectations

Template:

```md
### 12.2 Performance And Scale Expectations

Source trace:

- `<integration and MongoDB references when applicable>`

- Common user-facing views MUST read precomputed or pre-normalized data rather than perform live multi-source fan-out unless the architecture explicitly allows it.
- Search and retrieval-heavy experiences MUST be separated from baseline dashboard or list request paths so retrieval latency does not become the default UI latency.
- The initial solution `<does | does not>` assume sharding or multi-region complexity. Scale-sensitive collection and index decisions SHOULD be revisited only when measured load warrants it.
```

---

## 13. Testing And Verification Architecture

### 13.1 Required Test Layers

Template:

```md
## 13. Testing And Verification Architecture

### 13.1 Required Test Layers

Source trace:

- `stages/test/qa-strategy.md`
- `<standards references when applicable>`

Client-side verification MUST include:

- unit tests for feature state, mapping, and reusable UI logic
- component tests for shared UI primitives and accessibility-sensitive interactions
- route or shell tests for shell ownership, nav behavior, guards, and responsive shell states

Server-side verification MUST include:

- unit tests for business rules, policy logic, mappers, and derived-signal calculations
- integration tests for repositories, MongoDB validators, and materialization behavior
- contract tests for consumer-facing hub APIs and source adapters
- job tests for replay safety, retries, and reconciliation behavior

Cross-cutting verification MUST include:

- authorization tests for scope enforcement
- stale-data and degraded-mode tests
- search or assistant grounding tests when applicable
- accessibility tests for shared shell and key feature flows
```

### 13.2 Quality Gates

Template:

```md
### 13.2 Quality Gates

Source trace:

- `stages/test/qa-strategy.md`

The project verification chain MUST include:

- `format:check`
- `lint`
- `test`
- `build`
- `verify`

Release-blocking architecture checks MUST include evidence for:

- unauthorized access prevention
- materially incorrect business-critical behavior
- stale-data and degraded-mode behavior
- ungrounded or access-violating AI outputs when AI capability is in scope
```

---

## 14. Bootstrap Implications

### 14.1 Current Bootstrap Status

Template:

```md
## 14. Bootstrap Implications

### 14.1 Current Bootstrap Status

Source trace:

- `stages/design/solution/project-bootstrap.md`

- Bootstrap status: `<pending | in-progress | complete | blocked | not-in-scope>`
- Bootstrap blocking guidance: `<blocking | not-blocking>`
- Reason: `<short explanation>`
```

### 14.2 Required Bootstrap Outcomes

Template:

```md
### 14.2 Required Bootstrap Outcomes

- create the root workspace package and scripts
- scaffold `client/`, `server/`, and `shared/`
- establish the Angular shell baseline and route families
- establish the Node API baseline and explicit worker or scheduler entry points
- establish shared contracts and schema consumption
- establish MongoDB connection or bootstrap plus scripted validators and indexes
- establish workspace-level verification commands
```

---

## 15. Open Decisions, Risks, Constraints, And Deferred Items

Template:

```md
## 15. Open Decisions, Risks, Constraints, And Deferred Items

Source trace:

- `stages/design/architecture-hld/high-level-design.md`
- `<specialist handoff references when applicable>`

- `TBD`: `<open decision that still needs architectural resolution>`
- `TBD`: `<approved gap that downstream stages must not invent>`
- `Constraint`: `<non-negotiable platform, policy, or enterprise constraint>`
- `Risk`: `<architecture or operational risk>`
- `Deferred`: `<intentionally postponed option or capability>`
```

### 15.1 Rejected Alternatives

Include this when the project benefits from preserving major non-adopted paths.

Template:

```md
### 15.1 Rejected Alternatives

Source trace:

- `<architecture decision references when applicable>`

- Rejected: `<alternative>`
- Reason: `<why it was not selected>`
```

---

## Authoring Notes

Use this template with the following split of responsibility:

- `stages/design/solution/solution.md`
  - project-specific implementation architecture and approved patterns
  - lightweight `Source trace:` notes on materially influenced sections
- `stages/design/solution/agent-run-record/<run-timestamp>/mean-mern-solution-architect-worklog.md`
  - per-run solution-stage working log
- `stages/design/solution/agent-run-record/<run-timestamp>/mean-mern-solution-architect-traceability.md`
  - append-only requirements-to-solution and decision history for MEAN engagement runs
- `stages/design/solution/agent-run-record/<run-timestamp>/mean-mern-solution-architect-handoff.md`
  - curated end-of-run architecture summary for downstream agents
- `stages/design/solution/integration-architecture.md`
  - project-level integration companion architecture owned by `integration-architect`
- `stages/design/solution/mongodb-data-architecture.md`
  - project-level MongoDB companion architecture owned by `mongodb-data-architect`
- `stages/test/qa-strategy.md`
  - project-level quality architecture owned by `qa-architect`
- `techstack-guidelines/angular-guidelines.md`
  - reusable Angular implementation standards
- `techstack-guidelines/node-guidelines.md`
  - reusable Node implementation standards
- `techstack-guidelines/mongodb-guidelines.md`
  - reusable MongoDB implementation standards

If a rule is true for nearly every Angular, Node, or MongoDB project, it probably belongs in the applicable guideline.
If a rule is true for this engagement because of its domain, shell, route families, runtime roles, persistence model, or integration posture, it belongs in `stages/design/solution/solution.md`.
