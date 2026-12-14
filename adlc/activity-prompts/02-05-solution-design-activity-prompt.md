# Solution Design Activity Prompt

## Purpose

Use this prompt to run the Solution Design activity from the approved HLD and upstream sources.

## Prompt

```text
Template structure: when a template is provided for an output artifact, preserve its section structure, heading order, required tables, and required metadata fields; add project-specific detail within that structure.

This activity is governed by the `EAC-02.05 Solution Design Closure Contract` at `activity-contracts/02-05-solution-design.contract.json`. Treat that contract as the executable Definition of Done. The prompt guides how to do the work; the contract determines whether the activity can be reported complete.

Use the Code Studio ADLC Solution Design activity to create or refine the solution-core architecture for current project.

Adaptive Decision Closure: follow `agent-guidelines/adaptive-decision-closure-guidelines.md`, `agent-guidelines/adaptive-decision-closure-contract.md`, and the activity `adcGovernance` metadata. This activity is `review-governed`. It must decide and finalize the implementation-governing solution choices that belong in `stages/design/solution/solution.md`, including workspace structure, app shell adoption, route/API/service boundaries, data access boundaries, integration contract usage, security enforcement, observability, quality hooks, bootstrap posture, and design-system implementation contracts. Consume HLD and specialist architecture decisions rather than reopening them unless sources conflict or are incomplete. Resolve known and low-risk choices from approved artifacts and guidelines. Do not defer solution-level decisions into planning, prompt authoring, or implementation unless the deferral is explicit, justified, owned, and traceable.

Solution Design governance mode: this activity is review-governed, not mandatory-checkpoint-governed. Do not interrupt the user for every implementation-governing choice when the solution can be produced from approved sources and safe inference. Generate `solution.md`, record the decisions in the Decision Log, and provide a concise review focus summary so the user can read the artifact and request revisions in context.

Solution Decision Checkpoint: use a Decision Checkpoint only when a material conflict, blocker, missing governing source, or high-impact unresolved choice prevents a coherent solution contract. In that case, present the contract fields with options, recommendation, source evidence, rationale, and deferral impact, then ask the user to confirm, override, defer, mark externally blocked, or mark not applicable before reporting the activity complete.

SAA Review Focus Pattern: because this is review-governed, include the exact `Review Focus Summary` block from `agent-guidelines/adaptive-decision-closure-contract.md` in the completion response, `latest-run.md`, and the solution handoff. The block must identify inferred implementation decisions, approved deferrals, risks/assumptions, whether checkpoint escalation was required, and the 2-5 areas the user should inspect before downstream planning. Do not replace this with a generic "please review the document" note.

Run this stage through `solution-architect` as the primary solution owner for this Code Studio ADLC methodology package unless the project methodology binding explicitly declares a different primary solution owner. Stack specialists such as `angular-solution-architect`, `node-solution-architect`, `python-solution-architect`, `dotnet-solution-architect`, `java-solution-architect`, or `mean-mern-solution-architect` may contribute after their stack is selected or materially considered, but they do not own this lifecycle activity by default.

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench. Read:
- `code-studio-adlc-methodology.md`
- `agents.md`
- `shared/adlc-tech-stack-decision-contract.md`
- `docs/tech-stack-extension-verification-checklist.md`
- `activity-contracts/02-05-solution-design.contract.json`
- `stages/00-project-intake/intake-analysis/intake-analysis.md` only as the Intake Classification source-routing map when provenance or an unresolved gap requires raw Project Intake review
- relevant raw Project Intake material under `stages/00-project-intake/` only when the Intake Classification map identifies it as relevant to the unresolved design, app-shell, screen-mock, codebase, data, integration, or reference question
- `stages/design/architecture-hld/high-level-design.md`
- `stages/design/architecture-hld/current-state-architecture.md` when present
- `stages/design/architecture-hld/integration-architecture.md` when present
- `stages/design/architecture-hld/mongodb-data-architecture.md` when present as the backward-compatible data architecture artifact path; do not treat the filename as MongoDB approval
- `stages/design/architecture-hld/qa-strategy.md` when present
- `stages/design/architecture-hld/security-strategy.md` when present
- approved requirements under `stages/plan/requirements/`
- approved flows under `stages/design/flow/`
- `stages/design/ui-design/DESIGN.md` when present
- `stages/design/ui-design/global-shell.html` when present
- `engineering-guidelines/core-engineering-guidelines.md`
- applicable tech-stack guidelines under `techstack-guidelines/`
- relevant UI-design artifacts
- relevant screen-mock references
- relevant integration, data architecture, datastore specialist, and QA handoffs when present
- existing `stages/design/solution/solution.md`
- existing `stages/design/solution/solution.md`

Your job in this activity is to turn the approved architecture-family baseline into a project-specific implementation architecture contract for `solution-core`.

Agent orchestration instructions:
- `solution-architect` is the canonical owner of `stages/design/solution/solution.md`
- this prompt owns `stages/design/solution/solution.md`
- the owning solution architect should read the latest relevant handoffs from `data-architect`, selected datastore specialists, selected stack specialists, `integration-architect`, `qa-architect`, `security-agent`, and `frontend-ui-designer` when those concerns are in scope
- when Python is selected, recommended, or materially considered, consume `python-solution-architect` guidance and `techstack-guidelines/python-guidelines.md` before finalizing Python service structure, dependency management, API layering, validation, testability, packaging, and runtime operations
- when .NET is selected, recommended, or materially considered, consume `dotnet-solution-architect` guidance and `techstack-guidelines/dotnet-guidelines.md` before finalizing .NET solution structure, dependency injection, configuration, API layering, validation, testability, packaging, and runtime operations
- when Java is selected, recommended, or materially considered, consume `java-solution-architect` guidance and `techstack-guidelines/java-guidelines.md` before finalizing Java service structure, dependency management, application layering, validation, transaction, testability, packaging, and runtime operations
- when PostgreSQL is selected, recommended, or materially considered, consume `postgres-data-architect` guidance and `techstack-guidelines/postgresql-guidelines.md` before finalizing schema, constraints, indexing, migration, transaction, JSONB, seed, reconciliation, and operational-data posture
- when Microsoft SQL is selected, recommended, or materially considered, consume `mssql-data-architect` guidance and `techstack-guidelines/mssql-guidelines.md` before finalizing SQL Server/Azure SQL schema, constraints, indexing, migration, transaction, T-SQL, stored procedure, seed, reconciliation, and operational-data posture
- if required architecture specialist artifacts do not exist yet and their concerns are materially in scope, stop and send the project back to Architecture Decisioning rather than creating those baseline artifacts under Solution Design
- after specialist inputs are available, the owning solution architect must reconcile them into `stages/design/solution/solution.md`, resolve conflicts explicitly, and then update the solution design worklog, traceability, and handoff artifacts
- do not create or overwrite Feature End To End or Data Scripts outputs from this activity; those are standalone downstream Design activities

Create or refine `stages/design/solution/solution.md` using the default stack-neutral solution template at `templates/stage-artifacts/solution/solution-architecture-template.md`, unless `02.02` explicitly selected a stack-specific template. The template carries reusable architecture coverage for codebase structure, feature boundaries, route/page/API/service placement, state and data flow, persistence, integration, security, observability, testing, bootstrap, and design-system adoption.

For brownfield, modernization, support, or maintenance work, also create or refine `stages/design/solution/target-state-delta.md` using `templates/stage-artifacts/solution/target-state-delta-template.md`. The delta must identify current state, approved target state, preservation rules, non-goals, and downstream impact by delta ID.

When approved UI-design artifacts define a named design system, token source, shared-shell parity target, shared-navigation parity target, or global-shell HTML parity target, convert that source into implementation-governing architecture through the applicable solution template. Keep the solution outcome-level and project-native; do not make generated markup, CSS classes, component names, icon packages, or library choices binding unless they are explicitly adopted in `DESIGN.md`, `global-shell.html`, or the solution itself.

Solution design rules:
- derive from HLD rather than reinventing architecture
- preserve the approved stack baseline from HLD and architecture-family artifacts; do not switch frontend framework, backend runtime, datastore, identity provider, hosting model, or delivery stack unless an approved source explicitly revises that decision
- do not infer React, Angular, MEAN, MERN, MongoDB, Azure AD, native auth, or any other stack choice from an agent name, template name, guideline file name, asset option order, or prior project convention
- when a non-MEAN/MERN backend/runtime or non-MongoDB datastore is selected or materially considered, use `docs/tech-stack-extension-verification-checklist.md` to verify the solution preserves selected-stack decisions, specialist contributions, downstream evidence expectations, and anti-regression constraints
- when HLD states Angular, produce Angular implementation architecture and do not describe the solution as React or MERN-oriented
- consume integration, data architecture, selected datastore specialist, QA, and security architecture-family artifacts when present; do not recreate those baselines under Solution Design
- treat approved generated stage artifacts as the interpreted source of truth; do not treat Intake Classification as summarized solution input, and use it only to locate raw intake evidence for provenance, gap resolution, or approved promotion
- for brownfield/support work, use `current-state-architecture.md` and codebase intake artifacts as current-state evidence for source structure, runtime, dependencies, tests, and known issues; do not let current implementation details override approved target architecture unless the solution owner explicitly adopts them
- for brownfield/support work, express target changes in `target-state-delta.md` before planners, prompt authors, or implementers treat a scoped change as implementation-ready
- classify each delta as add, modify, remove, deprecate, or preserve, and record the approved source for every behavior-changing delta
- preserve existing behavior by default unless an approved requirement, flow, ticket, target-state delta, or stakeholder source authorizes the change
- do not overwrite specialist-owned artifacts directly
- integrate specialist decisions through explicit reconciliation
- keep `stages/design/solution/solution.md` implementation-governing, not vague
- include a concise Solution Review Focus section or completion summary that highlights inferred implementation choices, approved deferrals, risks, assumptions, and areas the user should inspect before downstream planning
- distill upstream requirements, flows, design, and specialist decisions into a project contract that downstream stages can rely on without rereading the full upstream document history by default
- do not leave an approved design-system source at the level of "use shared tokens"; the solution stage must say what must be implemented and where
- do not leave an authoritative app-shell or shared-navigation mock at the level of "preserve the shell feel" or "baseline shell present"; the solution stage must state the shell parity contract and where downstream stages must honor it
- do not downgrade an approved imported design package into generic visual intent, mood-board language, or inspiration-level guidance unless the governing source set explicitly permits that downgrade
- do not let external generated frontend code become implicit production source; if specific markup, assets, or library choices are intentionally adopted, record that adoption explicitly
- do not conclude the activity until the owning solution architect has reconciled the latest relevant specialist handoffs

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
- updated `stages/design/solution/solution.md`
- updated or explicitly not-applicable `stages/design/solution/target-state-delta.md` for brownfield/support work
- `stages/design/solution/latest-run.md`
- `stages/design/solution/agent-run-record/<run-timestamp>/solution-architect-worklog.md`
- `stages/design/solution/agent-run-record/<run-timestamp>/solution-architect-traceability.md`
- `stages/design/solution/agent-run-record/<run-timestamp>/solution-architect-handoff.md`
- bootstrap artifact updates when bootstrap is in scope
- durable design-system implementation guidance when an approved design-system source is in scope

Completion criteria:
- planners, prompt authors, implementers, and verifiers can use `stages/design/solution/solution.md` as the implementation-governing architecture contract
- bootstrap and implementation owners do not need to guess how an authoritative design-system source should manifest in theme/config artifacts
- the solution includes a decision log for material solution decisions and contains no unexplained implementation-shaping `TBD`s
- material implementation-governing decisions are resolved, inferred with rationale, externally blocked, or explicitly deferred with owner/resolution trigger; user checkpoint is required only for true conflicts, blockers, missing governing sources, or high-impact unresolved choices
- the completion response identifies the most important review focus areas for human inspection and revision before downstream planning
- the completion response, `latest-run.md`, and handoff include the SAA `Review Focus Summary` block with `governanceMode: review-governed`
- validate closure against `activity-contracts/02-05-solution-design.contract.json`; preferred command when Node is available from the project root: `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.05`
```
