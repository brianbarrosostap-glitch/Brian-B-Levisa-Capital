---
artifact: Solution Template
template_version: '1.0'
status: 'Reusable'
last_updated: '2026-05-01'
owners:
  architect: ''
---

# Angular Solution Template

Use this template to create a project-specific `stages/design/solution/solution.md` for an Angular application.

Purpose:

- capture architecture decisions that are specific to the application
- define approved patterns that implementation must follow for this project
- separate project architecture from reusable implementation standards in `techstack-guidelines/angular-guidelines.md`
- preserve lightweight source traceability for architecture sections materially shaped by approved source artifacts

What belongs here:

- project-specific architecture decisions
- approved platform choices for this app
- approved route families, shell behavior, persistence strategy, and feature boundaries
- imported design-system decisions when they are specific to this application

What does not belong here:

- reusable Angular coding standards
- generic page/component/service/state/model rules that apply across projects
- feature-prompt authoring rules

Traceability rule:

- when an approved architecture run materially shapes a `stages/design/solution/solution.md` section, add a short `Source trace:` note to that section naming the relevant run and source artifacts
- record the matching decision entry in `stages/design/solution/agent-run-record/<run-timestamp>/angular-solution-architect-traceability.md`

---

## 1. Solution Context

### 1.1 Application Context

Document the application identity and scope.

Include:

- Angular project name
- app display name / HTML title
- business domain or product area
- high-level scope statement

Template:

```md
## 1. Solution Context

### 1.1 Application Context

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- Angular project name: `<project-name>`
- App display name / HTML title: `<display-name>`
- Product or domain context: `<domain>`
- Scope summary: `<one or two sentences>`
```

---

## 2. Delivery & Engineering Architecture

Define the project’s delivery shape and feature implementation boundaries.

### 2.1 Project Structure Standard

Document the approved app structure for this project.

Include:

- root Angular app structure
- `core/`, `shared/`, and `features/` expectations
- any project-specific folder conventions

Template:

````md
## 2. Delivery & Engineering Architecture

### 2.1 Project Structure Standard

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

```text
src/app/
  app.component.*
  app.routes.ts
  app.config.ts
  core/
  shared/
  features/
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

- Feature prompts MUST describe feature behavior.
- This document MUST define where code belongs and which architectural patterns are approved.
- Implementers MAY create or update files inside the owning feature slice and perform the minimum required route wiring.
- Implementers MUST NOT introduce new cross-cutting architecture, storage mechanisms, or design-system primitives unless explicitly approved.
````

---

## 3. Shared Platform Architecture

Define app-wide platform boundaries that apply to all features.

### 3.1 Core Platform Boundaries

Include:

- what belongs in `core/`
- approved shared infrastructure zones
- cross-cutting service placement

Template:

```md
## 3. Shared Platform Architecture

### 3.1 Core Platform Boundaries

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- `core/` MUST contain cross-cutting platform concerns and shared infrastructure.
- Shared infrastructure such as `<storage|auth|logging|config>` MUST live under the approved core paths.
```

Optional subsections when needed:

- `3.2 Shared UI Platform`
- `3.3 Cross-Cutting Infrastructure`
- `3.4 Application Bootstrap Constraints`

---

## 4. UI / Experience Architecture

Define the project’s routed experience, shell, and design-system decisions.

### 4.1 Routing Architecture

Include:

- approved top-level route families
- module or domain route ownership
- route structures that are project-specific

Template:

```md
## 4. UI / Experience Architecture

### 4.1 Routing Architecture

- Routing SHOULD use stable top-level prefixes aligned to the approved navigation structure:
  - `/<area-a>`
  - `/<area-b>`
  - `/<area-c>`
```

### 4.2 Layout Architecture

Include:

- shell model
- where routed content renders
- cross-cutting overlays, dialogs, and support UI
- any project-specific responsive composition rules

Template:

```md
### 4.2 Layout Architecture

Source trace:

- `<design artifact or run reference when applicable>`

- The application MUST use a single shared application shell.
- The shell MUST be composed once at the app-root level and host all routed feature content.
- Feature pages MUST render inside the shared routed content region.
- Feature pages MUST NOT create competing application shells.
```

Optional subsection:

- `4.2.1 Canonical Shell Composition`

Use this when the app has a specific shell contract, imported shell reference, or branded header/footer composition that must be preserved.

### 4.3 Design System Integration

Include:

- primary styling system
- token ownership
- icon strategy
- shared primitive policy
- any app-specific visual system decisions

Template:

```md
### 4.3 Design System Integration

Source trace:

- `<design artifact or run reference when applicable>`

