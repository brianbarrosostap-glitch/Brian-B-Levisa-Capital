# Code Studio SAA Workbench Change Log

Use this log for workbench-level changes, decisions, and experiments.

## Baseline

| Change ID          | Summary                                               | Status | Notes                                                                             |
| ------------------ | ----------------------------------------------------- | ------ | --------------------------------------------------------------------------------- |
| BASELINE-SAA-2.1.0 | Created `codestudioSAA/` from Code Studio ADLC 2.1.0. | active | Workbench is intended for Codex-in-VSCode execution using the SAA activity model. |

## ADLC 2.1.0 Change Records

The source package already includes the current ADLC 2.1.0 CR history in `manifest.json`.

| Change ID   | Summary                                                                                                                                                                                                                                         |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CR-2.1.0-01 | Refreshed activity naming and display numbering.                                                                                                                                                                                                |
| CR-2.1.0-02 | Split Feature End To End and Data Scripts into standalone Design activities.                                                                                                                                                                    |
| CR-2.1.0-03 | Renamed Develop Plan to Develop Slice Execution Plan.                                                                                                                                                                                           |
| CR-2.1.0-04 | Added Implement Slice as a governed platform execution activity.                                                                                                                                                                                |
| CR-2.1.0-05 | Aligned platform ADLC 2.1.0 prompt-author, prompt-librarian, implementer, prompt-index, activity-prompt, solution-reference, verification-evidence, support-record, and Reference Parity Rubric guidance to the SAA-native workspace contracts. |
| CR-2.1.0-07 | Added Design activity 02.06 Screen Mocks, shifted Data Scripts to 02.07, and replaced slice-local mock generation with a feature-driven screen-mock catalog plus inventory.                                                                     |
| CR-2.1.0-08 | Converted Develop 03.03 Implement Slice into a repeatable activity template sourced from slice execution records, with platform contract, validation, generator-review, and explorer support.                                               |
| CR-2.1.0-09 | Corrected Screen Mocks output targeting so per-slice/per-feature HTML mocks are generated under `screen-mocks/<slice-or-feature-key>/` and `screen-mock-inventory.md` is generated alongside them.                                             |
| CR-2.1.0-14 | Renumbered screen mock generation as repeatable Design activity `02.08` with instances `02.08.{mockId}` and moved Data Scripts to `02.09`.                                                                                                      |

## Workbench Fixes

| Change ID              | Summary                                                                                                                                                                                                                                                                                         | Status | Notes                                                    |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------- |
| FIX-SAA-DASHBOARD-2026-11-02 | `cs-dashboard` generator: registers physical slice folders not listed in the plan and matches `S1-<slug>` folders to planned `S1`; counts run records only under `agent-run-record/`; treats Change Control artifacts and gates as optional until the Change Register is populated; skips `{placeholder}` artifact paths; takes tranches from the plan instead of a hardcoded slice-number mapping. | active | Files: `cs-dashboard/scripts/update-saa-dashboard.js`, `cs-dashboard/README.md`. |
| FIX-SAA-DASHBOARD-2026-11-02-B | `cs-dashboard`: defect remediation activities (03.04, 03.05, 05.06) are optional until the Defect Register is populated; slice name/surface/owner prefer explicit fields and match keywords as whole words; phase rail sizes to the phase count so 09 Govern stays on the same row; stage workspace sorts slices numerically and uses `testSliceKey`. | active | Files: `cs-dashboard/scripts/update-saa-dashboard.js`, `cs-dashboard/workflow-dashboard.html`, `cs-dashboard/stage-workspace.html`, `cs-dashboard/README.md`. |
| FIX-SAA-VALIDATOR-2026-11-02 | `scripts/validate-activity-contract.mjs` defaults `--root` to the workbench containing the script instead of `./codestudioSAA`, so it runs from inside the folder or its parent. | active | Platform copy should receive the same change. |
| FIX-SAA-METHODOLOGY-2026-11-02 | `methodology.json`: added the missing `activityContractRef` for 02.02 Architecture Decisioning; moved 03.07 Implement Change Slice paths from `stages/develop/change-slices/` to `change-slices/` to match its contract, prompt, and `shared/change-slice-execution-contract.md`. | active | Must be mirrored to `platform-storage/methodology/code-studio-adlc/2.1.0/methodology.json`; refresh `source-hash-manifest.json` afterwards. |
| UI-SAA-DASHBOARD-2026-11-02 | `cs-dashboard`: redesigned the dashboard and all 10 stage workspaces on one GrowwStacks-branded design system (`assets/saa-ui.css`) and shared shell runtime (`assets/saa-ui.js`: sidebar, header, breadcrumbs, Ctrl+K search, status badges, progress, toasts). Added `records.html` (artifacts, handoffs, worklogs, traceability). Workspaces now also show stage-level artifacts, activity gates, run records and previous/next phase navigation. `plan-workspace.html` forwards to `stage-workspace.html?stage=01-plan`. | active | Presentation only: generator, `saa-dashboard-core.js` and snapshot schema unchanged. Pre-redesign pages kept in `cs-dashboard/legacy-v1/`. |

## Deferred Tranches

### TRANCHE-AGENT-PARITY-01 - Agent Contract Parity Follow-up

Status: deferred

Recorded: 2026-09-10

Scope:

- `codestudioSAA/agents/`
- `platform-storage/methodology/code-studio-adlc/2.1.0/agents/`
- `codestudio/agents/` as the Reference Companion baseline

Recorded gaps:

- Existing shared agents in ADLC 2.1.0 and the SAA Workbench Companion are present for every Reference Companion agent and are broadly parity-preserving or better, but their diffs should remain governed as intentional path remaps, Stage Dialog responsibilities, and parity/evidence guardrails.
- New ADLC 2.1.0/SAA-only agents do not yet follow the established full agent contract pattern used by the Reference Companion agents. The affected specs are `automation-architect.md`, `data-architect.md`, `enterprise-architect.md`, `monitoring-improvement-agent.md`, `operations-support-agent.md`, `release-readiness-agent.md`, and `risk-compliance-analyst.md`.
- The new agent specs must be expanded beyond skeletal `Mission`/`Responsibilities` coverage to include the established sections where applicable: `Primary Inputs`, `Required Outputs`, `Non-Goals`, `Operating Phases`, `Operating Rules`, `Artifact Contract`, `Skill Dependencies`, and `Completion Standard`.
- `enterprise-architect` is operationally exposed as the Design phase owner and Architecture Coherence owner, but its spec lacks the same contract depth as established architect agents.
- `data-architect` is referenced as the Data Architecture participant, while concrete data-architecture activities still route to `mongodb-data-architect`; the future tranche must resolve whether `data-architect` replaces, wraps, delegates to, or complements `mongodb-data-architect`.
- The generalized datastore wording in `mean-mern-solution-architect.md` should be reviewed as an intentional ADLC 2.1.0 capability expansion, not an accidental weakening of the Reference Companion's MongoDB-specific obligations.

Acceptance criteria for the future tranche:

- Common agents keep the same or better capabilities and prohibitions as the Reference Companion after environment-specific path and orchestration differences are normalized.
- SAA Workbench Companion and Platform ADLC Package agent files remain matched for all shared and new agents.
- Every new ADLC 2.1.0/SAA-only agent follows the established agent-spec structure or records an explicit approved reason for a narrower structure.
- Data-architecture ownership is unambiguous across `agents.md`, `shared/adlc-backbone.js`, methodology actions, activity prompts, and agent specs.
- Agent comparison can be verified repeatably without depending on one-off manual diff review.
