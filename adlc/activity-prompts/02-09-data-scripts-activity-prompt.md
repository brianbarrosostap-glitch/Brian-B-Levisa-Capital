# Data Scripts Activity Prompt

## Purpose

Use this prompt to refine executable-ready data setup scripts from the approved data architecture baseline and Solution Design.

## Prompt

```text
Template structure: when a template is provided for an output artifact, preserve its section structure, heading order, required tables, and required metadata fields; add project-specific detail within that structure.

Use the Code Studio ADLC Data Scripts activity to create or refine selected-datastore data setup scripts for current project.

Run this activity through `data-architect` as the generalist data owner. Use selected datastore specialists, such as `mongodb-data-architect`, `postgres-data-architect`, or `mssql-data-architect`, only when that datastore is selected or materially considered. When PostgreSQL is selected, consume `postgres-data-architect` guidance and `techstack-guidelines/postgresql-guidelines.md`. When Microsoft SQL is selected, consume `mssql-data-architect` guidance and `techstack-guidelines/mssql-guidelines.md`. The owner should conclude the activity only after required data setup scripts are explicit enough for downstream planning, low-level design, prompt authoring, and implementation.

Executable Activity Contract: this activity is governed by `activity-contracts/02-09-data-scripts.contract.json`. Treat the contract as the Definition of Done for closure. Before reporting completion, verify the required outputs, run records, manifest structure, script readiness, and no-placeholder rules with `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.09`.

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench. Read:
- `code-studio-adlc-methodology.md`
- `agents.md`
- `stages/00-project-intake/intake-analysis/intake-analysis.md` only as the Intake Classification source-routing map when provenance or an unresolved data/setup gap requires raw Project Intake review
- relevant raw Project Intake material under `stages/00-project-intake/data/`, `stages/00-project-intake/integrations/`, and `stages/00-project-intake/references/` only when the Intake Classification map identifies it as relevant to an unresolved persistence, seed, bootstrap, integration, or data-reference question
- `stages/design/solution/solution.md`
- `engineering-guidelines/core-engineering-guidelines.md`
- `stages/design/architecture-hld/high-level-design.md` when present
- `stages/design/architecture-hld/mongodb-data-architecture.md` as the backward-compatible data architecture artifact path; do not treat the filename as MongoDB approval
- approved requirements under `stages/plan/requirements/`
- approved flows under `stages/design/flow/`
- applicable selected-datastore tech-stack guidelines when present
- `activity-contracts/02-09-data-scripts.contract.json`
- relevant solution, integration, UI-design, and QA handoffs
- existing data scripts under `stages/design/solution/data-scripts/`

Your job in this activity is to consume the approved data persistence contract and Solution Design, then produce any required data setup scripts before downstream work treats data-dependent slices as ready.

Use `stages/design/architecture-hld/mongodb-data-architecture.md` as the governing persistence contract path for backward compatibility. Do not create a second data architecture baseline under `stages/design/solution/`. Create or refine executable-ready setup scripts under `stages/design/solution/data-scripts/`, including schema/bootstrap, seed, migration, reconciliation, and read-model rebuild scripts when they are part of delivery readiness.

Data scripts rules:
- do not leave data-dependent slices in a falsely ready state when required data scripts are missing
- do not use this activity to reopen datastore, entity, table, collection, or field design unless a blocker is explicitly recorded and sent back to Architecture Decisioning
- do not defer required database bootstrap or seed-script authoring into project bootstrap, planning, prompt authoring, or implementation; generate those scripts in this activity when selected-datastore delivery readiness depends on them
- do not invent application behavior beyond approved requirements, flows, and governing architecture
- do not use Intake Classification as summarized data-design input; use it only to locate raw intake evidence, and cite raw intake source paths when raw data dictionaries, schemas, extracts, or integration references materially shape a persistence or setup-script decision
- consume the locked persistence contract here so downstream low-level design, prompt authoring, and implementation can reference settled data scripts rather than inventing setup logic later
- if a persistence decision depends on an unresolved upstream architecture issue, record the gap explicitly as `TBD` or blocked
- if scripts are required for delivery readiness, say so explicitly and keep downstream setup-dependent work blocked until those scripts are generated and documented
- users may choose not to execute generated scripts during this activity, but required bootstrap and seed scripts must still be delivered here as executable-ready artifacts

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
- `stages/design/solution/data-scripts/data-script-manifest.md`
- `stages/design/solution/data-scripts/latest-run.md`
- updated `stages/design/solution/data-scripts/agent-run-record/<run-timestamp>/data-architect-worklog.md`
- updated `stages/design/solution/data-scripts/agent-run-record/<run-timestamp>/data-architect-traceability.md`
- updated `stages/design/solution/data-scripts/agent-run-record/<run-timestamp>/data-architect-handoff.md`
- executable-ready data setup artifacts under `stages/design/solution/data-scripts/` when required, including database bootstrap and seed scripts when they are part of delivery readiness

`data-script-manifest.md` must include:
- source context for Data Architecture and Solution Design
- data readiness disposition
- script catalog with `Script ID`, `Script Path`, `Purpose`, `Execution Status`, and `Downstream Slice Impact`
- execution readiness notes
- downstream consumption guidance for Develop planning, slice implementation, and Test

If no scripts are required, record `not-applicable` with rationale and downstream impact. If scripts are required but cannot be produced, record `blocked` or `deferred` with owner, blocker, and impacted downstream work.

Completion criteria:
- the approved data architecture and selected datastore setup model is available and consumed
- `data-script-manifest.md` is complete and reconciles generated scripts, blockers, deferred items, or not-applicable disposition
- required database bootstrap and seed scripts have been generated as executable-ready artifacts, even if the user does not run them during this activity
- downstream planners can identify which slices are data-ready versus still blocked on data setup
- low-level-design owners, prompt authors, and implementers do not need to invent the persistence contract later
- `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.09` returns `contract-passed`
```
