---
artifact: Guidelines
ssot_version: '1.0'
iteration: 'ITER-000'
status: 'Starter'
last_updated: '2026-05-04'
owners:
  eng_lead: ''
links:
  solution: '../solution.md'
---

# React Guidelines (Reusable Frontend Standard)

## 1. Purpose

Stable, enforceable standards for React application structure, routing, state, hooks, services, persistence, UX implementation, and frontend fit-and-finish. These guidelines extend `engineering-guidelines/core-engineering-guidelines.md` and intentionally avoid restating stack-agnostic rules already covered there.

---

## 2. Feature Delivery Standards

### 2.1 Core React Guidelines

#### 2.1.1 App

- The app root MUST own shared shell composition, global providers, router bootstrap, configuration wiring, and feature hosting.
- Feature pages MUST render inside the approved app-level shell and MUST NOT create competing application shells.
- App-level configuration, theme bootstrap, error-boundary registration, provider composition, and other cross-cutting startup behavior MUST remain in app-root or app-platform wiring rather than feature pages.
- Global providers MUST be introduced intentionally and MUST NOT become an uncontrolled place to park feature-local state.

#### 2.1.2 Routes

- Routing MUST use one approved routing system per project and route definitions MUST remain discoverable and feature-organized.
- Route hierarchy MUST be organized by module, feature, and user intent, with stable top-level prefixes for major application areas.
- Detail and workflow routes MUST use path parameters for resource identity when the route addresses a specific resource or nested resource.
- Loaders, route guards, wrapper components, or equivalent route-entry mechanisms SHOULD be used when route entry depends on known prerequisites, auth checks, or prevalidated context.
- Authorization-sensitive routes SHOULD enforce access as early as possible in navigation flow through shared route-level mechanisms rather than page-local checks.
- Pages MAY load their own data after route entry when the context is optional, recoverable, or interaction-driven rather than required for safe first render.
- Route metadata or route-local configuration MAY be used when it improves determinism and avoids duplicated page bootstrap logic.

#### 2.1.3 Pages

- Page components MUST remain orchestration-first and MUST NOT become the home for transport calls, persistence access, or low-level validation rules.
- Pages MUST own route context, high-level workflow composition, and connection between route-entry data, feature state, and the rendered view.
- Pages MUST preserve user-entered state through recoverable validation failures and warning-acknowledgment flows unless doing so would create unsafe or misleading behavior.
- Pages SHOULD remain a single component when the content is route-specific, the sections are not reused, and the file remains readable without hiding business context.
- Pages SHOULD be split into feature-local components when a section is reused, independently testable, materially improves readability, or has enough local interaction structure to justify a separate presentation boundary.
- Pages MUST NOT be split into child components solely to mirror visual sections when the extracted parts would remain thin pass-through wrappers around the same page state.

#### 2.1.4 Components

- Components MUST own reusable presentation and local interaction concerns, not route orchestration, transport, or durable persistence workflows.
- Shared presentational UI logic MUST live in approved shared locations.
- Feature-local reusable presentation MUST stay inside the owning feature slice.
- Components MUST NOT call transport, browser storage, or durable persistence APIs directly.
- Feature-local components SHOULD receive UI-ready props and emit user-intent callbacks rather than reaching into workflow orchestration or persistence concerns directly.
- Component APIs MUST remain typed and explicit; unstructured prop bags that hide ownership or capability boundaries MUST be avoided.

#### 2.1.5 State

- Feature-level state MUST remain inside the owning feature slice under approved feature-local state locations.
- React state ownership MUST be explicit across local component state, route state, server-state caches, URL state, and shared application state.
- Local state SHOULD own ephemeral interaction concerns such as toggles, transient UI state, and small component-local edits.
- Shared application state MUST be reserved for cross-feature concerns such as session, permissions, approved preferences, and other truly shared runtime context.
- Shared application state MUST NOT become a general-purpose store for feature records, workflow drafts, or result datasets.
- Server-state libraries MAY be used for cache, invalidation, background refresh, and mutation coordination when approved in `solution.md`.
- URL-driven state SHOULD remain the canonical representation for navigational or bookmarkable context, while durable browser storage holds approved recoverable drafts or preferences.
- State layers MUST expose UI-ready state and MUST NOT leak raw transport or persistence details into components.

#### 2.1.6 Hooks and Services

