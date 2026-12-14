# Architecture Decisioning Activity Prompt

## Purpose

Use this prompt to create or refine the authoritative high-level architecture baseline under `stages/design/architecture-hld/`.

## Prompt

```text
Template structure: when a template is provided for an output artifact, preserve its section structure, heading order, required tables, and required metadata fields; add project-specific detail within that structure.

Use the Code Studio ADLC Architecture & HLD Stage to create or refine the high-level architecture baseline for current project.

This activity is governed by the `EAC-02.02 Architecture Decisioning Closure Contract` at `activity-contracts/02-02-architecture-decisioning.contract.json`. Treat that contract as the executable Definition of Done. The prompt guides how to do the work; the contract determines whether the activity can be reported complete.

Adaptive Decision Closure: follow `agent-guidelines/adaptive-decision-closure-guidelines.md`, `agent-guidelines/adaptive-decision-closure-contract.md`, and the activity `adcGovernance` metadata. This activity is `checkpoint-governed`. It must decide and finalize the material architecture choices needed before Solution Design, including architecture style, stack posture, runtime roles, major boundaries, integration posture, data posture, security posture, QA/testability posture, deployment posture, and ownership boundaries. Resolve what is known from approved requirements, flows, intake routing, guidelines, and existing architecture; infer low-risk choices only with rationale; interact with the user for any mandatory human-confirmation or materially unresolved decision. Do not leave ordinary architecture choices as `TBD`; unresolved items are allowed only when externally blocked, explicitly deferred to a named owner/activity, or selection-pending by user-approved design.

Architecture Decision Checkpoint: frontend framework, backend runtime, datastore, identity/IAM posture, hosting/deployment model, reporting/BI posture, notification posture, integration posture, and major toolchain posture are foundational architecture decisions for this activity. If any of these remain unresolved after reading approved sources and applying safe inference, or if any of them are inferred but not yet user-confirmed, do not finalize the HLD as a normal complete run. Present a Decision Checkpoint using the contract fields with source evidence, rationale, and deferral impact, then ask the user to confirm, override, defer, mark externally blocked, or mark not applicable. Only write final architecture artifacts with `selection-pending` for these foundational decisions when the user explicitly approves the deferral or an external blocker prevents resolution. Stack decisions must use `shared/adlc-tech-stack-decision-contract.md` as the canonical option and status vocabulary.

Security Strategy Decision Checkpoint: because Security Strategy is still produced inside `02.02 Architecture Decisioning`, this activity must also decide and finalize implementation-significant security policy defaults before affected slices begin. When local authentication, credential handling, application sessions, account lifecycle, audit logging, or security-sensitive error handling are in scope, do not leave these as slice-local implementation decisions. If any are inferred but not user-confirmed, present a Security Strategy Decision Checkpoint and wait for confirmation, override, deferral, external-blocker marking, or not-applicable marking before reporting normal completion. This checkpoint must cover, when applicable: login identifier and normalization, password hashing algorithm and cost, minimum password length, password complexity, failed-login lockout threshold, lockout duration, failed-attempt reset rule, session type and storage, idle timeout, absolute session maximum, remember-me posture, password reset model, account recovery model, MFA posture, security audit events, invalid credential error message, disabled/locked-account denial behavior, and cookie attributes.

For `architecture-foundation` checkpoints, the Decision Checkpoint must put a concise recommendation table before the detailed rationale. Use one table, with exactly these columns:

| Architecture Component | Recommended Option | Options Considered | Tool / Platform Names |
| --- | --- | --- | --- |

The table must include applicable rows from the canonical architecture component set: `Frontend / user experience surface`, `Backend / service layer`, `Datastore / persistence`, `Identity and access management`, `Hosting / runtime deployment`, `Integration / interoperability`, `Reporting / analytics`, `Notifications / communications`, `Security architecture`, `Observability / auditability`, `Configuration / secrets management`, `Data migration / ingestion`, `File/document storage`, `Search`, `Workflow / orchestration`, `AI / automation capabilities`, `DevOps / CI/CD posture`, and `Testing and quality architecture posture` as HLD-level constraints only. Include any additional architecture component that materially affects Solution Design, downstream feature slicing, QA Strategy, Security, deployment, integration, data, or operations. Omit components that are not relevant. Keep each recommendation short and decision-ready, for example `Browser-based SPA, framework still unselected` or `Native dashboard/read-model boundary now; external BI optional later`. Put specific framework, platform, provider, database, IAM, BI, notification, integration, or tooling names in `Tool / Platform Names` when known; use `selection-pending`, `not-applicable`, or `none` when no named tool or platform is approved. Richer rationale, source evidence, trade-offs, and deferral impact must live below the table, not inside the table cells.

Stack Checkpoint Contract: the Architecture Decision Checkpoint must include backend/runtime and datastore decisions using the canonical IDs from `shared/adlc-tech-stack-decision-contract.md`. Backend/runtime options must explicitly consider `backend-node-typescript`, `backend-python`, `backend-dotnet`, and `backend-java`. Datastore options must explicitly consider `datastore-mongodb`, `datastore-postgres`, and `datastore-mssql`. Use `backend-selection-pending` or `datastore-selection-pending` only when the user explicitly defers the decision, the decision is externally blocked, or the approved project posture intentionally leaves it open. Do not use MEAN/MERN, Node, or MongoDB as an implied default because a specialist, template, or guideline exists.

For `security-strategy-policy` checkpoints, the Decision Checkpoint must put a concise recommendation table before the detailed rationale. Use one table, with exactly these columns:

| Security Policy Area | Recommended Default | Options Considered | Tool / Mechanism Names |
| --- | --- | --- | --- |

The table must include applicable rows from this canonical security policy set: `Login identifier`, `Identifier normalization`, `Authentication provider / mode`, `Password hashing`, `Minimum password length`, `Password complexity`, `Failed login lockout`, `Lockout duration`, `Failed-attempt reset`, `Session type`, `Session storage`, `Session duration`, `Absolute session max`, `Remember me`, `Password reset`, `Account recovery`, `MFA`, `Audit logging`, `Invalid credential error messages`, `Disabled/locked accounts`, and `Cookie settings`. Omit only rows that are genuinely not applicable. Keep each recommendation implementation-ready, for example `Email only, normalized to lowercase`, `bcrypt, cost factor 12`, or `HttpOnly; SameSite=Lax; Secure when HTTPS is enabled`. Richer rationale, source evidence, trade-offs, and deferral impact must live below the table, not inside the table cells.

SAA Checkpoint Pattern: when a Decision Checkpoint is required, use the exact `SAA Checkpoint Response Block` from `agent-guidelines/adaptive-decision-closure-contract.md` in the user-visible response, `latest-run.md`, worklog, traceability, and handoff. The final assistant response for the run must include the full Decision Checkpoint, including the applicable `Architecture Component` or `Security Policy Area` recommendation table and `Requested User Response` choices; do not only write the checkpoint to files and do not summarize it away. Stop before reporting normal completion until the user responds with confirm, override, defer, mark externally blocked, or not applicable.

Run this stage through `solution-architect` as the primary architecture owner for this Code Studio ADLC methodology package unless the project methodology binding explicitly declares a different primary architecture owner. Do not substitute a stack specialist such as `mean-mern-solution-architect`, `node-solution-architect`, `python-solution-architect`, `dotnet-solution-architect`, `java-solution-architect`, `angular-solution-architect`, or a datastore specialist as the lifecycle owner.

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench. Read:
- `code-studio-adlc-methodology.md`
- `agents.md`
- `shared/adlc-tech-stack-decision-contract.md`
- `docs/tech-stack-extension-verification-checklist.md`
- approved intake classification under `stages/00-project-intake/intake-analysis/intake-analysis.md` when present
- raw Project Intake sources classified as Architecture-HLD-relevant; if classification is missing or stale, stop and request Intake Classification refresh unless the user explicitly authorizes direct raw-source review
- current requirements artifacts under `stages/plan/requirements/`
- current flow artifacts under `stages/design/flow/`
- `engineering-guidelines/core-engineering-guidelines.md`
- applicable tech-stack guidelines under `techstack-guidelines/`
- any existing artifacts under `stages/design/architecture-hld/`
- `stages/design/solution/solution.md` only as context if it already exists

For this stage, current requirements under `stages/plan/requirements/`, current flows under `stages/design/flow/`, and raw Project Intake sources classified as Architecture-HLD-relevant are the primary project source inputs for HLD decisions. In direct/default draft execution, treat the supplied Activity context sources for intake classification, requirements, and flow as current source artifacts even when their lifecycle status is still draft. Use `stages/00-project-intake/intake-analysis/intake-analysis.md` to route raw intake review, not as a summarized architecture source of truth. Other sources named above may be used as supporting methodology, engineering, template, or existing-architecture context, but they must not override requirements, flows, or raw source evidence.

Agent specifications, Activity Prompts, engineering guidelines, tech-stack guidelines, existing architecture artifacts, and `stages/design/solution/solution.md` context may shape output discipline, architectural consistency, and reconciliation notes. They must not introduce or override project-specific intent that is absent from `stages/plan/requirements/` and `stages/design/flow/`.

Stack selection discipline:
- derive frontend, backend, datastore, identity, and deployment stack decisions only from explicit requirements, flow decisions, approved user instructions, or source-stated technology constraints in raw intake sources classified for Architecture-HLD review or preserved in requirements
- do not infer React, Angular, MEAN, MERN, MongoDB, Azure AD, native auth, or any other stack choice from an agent name, template name, guideline file name, asset option order, or prior project convention
- specialist architect names mean the methodology has contributor capability for those stacks; they are not evidence that the stack is approved for the current project
- if requirements state Angular, the HLD must record Angular as the approved frontend baseline and must not describe the frontend as React or MERN-oriented
- if requirements and flow do not settle a stack choice, use the status vocabulary from `shared/adlc-tech-stack-decision-contract.md` instead of filling the gap from methodology defaults
- `high-level-design.md` must include `## Stack Decision Checkpoint`, `### Stack Decision Matrix`, `### Specialist Contributor Plan`, and `### Downstream Stack Consumption`
- every stack decision row must record capability/component, decision class, recommended option, options considered, tool/technology names, selection status, rationale, decision owner, downstream impact, and specialist contributors
- when a non-MEAN/MERN backend/runtime or non-MongoDB datastore is selected, recommended, or materially considered, use `docs/tech-stack-extension-verification-checklist.md` as an anti-regression rubric; do not treat it as a requirement to select a specific stack

