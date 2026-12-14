# QA Strategy

Use this file as the canonical project-level QA strategy and quality architecture artifact.

## Source Context

- Source artifacts:
- Governing architecture:
- Governing guidelines:
- Last updated:
- Maintained by: `agents/qa-architect.md`

## Decision Log

Record material QA strategy and project tool capability decisions. Do not leave ordinary QA choices as unexplained `TBD`s.

`Status` must use one of: `resolved`, `inferred`, `user-confirmed`, `selection-pending`, `externally-blocked`, `deferred`, `not-applicable`.

| Decision ID | Decision Area | Decision | Options Considered | Recommendation | Final Decision | Status | Source / Rationale | Owner / Resolution Trigger | Downstream Impact |
|---|---|---|---|---|---|---|---|---|---|
| `QA-DEC-001` | `<testing type | capability | tool | browser profile | evidence | data | gate | defect/waiver/retest>` | `<decision to make>` | `<options>` | `<recommended option>` | `<final decision or unresolved item>` | `<status>` | `<source paths and rationale>` | `<owner or trigger when unresolved>` | `<affected Develop/Test/Govern artifacts>` |

## Purpose

Document the approved QA strategy for the current project, including quality scope, test architecture, coverage model, environment strategy, test data strategy, quality governance, and CI/CD quality gates.

## Required Validation Capability Scope

This section is mandatory for every QA Strategy artifact. It decides which validation capabilities apply to the project before concrete tools are selected.

`Scope Status` must be one of `required`, `optional`, `deferred`, `not-applicable`, or `externally-blocked`.

| Capability | Scope Status | Applicability Rule | Capability Expectations | Evidence Expectations | Missing Evidence Disposition | Downstream Gate Impact | Source / Rationale |
|---|---|---|---|---|---|---|---|
| `unit-validation` | `<required | optional | deferred | not-applicable | externally-blocked>` | `<every slice | backend only | frontend logic only | other>` | `<service/domain/repository/mapper/validator/shared logic coverage>` | `<unit test command, report/log path, coverage note>` | `<pending | blocked | waived | not-applicable>` | `<Develop/Test/Govern impact>` | `<REQ/FLOW/ARCH/source or decision>` |
| `component-validation` | `<required | optional | deferred | not-applicable | externally-blocked>` | `<UI-bearing slices | complex forms/pages | shell components | other>` | `<component state, form validation, guards, emitted events, UI contract behavior>` | `<component spec command, report/log path, screenshots when applicable>` | `<pending | blocked | waived | not-applicable>` | `<Develop/Test/Govern impact>` | `<REQ/FLOW/MOCK/source or decision>` |
| `api-contract-validation` | `<required | optional | deferred | not-applicable | externally-blocked>` | `<API-bearing slices | integration boundaries | auth endpoints | other>` | `<request/response contracts, negative cases, auth/authorization, error shapes>` | `<API/contract test command and report/log path>` | `<pending | blocked | waived | not-applicable>` | `<Develop/Test/Govern impact>` | `<REQ/FLOW/API/source or decision>` |
| `browser-e2e-validation` | `<required | optional | deferred | not-applicable | externally-blocked>` | `<critical journeys | smoke routes | regression flows | other>` | `<route load, role journey, form submit, workflow outcome, browser profile>` | `<E2E command, report, screenshot, trace/video path>` | `<pending | blocked | waived | not-applicable>` | `<Develop/Test/Govern impact>` | `<REQ/FLOW/MOCK/source or decision>` |
| `visual-parity-validation` | `<required | optional | deferred | not-applicable | externally-blocked>` | `<required-parity mocks | global shell | responsive states | other>` | `<screen mock parity, UI contract continuity, shell/tokens/components/layout>` | `<screenshot/diff/manual review evidence path>` | `<pending | blocked | waived | not-applicable>` | `<Develop/Test/Govern impact>` | `<MOCK/DESIGN/source or decision>` |
| `accessibility-validation` | `<required | optional | deferred | not-applicable | externally-blocked>` | `<browser UI | regulated UX | keyboard flows | other>` | `<keyboard, focus, labels, semantic states, contrast>` | `<accessibility report/manual notes path>` | `<pending | blocked | waived | not-applicable>` | `<Develop/Test/Govern impact>` | `<REQ/FLOW/DESIGN/source or decision>` |
| `security-validation` | `<required | optional | deferred | not-applicable | externally-blocked>` | `<auth/RBAC/data/config/dependency changes | other>` | `<authorization, secrets, dependency, SAST, session, audit, abuse cases>` | `<security check report/log/review evidence path>` | `<pending | blocked | waived | not-applicable>` | `<Develop/Test/Govern impact>` | `<SEC/REQ/FLOW/source or decision>` |
| `test-data-management` | `<required | optional | deferred | not-applicable | externally-blocked>` | `<fixtures/seeds/personas/masked data/source files | other>` | `<repeatable setup, reset/isolation, persona/account/state coverage>` | `<fixture/seed/reset evidence path>` | `<pending | blocked | waived | not-applicable>` | `<Develop/Test/Govern impact>` | `<REQ/FLOW/DATA/source or decision>` |
| `data-quality-validation` | `<required | optional | deferred | not-applicable | externally-blocked>` | `<migration/import/reconciliation/reporting/data quality surfaces | other>` | `<counts, reconciliation, controlled values, dashboard/report accuracy, exception handling>` | `<query/report/reconciliation evidence path>` | `<pending | blocked | waived | not-applicable>` | `<Develop/Test/Govern impact>` | `<REQ/FLOW/DATA/source or decision>` |
| `performance-validation` | `<required | optional | deferred | not-applicable | externally-blocked>` | `<latency/data volume/rendering/load-sensitive flows | other>` | `<response/render/query thresholds, load or smoke performance checks>` | `<performance report/log path>` | `<pending | blocked | waived | not-applicable>` | `<Develop/Test/Govern impact>` | `<REQ/FLOW/ARCH/source or decision>` |