- Custom hooks MUST own reusable UI-facing orchestration, derived state, interaction composition, and approved data-fetch orchestration boundaries.
- Custom hooks MUST NOT become hidden service locators or transport wrappers that blur ownership of business workflows.
- Services MUST own validation orchestration, mapping, lookup, transport access, persistence access, and submission workflows.
- Repository or client services SHOULD own durable entity CRUD, low-level lookup access, and persistence-safe normalization boundaries.
- Workflow orchestration services SHOULD own multi-step validation, warning calculation, payload construction, transaction sequencing, and mutation coordination when a feature performs more than a simple read or write.
- Hooks MAY call repository or workflow services, but business rules and persistence semantics MUST remain service-owned.
- Existing hooks or services SHOULD be extended when the new behavior fits their responsibility cleanly; new ones SHOULD be created when adding behavior would blur ownership or mix unrelated workflows.

#### 2.1.7 Models

- Models MUST define typed contracts for DTOs, persisted entities, view models, form models, validation outcomes, warnings, and submit outcomes as appropriate.
- MUST use strongly typed models and MUST NOT use `any` for domain, integration, or persistence flows.
- MUST separate DTOs, persisted entities, and UI-facing view models when their shapes differ materially.
- Dedicated `*.types.ts`, `*.model.ts`, `*.dto.ts`, or `*.schema.ts` files SHOULD be created when a contract is reused across files, represents a durable boundary, or materially improves clarity for a workflow.
- File-local types MAY remain inside a hook, service, or component file when they are tightly local, not reused, and small enough that extracting them would add navigation cost without improving clarity.
- Persisted entities SHOULD be extended only when the new fields belong to the durable record itself; workflow-only fields, warning shapes, or submission outcomes SHOULD use separate workflow-local contracts.

#### 2.1.8 Shared vs Feature Ownership

- Feature-specific logic MUST stay inside the owning feature slice.
- Cross-cutting concerns belong in app, platform, or approved shared locations; feature slices MUST NOT introduce ad hoc cross-cutting utilities, hidden globals, or project-wide helper layers without an approved architectural decision.

---

## 3. Integration Standards

### 3.1 API Consumption Conventions

- All API calls MUST be centralized in a dedicated service, repository, or client layer.
- Components and presentational hooks MUST NOT call raw transport clients directly.
- Backend base URLs, environment-specific roots, and third-party endpoints MUST come from approved environment configuration or injected config boundaries.
- Backend hostnames or transport roots MUST NOT be hardcoded in components, hooks, or services.
- DTO interfaces MUST be strongly typed.
- Auth headers, request cancellation, timeout behavior, and HTTP error normalization MUST be handled through shared infrastructure.
- Safe or idempotent calls SHOULD define retry and timeout policies explicitly.
- Data-fetch orchestration libraries MAY be used when approved, but they MUST still call approved client boundaries rather than embedding transport details in components.

---

## 4. Data & Persistence Standards

### 4.1 Data Standards

- MUST use strongly typed models and MUST NOT use `any` for domain, integration, or persistence flows.
- MUST separate DTOs, persisted entities, and UI-facing view models when their shapes differ materially.
- MUST normalize inbound API data and locally sourced data at the boundary before component consumption.
- MUST represent validation outcomes, warnings, and failure states with typed contracts rather than ad hoc string parsing.
- SHOULD use ISO 8601 at API and persisted-date boundaries.
- View models SHOULD be shaped for direct UI consumption rather than exposing raw DTO or persistence records when the UI requires derived, normalized, or presentation-specific structure.

### 4.2 Local Persistence Standards

- Durable browser persistence MUST be treated as shared infrastructure rather than ad hoc feature code.
- `localStorage` MUST be treated as preference storage only unless `solution.md` explicitly approves another use.
- Durable browser persistence MUST remain behind a shared wrapper, repository abstraction, or equivalent storage service.
- Storage keys, schema versions, store names, and indexes MUST be centralized in one discoverable schema definition.
- Persist only the data required to restore realistic frontend behavior.
- Persisted data classifications and allowed storage locations MUST remain explicit rather than being inferred ad hoc during implementation.
- Transient in-memory state and durable cached state SHOULD remain distinct, and durable cached data SHOULD be versioned so seed refreshes and schema upgrades remain deterministic.

### 4.3 Seeding, Drafts, and Workflow Recovery

- Durable stores MUST be seeded from approved artifacts or services rather than hardcoded inline component data.
- Seed and schema version state MUST be tracked explicitly so reseeding and upgrades remain deterministic.
- Seed transformation, normalization, and validation logic MUST stay in dedicated services or mappers.
- Cache invalidation and reseeding rules MUST be service-owned rather than implemented ad hoc in pages or components.
- Draft-capable workflows SHOULD autosave only when doing so improves realism without causing surprising destructive behavior.
- Unfinished workflows SHOULD be restored only when the saved context can be validated safely.

