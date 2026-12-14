# Low-Level Design

Use this template for slice-local design under `slices/<slice-key>/low-level-design.md`.

## Slice Context

- Slice ID: `<Sx>`
- Slice name: `<name>`
- Governing plan:
- Source architecture:
- Status: `<draft | approved | superseded>`

## Outcome

- User or business outcome:
- Delivery surface: `<frontend | backend | data | integration | full-stack>`

## Design Detail

- Route or entry point:
- Route, resolver, guard, component, and state boundaries:
- Backend endpoint or endpoints:
- Request params:
- Request body:
- Validation expectations:
- Response DTO shape:
- Response field semantics:
- Contract files or shared types to create or update:
- Collection, query, read source, write target, and field-selection choices:
- Mapping from persistence shape to API DTO:
- Loading, empty, degraded, unauthorized, and error states:
- Security:
- Observability:

## Dependencies

- Upstream artifacts:
- Shared platform prerequisites:
- External systems:
- Test data:

## Authoritative Screen Mocks

Use this section for UI-bearing slices. Copy the slice-to-mock mapping from `stages/develop/implementation-plan/implementation-plan.md` and `stages/develop/prompt-library/prompt-index.md`; do not rediscover or reinterpret it from broad upstream sources unless a blocker or conflict is recorded.

| Mock ID | Mock Path | UI Contract Path | Authority | Parity Readiness | Required Parity Scope | Design-System Dependencies | Implementation Obligation | Notes |
|---|---|---|---|---|---|---|---|---|
| `<mock-id or not-applicable>` | `<stages/design/ui-design/screen-mocks/...html or n/a>` | `<stages/design/ui-design/screen-mocks/...ui-contract.md or n/a>` | `<required parity | close reference | inspiration only | not-applicable>` | `<planned | generated | review-ready | approved | blocked | deferred | not-applicable>` | `<labels/fields/actions/states/shell/etc.>` | `<tokens/components/shell regions/layout primitives>` | `<binding | reference | not-applicable>` | `<notes>` |

Screen mock notes:

- UI-bearing slice mock coverage:
- Missing or blocked mocks:
- Approved deviations:

## Mock-To-Flow Implementation Map

Use this section for UI-bearing slices before prompt authoring and implementation. The feature implementer owns this reasoning. Do not require the planner or prompt librarian to prescribe route/state placement, but do not implement until every mapped mock has a placement decision.

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Flow Step / User Intent | Owning Component / Files | Design-System Mapping | Parity Obligation | Prior Slice Parity To Preserve | Notes |
|---|---|---|---|---|---|---|---|---|---|
| `<mock-id>` | `<ui-contract path or n/a>` | `<route screen | page state | modal/dialog | inline panel | post-submit state | empty/error state | reusable component | reference-only>` | `<route, state trigger, action, or n/a>` | `<flow step>` | `<planned files/components>` | `<tokens/components/classes/primitives>` | `<required parity | close reference | inspiration only | not-applicable>` | `<slice/mock/route or none>` | `<notes/deviation/blocker>` |

Mock-to-flow notes:

- Route screens:
- Modal/dialog/state mocks:
- Inline/reference-only mocks:
- Prior slice parity preservation obligations:
- Blocked placement decisions:

## Delta Alignment

Use this section for brownfield, modernization, support, or maintenance slices. Cite applicable target-state delta IDs, current-state evidence, preservation rules, and regression-risk entries.

| Delta ID | Current-State Evidence | Target-State Obligation | Preservation Rule | Regression-Risk Link | Status |
|---|---|---|---|---|---|
| `<DELTA-####>` | `<current-state path or observation>` | `<target obligation>` | `<preserve rule or n/a>` | `<risk/gate id or n/a>` | `<in-scope | deferred | blocked | not-applicable>` |

Delta notes:

- Current behavior to preserve:
- Approved behavior changes:
- Defective current behavior:
- Non-goals:
- Blocked or missing delta inputs:

## Acceptance And Verification Notes

- Acceptance signals:
- Required tests:
- Manual checks:
- Evidence expected:
- Quality and verification targets:

## Acceptance Criteria And UAT Planning

Identify acceptance criteria and UAT scenarios expected for this slice. These planned acceptance/UAT items should be carried into the feature prompt and reconciled into `stages/test/acceptance-uat-matrix.md`.