Capability scope rules:

- Preserve every row. Mark non-applicable capabilities `not-applicable` with rationale instead of deleting them.
- Scope decisions are separate from tool decisions. A capability can be `required` while tool selection remains `selection-pending`.
- Apply the Validation Capability Independence Rule from the Downstream Consumption Contract.

## Required Project Tool Capability Selection

This section is mandatory for every QA Strategy artifact. Preserve this heading and all tables in this section even when no concrete project tool is selected yet.

Project tool capabilities are project-local tools, scripts, dependencies, configuration files, and evidence outputs used to prove quality. They are not external provider integrations. Existing project dependencies, package scripts, generated tests, or prior implementation evidence are discovery evidence only; they do not approve a selected tool unless an approved project source or explicit user decision selects it.

## Required Stack-Aware QA Tooling Matrix

This section is mandatory for every QA Strategy artifact. Use `shared/qa-tooling-stack-matrix.md`, `shared/adlc-tech-stack-decision-contract.md`, HLD stack decisions, selected datastore guidance, and approved project constraints to map QA capability choices to the selected project stack.

Do not default to Node, Vitest, Angular TestBed, Playwright, MongoDB, PostgreSQL, Microsoft SQL, or any other tool/stack merely because the methodology supports it. Preserve candidate tools as candidates until confirmed by the user or approved project source.

| Selected Stack / Surface | Source Decision | Applicable QA Capabilities | Recommended Tool / Tool Family | Alternatives Considered | Selection Status | Evidence Implications | Downstream Impact |
|---|---|---|---|---|---|---|---|
| `<frontend/backend/datastore/integration/security/CI surface>` | `<HLD/QA-DEC/source>` | `<unit-validation; component-validation; api-contract-validation; data-quality-validation; etc.>` | `<tool/tool family or selection-pending>` | `<stack-aware alternatives>` | `<selected | selection-pending | not-applicable>` | `<reports/logs/screenshots/traces/query evidence>` | `<Develop/Test/Govern effect>` |

Stack-aware QA rules:

- For each selected frontend stack, record unit/component/browser/accessibility/visual candidates and whether each is selected, pending, or not applicable.
- For each selected backend/runtime stack, record unit/module/API/contract/security/performance candidates and whether each is selected, pending, or not applicable.
- For each selected datastore stack, record repository/migration/seed/reconciliation/data-quality/performance candidates and whether each is selected, pending, or not applicable.
- For unresolved stack decisions, record tool families as `selection-pending` and identify the owner/resolution trigger.
- Preserve capability independence even when one tool can execute multiple checks; evidence must still be recorded under the correct capability row.

