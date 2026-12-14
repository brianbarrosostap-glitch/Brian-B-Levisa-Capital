---
artifact: Guidelines
ssot_version: '2.0'
iteration: 'ITER-000'
status: 'Starter'
last_updated: ''
owners:
  eng_lead: ''
links:
  solution: '../solution.md'
---

# Guidelines (Reusable Angular Standard)

## 1. Purpose

Stable, enforceable standards for Angular application structure, routing, state, services, persistence, UX implementation, and frontend fit-and-finish. These guidelines extend `engineering-guidelines/core-engineering-guidelines.md` and intentionally avoid restating stack-agnostic rules already covered there.

---

## 2. Feature Delivery Standards

### 2.1 Core Angular Guidelines

#### 2.1.1 App

- The app root MUST own shared shell composition, global providers, application bootstrap wiring, and routed feature hosting.
- Feature pages MUST render inside the approved app-level shell and MUST NOT create competing application shells.
- App-level configuration, theme bootstrap, and other cross-cutting startup behavior MUST remain in app/core wiring rather than feature pages.

#### 2.1.2 Routes

- MUST use route definition files that follow the `*.routes.ts` convention.
- Routing SHOULD remain standalone-first and align with Angular SPA navigation patterns.
- Route hierarchy MUST be organized by module, feature, and user intent, with stable top-level prefixes for major application areas.
- Detail and workflow routes MUST use path parameters for resource identity when the route addresses a specific resource or nested resource.
- Shared page components MAY be reused across multiple workflows through route metadata such as `data` mode flags when the layout and validation contract are materially the same.
- Guards MUST control access to protected routes through shared route-level mechanisms rather than page-local checks.
- Authorization-sensitive routes SHOULD enforce access as early as possible in navigation flow through shared guard or route-access mechanisms.
- Routes that require preloaded resource context SHOULD use shared route resolvers or equivalent route-level data-loading mechanisms.
- Resolver-loaded routes SHOULD treat resolved data as the primary route-entry context rather than duplicating the same initial fetch in page initialization.
- Route metadata, guards, and resolvers SHOULD be used when they improve route-entry clarity and keep page initialization deterministic.
- Guards SHOULD be used for access control, session-entry enforcement, and route-family protection rather than for feature-local business validation.
- Resolvers SHOULD be used when route entry depends on prevalidated resource identity, durable hydration that must complete before render, or bookmarkable context that would otherwise create unstable page initialization.
- Pages MAY load their own data after route entry when the context is optional, recoverable, or primarily interaction-driven rather than required for safe first render.

#### 2.1.3 Pages

- MUST use standalone page components by default unless an approved exception exists.
- Page components MUST remain orchestration-first and MUST NOT become the home for validation rules, persistence access, or transport calls.
- Pages MUST own route context, high-level workflow composition, and connection between route-entry data, feature state, and the template.
- Pages MUST preserve user-entered state through recoverable validation failures and warning acknowledgment flows unless doing so would create unsafe or misleading behavior.
- Pages SHOULD remain a single component when the content is route-specific, the sections are not reused, and the file remains readable without hiding business context.
- Pages SHOULD be split into feature-local components when a section is reused, independently testable, materially improves readability, or has enough local interaction structure to justify a separate presentation boundary.
- Pages MUST NOT be split into child components solely to mirror visual sections when the extracted parts would remain thin pass-through wrappers around the same page state.

#### 2.1.4 Components

- Components MUST own reusable presentation and local interaction concerns, not route orchestration or persistence workflows.
- MUST keep reusable presentational UI logic inside approved shared locations.
- MUST keep feature-local reusable presentation inside the owning feature slice.
- MUST NOT call transport, browser storage, or durable persistence APIs directly from components or templates.
- Feature-local components SHOULD receive UI-ready inputs and emit user-intent events rather than reaching into workflow orchestration or persistence concerns directly.

#### 2.1.5 State