- The application MUST use a shared design-system approach.
- `<Tailwind CSS | another system>` MUST be the primary styling system.
- Shared tokens MUST be centralized in approved theme configuration files.
- Icons MUST follow the approved application icon strategy.
```

Optional subsections when needed:

- `4.3.1 Canonical Design Import Structure`
- `4.3.2 Import Mapping Rules`

Use these when importing design-system guidance from external tools, brand artifacts, or reference HTML/CSS sources.

When imported design guidance materially shapes the solution, record:

- a lightweight source trace note in the relevant `stages/design/solution/solution.md` section
- a matching run or decision entry in the UI-design traceability artifact used by the project

Imported design authority should identify:

- binding downstream design artifacts
- authority level of each artifact or region
- downstream stages that must preserve the obligation
- approved deviations or exceptions by name

---

## 5. State Management Architecture

Define the project’s approved state layers and persistence relationship.

### 5.1 Local UI State

Include:

- default local interaction state model
- route-entry hydration behavior if applicable

### 5.2 Feature State

Include:

- where feature state lives
- what features own directly
- any app-specific workflow or draft-state expectations

### 5.3 Shared Application State

Include:

- what is allowed in shared state
- what must not enter shared state

### 5.4 Caching Strategy

Include:

- in-memory vs durable caching model
- app-specific cache ownership and invalidation expectations

Template:

```md
## 5. State Management Architecture

### 5.1 Local UI State

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- Local ephemeral state SHOULD remain inside the owning component or feature state layer unless broader sharing is required.

### 5.2 Feature State

- Feature-level state MUST belong inside the owning feature slice.

### 5.3 Shared Application State

- Shared application state MUST be reserved for cross-feature concerns.

### 5.4 Caching Strategy

- Client-side caching MUST distinguish between transient in-memory state and durable local persistence.
```

Optional subsections when needed:

- `5.5 Draft Recovery Strategy`
- `5.6 Cross-Tab State Behavior`

---

## 6. Data & Integration Architecture

Define how the app consumes, shapes, validates, and navigates data.

### 6.1 API Consumption Model

Include:

- service/repository consumption model
- whether the app uses HTTP, local persistence, mocks, or hybrid sources

### 6.2 DTO-to-ViewModel Mapping

Include:

- where mapping occurs
- whether normalization or translation layers are required

### 6.3 Data Validation Boundaries

Include:

- where external or persisted data is validated
- whether payload shaping or normalization is required before UI use

### 6.4 Search & Filter Model

Include:

- URL-driven vs non-URL-driven state decisions
- bookmarkability rules
- handling for large or non-shareable artifacts

Template:

```md
## 6. Data & Integration Architecture

### 6.1 API Consumption Model

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- Components MUST NOT couple directly to transport or persistence implementations.
- Data access MUST go through dedicated feature services or repositories.

### 6.2 DTO-to-ViewModel Mapping

- External and persisted records MUST be normalized into UI-facing models before template binding.

### 6.3 Data Validation Boundaries

- Loaded data MUST be validated and normalized before use in UI state.

### 6.4 Search & Filter Model

- Navigational or bookmarkable state SHOULD remain URL-driven.
```

Optional subsections when needed:

- `6.5 Eventing / Messaging Model`
- `6.6 Import / Export Model`
- `6.7 External System Adapters`

---

## 7. Resilience & Observability Architecture

Define the app’s operational behavior under failure, reload, offline, or degraded conditions.

### 7.1 Offline / Degraded Experience

Include:

- whether the app supports offline or durable reload behavior
- approved durable store if applicable
- recovery capabilities such as reseeding, draft restore, or resumable context

Template:

```md
## 7. Resilience & Observability Architecture

### 7.1 Offline / Degraded Experience

Source trace:

- `<solution-architecture run reference and source artifacts when applicable>`

- The application `<does | does not>` support durable client-side recovery across reloads.
- `<IndexedDB | other store>` is the approved durable browser store for this application, if applicable.
- First-run initialization and later rehydration MUST fail safely.
```

Optional subsections when needed:

- `7.2 Error Handling Architecture`
- `7.3 Retry & Timeout Strategy`
- `7.4 Telemetry / Logging Strategy`
- `7.5 Background Sync or Queueing`

---

## Optional Sections

Add these only when the application needs them:

- `8. Authentication & Authorization Architecture`
- `9. Security Architecture`
- `10. Internationalization / Localization`
- `11. SSR / Hydration Strategy`
- `12. Performance Architecture`
- `13. Testing Strategy`
- `14. Microfrontend / Module Federation Architecture`

These sections should be included when they represent real project architecture decisions, not generic best practices.

---

## Authoring Notes

Use this template with the following split of responsibility:

- `stages/design/solution/solution.md`
  - project-specific architecture and approved patterns
  - lightweight source trace notes on materially affected sections
- `stages/design/solution/agent-run-record/<run-timestamp>/angular-solution-architect-worklog.md`
  - lightweight per-run architecture working log
- `stages/design/solution/agent-run-record/<run-timestamp>/angular-solution-architect-traceability.md`
  - append-only requirements-to-solution and decision history for architecture runs
- `stages/design/solution/agent-run-record/<run-timestamp>/angular-solution-architect-handoff.md`
  - curated end-of-run architecture summary for downstream agents
- `stages/design/ui-design/agent-run-record/<run-timestamp>/frontend-ui-designer-traceability.md` or project equivalent
  - append-only design-to-solution decision history when UI design sources are translated into architecture
- `techstack-guidelines/angular-guidelines.md`
  - reusable implementation standards
- `agent-guidelines/feature-prompt-guidelines.md`
  - how to author implementation-ready feature prompts

If a rule is true for nearly every Angular project, it probably belongs in `techstack-guidelines/angular-guidelines.md`.
If a rule is true for this app because of its domain, shell, storage choice, route families, or design import, it belongs in `stages/design/solution/solution.md`.