### Capability Decision Matrix

Populate one row for every capability below. Add rows for additional project-local quality capabilities when requirements, flows, architecture, implementation evidence, or regulated evidence needs require them.

`Selection Status` must be one of `selected`, `selection-pending`, or `not-applicable`.

| Capability | Classification | Selection Status | Selected Tool | Candidate Tools / Observed Dependencies | Dependency / Provider Mode | Execution Location | Evidence Path Expectations | Source / Rationale |
|---|---|---|---|---|---|---|---|---|
| `browser-e2e-validation` | `project-tool-capability` | `<selected | selection-pending | not-applicable>` | `<tool or TBD>` | `<Playwright | Cypress | Selenium | WebdriverIO | manual route smoke | observed dependency | TBD>` | `project dependency` | `<local dev | CI | platform runner | browser | TBD>` | `<screenshots/traces/videos/reports/logs path expectations>` | `<REQ/FLOW/MOCK/source path or decision>` |
| `api-contract-validation` | `project-tool-capability` | `<selected | selection-pending | not-applicable>` | `<tool or TBD>` | `<runtime-native test runner | contract test framework | HTTP/API test harness | Pact | Supertest | observed dependency | TBD>` | `project dependency` | `<local dev | CI | platform runner | TBD>` | `<reports/logs/contract results path expectations>` | `<REQ/FLOW/API/source path or decision>` |
| `accessibility-validation` | `project-tool-capability` | `<selected | selection-pending | not-applicable>` | `<tool or TBD>` | `<Axe | Lighthouse | Playwright Axe | manual checklist | observed dependency | TBD>` | `project dependency` | `<local dev | CI | browser | manual | TBD>` | `<reports/screenshots/manual notes path expectations>` | `<REQ/FLOW/MOCK/accessibility source or decision>` |
| `visual-parity-validation` | `project-tool-capability` | `<selected | selection-pending | not-applicable>` | `<tool or TBD>` | `<Playwright screenshots | Storybook | visual diff tool | manual design review | observed dependency | TBD>` | `project dependency` | `<local dev | CI | browser | manual | TBD>` | `<screenshots/diffs/review notes path expectations>` | `<screen mock/design source or decision>` |
| `security-static-analysis` | `project-tool-capability` | `<selected | selection-pending | not-applicable>` | `<tool or TBD>` | `<ESLint security rules | npm audit | Semgrep | CodeQL | dependency scanner | observed dependency | TBD>` | `project dependency` | `<local dev | CI | TBD>` | `<reports/logs/findings path expectations>` | `<security/source path or decision>` |
| `security-validation` | `project-tool-capability` | `<selected | selection-pending | not-applicable>` | `<tool or TBD>` | `<security review checklist | auth/RBAC tests | secrets scan | dependency scan | SAST | observed dependency | TBD>` | `project dependency` | `<local dev | CI | platform runner | manual | TBD>` | `<security reports/logs/review evidence path expectations>` | `<security/source path or decision>` |
| `unit-validation` | `project-tool-capability` | `<selected | selection-pending | not-applicable>` | `<tool or TBD>` | `<runtime-native unit test runner | Vitest | Jest | pytest | xUnit | JUnit | observed dependency | TBD>` | `project dependency` | `<local dev | CI | TBD>` | `<reports/logs/coverage path expectations>` | `<REQ/FLOW/source path or decision>` |
| `component-validation` | `project-tool-capability` | `<selected | selection-pending | not-applicable>` | `<tool or TBD>` | `<framework component test harness | Angular TestBed | Testing Library | Storybook | Cypress Component | Playwright Component | observed dependency | TBD>` | `project dependency` | `<local dev | CI | browser | TBD>` | `<component test reports/logs/screenshots/coverage path expectations>` | `<REQ/FLOW/MOCK/source path or decision>` |
| `test-data-management` | `project-tool-capability` | `<selected | selection-pending | not-applicable>` | `<tool/script or TBD>` | `<seed scripts | fixtures | factories | masked data process | selected datastore setup scripts | observed dependency | TBD>` | `project dependency` | `<local dev | CI | database | TBD>` | `<seed logs/fixture paths/data setup evidence>` | `<data/source path or decision>` |
| `data-quality-validation` | `project-tool-capability` | `<selected | selection-pending | not-applicable>` | `<tool/script or TBD>` | `<database queries | reconciliation scripts | report assertions | dashboard metric checks | observed dependency | TBD>` | `project dependency` | `<local dev | CI | database | app | TBD>` | `<query logs/reconciliation reports/data-quality evidence paths>` | `<REQ/FLOW/DATA/source path or decision>` |