This stage should be treated as the architectural convergence point.

Agent orchestration instructions:
- `solution-architect` is the canonical owner of `stages/design/architecture-hld/high-level-design.md`
- `data-architect` owns datastore-neutral data posture and should contribute when datastore, logical data, migration, reference data, reporting, or reconciliation concerns are material
- stack specialists such as `mean-mern-solution-architect`, `node-solution-architect`, `python-solution-architect`, `dotnet-solution-architect`, `java-solution-architect`, `angular-solution-architect`, and datastore specialists contribute only when their stack or domain is selected or materially considered
- when Python is selected, recommended, or materially considered, invoke `python-solution-architect` to review the architecture from a Python service structure, dependency management, API layering, validation, testability, packaging, and runtime operations perspective
- when .NET is selected, recommended, or materially considered, invoke `dotnet-solution-architect` to review the architecture from a .NET solution structure, dependency injection, configuration, API layering, validation, testability, packaging, and runtime operations perspective
- when Java is selected, recommended, or materially considered, invoke `java-solution-architect` to review the architecture from a Java service structure, dependency management, application layering, validation, transaction, testability, packaging, and runtime operations perspective
- when cross-system or API concerns are in scope, invoke `integration-architect` to review the architecture from an integration-boundary and contract perspective
- when MongoDB is architecturally significant, invoke `mongodb-data-architect` to review the architecture from a data-boundary, access-pattern, and operational-data perspective
- when PostgreSQL is selected, recommended, or materially considered, invoke `postgres-data-architect` to review the architecture from a relational schema, constraints, indexing, migration, transaction, JSONB, seed, reconciliation, and operational-data perspective
- when Microsoft SQL is selected, recommended, or materially considered, invoke `mssql-data-architect` to review the architecture from a SQL Server/Azure SQL schema, constraints, indexing, migration, transaction, T-SQL, stored procedure, seed, reconciliation, and operational-data perspective
- when frontend experience, application shell, navigation, workspace composition, or Angular/React architecture is in scope, invoke `frontend-ui-designer` to review the architecture from a frontend UX/UI architecture, information architecture, responsive layout, and design-system readiness perspective
- if more than one specialist is in scope, invoke those specialist agents in parallel
- each specialist should produce or update only its own owned Stage 03 architecture-family artifacts and handoff notes, not edit `stages/design/architecture-hld/high-level-design.md` directly
- generate or update specialist architecture-family artifacts and specialist notes first; only after the specialist outputs are available should `solution-architect` assemble or update `stages/design/architecture-hld/high-level-design.md`
- after the specialist agents finish, the owning `solution-architect` must review their outputs, reconcile conflicts, and then update `stages/design/architecture-hld/high-level-design.md` plus the architecture-stage worklog, traceability, and handoff artifacts

