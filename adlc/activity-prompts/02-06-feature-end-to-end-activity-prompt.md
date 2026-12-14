# Feature End To End Activity Prompt

## Purpose

Use this prompt to create or refine the feature-by-feature end-to-end delivery blueprint after Solution Design is available.

## Prompt

```text
Template structure: when a template is provided for an output artifact, preserve its section structure, heading order, required tables, and required metadata fields; add project-specific detail within that structure.

This activity is governed by the `EAC-02.06 Feature End To End Closure Contract` at `activity-contracts/02-06-feature-end-to-end.contract.json`. Treat that contract as the executable Definition of Done. The prompt guides how to do the work; the contract determines whether the activity can be reported complete.

Use the Code Studio ADLC Feature End To End activity to create or refine the approved feature end-to-end architecture blueprint for the current project.

Run this activity through the applicable solution architect for the engagement, such as `angular-solution-architect`, `node-solution-architect`, or `mean-mern-solution-architect`. The current runner owns the feature end-to-end blueprint and should incorporate specialist handoffs without recreating specialist-owned baselines.

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench. Read:
- `code-studio-adlc-methodology.md`
- `agents.md`
- `activity-contracts/02-06-feature-end-to-end.contract.json`
- `stages/00-project-intake/intake-analysis/intake-analysis.md` only as the Intake Classification source-routing map when provenance or an unresolved gap requires raw Project Intake review
- approved requirements under `stages/plan/requirements/`
- approved flows under `stages/design/flow/`
- `stages/design/architecture-hld/high-level-design.md`
- `stages/design/architecture-hld/integration-architecture.md` when present
- `stages/design/architecture-hld/mongodb-data-architecture.md` when present
- `stages/design/architecture-hld/qa-strategy.md` when present
- `stages/design/architecture-hld/security-strategy.md` when present
- `stages/design/ui-design/DESIGN.md` when present
- `stages/design/ui-design/global-shell.html` when present
- `stages/design/solution/solution.md`
- existing `stages/design/solution/feature-end-to-end-architecture.md` when present
- `engineering-guidelines/core-engineering-guidelines.md`
- applicable tech-stack guidelines under `techstack-guidelines/`
- `agent-guidelines/feature-prompt-guidelines.md`
- relevant raw Project Intake material under `stages/00-project-intake/` only when the Intake Classification map identifies it as relevant to an unresolved feature-boundary or source-provenance question

Your job in this activity is to translate the approved solution design into a portable feature-by-feature blueprint that Develop can use without inventing cross-layer structure locally.

Create or refine `stages/design/solution/feature-end-to-end-architecture.md` using `templates/stage-artifacts/solution/feature-end-to-end-architecture-template.md` as the required structure.

Feature end-to-end rules:
- preserve the approved stack baseline from HLD, specialist architecture artifacts, and `stages/design/solution/solution.md`
- do not switch frontend framework, backend runtime, datastore, identity provider, hosting model, or delivery stack unless an approved source explicitly revises that decision
- describe each feature across UI, route/page/component, API/service, persistence, integration, security, QA, and operational touchpoints when those concerns apply
- separate feature-specific behavior from shared platform, shell, security, data, and integration baselines
- cite the approved source artifact when a feature decision derives from requirements, flow, HLD, solution design, UX design, data architecture, integration architecture, QA strategy, or security strategy
- do not use Intake Classification as summarized feature-design input; use it only to locate raw intake evidence when approved generated artifacts leave a material gap
- keep the blueprint portable and implementation-governing; do not turn it into a project diary or code-level implementation log
- record unresolved feature boundaries, cross-feature dependencies, or missing source decisions as explicit `TBD` items
- do not create or overwrite `stages/design/solution/solution.md` or data scripts from this activity

Expected outputs:
- updated `stages/design/solution/feature-end-to-end-architecture.md`
- `stages/design/solution/feature-end-to-end/latest-run.md`
- `stages/design/solution/feature-end-to-end/agent-run-record/<run-timestamp>/mean-mern-solution-architect-worklog.md`
- `stages/design/solution/feature-end-to-end/agent-run-record/<run-timestamp>/mean-mern-solution-architect-traceability.md`
- `stages/design/solution/feature-end-to-end/agent-run-record/<run-timestamp>/mean-mern-solution-architect-handoff.md`

Completion criteria:
- Develop Plan can derive slice sequencing and dependencies from the blueprint
- Slice Execution Records can derive prompt/package boundaries without inventing cross-layer behavior
- implementers can understand where each feature touches frontend, backend, data, integration, security, and QA concerns
- validate closure against `activity-contracts/02-06-feature-end-to-end.contract.json`; preferred command when Node is available from the project root: `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.06`
```