### Selection Criteria And Constraints

| Capability | Must Support | Constraints | Selection Criteria | Open Decision / Owner |
|---|---|---|---|---|
| `browser-e2e-validation` | `<critical journeys, route load, form submit, screenshots/traces, browser matrix>` | `<CI/browser/headless/data/auth limits>` | `<criteria>` | `<decision or owner>` |
| `api-contract-validation` | `<API schema, auth negative cases, request/response compatibility>` | `<runtime/data/env limits>` | `<criteria>` | `<decision or owner>` |
| `accessibility-validation` | `<keyboard, focus, labels, contrast, semantic states>` | `<manual/automation limits>` | `<criteria>` | `<decision or owner>` |
| `visual-parity-validation` | `<required-parity mocks, shell consistency, responsive states>` | `<screenshot/diff/manual review limits>` | `<criteria>` | `<decision or owner>` |
| `security-static-analysis` | `<SAST/dependency/secrets/config checks>` | `<tool availability/CI/privacy limits>` | `<criteria>` | `<decision or owner>` |
| `security-validation` | `<auth, authorization, session, audit, secrets, dependency, misuse/abuse checks>` | `<environment/credential/tooling/privacy limits>` | `<criteria>` | `<decision or owner>` |
| `unit-validation` | `<slice-local unit/service/domain/shared coverage>` | `<workspace/package limits>` | `<criteria>` | `<decision or owner>` |
| `component-validation` | `<component/page isolation behavior, component states, UI component contracts>` | `<frontend test environment/browser/component harness limits>` | `<criteria>` | `<decision or owner>` |
| `test-data-management` | `<fixtures/seeds/masked data/reset behavior>` | `<PII/credentials/env limits>` | `<criteria>` | `<decision or owner>` |
| `data-quality-validation` | `<counts, reconciliation, controlled values, dashboard/report accuracy, data exception handling>` | `<database/data-volume/source quality limits>` | `<criteria>` | `<decision or owner>` |

### Downstream Consumption Contract

For every capability marked `selected` or `selection-pending`, define how downstream activities must consume it.

Validation Capability Independence Rule:

- Each validation capability must be satisfied by evidence specific to that capability, or explicitly marked `not-applicable`, `waived`, `blocked`, or `pending`.
- Evidence from one capability must not be used to satisfy another capability.
- `unit-validation`, `component-validation`, `api-contract-validation`, `browser-e2e-validation`, `visual-parity-validation`, `accessibility-validation`, `security-validation`, and other selected capabilities remain independent downstream obligations unless the capability is explicitly dispositioned.

| Capability | Develop Slice Execution Plan Obligation | Slice Execution Records Obligation | Implement Slice Obligation | Test Stage Obligation | Govern / Dashboard Obligation |
|---|---|---|---|---|---|
| `<capability>` | `<map to affected slices, REQ/FLOW/MOCK refs, applicability, evidence expectations>` | `<preserve per-slice obligation, selected tool/status, blocker/waiver>` | `<create/update tests, fixtures, seeds, commands, evidence, failed-test disposition>` | `<reconcile evidence, defects, retests, central QA status>` | `<trace coverage, defects, waivers, readiness, release impact>` |

### Failure, Defect, Waiver, And Retest Policy