### 4.4 Testing Expectations For Persistence

- Repository, mapper, seed, and upgrade logic that reads, writes, validates, reseeds, or migrates persisted data MUST be unit-tested or integration-tested at the correct boundary.
- Tests MUST cover first-run seed, reload persistence, and workflow restoration behavior.
- Schema-upgrade and reset behavior SHOULD be tested.
- Persistence tests MUST remain deterministic by controlling seed versions, storage reset behavior, and test data setup.

---

## 5. Resilience & Observability

### 5.1 Error Handling Conventions

- All application errors MUST normalize to the canonical error model:
  - `{ code, userMessage, technicalMessage?, correlationId?, severity? }`
- The canonical error model MUST be extended whenever needed so retryability, field context, workflow context, and rollback outcome can be conveyed without inventing feature-local shapes.
- Errors MUST be classified consistently using approved categories such as validation, precondition, not-found, concurrency, persistence, rollback, and integration failures.
- Warning-with-confirmation outcomes MUST remain distinct from blocking validation errors.
- Transport errors MUST be handled centrally using shared clients, interceptors, or equivalent integration infrastructure.
- Low-level storage, transport, and infrastructure failures MUST be translated into application-level error contracts before they reach components.
- User-correctable validation failures MUST be treated as recoverable UI states rather than fatal application errors.
- User-entered state MUST be preserved on validation failure unless retaining it would create unsafe or misleading behavior.
- Validation errors SHOULD map to specific fields or sections where practical.
- A safe fallback user message SHOULD always be available.

### 5.2 Logging Conventions

- Application logging MUST go through a single logging abstraction.
- `console.*` MUST NOT be called directly in application code outside the logger implementation or approved dev-only scaffolding.
- Logs MUST include consistent metadata such as `correlationId`, `feature`, `operation`, and `severity` when available.
- Business or audit events MUST remain distinguishable from diagnostic or failure logging where required.
- Centralized integration logging SHOULD occur in shared clients or middleware-equivalent infrastructure.

### 5.3 Persistence Failure Handling

- Storage read, write, upgrade, and seed failures MUST be treated as recoverable application scenarios where possible.
- The app MUST fail safely when persisted browser data is invalid, stale, or unreadable.
- A clear reset, discard, or recovery path MUST exist when persisted workflow state cannot be restored safely.
- Multi-step local mutations MUST support transactional handling or compensating rollback semantics when correctness depends on multiple dependent writes.
- Retry behavior MUST remain explicit, bounded, and limited to transient or contention-oriented failure categories.
- Retry exhaustion or timeout MUST be surfaced as a first-class application error outcome and logged through the shared observability path.
- Automatic retry MUST NOT be applied blindly to non-idempotent operations without a compensating integrity strategy.

---

## 6. Visual & UX Standards

### 6.1 Layout

- Responsive layout MUST use the approved design-system and CSS utility or styling approach with a mobile-first posture.
- Approved shell and page-layout patterns defined in `solution.md` MUST be preserved.
- Readable single-column composition SHOULD be preferred on small screens before introducing dense multi-column layouts.
- Arbitrary layout values MUST NOT be introduced without an approved exception.

### 6.2 Styling Architecture

- One approved styling architecture MUST be used consistently across the project, such as utility-first CSS, CSS Modules, scoped styles, or design-system primitives.
- Styling choices MUST remain compatible with the approved design tokens and theming strategy.
- Component-local styles MUST remain component-scoped when non-global styling files are used.
- Theme tokens MUST NOT be duplicated in ad hoc inline styles or uncontrolled CSS fragments.

### 6.3 Tokens, Color, and Typography

- Semantic tokens defined in approved theme configuration or shared global styles MUST be consumed.
- Direct hex, RGB, or HSL values MUST NOT be introduced in components or styles outside the canonical token registry.
- The standard spacing scale MUST be used unless an approved token says otherwise.
- Arbitrary spacing, radius, shadow, or typography values MUST NOT be introduced without approval.
- A maximum of two font families MUST be used unless a documented exception is approved.

### 6.4 Motion and Interaction

- Transitions and animations MUST remain at or below `300ms` unless a documented exception exists.
- Motion behavior MUST remain accessible and MUST respect `prefers-reduced-motion`.
- Clear hover, focus, active, disabled, loading, empty, and error states MUST exist where relevant.

### 6.5 Form And Workflow Interaction Standards