- MUST keep feature-level state inside the owning feature slice under `features/<feature>/state/`.
- Angular Signals MUST remain the default mechanism for feature-owned interaction state.
- SHOULD use Angular Signals for active UI state and workflow interaction state unless another approved strategy is selected in `solution.md`.
- State layers MUST expose UI-ready state and MUST NOT leak raw persistence or transport details into templates.
- MUST keep shared application state reserved for cross-feature concerns such as session, permissions, and approved preferences.
- MUST NOT let shared application state become a general-purpose store for feature records, workflow drafts, or result datasets.
- SHOULD treat URL-driven state as the canonical representation for navigational or bookmarkable context, while durable browser storage holds recoverable prototype data and drafts.
- State services SHOULD own loading state, warning acknowledgment state, submission state, and other UI-facing workflow transitions that would otherwise sprawl across a page component.

#### 2.1.6 Services

- Services MUST own validation orchestration, mapping, lookup, transport access, persistence access, and submission workflows.
- MUST mediate transport and durable browser persistence through services, repositories, or shared infrastructure.
- MUST ensure repository and service layers mediate between Signals-based state and durable browser persistence.
- Repository services SHOULD own durable entity CRUD, low-level lookup access, and persistence-safe normalization boundaries.
- Workflow orchestration services SHOULD own multi-step validation, warning calculation, payload construction, transaction sequencing, and mutation coordination when a feature performs more than a simple repository read or write.
- State services MAY call repository services directly for straightforward read-only hydration or summary loading.
- State services SHOULD call a workflow/orchestration service rather than assembling multi-step mutation logic themselves.
- Existing repositories or workflow services SHOULD be extended when the new behavior fits their responsibility cleanly; a new service SHOULD be created when adding the behavior would blur ownership or mix unrelated workflows.

#### 2.1.7 Models

- Models MUST define typed contracts for DTOs, persisted entities, view models, workflow form models, validation outcomes, warnings, and submit outcomes as appropriate.
- MUST use strongly typed models and MUST NOT use `any` for domain, integration, or persistence flows.
- MUST separate DTOs, persisted entities, and UI-facing view models when their shapes differ materially.
- Dedicated `*.model.ts` files SHOULD be created when a contract is reused across files, represents a durable or domain boundary, or materially improves clarity for a workflow.
- File-local interfaces or types MAY remain inside a state or service file when they are tightly local, not reused, and small enough that extracting them would add navigation cost without improving reuse or clarity.
- Persisted entities SHOULD be extended only when the new fields belong to the durable record itself; workflow-only fields, warning shapes, or submission outcomes SHOULD use separate workflow-local contracts.

#### 2.1.8 Shared vs Feature Ownership

- MUST keep feature-specific logic inside the owning feature slice.
- Cross-cutting concerns belong in app/core or approved shared locations; feature slices MUST NOT introduce ad hoc cross-cutting utilities.

---

## 3. Integration Standards

### 3.1 API Consumption Conventions

- MUST centralize all API calls in a dedicated service layer.
- MUST NOT call `HttpClient` directly from components.
- MUST source backend base URLs from environment configuration or injected config tokens.
- MUST NOT hardcode backend hostnames or roots in services or components.
- MUST define typed DTO interfaces.
- MUST handle auth headers and HTTP error normalization through shared infrastructure.
- SHOULD define retry and timeout policies for safe or idempotent calls.
- SHOULD support request cancellation where appropriate.

## 4. Data & Persistence Standards

### 4.1 Data Standards

- MUST use strongly typed models and MUST NOT use `any` for domain, integration, or persistence flows.
- MUST separate DTOs, persisted entities, and UI-facing view models when their shapes differ materially.
- MUST normalize inbound API data and locally sourced data at the boundary before template consumption.
- MUST represent validation outcomes, warnings, and failure states with typed contracts rather than ad hoc string parsing.
- SHOULD use ISO 8601 at API and persisted-date boundaries.
- View models SHOULD be shaped for direct template consumption rather than exposing raw DTO or persistence records when the UI requires derived, normalized, or presentation-specific structure.

