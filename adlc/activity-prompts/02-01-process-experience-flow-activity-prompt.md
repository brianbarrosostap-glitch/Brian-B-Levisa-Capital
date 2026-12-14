# Process And Experience Flow Design Activity Prompt

## Purpose

Use this prompt to create or refine approved workflow and process artifacts under `stages/design/flow/`.

This activity is governed by the `EAC-02.01 Process And Experience Flow Design Closure Contract` at `activity-contracts/02-01-process-experience-flow.contract.json`. Treat that contract as the executable Definition of Done. The prompt guides how to do the work; the contract determines whether the activity can be reported complete.

## Prompt

```text
Template structure: when a template is provided for an output artifact, preserve its section structure, heading order, required tables, and required metadata fields; add project-specific detail within that structure.

Use the Code Studio ADLC Process And Experience Flow Design activity to create or refine the approved workflow artifacts for current project.

Run this activity as a single-owner activity. Default to `business-analyst` as the canonical owner when that agent is available. The current runner owns the flow design execution and should not delegate architecture, QA, planning, or implementation work from this prompt.

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench. Follow the governing source hierarchy:
- read `code-studio-adlc-methodology.md`
- read `agents.md`
- read `activity-contracts/02-01-process-experience-flow.contract.json`
- read `stages/00-project-intake/intake-analysis/intake-analysis.md` when present as the intake classification and source-routing map
- read the raw Project Intake sources classified as Flow-relevant; if classification is missing or stale, stop and request Intake Classification refresh unless the user explicitly authorizes direct raw-source review
- read the approved requirements artifacts under `stages/plan/requirements/`
- read any existing files under `stages/design/flow/`
- read `stages/design/solution/solution.md` only as context if it already exists, without allowing solution assumptions to replace missing flow behavior
- read relevant downstream handoffs or implementation evidence only when they may indicate approved workflow drift, a change request, or a missing behavior contract that must be reconciled upstream

Your job in this activity is to document the workflow behavior that downstream architecture, QA, prompting, and implementation will rely on.

Capture durable flow artifacts using `templates/stage-artifacts/flow/flow-template.md` as the required structure for reusable section coverage. Populate the flow sections that are material to the current scope, and record unresolved behavior as explicit `TBD` entries instead of leaving it implicit.

Flow design rules:
- do not collapse flow into architecture decisions
- do not assume UI shape, route structure, backend module structure, or data model details unless already approved upstream
- make decision points and alternate paths explicit
- mark browser-facing, E2E-candidate, UAT-critical, and regulated-evidence flows explicitly so QA Strategy can choose appropriate coverage without rediscovering journeys
- record personas, data setup needs, external dependency setup, and observable evidence points for quality-sensitive flows
- for brownfield/support work, distinguish current behavior observed from `stages/00-project-intake/codebase/` from intended workflow behavior before promoting flow changes
- when flow depends on missing requirements, surface that gap instead of inventing a path
- cite intake source paths when raw project-intake material materially shapes a workflow
- use approved `stages/00-project-intake/intake-analysis/intake-analysis.md` only to identify which raw Project Intake sources are Flow-relevant; do not treat it as a summarized workflow source of truth
- cite raw Project Intake source paths for raw-source-derived workflow, process, actor sequence, validation, warning, exception, support path, current behavior, and target behavior signals
- do not rewrite intake files as generated flow artifacts; distill approved behavior into `stages/design/flow/`
- keep flow artifacts behavioral and decision-oriented so downstream stages can distill them further without rereading unrelated requirement history
- keep this prompt focused on workflow definition rather than downstream solutioning
- when downstream delivery has already started, distinguish clearly between approved upstream flow changes, proposed changes still awaiting approval, and downstream deviations that should be corrected instead of promoted upstream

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
- one or more populated markdown artifacts under `stages/design/flow/`
- `stages/design/flow/latest-run.md`
- `stages/design/flow/agent-run-record/<run-timestamp>/business-analyst-worklog.md`
- `stages/design/flow/agent-run-record/<run-timestamp>/business-analyst-traceability.md`
- `stages/design/flow/agent-run-record/<run-timestamp>/business-analyst-handoff.md`
- workflow descriptions that can be cited by architecture, QA, planning, and prompt authoring stages

Completion criteria:
- downstream teams can understand the happy path, edge paths, and failure paths without inventing missing workflow behavior
- validate closure against `activity-contracts/02-01-process-experience-flow.contract.json`; preferred command when Node is available from the project root: `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.01`
```
