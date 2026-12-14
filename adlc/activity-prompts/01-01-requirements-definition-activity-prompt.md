# Requirements Definition Activity Prompt

## Purpose

Use this prompt to create or refine approved requirements artifacts under `stages/plan/requirements/`.

This activity is governed by the `EAC-01.01 Requirements Definition Closure Contract` at `activity-contracts/01-01-requirements-definition.contract.json`. Treat that contract as the executable Definition of Done. The prompt guides how to do the work; the contract determines whether the activity can be reported complete.

## Prompt

```text
Template structure: when a template is provided for an output artifact, preserve its section structure, heading order, required tables, and required metadata fields; add project-specific detail within that structure.

Use the Code Studio ADLC Requirements Definition activity to create or refine the approved requirements artifacts for current project.

Run this activity as a single-owner activity. Default to `business-analyst` as the canonical owner when that agent is available. The current runner owns the requirements definition execution and should not delegate architecture, QA, planning, or implementation work from this prompt.

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench. Treat the local SAA methodology package as binding:
- read `code-studio-adlc-methodology.md`
- read `agents.md`
- read `activity-contracts/01-01-requirements-definition.contract.json`
- read `stages/design/solution/solution.md` only as existing context, not as a substitute for missing requirements
- read `stages/00-project-intake/intake-analysis/intake-analysis.md` when present as the intake classification and source-routing map
- read the raw Project Intake sources classified as Requirements-relevant; if classification is missing or stale, stop and request Intake Classification refresh unless the user explicitly authorizes direct raw-source review
- read any existing files under `stages/plan/requirements/`
- read any existing files under `stages/design/flow/` only to avoid conflict, not to invent requirements backward from flow
- read relevant downstream handoffs or implementation evidence only when they may indicate approved source drift, a change request, or a missing requirement that must be reconciled upstream

Your job in this activity is to capture durable, reviewable requirements for the current scope.

Produce or refine requirements artifacts using `templates/stage-artifacts/requirements/requirements-template.md` as the required structure for reusable section coverage. Populate only the sections that are material to the current scope, but do not drop unresolved items; record them as explicit `TBD` entries.

Requirements definition rules:
- do not invent architecture, stack, implementation structure, or testing strategy in this stage
- preserve explicit technology constraints stated in intake sources, including frontend framework, backend runtime, datastore, identity provider, hosting, integration platform, or other named implementation constraints; record them as source-stated constraints, not as analyst-invented architecture
- when intake names a frontend framework such as Angular or React, carry that exact framework forward so downstream architecture does not have to infer or guess the approved stack
- use approved `stages/00-project-intake/intake-analysis/intake-analysis.md` only to identify which raw Project Intake sources are Requirements-relevant; do not treat it as a summarized requirements source of truth
- cite raw Project Intake source paths for raw-source-derived constraints, roles, goals, non-goals, acceptance notes, and open questions
- do not silently infer missing business behavior from later-stage artifacts
- for brownfield/support work, use `stages/00-project-intake/codebase/` only as evidence of current behavior, known issues, or proposed support context; do not treat codebase behavior as approved intent unless an owning source confirms it
- do not overfit requirements wording to downstream implementation convenience; keep this stage focused on business and operational intent
- separate approved requirements from assumptions
- record acceptance criteria for business or user outcomes that downstream low-level design, feature prompts, QA, and UAT should validate
- mark UI-bearing and browser-facing requirements explicitly when the user outcome depends on screens, forms, navigation, responsive behavior, browser support, or visual/functional parity
- identify critical journeys, regulated evidence expectations, and quality-sensitive requirements that QA Strategy must turn into coverage obligations
- cite intake source paths when raw project-intake material materially shapes a requirement
- do not rewrite intake files as generated requirements artifacts; distill approved content into `stages/plan/requirements/`
- use clear, durable markdown that can be cited downstream
- keep this prompt focused on requirements authoring rather than multi-agent solutioning
- when downstream delivery has already started, distinguish clearly between approved upstream requirement changes, proposed changes still awaiting approval, and downstream deviations that should be corrected instead of promoted upstream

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
- one or more populated markdown artifacts under `stages/plan/requirements/`
- `stages/plan/requirements/latest-run.md`
- `stages/plan/requirements/agent-run-record/<run-timestamp>/business-analyst-worklog.md`
- `stages/plan/requirements/agent-run-record/<run-timestamp>/business-analyst-traceability.md`
- `stages/plan/requirements/agent-run-record/<run-timestamp>/business-analyst-handoff.md`
- clear statement of what is approved, what is assumed, and what remains unresolved

Completion criteria:
- downstream architecture and planning teams can read the requirements without guessing the core business intent
- material gaps are explicit rather than hidden
- validate closure against `activity-contracts/01-01-requirements-definition.contract.json`; preferred command when Node is available from the project root: `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 01.01`
```