- Approved form libraries or typed state patterns SHOULD be used for workflow-style forms with non-trivial validation, warning, confirmation, or submit-state behavior.
- Simpler interactions MAY use local state or custom hooks when heavier form infrastructure would add ceremony without improving clarity.
- Validation feedback SHOULD appear near the relevant field or section, while also supporting a summary or higher-level message when workflow risk warrants it.
- Confirmation checkboxes, warning acknowledgments, and final commit gating SHOULD be modeled explicitly in state rather than inferred from incidental view conditions.
- Submit actions MUST expose disabled, loading, success, and failure states clearly when the workflow performs a mutation.
- Cancel, discard, or reset actions SHOULD be explicit for mutation workflows and SHOULD preserve or clear state according to the workflow contract.

### 6.6 Icons and Theming

- Icons MUST be implemented as inline SVG, approved icon components, or an equivalent accessible vector approach.
- Icon fonts MUST NOT be introduced.
- Theming MUST be implemented through root-level CSS variables, shared tokens, or equivalent approved theme infrastructure rather than feature-local color overrides.
- System preference detection SHOULD be supported on first load when theming requires it.
- Manual theme switching MUST be supported when theming is user-facing.
- Only approved preference data MUST be persisted for theming.
- Feature components MUST consume shared theme tokens and MUST NOT implement feature-local dark-mode logic.

### 6.7 Accessibility

- React components MUST prefer semantic HTML over div-based interaction shims.
- Accessible names MUST exist for icons, controls, dialogs, status messages, and landmark regions where component markup does not provide them naturally.
- Dynamic updates SHOULD announce important status changes through appropriate ARIA live-region or equivalent React patterns when needed.
- Modal, drawer, and popover components MUST manage focus, dismissal, and escape behavior accessibly.

---

## 7. Coding Standards

### 7.1 Naming Conventions

- Component names MUST use `PascalCase`.
- Hooks MUST use the `use*` convention and SHOULD describe the state or workflow they expose.
- Service, repository, mapper, and adapter names MUST describe their boundary and responsibility clearly.
- File names MUST follow one approved convention per repository and remain predictable within a feature slice.
- Boolean names SHOULD read as state or capability, not as vague labels.
- Event-handler names SHOULD describe user intent or workflow effect rather than raw DOM mechanics when business meaning is present.
- Test names MUST describe the behavior being proven, not just the function name under test.

### 7.2 Formatting Rules

- Formatting MUST be enforced by the approved formatter and linter configuration.
- Imports MUST remain organized, unused code MUST be removed, and dead exports MUST NOT accumulate.
- Components, hooks, and services MUST remain readable without hiding behavior behind unnecessary abstraction layers.
- Side effects MUST remain explicit and bounded; accidental effect chains and render-triggered mutation behavior MUST be avoided.
- `useEffect` MUST NOT be used as a generic substitute for ordinary derivation, event handling, or synchronous state shaping when a cleaner React-native approach exists.
- Memoization hooks such as `useMemo` or `useCallback` MUST be used only when justified by correctness, identity stability requirements, or measured performance benefit.
- Shared helpers MUST remain small, named by responsibility, and easy to trace back to the owning workflow.

### 7.3 Artifact Naming Patterns

- React component files SHOULD use one approved naming pattern consistently, such as `ComponentName.tsx`.
- Hooks SHOULD use `use-` or `use*` naming consistently as approved by repository convention.
- Service, repository, adapter, and mapper file naming MUST be stable and discoverable.
- Test file naming MUST make the test boundary obvious, such as unit, integration, or component scope.

---

## 8. Security Standards

### 8.1 Frontend Security Basics

- Raw HTML injection MUST NOT be used unless explicitly approved and sanitized by an approved mechanism.
- Sensitive data, tokens, and secrets MUST NOT be stored in unapproved browser storage.
- Authentication, authorization, route protection, and session-handling behavior MUST follow the approved architecture in `solution.md`.
- Security-sensitive feature flags, permissions, and access decisions MUST NOT rely on client-only hiding as the sole protection mechanism.

### 8.2 Browser and Session Safety

- Token, session, and credential handling MUST follow approved storage, renewal, and logout behavior.
- Cross-origin calls MUST rely on approved backend and frontend configuration rather than ad hoc header logic in components.
- CSRF, XSS, clickjacking, and unsafe redirect concerns MUST be addressed through approved shared application and platform rules.
- Clipboard, download, upload, and file-preview flows MUST validate content type, size, and approved user intent where relevant.

### 8.3 Dependency and Supply-Chain Discipline

- React dependencies MUST be compatible with the approved rendering, routing, state, styling, build, and testing architecture.
- New frontend libraries MUST NOT duplicate an existing approved project capability unless `solution.md` records the exception.
