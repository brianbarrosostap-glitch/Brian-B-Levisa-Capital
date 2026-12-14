# ADLC 2.1.0 Change Control Architecture Contract

## Purpose

Change Control extends the first-build ADLC lifecycle for enhancements and change requests after a baseline exists. It prevents a change from becoming an ad hoc implementation instruction by requiring explicit intake, impact analysis, decisioning, executable change slices, targeted validation, and Govern traceability.

This contract is the canonical source for the Change Control tranche. Later slices may add activities, prompts, runtime services, dashboards, and UI, but they must preserve the lifecycle, vocabulary, ownership split, and evidence rules defined here.

## Scope

In scope:

- Enhancements, change requests, late requirement changes, defect-driven scope changes, compliance changes, security hardening changes, data changes, and UI parity corrections that alter the approved baseline.
- Change traceability across requirements, flows, solution, screen mocks, implementation slices, test slices, defects, waivers, blockers, and release impact.
- Platform and `codestudioSAA` support for planning, executing, validating, and governing approved changes.

Out of scope:

- Replacing the initial delivery lifecycle.
- Treating ordinary first-build implementation slices as change requests.
- External ALM integration as a prerequisite. Jira, GitHub Issues, Azure DevOps, ServiceNow, or similar systems may feed Change Control later, but this contract must work without them.
- Fully automated semantic code impact analysis. Initial impact analysis may use artifact and source scanning with explicit human review where material decisions remain.

## Design Principles

- A change request must answer: what changed, why, what it touches, how it will be implemented, how it will be validated, and what risk remains.
- Change Control is a lifecycle overlay, not a replacement for Develop, Test, or Govern.
- Approved changes produce executable change slices. They do not directly rewrite baseline artifacts without planning and evidence.
- Impact analysis must be source-grounded. Broad claims such as "minor UI change" are insufficient without affected requirements, flows, screens, slices, tests, and release risk.
- Decision Checkpoints are required when scope, replay depth, release impact, waiver, or accepted risk is material.
- First-build evidence, remediation evidence, and change-control evidence must remain distinguishable in Test and Govern.
- `codestudioSAA` must remain concrete and ADLC-specific. Platform runtime abstractions must remain methodology-neutral where possible.

## Canonical Lifecycle

| Step | Primary Responsibility | Primary Output | Exit Condition |
|---|---|---|---|
| Change Intake | Capture request, source, rationale, business owner, urgency, requested outcome, and acceptance expectation. | Change register entry | CR has a stable ID and enough context for analysis, or is marked `intake-blocked`. |
| Impact Analysis | Identify impacted requirements, flows, architecture, data, integrations, security, UI mocks, implementation slices, tests, defects, waivers, and release risk. | Change impact analysis | Impact scope is explicit, or unknown areas are marked as blockers. |
| Change Decision | Decide accept, reject, defer, duplicate, split, merge, or escalate. Decide replay depth and approval posture. | Decision checkpoint and disposition | Material decisions are recorded with rationale. |
| Change Planning | Create executable change slices and validation obligations from accepted CRs. | Change slice plan and change slice index | Each approved change has one or more ready or blocked change slices. |
| Execute Change | Implement one selected change slice with source trace, changed artifacts, tests, and evidence. | Change slice package and evidence | Slice is implemented, blocked, waived, or not applicable with rationale. |
| Change Validation | Execute direct tests and impacted regression scope. | Test or retest evidence | Required validation is passed or dispositioned through defect, waiver, blocker, or accepted risk. |
| Govern Rollup | Consolidate CR-to-evidence trace, residual risk, release impact, and baseline update posture. | Change traceability and release readiness view | Govern can distinguish what changed and whether it is releasable. |

## Core Entities

| Entity | Description | Canonical Key Pattern | Owning Surface |
|---|---|---|---|
| Change Request | The business or technical request to alter the approved baseline. | `CR-###` | Change register |
| Change Impact Analysis | Source-grounded analysis of affected artifacts and risk. | `CR-###-impact` | Change impact artifact |
| Change Decision | Recorded disposition, replay depth, owner approval, and rationale. | `CR-###-decision` | Decision checkpoint |
| Change Slice | Executable unit of approved change work. | `CR-###.CS-##` | Change slice index / `change-slices/` |
| Change Validation Scope | Direct and regression tests required for the change. | `CR-###.VAL-##` | Test planning / test slices |
| Change Evidence | Implementation, validation, defect, waiver, retest, and release evidence for a change. | `CR-###` linked paths | Develop, Test, Govern |

## Change Request State Model