### 4.2 Local Persistence Standards

- MUST treat durable browser persistence as shared infrastructure rather than ad hoc feature code.
- MUST treat `localStorage` as preference storage only unless `solution.md` explicitly approves another use.
- MUST keep durable browser persistence behind a shared wrapper or repository abstraction.
- MUST centralize durable browser storage access behind services so storage rules can be enforced consistently.
- MUST centralize schema versions, keys, store names, and indexes in one schema definition.
- MUST persist only the data required to restore realistic frontend behavior.
- MUST keep persisted data classifications and allowed storage locations explicit rather than inferring them ad hoc during implementation.
- SHOULD distinguish transient in-memory state from durable cached state and version durable cached data so seed refreshes and schema upgrades remain deterministic.
- SHOULD use a lightweight wrapper around browser persistence rather than scattering raw low-level calls across the codebase.

### 4.3 Seeding, Drafts, and Workflow Recovery

- MUST seed local durable stores from approved artifacts or services rather than hardcoded inline component data.
- MUST track seed and schema version state explicitly so reseeding and upgrades are deterministic.
- MUST keep seed transformation, normalization, and validation logic in dedicated services or mappers.
- MUST keep cache invalidation and reseeding rules service-owned rather than implementing them ad hoc in pages or components.
- SHOULD autosave draft-capable workflows only when doing so improves realism without causing surprising destructive behavior.
- SHOULD restore unfinished workflows only when the saved context can be validated safely.

### 4.4 Testing Expectations For Persistence

- MUST unit-test repository, mapper, seed, and upgrade logic that reads, writes, validates, reseeds, or migrates persisted data.
- MUST test first-run seed, reload persistence, and workflow restoration behavior.
- SHOULD test schema-upgrade and reset behavior.
- MUST keep persistence tests deterministic by controlling seed versions, storage reset behavior, and test data setup.

---

## 5. Resilience & Observability

### 5.1 Error Handling Conventions

- MUST normalize all application errors into the canonical error model:
  - `{ code, userMessage, technicalMessage?, correlationId?, severity? }`
- MUST extend the canonical error model whenever needed so retryability, field context, record context, and rollback outcome can be conveyed without inventing feature-local shapes.
- MUST classify errors consistently across the codebase using approved categories such as validation, precondition, not-found, concurrency, persistence, rollback, and integration failures.
- MUST keep warning-with-confirmation outcomes distinct from blocking validation errors.
- MUST handle transport errors centrally using interceptors or shared integration infrastructure.
- MUST include correlation or trace identifiers in logs when available.
- MUST NOT silently swallow errors.
- MUST translate low-level storage, transport, and infrastructure failures into application-level error contracts before they reach components.
- MUST treat user-correctable validation failures as recoverable UI states rather than fatal application errors.
- MUST preserve user-entered state on validation failure unless retaining it would create unsafe or misleading behavior.
- SHOULD map validation errors to specific form controls where practical.
- SHOULD provide a safe fallback user message.
- Helper, validation, warning, success, and failure messages SHOULD use direct operational language, avoid blame, and tell the user what to correct or what happened next.
- Validation messages SHOULD be field-specific when practical; warning messages SHOULD explain why proceeding needs acknowledgment; success and failure messages SHOULD confirm the outcome of the attempted action.

### 5.2 Logging Conventions

- MUST log through a single logging abstraction.
- MUST NOT call `console.*` directly in application code outside the logger implementation.
- MUST include consistent metadata such as `correlationId`, `feature`, `operation`, and `severity`.
- MUST separate committed business or audit events from diagnostic or failure logging where required.
- MUST log rollback failure, retry exhaustion, and other integrity-threatening conditions at elevated severity.
- SHOULD centralize HTTP logging in interceptors.
- SHOULD prefer structured logs.