| Failure Type | Required Disposition | Defect Register Rule | Retest Rule | Release Impact |
|---|---|---|---|---|
| Product behavior failure | `<open defect>` | `<create/update DEF row>` | `<retest command/evidence required>` | `<blocks release unless accepted risk>` |
| Screen mock parity gap | `<defect or approved deviation>` | `<create/update DEF row unless approved deviation exists>` | `<review or rerun evidence required>` | `<blocks affected UI slice unless waived>` |
| Regression failure | `<open defect>` | `<create/update DEF row>` | `<regression retest required>` | `<blocks release unless accepted risk>` |
| Test data or fixture issue | `<blocker or defect>` | `<record if product/data behavior affected>` | `<rerun after data fix>` | `<blocks trustworthy validation>` |
| Tooling or environment failure | `<blocker>` | `<defect only if product behavior is implicated>` | `<rerun after tool/env fix>` | `<blocks validation, not necessarily product>` |
| Accepted risk or waiver | `<approved waiver>` | `<link accepted-risk disposition>` | `<not required unless waiver expires>` | `<release risk must be visible>` |

Capability selection rules:

- Do not hardcode Playwright, Cypress, Selenium, Lighthouse, Axe, ESLint, Pact, Vitest, Jest, Semgrep, CodeQL, or any other tool unless it is explicitly selected by project source or user decision.
- If an existing dependency, script, or prior test is found but no approved selection exists, record it as `Candidate Tools / Observed Dependencies` and set `Selection Status` to `selection-pending`.
- If a capability is not applicable, keep the row and record `not-applicable` with rationale in `Source / Rationale`.
- If a capability is `selection-pending`, identify the downstream activity or owner that must resolve it before it becomes an implementation gate.
- If a capability is `selected`, define the selected tool, execution location, evidence paths, affected slices or slice-selection rule, and failure/retest policy.
- The QA Strategy is incomplete if this section is absent, renamed beyond recognition, or contains only prose without the decision matrix.

## Required QA Coverage Model

This section is mandatory. Do not leave it as a checklist or high-level narrative. Populate the tables with project-specific coverage obligations traced to requirements, flows, features, slices when available, personas, data states, quality capabilities, evidence, and gate impact.

Coverage is authoritative for downstream Develop, Test, and Govern activities. The QA Strategy is incomplete if this section is missing, empty, or populated only with generic coverage categories.

### Requirement / Flow / Feature Coverage Matrix

Create one row for every materially testable requirement, flow, feature surface, or cross-cutting quality obligation. Use Requirements and Flow artifacts as primary sources; use Architecture/HLD, Experience Design, Solution, Feature End To End, and Screen Mock Inventory as supporting/checklist sources.

| Coverage ID | Requirement / Flow / Feature Source | Business Behavior To Prove | Personas / Roles | Positive Scenarios | Negative / Boundary Scenarios | Project Tool Capability | Evidence Expectations | Gate Impact |
|---|---|---|---|---|---|---|---|---|
| `COV-001` | `<REQ/FLOW/FEATURE/MOCK/source path>` | `<specific behavior>` | `<personas/roles>` | `<happy paths>` | `<negative, permission, edge, validation, data-state cases>` | `<capability from Required Project Tool Capability Selection>` | `<test cases, command output, screenshots, traces, API logs, data evidence>` | `<design readiness | implementation readiness | test readiness | release blocker | advisory>` |

### Persona And Role Coverage Matrix

Create one row for every persona, role, permission boundary, or user class that materially changes behavior, access, screen state, field visibility, action availability, data scope, or evidence expectations.

| Persona / Role | Requirements / Flows Covered | Screens / APIs / Data Scope | Allowed Behaviors | Denied Behaviors | Evidence Expectations | Open Gaps / Owner |
|---|---|---|---|---|---|---|
| `<persona or role>` | `<REQ/FLOW refs>` | `<screens, routes, APIs, data partitions>` | `<allowed actions/states>` | `<denied actions/states>` | `<positive and negative evidence>` | `<TBD/owner>` |

### Data And State Coverage Matrix

Create one row for every important data condition, lifecycle state, integration state, migration state, seeded fixture, account/persona condition, or environment condition required to make validation trustworthy and repeatable.

