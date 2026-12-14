# QA Strategy Activity Prompt

## Purpose

Use this prompt to create or refine the project-level QA Strategy under `stages/design/architecture-hld/qa-strategy.md`.

## Prompt

```text
Template structure: when a template is provided for an output artifact, preserve its section structure, heading order, required tables, and required metadata fields; add project-specific detail within that structure.

Use the Code Studio ADLC QA Strategy activity to create or refine the approved quality strategy for the current project.

This activity is governed by the `EAC-02.03 QA Strategy Closure Contract` at `activity-contracts/02-03-qa-strategy.contract.json`. Treat that contract as the executable Definition of Done. The prompt guides how to do the work; the contract determines whether the activity can be reported complete.

Adaptive Decision Closure: follow `agent-guidelines/adaptive-decision-closure-guidelines.md`, `agent-guidelines/adaptive-decision-closure-contract.md`, and the activity `adcGovernance` metadata. This activity is `checkpoint-governed`. It must decide and finalize the project-level QA strategy choices needed before downstream Develop and Test planning, including supported testing types, required project tool capabilities, selection status, evidence expectations, browser/support profiles, test data obligations, failure disposition, defect/waiver/retest policy, and quality gates. Resolve what is known from approved requirements, flows, architecture, design, solution artifacts, intake routing, and explicit user instructions. Interact with the user for mandatory human-confirmation decisions and any material QA choices that cannot be safely resolved. Do not leave ordinary QA strategy decisions as vague `TBD`s; use `selection-pending`, `externally-blocked`, `deferred`, `not-applicable`, or resolved statuses with owner, rationale, and downstream impact.

QA Decision Checkpoint: if required testing types, project tool capability selections, browser/evidence profiles, test data obligations, failure policy, or quality gates remain materially unresolved after source review, or if testing types, validation capability classes, or concrete tools/tool families are only inferred but not yet user-confirmed, do not finalize QA Strategy as a normal complete run. Present the contract fields with source evidence, rationale, and deferral impact, then ask the user to confirm, override, defer, mark externally blocked, or mark not applicable.

Project Tool Capability Checkpoint: concrete project tool choices for required QA capabilities are material decisions when they become downstream implementation gates. The absence of an application package manifest, test framework, CI configuration, or existing dependency is discovery evidence only; it is not by itself a valid reason to complete the QA Strategy with every required capability marked `selection-pending`. When the project stack is already selected, recommend a coherent baseline toolset for each required capability, identify alternatives, and run a Decision Checkpoint before completing the activity. Complete with `selection-pending` only when the user explicitly defers the selection, the choice is externally blocked, or a named downstream activity is explicitly assigned to make that selection.

SAA Checkpoint Pattern: when a QA or Project Tool Capability Decision Checkpoint is required, use the exact `SAA Checkpoint Response Block` from `agent-guidelines/adaptive-decision-closure-contract.md` in the user-visible response, `latest-run.md`, worklog, traceability, and handoff. The final assistant response for the run must include the full Decision Checkpoint, including the `Testing Capability Scope` table, the `Project Tool Capability Selection` table, and `Requested User Response` choices; do not only write the checkpoint to files and do not summarize it away. Stop before reporting normal completion until the user responds with confirm, override, defer, mark externally blocked, or not applicable.

Mandatory Human Confirmation: QA Strategy must run these two decision classes by the user before reporting the activity complete, even when the agent can infer or recommend a strong baseline:
- testing types and validation capability classes to support for the project, including what is required, optional, not applicable, or deferred
- concrete tools or tool families selected for each required project tool capability

For these two decision classes, present two concise recommendation tables before the detailed rationale, then ask the user to confirm, override, defer, mark externally blocked, or mark not applicable. Do not finalize `qa-strategy.md` with inferred or selected testing types/tools unless the user has confirmed or explicitly deferred them during the run.

First table: `Testing Capability Scope`. Use exactly these columns:

| QA Capability | Recommended Scope | Options Considered | Tool Names |
| --- | --- | --- | --- |

Second table: `Project Tool Capability Selection`. Use exactly these columns:

| QA Capability | Recommended Tool / Tool Family | Options Considered | Tool Names |
| --- | --- | --- | --- |

Both tables must include rows for supported testing types, validation capability classes, and project tool capabilities that materially affect downstream Develop and Test work. At minimum, include separate rows for `unit-validation`, `component-validation`, `api-validation`, `browser-e2e-validation`, `visual-parity-validation`, `accessibility-validation`, `security-validation`, `performance-validation`, `test-data-management`, `evidence-capture`, `defect-retest-policy`, and any project-specific regulated evidence or migration/data-quality capabilities. Keep each recommendation short and decision-ready. In the scope table, `Recommended Scope` must state whether the capability is required, optional, deferred, not applicable, or externally blocked. In the tool-selection table, put concrete tool names or tool families in `Tool Names` when known, such as Playwright, Vitest, Jest, Angular TestBed, Fastify inject, Postman/Newman, k6, Lighthouse, axe, Semgrep, npm audit, gitleaks, or project-approved alternatives; use `selection-pending`, `not-applicable`, or `none` when no named tool is approved. Richer rationale, source evidence, trade-offs, coverage boundaries, and deferral impact must live below the tables, not inside the table cells.

Run this activity through `qa-architect`. `qa-architect` owns the QA Strategy baseline and should not perform implementation, feature slicing, or test execution from this prompt.

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench. Treat the local SAA methodology package as binding:
- read `code-studio-adlc-methodology.md`
- read `agents.md`
- read `stages/00-project-intake/intake-analysis/intake-analysis.md` when present as the intake classification and source-routing map
- read raw Project Intake sources classified as QA-Strategy-relevant, especially enterprise-mandated tools, CI limitations, browser support requirements, regulated evidence needs, test environment constraints, and quality gate signals
- read approved requirements artifacts under `stages/plan/requirements/`
- read current flow artifacts under `stages/design/flow/`
- read current architecture artifacts under `stages/design/architecture-hld/`, excluding any stale `qa-strategy.md` content unless this is a revision
- read `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html` when present for accessibility, visual parity, responsive behavior, and shell consistency expectations during revisions
- read `stages/design/solution/solution.md` and `stages/design/solution/feature-end-to-end-architecture.md` only when present during revision runs; do not require Solution Design or Feature End To End for the baseline QA Strategy immediately after HLD
- read `engineering-guidelines/core-engineering-guidelines.md`
- read `shared/qa-tooling-stack-matrix.md`
- read `shared/adlc-tech-stack-decision-contract.md`
- read applicable tech-stack guidelines under `techstack-guidelines/`
- read `templates/stage-artifacts/architecture/qa-strategy-template.md`
- read `activity-contracts/02-03-qa-strategy.contract.json`

Your job in this activity is to define the project-level QA strategy, not to choose a specific feature-slice implementation plan and not to run tests.

QA Strategy rules:
- treat Requirements, Flow, and Architecture/HLD as the primary sources for quality scope, critical journeys, UAT obligations, browser-facing behavior, regulated evidence needs, acceptance coverage, testability posture, quality gates, environment assumptions, and architecture-level tool constraints
- use Experience Design, Solution, Feature End To End, Screen Mock Inventory, and implementation evidence as supporting/checklist sources during later revision runs; do not block the baseline QA Strategy because those downstream artifacts do not exist yet
- preserve enterprise-mandated tools, CI limitations, browser support requirements, and regulated evidence needs captured during Intake Classification
- identify project tool capability needs generically, such as `browser-e2e-validation`, `api-contract-validation`, `accessibility-validation`, `visual-parity-validation`, `security-static-analysis`, `unit-validation`, `component-validation`, and `test-data-management`, without hardcoding a tool such as Playwright unless the project sources or user explicitly select it
- include the template heading `Required Validation Capability Scope` and populate every capability row from the template before tool selection; do not rename, omit, or collapse this section into prose
- in `Required Validation Capability Scope`, explicitly decide scope status, applicability rule, capability expectations, evidence expectations, missing evidence disposition, downstream gate impact, and source/rationale for `unit-validation`, `component-validation`, `api-contract-validation`, `browser-e2e-validation`, `visual-parity-validation`, `accessibility-validation`, `security-validation`, `test-data-management`, `data-quality-validation`, `performance-validation`, and any project-specific capability
- distinguish capability scope from tool selection: a capability may be `required` even when the tool is still `selection-pending`
- apply the Validation Capability Independence Rule: each validation capability must be satisfied by capability-specific evidence or explicitly marked `not-applicable`, `waived`, `blocked`, or `pending`; evidence from one capability must not be used to satisfy another capability
- treat `unit-validation` and `component-validation` as independent downstream obligations from `browser-e2e-validation`, `api-contract-validation`, `visual-parity-validation`, accessibility, security, and other capabilities
- obtain mandatory human confirmation for the supported testing types and validation capability classes before reporting the activity complete
- obtain mandatory human confirmation for selected concrete tools or tool families before reporting the activity complete
- include the template heading `Required Project Tool Capability Selection` and all of its subsections from `templates/stage-artifacts/architecture/qa-strategy-template.md`: `Capability Decision Matrix`, `Selection Criteria And Constraints`, `Downstream Consumption Contract`, and `Failure, Defect, Waiver, And Retest Policy`; do not rename or omit this section even when no tool is selected yet
- populate every required capability row from the template; keep rows that are not applicable and mark them `not-applicable` with rationale rather than deleting them
- include the template heading `Required QA Coverage Model` and all of its subsections from `templates/stage-artifacts/architecture/qa-strategy-template.md`: `Requirement / Flow / Feature Coverage Matrix`, `Persona And Role Coverage Matrix`, `Data And State Coverage Matrix`, `Non-Functional And Cross-Cutting Coverage Matrix`, and `Test Case And Evidence Inventory Expectations`; do not rename, omit, or leave this section as a checklist
- build the baseline coverage model from Requirements, Flow, and Architecture/HLD as primary sources; use Experience Design, Solution, Feature End To End, and Screen Mock Inventory as supporting/checklist sources when present during revision runs
- populate coverage rows with concrete project-specific obligations, not generic categories; every materially testable requirement, flow, feature surface, persona/role variant, data/lifecycle state, and cross-cutting quality obligation must have a coverage row or an explicit `TBD` gap with owner/disposition
- for UI-bearing requirements and flows, include persona/role-specific screen state, field/action availability, shell consistency, accessibility, visual parity, responsive behavior, and evidence expectations
- for API/data/migration/security requirements and flows, include positive, negative, boundary, permission, data-state, reconciliation, and failure-mode coverage expectations
- map each coverage row to a project tool capability from `Required Project Tool Capability Selection`; if the capability is `selection-pending`, keep the coverage obligation active and identify the evidence approach until tool selection is resolved
- define how the coverage model will be consumed by downstream test-case catalog, regression suite, QA status dashboard, defect register, slice execution records, and Govern traceability
- evaluate existing project dependencies, package scripts, configuration files, test files, and prior implementation evidence as candidate evidence only; the mere presence or prior use of Playwright, Cypress, Selenium, Vitest, Jest, ESLint, Pact, Lighthouse, Axe, Semgrep, CodeQL, or another tool does not by itself approve that tool as the project selection
- if Playwright or any alternative is already installed or used, record it as a candidate or current observed dependency unless an approved project source or explicit user instruction selects it for the capability
- when a project tool capability is needed but the concrete tool is not yet selected, record the capability as `selection-pending` with selection criteria, constraints, candidate tool families, evidence expectations, and the downstream activity that must resolve it
- if any required project tool capability remains `selection-pending`, first run the Project Tool Capability Checkpoint; do not report the activity complete merely because the repository has not been bootstrapped yet
- for an already selected stack, use `shared/qa-tooling-stack-matrix.md` to include recommended baseline tools by capability before asking the user to confirm or override; map browser-e2e and visual parity candidates, API/contract candidates, unit-validation candidates, component-validation candidates, accessibility candidates, security-static-analysis candidates, test-data-management candidates, performance candidates, code-quality candidates, migration/data-quality candidates, and datastore-specific candidates to the selected frontend/backend/datastore stack
- include the template heading `Required Stack-Aware QA Tooling Matrix` and populate the selected-stack rows before finalizing; do not assume Node/Vitest, Angular TestBed, Playwright, MongoDB, PostgreSQL, Microsoft SQL, or any other stack/tool unless selected or explicitly user-confirmed
- when the selected stack includes Python, .NET, Java, MongoDB, PostgreSQL, or Microsoft SQL, carry forward the relevant unit, component/module, API/contract, repository, migration, data-quality, security, and performance candidate tools from `shared/qa-tooling-stack-matrix.md`
- if the agent recommends a full baseline toolset, still stop for user confirmation before finalizing; correct recommendation is not the same as approval
- distinguish project dependency based capabilities from external tool based capabilities when evidence, installation, execution location, or governance differs
- define how QA evidence should map back to requirements, flows, screen mocks, feature surfaces, and later slice implementation records
- define how each selected or pending capability flows into `03.01 Develop Slice Execution Plan`, `03.02 Slice Execution Records`, `03.03 Implement Slice`, `05 Test`, and Govern readiness; this must include failed-test disposition, defect/blocker/waiver handling, retest expectations, and dashboard/QA-status rollup expectations
- define browser support and execution profiles for `browser-e2e-validation`, including supported browser families or `TBD`, headed/headless expectation, local/CI/platform-runner expectation, and screenshot/trace/report evidence paths
- define test data obligations for capabilities that need fixtures, seeds, masked data, accounts, personas, source files, database state, or reset behavior
- define what happens when a selected capability check fails: classification, defect/register update, blocker or waiver, retest evidence, and release impact
- define expected quality gates for design readiness, implementation readiness, build readiness, review/verification, and governed release evidence, but do not change downstream stage artifacts from this activity
- record `TBD` for unsettled tool choices, unsupported CI/browser constraints, test data gaps, environment gaps, and evidence gaps
- cite source artifact paths for material QA decisions

Expected outputs:
- `stages/design/architecture-hld/qa-strategy.md`
- `stages/design/architecture-hld/qa-strategy/latest-run.md`
- `stages/design/architecture-hld/qa-strategy/agent-run-record/<run-timestamp>/qa-architect-worklog.md`
- `stages/design/architecture-hld/qa-strategy/agent-run-record/<run-timestamp>/qa-architect-traceability.md`
- `stages/design/architecture-hld/qa-strategy/agent-run-record/<run-timestamp>/qa-architect-handoff.md`

Completion criteria:
- QA Strategy captures quality scope, coverage model, tool capability needs, browser/evidence constraints, test data/environment expectations, quality gates, and traceability expectations
- the artifact is incomplete if the `Required Validation Capability Scope` heading is absent, renamed beyond recognition, missing required capability rows, or populated only with generic placeholders
- project-level tool choices remain project decisions, with a populated `Required Project Tool Capability Selection` section, every required capability row retained, and selection-pending capability records where the methodology should not hardcode a specific tool
- the artifact is incomplete if the `Required Project Tool Capability Selection` heading, `Capability Decision Matrix`, `Selection Criteria And Constraints`, `Downstream Consumption Contract`, or `Failure, Defect, Waiver, And Retest Policy` subsections are absent
- the artifact is incomplete if the `Required Stack-Aware QA Tooling Matrix` heading is absent or fails to map selected frontend/backend/datastore stack decisions to capability-specific tool candidates, selected tools, selection-pending tools, and evidence implications
- the artifact is incomplete if the `Required QA Coverage Model` heading, `Requirement / Flow / Feature Coverage Matrix`, `Persona And Role Coverage Matrix`, `Data And State Coverage Matrix`, `Non-Functional And Cross-Cutting Coverage Matrix`, or `Test Case And Evidence Inventory Expectations` subsections are absent, empty, or filled only with generic placeholders
- each material requirement/flow must be traceable to at least one coverage obligation or an explicit `TBD` gap with owner/disposition
- downstream Screen Mock Planning, Develop planning, slice implementation, build, verification, and govern activities can consume the strategy without rediscovering QA obligations
- the QA Strategy includes a decision log for material QA and capability-selection decisions, including every selected, selection-pending, not-applicable, externally-blocked, or deferred capability decision
- material QA strategy and capability decisions are either resolved, user-confirmed, externally blocked, or explicitly user-deferred through a Decision Checkpoint before the activity is reported complete
- every required project tool capability is either selected, not-applicable, externally blocked, or explicitly user-deferred through a Project Tool Capability Checkpoint before the activity is reported complete
- supported testing types and selected tools/tool families have been explicitly user-confirmed, user-overridden, user-deferred, or externally blocked during the run
- any required QA or Project Tool Capability Decision Checkpoint uses the SAA checkpoint response block and is recorded in `latest-run.md`, worklog, traceability, and handoff
- validate closure against `activity-contracts/02-03-qa-strategy.contract.json`; preferred command when Node is available from the project root: `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.03`
```