### 5.3 Persistence Failure Handling

- MUST treat storage read, storage write, storage upgrade, and seed failures as recoverable application scenarios where possible.
- MUST fail safely when persisted browser data is invalid, stale, or unreadable.
- MUST provide a clear reset, discard, or recovery path when persisted workflow state cannot be restored safely.
- MUST support transactional handling or compensating rollback semantics when a mutation requires multiple dependent writes.
- MUST treat rollback failure as a distinct higher-severity operational condition rather than merging it silently into the originating error.
- MUST support item-level failure isolation for batch or bulk-processing flows unless explicit policy requires all-or-nothing behavior.
- MUST use explicit retry policies only for transient contention or availability failures.
- MUST keep retry behavior explicit, bounded, and limited to transient or contention-oriented failure categories.
- MUST distinguish retryable concurrency or availability conditions from non-retryable business-rule and validation failures.
- MUST bound retry duration and attempt count and surface timeout or retry exhaustion as explicit failure outcomes.
- MUST surface retry exhaustion or timeout as a first-class application error outcome and log it through the shared observability path.
- MUST NOT apply automatic retry blindly to non-idempotent operations without a compensating integrity strategy.
- SHOULD preserve a user cancel path when long-running retry behavior keeps the interaction active.
- SHOULD prevent corrupted persisted state from crashing route initialization or application bootstrap.

---

## 6. Visual & UX Standards

### 6.1 Layout

- MUST use responsive Tailwind utilities with a mobile-first approach.
- MUST preserve approved shell and page-layout patterns defined in `solution.md`.
- MUST prefer readable single-column composition on small screens before introducing dense multi-column layouts.
- MUST NOT use arbitrary layout utilities without an approved exception.

### 6.2 Styling Architecture

- MUST use Tailwind utility classes for layout, spacing, typography, color, and responsive behavior.
- MUST use SCSS only for complex selectors, pseudo-elements, non-trivial animations, third-party overrides, or cases not cleanly expressible in Tailwind.
- MUST keep SCSS component-scoped when SCSS is used.
- MUST NOT duplicate Tailwind theme tokens inside SCSS.

### 6.3 Tokens, Color, and Typography

- MUST consume semantic tokens defined in approved theme configuration and shared global styles.
- MUST NOT introduce direct hex, RGB, or HSL values in templates or component styles outside the canonical token registry.
- MUST use the standard Tailwind spacing scale unless an approved token says otherwise.
- MUST NOT introduce arbitrary spacing, radius, shadow, or typography values without approval.
- MUST use a maximum of two font families unless a documented exception is approved.

### 6.4 Motion and Interaction

- MUST keep transitions and animations at or below `300ms` unless a documented exception exists.
- MUST use accessible motion behavior and respect `prefers-reduced-motion`.
- MUST provide clear hover, focus, active, disabled, loading, empty, and error states where relevant.

### 6.5 Form And Workflow Interaction Standards

- Reactive forms SHOULD be used for workflow-style forms with non-trivial validation, warning, confirmation, or submit-state behavior.
- Simpler interactions MAY use Signals-only state when reactive-form structure would add ceremony without improving validation or orchestration clarity.
- Validation feedback SHOULD appear near the relevant field or section, while also supporting a summary or higher-level message when the workflow risk warrants it.
- Confirmation checkboxes, warning acknowledgments, and final commit gating SHOULD be modeled explicitly in state rather than inferred from incidental template conditions.
- Submit actions MUST expose disabled, loading, success, and failure states clearly when the workflow performs a mutation.
- Cancel, discard, or reset actions SHOULD be explicit for mutation workflows and SHOULD preserve or clear state according to the prompt and workflow contract.

### 6.6 Icons and Theming