| AC ID | User Outcome Or Business Rule | Acceptance Criterion | Validation Method | UAT Scenario | Signoff Required | Evidence Expected |
|---|---|---|---|---|---|---|
| `<AC-####>` | `<outcome or rule>` | `<criterion>` | `<automated test | manual verification | UAT scenario | design review | demo | other>` | `<scenario or n/a>` | `<yes | no | blocked | not-applicable>` | `<evidence>` |

Acceptance/UAT planning notes:

- Acceptance criteria:
- UAT scenarios:
- Stakeholder or signoff owner:
- Deferred or blocked criteria and reason:
- Not-applicable rationale:

## Test Case Planning

Identify functional, integration, and performance test cases expected for this slice. These planned cases should be carried into the feature prompt and reconciled into `stages/test/test-case-catalog.md`.

| Test Case ID | Category | Scenario Type | Description | Expected Automation | Required | Evidence Expected |
|---|---|---|---|---|---|---|
| `<TC-####>` | `<functional | integration | performance>` | `<happy-path | alternate-path | validation | error-handling | authorization | edge-case | state-transition | workflow-decision | api-contract | frontend-backend | persistence | external-system | event-message | auth-session | retry-timeout | data-mapping | response-time | query-latency | payload-size | throughput | concurrency | memory-runtime | large-dataset | benchmark | other>` | `<scenario>` | `<unit | integration | e2e | contract | performance | manual | not-applicable>` | `<yes | no | deferred | blocked>` | `<evidence>` |

Test case planning notes:

- Functional cases:
- Integration cases:
- Performance cases:
- Deferred or blocked cases and reason:

## Regression Impact Planning

Identify existing behavior that could be affected by this slice. These planned regression checks should be carried into the feature prompt and reconciled into `stages/test/regression-test-suite.md`.

| Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Required Check | Evidence Expected | Notes |
|---|---|---|---|---|---|---|
| `<feature | flow | API | route | contract | data path | UI shell | integration | auth | performance | other>` | `<behavior>` | `<frontend | backend | full-stack | data | integration | shared | infrastructure>` | `<smoke | targeted | full-suite | release-regression | not-applicable>` | `<command or check>` | `<evidence>` | `<notes>` |

Regression planning notes:

- Existing behavior at risk:
- Regression checks required:
- Regression checks deferred or blocked:
- Not-applicable rationale:

## Test Environment And Tooling Needs

Identify tools, commands, runtimes, data, credentials, dependency strategy, and execution environments needed for planned tests. These needs should be carried into the feature prompt and reconciled into `stages/test/test-environment-tooling-matrix.md`.

| Test Category | Required Tool | Selected Stack / Tool Family | Command | Execution Environment | Runtime Or Service | Data Setup | Credentials Or Secrets | Dependency Strategy | Readiness Risk |
|---|---|---|---|---|---|---|---|---|---|
| `<unit | functional | integration | performance | static-analysis | accessibility | visual-parity | security>` | `<tool or n/a>` | `<Angular | React | Node | Python | .NET | Java | MongoDB | PostgreSQL | Microsoft SQL | browser | security | performance | mixed | not-applicable | selection-pending>` | `<command or n/a>` | `<local | CI | shared-env | external-sandbox | manual | not-applicable>` | `<app | browser | backend | database | queue | mock-server | external-service | load-runner | n/a>` | `<seeded | fixture | generated | masked | existing | n/a>` | `<required | not-required | blocked | pending>` | `<mock | stub | local | container | sandbox | real-service | n/a>` | `<risk or none>` |

Environment and tooling notes:

- Local-only needs:
- CI needs:
- Shared or sandbox environment needs:
- Data setup needs:
- Credential or secret needs:
- Dependency mock/stub/real-service choices:
- Blocked or unavailable items:

## Project Tool Capability Obligations

Copy this mapping from the Develop Slice Execution Plan and Slice Execution Records. Use it to decide which executable tests, fixtures, seed data, evidence, and blockers are in scope for this slice.

| Capability | Applicability | Selected Tool | Selected Stack / Tool Family | Required Tests / Checks | Required Test Data | Evidence Expected | Status | Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| `<unit-validation | component-validation | api-contract-validation | browser-e2e-validation | accessibility-validation | visual-parity-validation | security-static-analysis | other>` | `<required | recommended | not-applicable | blocked>` | `<tool | TBD | not-applicable>` | `<Angular | React | Node | Python | .NET | Java | MongoDB | PostgreSQL | Microsoft SQL | browser | security | performance | mixed | not-applicable | selection-pending>` | `<tests/checks>` | `<fixture/seed/account/customer/etc.>` | `<reports/logs/screenshots/traces/path>` | `<ready | selection-pending | blocked | waived | not-applicable>` | `<waiver/blocker/rationale>` |