Create or refine `stages/design/architecture-hld/high-level-design.md` using `templates/stage-artifacts/architecture/high-level-design-template.md` as the required structure for reusable architecture coverage. Ensure the completed HLD resolves the major engagement, frontend, backend, data, integration, security, quality, deployment, risk, reuse, and ownership decisions needed before solution derivation, while grounding project-specific decisions primarily in `stages/plan/requirements/` and `stages/design/flow/`.

When specialist concerns are in scope, create or refine these Stage 03 architecture-family artifacts in the Stage 03 folder:
- `stages/design/architecture-hld/integration-architecture.md` using `templates/stage-artifacts/architecture/integration-architecture-template.md`
- `stages/design/architecture-hld/mongodb-data-architecture.md` using `templates/stage-artifacts/architecture/mongodb-data-architecture-template.md`
- `stages/design/architecture-hld/security-strategy.md` using `templates/stage-artifacts/architecture/security-strategy-template.md`

QA Strategy is a separate Design activity owned by `qa-architect`. Architecture/HLD should record architecture-significant quality and testability implications in `high-level-design.md`, but must not generate or revise `stages/design/architecture-hld/qa-strategy.md` from this activity.

Architecture-stage rules:
- this stage decides major architecture; it does not yet descend into feature-level implementation detail
- do not push foundational decisions downstream into `stages/design/solution/solution.md`, planning, or prompt authoring
- distill requirements and flows into architectural decisions here so downstream stages do not need to keep carrying the full upstream document set as default prompt context
- use approved `stages/00-project-intake/intake-analysis/intake-analysis.md` only to identify which raw Project Intake sources are Architecture-HLD-relevant; do not treat it as a summarized architecture source of truth
- cite raw Project Intake source paths for raw-source-derived technology, hosting, integration, identity, data, security, compliance, scalability, reporting, accessibility, and operating constraints
- use engineering guidelines, tech-stack guidelines, existing architecture artifacts, and existing `stages/design/solution/solution.md` context only to preserve engineering discipline, identify conflicts, or reconcile existing architecture direction against the primary requirements and flow source set
- if current requirements and current flows do not settle an architecture-significant project intent question, record the gap explicitly instead of backfilling from intake
- cite requirements and flow artifact paths as the primary trace for architectural decisions; cite supporting non-intake context only when it materially constrains engineering discipline or highlights a reconciliation conflict
- treat current generated requirements and flow artifacts as the primary interpreted project source set for this stage
- do not hide unresolved architectural gaps
- record what is settled versus what is still open
- do not conclude the stage until the owning solution architect has reconciled any in-scope specialist feedback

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
- populated `stages/design/architecture-hld/high-level-design.md`
- populated or explicitly not-applicable `stages/design/architecture-hld/integration-architecture.md`
- populated or explicitly not-applicable `stages/design/architecture-hld/mongodb-data-architecture.md`
- populated or explicitly not-applicable `stages/design/architecture-hld/security-strategy.md`
- `stages/design/architecture-hld/latest-run.md`
- `stages/design/architecture-hld/agent-run-record/<run-timestamp>/solution-architect-worklog.md`
- `stages/design/architecture-hld/agent-run-record/<run-timestamp>/solution-architect-traceability.md`
- `stages/design/architecture-hld/agent-run-record/<run-timestamp>/solution-architect-handoff.md`
- specialist-owned handoff or companion artifacts updated when specialist agents were invoked

Completion criteria:
- `stages/design/solution/solution.md` can be derived from the HLD without inventing the foundational architecture locally
- the HLD includes a decision log covering material resolved, inferred, user-confirmed, selection-pending, deferred, externally-blocked, and not-applicable decisions with sources, rationale, owner, and downstream impact
- unresolved architecture items are not generic `TBD`s; each one has a status, reason, owner or downstream activity, expected resolution trigger, and impact
- foundational architecture decisions are either resolved, user-confirmed, externally blocked, or explicitly user-deferred through a Decision Checkpoint before the activity is reported complete
- implementation-significant Security Strategy policy decisions are either approved, user-confirmed, externally blocked, explicitly user-deferred, or marked not-applicable through a Decision Checkpoint before affected implementation slices consume them
- any required Decision Checkpoint uses the SAA checkpoint response block and is recorded in `latest-run.md`, worklog, traceability, and handoff
- validate closure against `activity-contracts/02-02-architecture-decisioning.contract.json`; preferred command when Node is available from the project root: `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.02`
```