- MUST implement icons as inline SVG.
- MUST NOT introduce icon fonts.
- MUST implement dark mode using the `dark` class on `<html>`.
- MUST support system preference detection on first load.
- MUST provide a manual theme toggle.
- MUST persist theme preference only, and only in approved storage.
- MUST resolve initial theme selection at or before application bootstrap from persisted preference or system preference.
- MUST implement theme switching through root-level CSS variables or equivalent shared tokens rather than feature-local color overrides.
- MUST ensure feature components consume shared theme tokens and MUST NOT implement feature-local dark-mode logic.
- MUST NOT store unrelated or sensitive data in theme-preference storage.

### 6.7 Accessibility

- Angular templates MUST use semantic HTML wherever applicable.
- ARIA MUST be used only where semantic HTML is insufficient.
- Angular modal, drawer, and overlay components MUST trap focus and restore focus appropriately on close.
- Accessibility validation SHOULD use approved Angular-compatible tooling.
- MUST provide meaningful alt text for informative images.
- Screen-reader-only text SHOULD be included where Angular component structure would otherwise hide control purpose or state.

---

## 7. Coding Standards

### 7.1 Naming Conventions

- MUST use `kebab-case` for all file and folder names under `src/app`.
- MUST use Angular dot-suffix naming such as `feature.type.ts`.
- MUST NOT introduce alternative suffixes such as `.cmp.ts` or `.svc.ts`.

Approved file suffixes:

- Components: `*.component.ts`
- Templates: `*.component.html`
- Styles: `*.component.scss` or `*.component.css`, used consistently
- Services: `*.service.ts`
- Directives: `*.directive.ts`
- Pipes: `*.pipe.ts`
- Guards: `*.guard.ts`
- Interceptors: `*.interceptor.ts`
- Resolvers: `*.resolver.ts`
- Models: `*.model.ts`
- Types: `*.types.ts`
- Constants: `*.constants.ts`
- Config: `*.config.ts`
- Routing: `*.routes.ts`
- Tests: `*.spec.ts`

- MUST align primary exported symbol names with filenames.
- Components MUST use element selectors in kebab-case with the approved project prefix.
- Directives MUST use attribute selectors in camelCase with the approved project prefix.
- Classes, interfaces, enums, and types MUST use `PascalCase`.
- Angular classes MUST end with the correct suffix such as `Component`, `Service`, `Directive`, `Pipe`, `Guard`, or `Interceptor`.
- Interfaces MUST NOT use an `I` prefix.
- Variables, functions, methods, and parameters MUST use `camelCase`.
- Exported constants MUST use `UPPER_SNAKE_CASE`.
- Observable variables MUST end with `$`.

### 7.2 Formatting Rules

- MUST use Prettier as the single source of truth for formatting.
- MUST NOT manually override formatting outside Prettier configuration.
- MUST run formatting before commit, and CI MUST fail on formatting violations.
- MUST keep one blank line between the import block and executable code.
- MUST NOT allow unused imports.
- MUST use braces for all control statements.

Authoritative Prettier configuration:

- `printWidth`: `100`
- `tabWidth`: `2`
- `useTabs`: `false`
- `singleQuote`: `true`
- `semi`: `true`
- `trailingComma`: `all`
- `arrowParens`: `always`
- `endOfLine`: `lf`

### 7.3 Artifact Naming Patterns

- Routed page components SHOULD use names ending in `PageComponent`.
- Feature state services SHOULD use names ending in `StateService`.
- Workflow orchestration services SHOULD use names that describe the business workflow and end in `Service`.
- Repository services SHOULD use names ending in `RepositoryService`.
- Workflow model files SHOULD use stable nouns that describe the workflow or contract family rather than generic placeholders such as `form.model.ts`.

---

## 8. Security Standards

- MUST NOT store access tokens, refresh tokens, secrets, passwords, or sensitive business data in browser storage unless an explicit security decision says otherwise.
- SHOULD prefer in-memory handling for sensitive auth state when auth is introduced.
- MUST NOT use `bypassSecurityTrust*` without documented approval.
- MUST document data classification and approved storage location before introducing any new category of persisted browser data.
