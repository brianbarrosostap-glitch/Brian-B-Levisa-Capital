# Screen Mock Planning Activity Prompt

## Purpose

Use this prompt to create or refine the governed screen-mock inventory under `stages/design/ui-design/screen-mocks/` after Requirements, Flow, Feature End To End Architecture, and the Experience Design System are available.

This activity plans the complete authoritative screen-mock catalog. It does not bulk-generate the HTML mocks. Each generated mock should be created through the repeatable Screen Mock Generation activity template so the agent can focus on one screen or one tightly related screen-state family at a time.

## Prompt

```text
Template structure: when a template is provided for an output artifact, preserve its section structure, heading order, required tables, and required metadata fields; add project-specific detail within that structure.

This activity is governed by the `EAC-02.07 Screen Mock Planning Closure Contract` at `activity-contracts/02-07-screen-mock-planning.contract.json`. Treat that contract as the executable Definition of Done. The prompt guides how to do the work; the contract determines whether the activity can be reported complete.

Use the Code Studio ADLC Screen Mock Planning activity to create or refine the project screen-mock inventory.

Run this activity through `frontend-ui-designer`. `frontend-ui-designer` owns the screen-mock inventory and should conclude the activity only after user-facing screens and material screen states are explicit, mapped back to feature, flow, requirement, route/workspace, role, state coverage, authority level, target path, and candidate downstream capability relevance.

Entry gate for this activity:
- `stages/design/ui-design/DESIGN.md` must exist.
- `stages/design/ui-design/global-shell.html` must exist.
- `stages/design/solution/solution.md` must exist.
- `stages/design/solution/feature-end-to-end-architecture.md` must exist.
- `stages/plan/requirements/requirements.md` must exist.
- `stages/design/flow/flow.md` must exist.

If any entry-gate artifact is missing, stop and record the blocker. Do not invent missing design-system, shell, feature, flow, requirement, or route authority.

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench.

Read `activity-contracts/02-07-screen-mock-planning.contract.json` before creating or revising the inventory.

Path resolution is mandatory:
- Resolve all methodology artifact paths in this prompt relative to the `codestudioSAA/` workbench root, not relative to the repository or application runtime root.
- Therefore `stages/design/ui-design/screen-mocks/...` means `codestudioSAA/stages/design/ui-design/screen-mocks/...`.
- Do not create production Angular, React, Node, CSS framework, route, API, persistence, or test code from this activity.
- Do not bulk-generate HTML mocks from this activity. Create or revise only the inventory, support records, and downstream recommendations for repeatable Screen Mock Generation activities.

Primary discovery sources:
- `stages/plan/requirements/requirements.md` is the primary source for user outcomes, personas, roles, access rules, acceptance criteria, constraints, labels, fields, actions, validations, exceptions, and requirement IDs to map into the screen inventory.
- `stages/design/flow/flow.md` is the primary source for user journeys, screen-to-screen transitions, decision points, alternate paths, exception paths, empty/loading/error/pending states, confirmations, and state coverage.

Primary design sources:
- `stages/design/ui-design/DESIGN.md` is the primary source for tokens, typography, density, component rules, status language, accessibility, responsive design, and visual/component authority for each mock.
- `stages/design/ui-design/global-shell.html` is the primary source for app shell, navigation, header/context model, content canvas, action placement, and responsive shell behavior.

Reconciliation and completeness sources:
- `stages/design/solution/feature-end-to-end-architecture.md` is the checklist source for feature surfaces, routes, page/workspace candidates, feature-to-screen boundaries, UI-versus-non-UI classification, and downstream slice alignment. Use it to verify that requirements-and-flow-derived mock coverage is complete; do not use it as the first-pass screen discovery source.

Secondary sources:
- `stages/design/solution/solution.md` for implementation boundaries, route/module/API/state/data-flow expectations, and shared-shell adoption.
- `stages/design/architecture-hld/high-level-design.md` for role, identity, integration, deployment, data availability, and architecture constraints that affect screen states.
- `stages/design/architecture-hld/integration-architecture.md` when present for integration status, failure, stale-data, latency, retry, and partial-data states.
- `stages/design/architecture-hld/mongodb-data-architecture.md` when present for data availability, field provenance, seed/bootstrap readiness, and data-quality states.
- `stages/design/architecture-hld/qa-strategy.md` when present for visual parity, accessibility, browser support, functional, regression, regulated-evidence, and UAT coverage expectations.
- `stages/design/architecture-hld/security-strategy.md` when present for authorization, restricted-field, sensitive-data, audit, and unauthorized/refusal states.
- `engineering-guidelines/core-engineering-guidelines.md` when available for maintainability, error handling, observability cues, and safe interaction patterns.
- Applicable frontend stack guidelines under `techstack-guidelines/` when available for implementation-friendly component boundaries, route composition, form/state patterns, and accessibility expectations.
- Existing approved screen mocks and screen-mock inventory under `stages/design/ui-design/screen-mocks/` when this is a revision.
- Raw Project Intake sources only when intake classification identifies them as relevant to an unresolved visual-reference, workflow, screen, role, field, or interaction question.

Your job in this activity is to:
- derive a screen inventory from Requirements and Flow first, then reconcile it against Feature End To End Architecture
- derive a feature screen set for each user-facing feature; do not collapse a feature, slice, route family, or workspace family into a single mock row when the source artifacts describe multiple screens or material states
- identify all user-facing screens, routes, workspaces, dialogs, drawers, forms, dashboards, tables, detail views, empty states, error states, blocked states, unauthorized states, partial-data states, stale-data states, loading states, confirmation states, and other material interaction states
- identify persona, role, and scope variants when they change visible fields, available actions, navigation, data visibility, masking, workflow path, approval/request path, or error/restricted behavior
- classify backend/data/integration-only features as `not-applicable` for user-facing screen mocks unless an operational UI, admin console, developer console, or observability surface is explicitly required
- create or refine `stages/design/ui-design/screen-mocks/screen-mock-inventory.md` using `templates/stage-artifacts/ui-design/screen-mock-inventory-template.md`
- assign each generated-candidate mock a stable mock id, target path, authority level, parity readiness, state coverage, source references, and candidate slice/capability relevance
- assign each generated-candidate mock a UI contract sidecar path using `stages/design/ui-design/screen-mocks/<feature-or-screen-key>/<screen-or-state>.ui-contract.md`
- record design-system dependencies for each mock row: shell regions, layout primitives, component patterns, token families, responsive rules, and status language inherited from `DESIGN.md` and `global-shell.html`
- record QA Strategy alignment for required-parity and review-ready mocks, including browser support, accessibility, evidence, and UAT-critical journey relevance when applicable
- record missing fields, missing workflow rules, missing route boundaries, missing security/data decisions, or missing visual parity authority as blockers or `TBD`
- recommend repeatable Screen Mock Generation activity instances for every inventory row that requires an HTML mock

Screen-set coverage rules:
- Treat Requirements and Flow as the screen-universe discovery source. Treat Feature End To End Architecture as a reconciliation checklist, not as a one-row-per-feature inventory source.
- For every user-facing feature, enumerate a minimum screen set before any HTML generation activity begins:
  - route/workspace screens such as landing/list, search/results, dashboard, detail, repository, assistant transcript, configuration, review, and approval workspaces
  - role/scope variants when the screen content, actions, data visibility, or decision path is materially different
  - data states such as default, loading, empty/no-results, partial-data, stale-data, unavailable, failed integration, and blocked source
  - access/security states such as unauthorized, restricted scope, redacted sensitive field, no permitted record, request-access entry, and request submitted
  - confirmation/feedback states when the user journey includes submit, save, handoff, escalation, approval, or reset outcomes
- Err on the side of over-inclusion in the first-pass inventory. If a discovered screen or variant may be needed but should not be generated immediately, include it as `deferred` with the reason instead of omitting it.
- If one future HTML file should intentionally cover multiple inventory rows, record that consolidation explicitly in the inventory notes and explain why implementation can still cite the exact state.
- Do not mark a feature complete with only a landing/list mock when the feature architecture, flow, or requirements name a detail/workspace route or material state.
- Example: an Account 360 feature needs, at minimum, customer selection/landing, customer detail workspace, partial-data detail, customer-not-available/restricted/no permitted record, and access-request entry/submitted when those flows are part of the approved sources.

Inventory rules:
- `screen-mock-inventory.md` is the canonical index and activity-instance source for generated mocks.
- Inventory catalog rows represent individual screens or material states, not whole features, unless the feature truly has only one material user-facing screen.
- Inventory must include a feature screen-set decision before the catalog so reviewers can see which screens/states were expected, generated, deferred, blocked, or judged not applicable.
- Every row must include a mock id, feature/source reference, screen or state name, mock path, UI contract path, authority level, requirement references, flow references, primary user role, route/workspace when known, state coverage, rendered elements summary, design-system dependencies, parity readiness, and candidate slice relevance when known.
- Do not invent final slice IDs in Design. `screen-mock-inventory.md` is generated before `03.01 Develop Slice Execution Plan`; use candidate capability/slice relevance only. Final `Slice ID` to `Mock ID` mapping is owned by `application-implementation-planner` in `03.01` and preserved by `application-prompt-librarian` in `03.02`.
- Authority level must be one of `required parity`, `close reference`, `inspiration only`, `blocked`, or `not-applicable`.
- For rows that need future HTML generation, set parity readiness to `planned` or `deferred` rather than `ready`.
- Use parity readiness values `planned`, `generated`, `review-ready`, `approved`, `deferred`, `blocked`, or `not-applicable`.
- Mark parity readiness `generated` only when a corresponding HTML mock exists at the listed path.
- Mark parity readiness `review-ready` only when the generated mock is substantively complete enough for design/product review.
- Mark parity readiness `approved` only when the generated mock is accepted as an authoritative implementation input for its authority level.
- Inventory must list not-applicable feature surfaces explicitly so downstream planners do not invent UI for backend/data/integration-only work.
- Inventory must identify missing screen/state variants, missing mocks, and blockers separately from generated mocks.
- Do not mark prompt-library or implementation readiness changed in `stages/develop/prompt-library/prompt-index.md`; provide downstream recommendations in the handoff for the planner or prompt librarian to reconcile.

Expected outputs:
- `stages/design/ui-design/screen-mocks/screen-mock-inventory.md`
- `stages/design/ui-design/screen-mocks/latest-run.md`
- `stages/design/ui-design/screen-mocks/agent-run-record/<run-timestamp>/frontend-ui-designer-worklog.md`
- `stages/design/ui-design/screen-mocks/agent-run-record/<run-timestamp>/frontend-ui-designer-traceability.md`
- `stages/design/ui-design/screen-mocks/agent-run-record/<run-timestamp>/frontend-ui-designer-handoff.md`

Completion criteria:
- feature-facing screen inventory is derived from Requirements and Flow first, then reconciled against Feature End To End Architecture
- every user-facing feature has a documented screen-set decision that covers route/workspace screens and material states, or records why specific screens/states are blocked, deferred, or not applicable
- every future generated mock row has a stable target HTML path under `stages/design/ui-design/screen-mocks/<feature-or-screen-key>/`
- every future generated mock row has a stable UI contract sidecar path under `stages/design/ui-design/screen-mocks/<feature-or-screen-key>/`
- every generated or planned row states which `DESIGN.md` and `global-shell.html` dependencies must be inherited
- every required-parity row records the concrete labels, fields, controls, actions, navigation elements, status cues, validations, and material state elements that the one-mock generation activity must render
- downstream planners can map final slice IDs to exact mock ids, paths, and authority classifications without rediscovering screens
- prompt-library or implementation-readiness changes, if any, are recorded only as downstream recommendations
- validate closure against `activity-contracts/02-07-screen-mock-planning.contract.json`; preferred command when Node is available from the project root: `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.07`
```
