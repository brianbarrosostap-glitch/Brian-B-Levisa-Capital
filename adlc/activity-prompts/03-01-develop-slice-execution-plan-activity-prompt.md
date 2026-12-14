# Develop Slice Execution Plan Activity Prompt

## Purpose

Use this prompt to create or refine the staged slice execution plan under `stages/develop/implementation-plan/`.

## Prompt

```text
Template structure: when a template is provided for an output artifact, preserve its section structure, heading order, required tables, and required metadata fields; add project-specific detail within that structure.

Use the Code Studio ADLC Develop Slice Execution Plan activity to create or refine the governed slice execution plan for current project.

This activity is governed by the `EAC-03.01 Develop Slice Execution Plan Closure Contract` at `activity-contracts/03-01-develop-slice-execution-plan.contract.json`. Treat that contract as the executable Definition of Done. The prompt guides how to do the work; the contract determines whether the activity can be reported complete.

Run this stage through `application-implementation-planner`. `application-implementation-planner` owns the active implementation plan and should conclude the stage after reconciling the latest upstream and downstream handoffs.

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench. Read:
- `code-studio-adlc-methodology.md`
- `agents.md`
- `stages/00-project-intake/intake-analysis/intake-analysis.md` only as the Intake Classification source-routing map when provenance or an unresolved planning gap requires raw Project Intake review
- relevant raw Project Intake material under `stages/00-project-intake/` only when the Intake Classification map identifies it as relevant to unresolved prerequisites, externally supplied assets, or brownfield codebase evidence that has not yet been promoted
- `stages/design/solution/solution.md`
- `engineering-guidelines/core-engineering-guidelines.md`
- `stages/design/architecture-hld/high-level-design.md`
- `stages/design/architecture-hld/current-state-architecture.md` when present
- `stages/design/solution/target-state-delta.md` when present
- `stages/test/regression-risk-assessment.md` when present
- approved requirements and flows only as supporting context when the distilled architecture artifacts do not already settle sequencing decisions
- `stages/design/ui-design/screen-mocks/screen-mock-inventory.md` and generated mocks under `stages/design/ui-design/screen-mocks/` when present
- relevant solution-stage handoffs
- relevant integration, MongoDB, QA, and security handoffs
- `stages/design/architecture-hld/security-strategy.md` and `stages/design/architecture-hld/security-assurance-summary.md` when present
- `stages/design/architecture-hld/qa-strategy.md` for project tool capability needs, selected or pending tools, browser support, CI limitations, regulated evidence, test data strategy, and quality gates
- `shared/qa-tooling-stack-matrix.md` for stack-aware QA/tool-family options and downstream evidence expectations
- `docs/tech-stack-extension-verification-checklist.md`
- existing plan artifacts under `stages/develop/implementation-plan/`
- downstream evidence if the plan is being revised after implementation has started
- `activity-contracts/03-01-develop-slice-execution-plan.contract.json`

Your job in this stage is to break the work into explicit, sequenced, reviewable delivery slices across the whole application.

Create or refine the active implementation plan using `templates/stage-artifacts/plan/implementation-plan-template.md` as the required structure for reusable planning coverage. Ensure the plan records phases, canonical slice IDs, dependencies, prerequisites, readiness, blockers, immediately authorable slices, and `TBD` escalation points in the template sections.

Planning-stage rules:
- use a single canonical slice-id convention every time: `S0`, `S1`, `S2`, and so on in ascending sequence
- preserve the approved stack baseline from `stages/design/solution/solution.md`, feature end-to-end architecture, and HLD; do not switch frontend framework, backend runtime, datastore, identity provider, hosting model, or delivery stack unless an approved source explicitly revises that decision
- when the approved architecture states Angular, plan Angular frontend slices and do not describe them as React or MERN-oriented
- when a non-MEAN/MERN backend/runtime or non-MongoDB datastore is selected or materially considered, use `docs/tech-stack-extension-verification-checklist.md` to verify every affected slice carries selected stack/tool-family context, specialist routing, evidence expectations, and anti-regression constraints
- assign each delivery slice exactly one slice id in that convention and treat that id as the durable key for downstream prompt authoring, implementation, review, verification, and dashboard parsing
- do not invent alternate slice-id prefixes, separators, zero-padding rules, descriptive ids, or per-project naming variants
- when revising a plan, preserve existing canonical slice ids for surviving slices unless a deliberate planner-owned renumbering is required; if renumbering happens, reconcile all affected downstream references explicitly
- do not assume every slice is ready just because it exists in requirements
- reflect real upstream constraints
- prefer `stages/design/solution/solution.md`, the feature end-to-end architecture blueprint when present, and specialist handoffs as the main planning surfaces instead of rebuilding the plan from raw upstream documents each time
- do not plan directly from raw intake when the required generated stage artifact is missing; use Intake Classification only to locate raw evidence for a material gap, and otherwise mark the dependency blocked or request promotion by the owning activity
- treat approved imported design artifacts as binding planning inputs from solution onward unless they are explicitly marked reference-only, deferred, non-applicable, or superseded
- do not reduce authoritative design, shell, or mock obligations to vague visual notes; carry their exact authority and gating impact into the plan
- own the first final mapping from slice IDs to screen mocks and UI contracts: for every UI-bearing slice, populate `Required Screen Mock IDs`, `Required Mock Paths`, `Required UI Contract Paths`, and `Mock Authority` from `screen-mock-inventory.md`, generated mock evidence, and UI contract sidecars
- do not expect `screen-mock-inventory.md` to contain final slice IDs; it is generated before the implementation plan and should be treated as requirement/flow/feature/capability mapping input
- mark UI-bearing slices `blocked` or add `mock-approval` / `ui-contract-approval` prerequisites when required-parity mocks or UI contract sidecars are missing, blocked, deferred, not generated, or not approved enough for implementation
- mark non-UI/backend/data/integration slices `not-applicable` for screen mocks with rationale rather than leaving mock mapping blank
- map QA Strategy project tool capability decisions into `Project Tool Capability Plan` for every slice
- preserve the QA Strategy `Required Stack-Aware QA Tooling Matrix` selections in every applicable `Project Tool Capability Plan` row; record `Selected Stack / Tool Family` separately from the concrete `Selected Tool`
- do not default to Node/Vitest, Angular TestBed, Playwright, MongoDB, PostgreSQL, Microsoft SQL, Python, .NET, Java, or any other stack/tool family merely because the methodology supports it; carry only selected, selection-pending, blocked, waived, or not-applicable choices from approved sources
- every slice must receive explicit `Project Tool Capability Plan` rows for every capability selected, required, selection-pending, deferred, or marked not-applicable by QA Strategy; do not omit a capability row because it appears irrelevant
- for each slice, record whether capabilities such as `unit-validation`, `component-validation`, `api-contract-validation`, `browser-e2e-validation`, `accessibility-validation`, `visual-parity-validation`, and `security-static-analysis` are required, recommended, blocked, waived, or not applicable
- apply the Validation Capability Independence Rule: each validation capability must be satisfied by capability-specific evidence or explicitly marked `not-applicable`, `waived`, `blocked`, or `pending`; evidence from one capability must not be used to satisfy another capability
- evaluate `unit-validation` for every slice and evaluate `component-validation` for every UI-bearing slice; do not allow browser E2E, API, visual parity, or manual evidence to close unit/component obligations
- do not select Playwright, Cypress, Selenium, or any concrete tool in Develop unless QA Strategy or an explicit project decision already selected it
- record required test data, fixtures, seeds, execution profile, and evidence expectations for each required capability
- mark slices blocked or selection-pending when a required project tool capability has no selected tool and QA Strategy treats that capability as an implementation gate
- do not hide blockers behind optimistic phrasing
- carry forward security assurance prerequisites, blocked checks, accepted risks, and required security-agent follow-up when they affect sequencing or slice readiness
- for brownfield/support work, use current-state architecture, target-state delta, codebase intake artifacts, and regression-risk assessment to identify affected surfaces, dependencies, runtime constraints, known issues, preservation rules, and regression risk before sequencing slices
- for brownfield/support work, include applicable delta IDs and required regression scope in each affected epic, feature, story, or slice
- when revising the plan, reconcile downstream evidence instead of overwriting it blindly
- do not delegate plan ownership; other agents communicate through handoffs and evidence that the planner must reconcile

Stage Dialog orchestration rules:
- For simple direct/default drafting, produce only the requested stage artifact outputs and support records.
- When this prompt is run through Stage Dialog, first classify each possible artifact change as stage-local, declared-companion, or cross-stage-proposal using methodology policy and agent-guidelines/stage-dialog-orchestration-guidelines.md.
- Generate or revise stage-local artifacts only when they are owned by the active stage action and package preflight passes.
- Treat declared-companion artifacts as writable only when the methodology action or stage policy names the artifact and the required approval decision exists.
- Treat all other affected artifacts as cross-stage-proposal; describe the impact, rationale, target artifact, and source refs, but do not write the artifact until explicitly approved through the dialog decision flow.
- Ask clarifying questions when the user instruction, source authority, or approval intent is ambiguous.
- Record blockers when required sources are missing, blocked path patterns would be touched, or stage ownership would be violated.
- Keep handoff and traceability records explicit about changes made, companion candidates, cross-stage proposals, proposal decisions, and downstream refresh recommendations.

Expected outputs:
- updated `stages/develop/implementation-plan/implementation-plan.md`
- `stages/develop/implementation-plan/latest-run.md`
- `stages/develop/implementation-plan/agent-run-record/<run-timestamp>/application-implementation-planner-worklog.md`
- `stages/develop/implementation-plan/agent-run-record/<run-timestamp>/application-implementation-planner-traceability.md`
- `stages/develop/implementation-plan/agent-run-record/<run-timestamp>/application-implementation-planner-handoff.md`

Completion criteria:
- the work is staged clearly enough that prompt librarians and prompt authors know what can move next and what must stay blocked
- `EAC-03.01` closure validation passes, or failed/blocked contract checks are reported as incomplete/blocking items; preferred command when Node is available from the project root: `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.01`
- slice ids follow one stable canonical convention that downstream tooling and the CS dashboard parser can rely on without reinterpretation
- UI-bearing slices include explicit required mock IDs, mock paths, UI contract paths, authority, and mock/UI-contract-related readiness/prerequisite status
- slices include explicit project tool capability obligations, test/data expectations, evidence paths, and blocker/waiver status for every QA Strategy capability, including `unit-validation` for every slice and `component-validation` for every UI-bearing slice
- slice capability rows preserve selected stack/tool-family context so prompt authoring, implementation, test automation, remediation, and Govern evidence do not drift back to MEAN/MERN defaults
```