| Data / State Condition | Source | Affected Requirements / Flows / Slices | Setup / Fixture / Seed Need | Validation Expectations | Reset / Isolation Expectations | Evidence Path Expectations |
|---|---|---|---|---|---|---|
| `<state or data condition>` | `<REQ/FLOW/ARCH/DATA source>` | `<refs>` | `<fixture, seed, masked sample, account, source file>` | `<assertions/checks>` | `<reset/isolation expectations>` | `<logs/reports/screenshots/data evidence>` |

### Non-Functional And Cross-Cutting Coverage Matrix

Create one row for every applicable non-functional quality category. Keep rows that are pending or not applicable and record why.

| Quality Category | Applicability | Required Checks | Capability / Tool Status | Thresholds / Criteria | Evidence Expectations | Release Impact |
|---|---|---|---|---|---|---|
| Security / RBAC | `<applicable | pending | not-applicable>` | `<auth, authorization, secrets, dependency, SAST checks>` | `<selected/pending capability>` | `<thresholds or TBD>` | `<evidence>` | `<blocker/advisory>` |
| Accessibility | `<applicable | pending | not-applicable>` | `<keyboard, focus, labels, contrast, semantic states>` | `<selected/pending capability>` | `<standard or TBD>` | `<evidence>` | `<blocker/advisory>` |
| Visual parity | `<applicable | pending | not-applicable>` | `<screen mock parity, shell consistency, responsive states>` | `<selected/pending capability>` | `<required parity/deviation rules>` | `<evidence>` | `<blocker/advisory>` |
| Performance | `<applicable | pending | not-applicable>` | `<load, latency, query, rendering, data-volume checks>` | `<selected/pending capability>` | `<thresholds or TBD>` | `<evidence>` | `<blocker/advisory>` |
| Resilience / Recovery | `<applicable | pending | not-applicable>` | `<error handling, retry, fallback, empty/error states>` | `<selected/pending capability>` | `<criteria or TBD>` | `<evidence>` | `<blocker/advisory>` |
| Data quality / Migration | `<applicable | pending | not-applicable>` | `<profiling, reconciliation, gate, retention checks>` | `<selected/pending capability>` | `<criteria or TBD>` | `<evidence>` | `<blocker/advisory>` |

### Test Case And Evidence Inventory Expectations

Define how downstream Test artifacts must translate this coverage model into executable or reviewable evidence.

| Inventory Area | Required Contents | Traceability Keys | Producer Activity | Consumer Activity | Completion Rule |
|---|---|---|---|---|---|
| Test case catalog | `<test cases by coverage ID, persona, state, capability>` | `<REQ/FLOW/FEATURE/SLICE/MOCK/COV refs>` | `<activity>` | `<activity>` | `<what complete means>` |
| Regression suite | `<critical rerun set and triggers>` | `<COV/REQ/FLOW/SLICE refs>` | `<activity>` | `<activity>` | `<what complete means>` |
| QA status dashboard | `<coverage, pass/fail, pending, defects, waivers, retests>` | `<COV/SLICE/DEF refs>` | `<activity>` | `<activity>` | `<what complete means>` |
| Defect register | `<severity, priority, source, owner, retest, waiver>` | `<DEF/COV/REQ/FLOW/SLICE refs>` | `<activity>` | `<activity>` | `<what complete means>` |

## Additional QA Strategy Sections

Complete the following sections after the required capability selection and coverage model. Each section must contain project-specific detail and source trace notes, not only headings.

1. QA context and source set
2. quality scope
3. test strategy
4. test architecture and ownership model
5. automation approach and reusable test assets
6. project tool capability needs and selection status
7. test data strategy
8. environment strategy
9. browser support and execution profiles
10. API, integration, and message validation approach
11. non-functional testing approach
12. defect and quality governance
13. CI/CD quality gates
14. reporting and regulated evidence expectations
15. code-quality review and summary expectations
16. static-analysis metrics, thresholds, tools, commands, evidence paths, and reconciliation expectations
17. acceptance criteria, UAT scenario, evidence, signoff, and reconciliation expectations
18. regression impact, scope, suite, and execution expectations
19. risks, constraints, assumptions, and `TBD` gaps

## Source Trace Notes

- Add `Source trace:` notes to sections materially shaped by the current QA architecture run.