Project tool capability notes:

- Validation Capability Independence Rule: each capability must have capability-specific evidence or an explicit `not-applicable`, `waived`, `blocked`, or `pending` disposition. Evidence from one capability must not be used to satisfy another capability.
- `unit-validation` and `component-validation` must remain separate rows when applicable. Browser E2E, API, visual parity, or manual evidence must not close either obligation.
- Preserve explicit rows for every QA Strategy capability selected, required, selection-pending, deferred, or marked not-applicable by the plan. Do not omit a capability row because it appears irrelevant.
- Preserve the selected stack/tool-family for every capability row. Capability evidence must use the selected family or record an approved substitution, blocker, waiver, or not-applicable disposition.
- This slice cannot be marked `verified` unless every required capability row has capability-specific evidence or an explicit `waived`, `blocked`, `pending`, or `not-applicable` disposition with rationale, owner, and downstream impact.
- Required executable tests to create or update:
- Slice-local fixtures, seeds, or data helpers:
- Cross-slice or central test data needs:
- Capability blockers:
- Waivers or accepted risks:

## Security Assurance Planning

Identify security-sensitive surfaces and required security checks for this slice. These checks should be carried into the feature prompt and reconciled by `security-agent` into `stages/design/architecture-hld/security-assurance-summary.md`.

| Security Area | Applicability | Required Check | Tool Or Review | Evidence Expected | Notes |
|---|---|---|---|---|---|
| SAST | `<required | not applicable | deferred | blocked>` | `<rule set or scope>` | `<tool or review>` | `<evidence>` | `<notes>` |
| Secrets scanning | `<required | not applicable | deferred | blocked>` | `<scope>` | `<tool>` | `<evidence>` | `<notes>` |
| Dependency/SCA scanning | `<required | not applicable | deferred | blocked>` | `<manifest or package scope>` | `<tool>` | `<evidence>` | `<notes>` |
| Security code review | `<required | not applicable | deferred | blocked>` | `<auth | data | API | integration | config | logging | dependency | other>` | `<review>` | `<evidence>` | `<notes>` |

Security planning notes:

- Security-sensitive surfaces:
- Sensitive data or secrets:
- Dependency or package changes:
- Auth/authz impact:
- Integration or external trust boundary impact:
- Deferred or blocked security checks:

## Quality Gate Checklist

Use this checklist to define which gates apply before prompt authoring and implementation begin. Mark each gate as `required`, `not applicable`, `deferred`, or `blocked`, and record the reason for anything other than `required`.

| Gate | Applicability | Expected Command Or Check | Evidence Required | Notes |
|---|---|---|---|---|
| Unit tests | `<required | not applicable | deferred | blocked>` | `<command or check>` | `<evidence>` | `<notes>` |
| Integration tests | `<required | not applicable | deferred | blocked>` | `<command or check>` | `<evidence>` | `<notes>` |
| API or contract tests | `<required | not applicable | deferred | blocked>` | `<command or check>` | `<evidence>` | `<notes>` |
| Lint | `<required | not applicable | deferred | blocked>` | `<command or check>` | `<evidence>` | `<notes>` |
| Typecheck or compile | `<required | not applicable | deferred | blocked>` | `<command or check>` | `<evidence>` | `<notes>` |
| Build | `<required | not applicable | deferred | blocked>` | `<command or check>` | `<evidence>` | `<notes>` |
| Accessibility | `<required | not applicable | deferred | blocked>` | `<command or check>` | `<evidence>` | `<notes>` |
| Visual or mock parity | `<required | not applicable | deferred | blocked>` | `<command or check>` | `<evidence>` | `<notes>` |
| Data setup or migration validation | `<required | not applicable | deferred | blocked>` | `<command or check>` | `<evidence>` | `<notes>` |
| Security or authorization check | `<required | not applicable | deferred | blocked>` | `<command or check>` | `<evidence>` | `<notes>` |
| Project tool capability checks | `<required | not applicable | deferred | blocked>` | `<command or check>` | `<evidence>` | `<notes>` |

Quality gate notes:

- Required gates:
- Deferred gates and owner:
- Blocked gates and blocker:
- Gates intentionally not applicable:

## Risks And TBDs

- `<risk or open question>`