| State | Meaning | Allowed Next States |
|---|---|---|
| `draft` | Request is being captured and is not ready for analysis. | `intake-ready`, `cancelled` |
| `intake-ready` | Request has enough information for impact analysis. | `impact-analysis`, `intake-blocked`, `cancelled` |
| `intake-blocked` | Required intake information is missing. | `intake-ready`, `cancelled` |
| `impact-analysis` | Affected artifacts, slices, tests, and risk are being assessed. | `decision-required`, `impact-blocked`, `rejected`, `deferred` |
| `impact-blocked` | Analysis cannot complete due to missing baseline, source, or owner input. | `impact-analysis`, `decision-required`, `deferred` |
| `decision-required` | Material disposition or replay-depth choices need human confirmation. | `accepted`, `rejected`, `deferred`, `split`, `merged`, `escalated` |
| `accepted` | Change is approved for planning. | `planning`, `deferred` |
| `rejected` | Change will not proceed. | terminal |
| `deferred` | Change is valid but moved out of current scope. | `intake-ready`, terminal |
| `split` | Change must be split into smaller CRs. | terminal for parent; child CRs proceed separately |
| `merged` | Change is merged into another CR. | terminal for merged CR |
| `escalated` | Change requires governance, commercial, security, compliance, or client decision. | `decision-required`, `deferred`, `rejected`, `accepted` |
| `planning` | Change slices and validation obligations are being created. | `ready-for-execution`, `planning-blocked` |
| `planning-blocked` | Planning cannot complete due to unresolved scope or missing baseline. | `planning`, `decision-required`, `deferred` |
| `ready-for-execution` | One or more change slices are ready. | `in-execution`, `deferred` |
| `in-execution` | At least one change slice is being implemented. | `implemented`, `execution-blocked`, `decision-required` |
| `execution-blocked` | Implementation cannot proceed without external decision or dependency. | `in-execution`, `deferred`, `decision-required` |
| `implemented` | Required change slices are implemented or dispositioned. | `validation`, `decision-required` |
| `validation` | Direct and regression validation is running or being reconciled. | `validated`, `validation-blocked`, `defect-found`, `waiver-requested` |
| `validation-blocked` | Validation cannot run or reconcile. | `validation`, `deferred`, `decision-required` |
| `defect-found` | Validation found one or more defects requiring triage. | `in-execution`, `waiver-requested`, `deferred` |
| `waiver-requested` | A required obligation may be waived or accepted as risk. | `waived`, `validation`, `decision-required` |
| `waived` | Required evidence or fix is waived with owner, rationale, and release impact. | `govern-ready`, `validation` |
| `validated` | Required validation passed or is dispositioned. | `govern-ready` |
| `govern-ready` | Change is ready for Govern traceability and release rollup. | `closed`, `reopened` |
| `closed` | Change is complete for current lifecycle scope. | `reopened` |
| `cancelled` | Change was withdrawn before completion. | terminal |
| `reopened` | Closed or deferred change is reactivated. | `impact-analysis`, `decision-required` |

## Change Slice State Model

| State | Meaning |
|---|---|
| `planned` | Slice exists but is not yet ready for execution. |
| `ready` | Slice has enough source trace, scope, and validation obligations to execute. |
| `in-execution` | Slice implementation is underway. |
| `implemented` | Slice code or artifact changes are complete, but validation may remain. |
| `validation` | Direct or regression validation is in progress. |
| `blocked` | Slice cannot proceed without external input or dependency. |
| `waived` | Slice obligation is waived with recorded approval and release impact. |
| `closed` | Govern rollup accepted the change evidence. |

## Replay Depth

Replay depth controls how far back through the lifecycle the change must be replayed.

| Replay Depth | Use When | Required Reconciliation |
|---|---|---|
| `artifact-only` | Documentation or evidence must change without runtime behavior changes. | Update impacted artifacts and Govern trace. |
| `design-replay` | Requirements, flow, solution, data, integration, security, QA, or UI contracts change. | Refresh impacted Design artifacts before Develop. |
| `mock-replay` | Screen behavior, labels, fields, states, layout, or visual parity contract changes. | Refresh screen mock inventory and affected mocks/UI contracts. |
| `develop-replay` | Runtime code, data scripts, configuration, or implementation slices change. | Create and execute change slices. |
| `test-replay` | Existing evidence is insufficient or impacted behavior needs targeted regression. | Create or refresh validation scope and execute tests. |
| `govern-replay` | Evidence, waiver, release impact, or traceability posture changes. | Refresh Govern rollup. |
| `full-replay` | Change materially alters baseline scope, architecture, release risk, or multiple lifecycle layers. | Re-run affected lifecycle activities in sequence. |

## Decision Checkpoint Rules

A Decision Checkpoint is required when:

- the CR disposition is not obvious from approved baseline and standards
- replay depth is greater than `artifact-only`
- release scope, timeline, cost, security, compliance, data, or user experience impact is material
- impact analysis finds conflicting sources or uncertain ownership
- validation requires waiver, accepted risk, or deferred evidence
- a CR must be split, merged, escalated, rejected, or deferred

Low-risk decisions may be recommended and confirmed in a compact checkpoint. The checkpoint should use concise tables with capability or component, recommended option, options considered, and tool or artifact names where applicable.

## Traceability Contract

Every accepted CR must trace, where applicable, to:

- source request and business owner
- affected requirements and acceptance criteria
- affected flows and personas
- affected architecture, data, integration, security, QA, and UI artifacts
- affected screen mock IDs and UI contracts
- affected implementation slices and change slices
- affected test cases, test slices, regression scope, and execution evidence
- defects, waivers, blockers, retests, accepted risks, and release impact
- changed files or artifacts
- Govern rollup entry

If a trace surface is not applicable, record `not-applicable` with rationale. Missing cannot silently pass.

## Evidence Rules

- Do not claim a change is validated from implementation narrative alone.
- Direct validation and impacted regression validation must be separate.
- Unit, component, API, browser E2E, accessibility, visual parity, security, performance, data-quality, and manual/UAT obligations remain independent when they apply.
- Evidence may be `satisfied`, `pending`, `blocked`, `waived`, `deferred`, or `not-applicable`.
- `pending` is not closure for a required obligation unless a downstream owner and release impact are recorded.
- Waivers must include owner, rationale, expiry or follow-up, and release impact.
- Govern must preserve a distinction between first-build evidence, remediation evidence, and change-control evidence.

## Platform Responsibility

The platform should provide methodology-neutral capabilities:

- change request data model, register, state transitions, ownership, priority, and audit metadata
- package assembly for change-control activities and change-slice execution
- Decision Checkpoint capture and resolution
- impact analysis services that can scan methodology artifacts, project artifacts, and source paths
- UI/workspace views for CR register, impact, decision status, change slices, validation, and release impact
- dashboard APIs and package validators where the methodology declares executable contracts

The platform should not hard-code ADLC-specific artifact paths except through methodology package metadata, validators, or intentionally scoped compatibility layers.

## codestudioSAA Responsibility

`codestudioSAA` should provide the concrete ADLC 2.1.0 behavior:

- activity prompts, activity contracts, templates, and artifact paths for Change Control
- change register and impact analysis artifact conventions
- change slice planning and execution conventions
- validation and Govern traceability conventions
- SAA dashboard display for change workload
- path rules that resolve methodology artifacts under `codestudioSAA/`

`codestudioSAA` should not attempt to mirror platform-level abstractions. It should expose a practical, file-based workbench contract for Codex-in-VSCode use.

## Canonical Artifact Families

The following paths are reserved for later slices unless a project-specific methodology override is approved:

| Artifact Family | Canonical Path |
|---|---|
| Change register | `stages/change-control/change-register.md` |
| Change impact analysis | `stages/change-control/impact-analysis/<cr-id>/change-impact-analysis.md` |
| Decision checkpoint | `stages/change-control/decisions/<cr-id>/decision-checkpoint.md` |
| Change slice plan | `stages/change-control/change-slice-plan.md` |
| Change slice index | `stages/change-control/change-slice-index.md` |
| Change slice package | `change-slices/<cr-id>.<change-slice-id>/` |
| Change validation rollup | `stages/test/change-validation/<cr-id>/change-validation-rollup.md` |
| Govern change trace | `stages/govern/change-control/change-traceability.md` |

## Integration With Existing Lifecycle

- Intake can occur after a baseline exists and may reference any approved lifecycle artifact.
- Impact Analysis determines whether Design, Develop, Test, or Govern must be replayed.
- Change Planning is analogous to Develop Slice Execution Plan, but scoped to approved CRs.
- Change Slice Execution is analogous to Implement Slice, but must protect against unscoped baseline rewrites.
- Change Validation is analogous to Test slice execution plus targeted regression.
- Govern must show change evidence alongside first-build and remediation evidence without merging them into a single undifferentiated status.

## Later Slice Obligations

Later Change Control slices must:

- preserve the states and replay-depth vocabulary in this contract
- introduce explicit migration notes if a state or artifact path changes
- keep platform runtime changes methodology-neutral where possible
- update `codestudioSAA` methodology surfaces and dashboard surfaces together when adding concrete ADLC behavior
- add executable activity contracts for new activities before claiming activity completion enforcement
- validate platform/repo/V5 sync before reporting completion
