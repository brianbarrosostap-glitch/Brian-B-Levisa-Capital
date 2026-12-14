# Slice Execution Records Activity Prompt

## Purpose

Use this prompt to curate and reconcile the canonical slice backlog in `stages/develop/prompt-library/prompt-index.md`.

## Prompt

```text
Template structure: when a template is provided for an output artifact, preserve its section structure, heading order, required tables, and required metadata fields; add project-specific detail within that structure.

Use the Code Studio ADLC Slice Execution Records activity to create or refresh the canonical slice execution records for current project.

This activity is governed by the `EAC-03.02 Slice Execution Records Closure Contract` at `activity-contracts/03-02-slice-execution-records.contract.json`. Treat that contract as the executable Definition of Done. The prompt guides how to do the work; the contract determines whether the activity can be reported complete.

Run this stage through `application-prompt-librarian`. `application-prompt-librarian` owns `stages/develop/prompt-library/prompt-index.md` and should conclude the stage after reconciling the latest planning and slice-level evidence.

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench.

Path resolution is mandatory:
- Resolve all methodology artifact paths in this prompt relative to the `codestudioSAA/` workbench root, not relative to the repository or application runtime root.
- Therefore `slices/<slice-key>/...` means `codestudioSAA/slices/<slice-key>/...`.
- Therefore `stages/...`, `agents/...`, `agent-guidelines/...`, `templates/...`, `techstack-guidelines/...`, and `shared/...` mean paths under `codestudioSAA/`.
- Prompt-index links may display paths relative to the workbench root, but filesystem writes must target the resolved `codestudioSAA/...` location.

Read:
- `code-studio-adlc-methodology.md`
- `agents.md`
- `stages/00-project-intake/intake-analysis/intake-analysis.md` only as the Intake Classification source-routing map when provenance or an unresolved readiness gap requires raw Project Intake review
- relevant raw Project Intake material under `stages/00-project-intake/` only when the Intake Classification map identifies it as relevant to an unresolved readiness, externally supplied asset, or source-provenance question
- the active implementation plan under `stages/develop/implementation-plan/`
- relevant solution, integration, MongoDB, UI-design, screen-mock, QA, and security handoffs
- `stages/design/ui-design/screen-mocks/screen-mock-inventory.md` and relevant generated mocks under `stages/design/ui-design/screen-mocks/` when present
- `stages/design/architecture-hld/qa-strategy.md` for project tool capability decisions and evidence expectations
- `shared/qa-tooling-stack-matrix.md` for stack-aware QA/tool-family options and downstream evidence expectations
- `docs/tech-stack-extension-verification-checklist.md`
- `stages/design/architecture-hld/security-strategy.md` and `stages/design/architecture-hld/security-assurance-summary.md` when present
- existing `stages/develop/prompt-library/prompt-index.md`
- any existing slice-local handoffs under `slices/<slice-key>/`
- `activity-contracts/03-02-slice-execution-records.contract.json`

Your job in this stage is to maintain the authoritative backlog of slices and readiness states across the whole application.

Create or refine `stages/develop/prompt-library/prompt-index.md` using `templates/stage-artifacts/prompt-library/prompt-index-template.md` as the required structure for reusable backlog coverage. Ensure the index lists current plan slices, status markers, gating notes, prompt links, and downstream evidence reconciliation.

Prompt-library-stage rules:
- do not author prompts or low-level designs in this stage
- preserve the approved stack baseline from the active implementation plan, `stages/design/solution/solution.md`, feature end-to-end architecture, and HLD; do not switch frontend framework, backend runtime, datastore, identity provider, hosting model, or delivery stack while curating slice readiness
- when the approved architecture states Angular, backlog entries and prompt-owner routing must stay Angular and must not drift to React or MERN-oriented implementation language
- when a non-MEAN/MERN backend/runtime or non-MongoDB datastore is selected or materially considered, use `docs/tech-stack-extension-verification-checklist.md` to verify backlog rows preserve selected stack/tool-family context, specialist routing, and evidence expectations
- do not mark slices ready when upstream blockers still exist
- do not guess downstream status; reconcile it from evidence
- when approved imported design artifacts are authoritative for a slice, record that obligation explicitly in the backlog and do not collapse it into vague mock notes
- preserve planner-owned screen mock and UI contract mappings from `stages/develop/implementation-plan/implementation-plan.md`; when screen mocks are authoritative for a slice, record exact mock IDs, mock paths, UI contract paths, and authority levels instead of vague visual references
- reconcile mapped mock IDs against `screen-mock-inventory.md`, generated HTML files, and UI contract sidecars; do not mark UI-bearing slices ready when required-parity mocks or UI contracts are missing, blocked, deferred, not generated, or not approved enough for implementation
- for UI-bearing slices, ensure the backlog row carries `Required Screen Mock IDs`, `Required Mock Paths`, `Required UI Contract Paths`, and `Mock Authority` so `03.03 Implement Slice` can enforce parity without reinterpreting broad upstream sources
- for non-UI slices, record screen mock mapping as `not-applicable` with rationale
- do not mark a slice ready when required authoritative design classifications, parity scope, or approved-deviation guidance are still missing
- preserve planner-owned project tool capability mappings from `stages/develop/implementation-plan/implementation-plan.md`
- preserve `Selected Stack / Tool Family` from the Develop Slice Execution Plan and QA Strategy in every capability obligation row; do not collapse it into generic notes or infer a different tool family during backlog curation
- for each slice, record required project tool capabilities, selected tool or selection-pending status, required tests/checks, required test data, evidence paths, and waiver/blocker status
- every slice record must preserve explicit rows for every QA Strategy capability that is selected, required, selection-pending, deferred, or marked not-applicable; do not omit a row because a capability appears irrelevant
- preserve the Validation Capability Independence Rule from QA Strategy and planning: each validation capability must have capability-specific evidence or an explicit `not-applicable`, `waived`, `blocked`, or `pending` disposition; evidence from one capability must not be used to satisfy another capability
- keep `unit-validation` and `component-validation` as independent slice obligations when applicable; do not mark them satisfied because browser E2E, API, visual parity, or manual checks exist
- do not mark a slice ready when a required project tool capability is blocked or selection-pending and QA Strategy treats that capability as an implementation gate
- record non-applicable project tool capabilities explicitly with rationale, especially browser E2E for backend/data/integration-only slices
- record security-related gating notes when SAST, secrets scanning, dependency/SCA scanning, security review, findings, or accepted-risk approvals affect readiness
- keep the backlog as the distilled readiness surface so prompt authors and implementers do not need to inspect broad plan history or unrelated upstream artifacts just to know what can move next
- do not use Intake Classification as summarized backlog input; use it only to locate raw intake evidence for source-stated constraints and provenance that materially affect slice readiness, and do not rebuild backlog scope directly from raw intake
- keep backlog state canonical and explicit
- do not delegate backlog ownership; other agents report readiness through handoffs that the librarian must reconcile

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
- updated `stages/develop/prompt-library/prompt-index.md`
- `stages/develop/prompt-library/latest-run.md`
- `stages/develop/prompt-library/agent-run-record/<run-timestamp>/application-prompt-librarian-worklog.md`
- `stages/develop/prompt-library/agent-run-record/<run-timestamp>/application-prompt-librarian-traceability.md`
- `stages/develop/prompt-library/agent-run-record/<run-timestamp>/application-prompt-librarian-handoff.md`

Completion criteria:
- low-level-design owners, prompt authors, implementers, and planners can use the backlog as the authoritative readiness surface for the next slices
- `EAC-03.02` closure validation passes, or failed/blocked contract checks are reported as incomplete/blocking items; preferred command when Node is available from the project root: `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.02`
- UI-bearing slice rows preserve exact screen mock IDs, mock paths, UI contract paths, authority, and gating notes from planning, mock inventory, and UI contract evidence
- slice records preserve exact project tool capability obligations, selected tools or pending decisions, test data expectations, evidence paths, and blocker/waiver status
- slice records preserve selected stack/tool-family context for every capability obligation so implementation, remediation, Test, and Govern can route evidence to the right technology family
- slice records preserve `unit-validation` for every slice and `component-validation` for every UI-bearing slice, each as independent obligations with explicit evidence/disposition expectations
```
