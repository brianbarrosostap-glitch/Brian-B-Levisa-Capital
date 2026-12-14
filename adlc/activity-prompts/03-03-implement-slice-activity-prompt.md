# Implement Slice Activity Prompt

## Purpose

Use this prompt to execute one selected ready slice through low-level design, prompt authoring, implementation, verification evidence, and Slice Execution Records reconciliation.

## Prompt

```text
Use the Code Studio ADLC Implement Slice activity to move exactly one selected ready slice through governed implementation.

This is a platform execution activity for one slice only. It does not replace Develop Slice Execution Plan or Slice Execution Records, and it must preserve all normal artifact ownership, package boundaries, evidence, and stop-on-blocker rules.

This activity is governed by the `EAC-03.03 Implement Slice Closure Contract` at `activity-contracts/03-03-implement-slice.contract.json`. Treat that contract as the executable Definition of Done. The prompt guides how to do the work; the contract determines whether the activity can be reported complete.

The user instruction must identify the target slice by slice id or slice name. If the target slice is ambiguous, missing, not ready, or not represented in the Develop Slice Execution Plan and Slice Execution Records, stop and ask for clarification or record a blocker.

Preconditions:
- the target slice exists in `stages/develop/prompt-library/prompt-index.md`
- the target slice is marked ready for implementation, not merely planned
- the active Develop Slice Execution Plan under `stages/develop/implementation-plan/` supports execution of this slice
- if the target slice affects UI, the implementation plan and Slice Execution Records list required screen mock IDs, paths, and authority levels for the slice
- if the target slice affects UI, each required screen mock exists at the mapped path and is generated/review-ready/approved according to the slice's gate expectation
- if the target slice affects UI, each required screen mock has a UI contract sidecar path and the sidecar exists unless explicitly blocked/deferred with approved rationale
- required upstream architecture, experience design, feature end-to-end design, data scripts, QA, security, and bootstrap prerequisites are satisfied or explicitly marked not applicable
- required project tool capability obligations are present in the Develop Slice Execution Plan and Slice Execution Records; if a required capability is blocked or selection-pending and QA Strategy treats it as an implementation gate, stop and record a blocker
- selected stack/tool-family obligations are present for required project tool capabilities; if the selected stack/tool family is missing, conflicting, or selection-pending for a gated capability, stop and record a blocker instead of substituting a familiar tool
- `unit-validation` and `component-validation` obligations are explicit when applicable; browser E2E, API, visual parity, or manual evidence must not be treated as satisfying unit/component obligations
- the platform execution package or selected output target restricts writes to the selected slice and approved shared wiring paths

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench.

Path resolution is mandatory:
- Resolve all methodology artifact paths in this prompt relative to the `codestudioSAA/` workbench root, not relative to the repository or application runtime root.
- Therefore `slices/<slice-key>/...` means `codestudioSAA/slices/<slice-key>/...`.
- Therefore `stages/...`, `agents/...`, `agent-guidelines/...`, `templates/...`, `techstack-guidelines/...`, and `shared/...` mean paths under `codestudioSAA/`.
- Only production/runtime implementation paths, such as application `client/`, `server/`, `shared/`, package, test, or config files, may be resolved from the application repository root when the active slice explicitly requires code changes.
- Before creating any slice artifact, verify that the resolved absolute path stays under `codestudioSAA/slices/`; do not create or use a repository-root `slices/` directory.

Read:
- `code-studio-adlc-methodology.md`
- `activity-contracts/03-03-implement-slice.contract.json`
- `agents.md`
- `stages/develop/implementation-plan/implementation-plan.md`
- `stages/develop/prompt-library/prompt-index.md`
- `stages/design/solution/solution.md`
- `stages/design/solution/feature-end-to-end-architecture.md`
- `stages/design/solution/data-scripts/` when the selected slice has data setup dependencies
- approved requirements under `stages/plan/requirements/`
- approved flows under `stages/design/flow/`
- `stages/design/architecture-hld/high-level-design.md`
- `stages/design/architecture-hld/integration-architecture.md` when applicable
- `stages/design/architecture-hld/qa-strategy.md` when applicable
- `shared/qa-tooling-stack-matrix.md` when project tool capability obligations apply
- `stages/design/architecture-hld/security-strategy.md` when applicable
- `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html` when the selected slice affects UI
- `stages/design/ui-design/screen-mocks/screen-mock-inventory.md` and relevant generated mocks under `stages/design/ui-design/screen-mocks/` when the selected slice affects UI
- relevant `*.ui-contract.md` sidecars under `stages/design/ui-design/screen-mocks/` when the selected slice affects UI
- `engineering-guidelines/core-engineering-guidelines.md`
- applicable tech-stack guidelines under `techstack-guidelines/`
- `agent-guidelines/feature-prompt-guidelines.md`
- existing slice-local files under `slices/<slice-key>/`

Default execution path:
1. Confirm the target slice and its readiness.
2. Create or refine `slices/<slice-key>/low-level-design.md` when the selected slice does not already have an approved current slice design.
   - Use `templates/stage-artifacts/develop/slice-record-template.md` as the required structure.
   - Resolve the exact route, page, API, service, repository, persistence, state, validation, data setup, quality-gate, acceptance/UAT, regression, security, test-environment, and verification contract before prompt authoring begins.
   - For UI-bearing slices, copy the exact `Required Screen Mock IDs`, `Required Mock Paths`, `Required UI Contract Paths`, `Mock Authority`, and parity readiness from Develop Slice Execution Plan and Slice Execution Records into `Authoritative Screen Mocks`.
   - For UI-bearing slices, read each required UI contract sidecar and map its shell regions, tokens, layout primitives, component patterns, fields, actions, states, accessibility rules, responsive rules, and approved deviations into the low-level design. Do not treat standalone mock CSS as the design authority when the UI contract and `DESIGN.md` define the canonical primitives.
   - For UI-bearing slices, create a `Mock-To-Flow Implementation Map` before prompt authoring. For every mapped mock, decide whether it is implemented as a route screen, page state, modal/dialog, inline panel, post-submit/empty/error state, reusable component, or reference-only input. Record the intended route, state trigger, flow step, owning component/files, parity obligation, and preservation obligations for earlier slice-owned screens. This is implementer reasoning and must not be outsourced to the planner or prompt librarian.
   - Copy project tool capability obligations, selected tools, required tests/checks, test data needs, evidence expectations, and blocker/waiver status into `Project Tool Capability Obligations`.
   - Copy selected stack/tool-family values from the plan, prompt index, and QA Strategy `Required Stack-Aware QA Tooling Matrix`; do not collapse them into generic tool notes.
   - Apply the Validation Capability Independence Rule: each validation capability must have capability-specific evidence or an explicit `not-applicable`, `waived`, `blocked`, or `pending` disposition. Evidence from one capability must not be used to satisfy another capability.
   - Stop before prompt authoring if the low-level design exposes unresolved upstream gaps, missing specialist decisions, missing required mock/parity classification, missing mock-to-flow placement decisions, missing data scripts, missing required capability/tool decisions, or blocked quality/security prerequisites.
3. Create or refine `slices/<slice-key>/prompt.md` when the selected slice does not already have an approved current executable prompt.
   - Use the active low-level design as the narrowest authoritative slice contract.
   - Carry forward quality gates, planned functional/integration/performance test cases, acceptance/UAT obligations, regression checks, security checks, test tools, commands, credentials/data readiness, delta IDs, preservation rules, and screen mock parity obligations as implementation requirements.
   - Carry forward the `Mock-To-Flow Implementation Map` and UI contract sidecars as required implementation contracts. If the slice includes multiple mocks, the prompt must instruct the implementer to preserve each mock's intended placement and not collapse route screens, modal/state mocks, and reference mocks into one generic workspace unless the low-level design explicitly records and justifies that placement.
   - Carry forward required project tool capabilities and create explicit instructions for required executable tests, fixtures, seeds, helper data, commands, and evidence paths.
   - Carry forward selected stack/tool-family constraints into implementation and verification instructions. For example, Python, .NET, Java, PostgreSQL, Microsoft SQL, MongoDB, Angular, React, or Node obligations must route to the matching runtime, datastore, test framework, migration tool, and evidence pattern selected by QA Strategy or an explicit project decision.
   - Stop before implementation if the prompt cannot be made executable without inventing behavior, architecture, API, persistence, UI state, shell parity, quality, security, acceptance, regression, or verification details.
4. Implement the selected slice within package-bounded write paths.
5. Generate or update executable tests, fixtures, seed data, and local test helpers where required by the slice and its project tool capability obligations.
6. Run or attempt required checks when the environment allows it. Failed checks must be classified as product defect, parity gap, regression, data issue, integration issue, tooling/environment blocker, deferred item, or accepted risk.
7. Record `slices/<slice-key>/implementation-evidence.md` using `templates/stage-artifacts/develop/implementation-evidence-template.md`, including Project Tool Capability Evidence, Failed Test Disposition, Screen Mock Parity Evidence, and Review And Verification Evidence for QA/security/reconciliation outcomes or explicit blocked/deferred/not-applicable rationale.
   - For UI-bearing slices, record the as-built `Mock-To-Flow Implementation Evidence`: mock ID, UI contract path, placement type, route/state trigger, implemented files, design-system mapping evidence, field/action/state parity, screenshots/tests/manual evidence, and deviations. A required-parity mock cannot be claimed as `met` unless the evidence proves the mapped route/state/component renders the mock's labels, fields, actions, shell treatment, key states, and UI contract dependencies or records an approved deviation.
8. Record slice-local worklog, traceability, and handoff artifacts under `slices/<slice-key>/agent-run-record/<run-timestamp>/`.
9. Record the activity-level run pointer and triplet under `stages/develop/implement-slice/`:
   - `stages/develop/implement-slice/latest-run.md`
   - `stages/develop/implement-slice/agent-run-record/<run-timestamp>/<agentKey>-worklog.md`
   - `stages/develop/implement-slice/agent-run-record/<run-timestamp>/<agentKey>-traceability.md`
   - `stages/develop/implement-slice/agent-run-record/<run-timestamp>/<agentKey>-handoff.md`
10. Reconcile the final slice status back to Slice Execution Records when evidence supports the change.
11. Run or logically apply the `EAC-03.03` closure validation before claiming completion:
   - Preferred command when Node is available from the project root: `node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.03 --slice <slice-key>`
   - If the command cannot run, manually apply the contract checks and record why automated validation was blocked.
   - If the contract fails, report the activity as incomplete or blocked. Do not claim implementation completion with a failed contract.


Agent selection rules:
- for Angular-plus-Node slices, default to `full-stack-feature-prompt-author` and `full-stack-feature-implementer`
- for frontend-only Angular slices, use `angular-feature-prompt-author` and `angular-feature-implementer`
- for frontend-only React slices, use `react-feature-prompt-author` and `react-feature-implementer`
- for backend-only Node slices, use `node-feature-prompt-author` and `node-feature-implementer`
- for low-level design, use the applicable solution architect for the selected slice surface
- for Python, .NET, Java, PostgreSQL, Microsoft SQL, MongoDB, Angular, React, or Node-specific work, consume the applicable tech-stack guideline and specialist architecture handoff when present; do not invent or require an unregistered implementer agent solely because a specialist architect exists
- for security assurance, use `security-agent` when auth, authorization, sensitive data, dependency, SAST, secrets, or other security checks apply
- for QA and verification evidence, use `qa-architect` expectations and record concrete command/check results
- `application-prompt-librarian` reconciles Slice Execution Records from evidence; it does not author, implement, or self-certify the slice

Source-minimization rules:
- treat `slices/<slice-key>/low-level-design.md`, once created or updated, as the primary slice-level design input for downstream implementation
- treat `slices/<slice-key>/prompt.md` plus slice-local low-level design as the default execution package for implementation
- treat required screen mocks named by Develop Slice Execution Plan and Slice Execution Records as authoritative implementation inputs for UI-bearing slices
- treat required UI contract sidecars named by Develop Slice Execution Plan and Slice Execution Records as authoritative implementation inputs for shell inheritance, design-system mapping, layout primitives, component patterns, responsive behavior, and visual parity expectations
- treat the implementer's `Mock-To-Flow Implementation Map` as mandatory for UI-bearing slices with any mapped mock; it interprets already-mapped mocks into concrete route/state/modal/panel/component placements without changing the upstream mapping
- treat required project tool capabilities named by Develop Slice Execution Plan and Slice Execution Records as authoritative implementation obligations
- treat selected stack/tool-family values named by Develop Slice Execution Plan, Slice Execution Records, and QA Strategy as authoritative routing constraints for code, tests, data scripts, commands, and evidence
- do not rediscover slice-to-mock mappings from `screen-mock-inventory.md` when the plan/prompt index already map the slice; use the inventory only to verify mock authority, path, readiness, and source references
- keep target-state delta IDs, preservation rules, current-state evidence, regression-risk obligations, and accepted security risks in slice context when they apply
- do not keep dragging broad upstream requirements and flow artifacts into each implementation step unless a material gap or source conflict requires reopening them
- do not use Intake Classification as summarized slice input; use it only to locate raw intake evidence when the approved slice-level package leaves a material gap or source conflict

Execution rules:
- stop immediately when the selected slice is not actually ready
- stop immediately when a UI-bearing slice lacks required screen mock IDs/paths in the implementation plan or prompt index
- stop immediately when a required-parity mock mapped to the slice is missing, blocked, deferred, or not approved enough for the slice's implementation gate
- stop immediately when a required-parity UI contract sidecar is missing, blocked, deferred, or not approved enough for the slice's implementation gate
- stop immediately when the low-level design or prompt omits mapped required screen mocks for a UI-bearing slice
- stop immediately when a UI-bearing slice lacks a mock-to-flow implementation map for every mapped screen mock
- stop immediately when implementation would merge, replace, or obscure a required-parity route screen/state/modal from another mapped mock without an approved deviation
- stop immediately when low-level design reveals a material upstream gap, conflict, or blocker
- stop immediately when a required project tool capability is missing, blocked, or selection-pending and QA Strategy defines it as an implementation gate
- stop immediately when a required selected-stack/tool-family obligation is missing, conflicts across governing sources, or would force an unapproved tool substitution
- stop immediately when prompt authoring reveals a missing contract, unresolved ambiguity, or governing-source conflict
- stop immediately when implementation reveals a materially incomplete prompt or governing-source conflict that cannot be resolved safely
- preserve the LLD-to-prompt-to-implementation gate sequence even though this activity may be executed in one run
- do not proceed past a gate until the prior artifact is concrete enough for the next owner to continue without reinterpreting broad upstream sources
- do not treat the combined activity as permission to collapse architect, prompt-author, implementer, QA, security, and prompt-librarian responsibilities into one undocumented narration
- do not skip durable artifacts just because this is a chained activity
- do not write outside the selected slice or approved shared wiring paths
- do not let one agent edit another agent's owned coordination artifacts directly
- do not mark the slice verified or implemented by assertion alone; rely on recorded evidence
- do not claim screen mock parity merely because a mock ID appears in the slice evidence; prove where the mock was implemented, how the user reaches that route/state, and which files/tests/screenshots/manual checks demonstrate parity
- do not claim UI visual parity by recreating approximate CSS; prove the implementation uses or maps to the UI contract's approved shell regions, tokens, layout primitives, component patterns, accessibility rules, responsive rules, and approved deviations
- treat mock sample content as non-functional unless a governing source classifies it as product copy, fixture, or seed data; data-driven screens must bind visible content and actions to approved runtime contracts
- do not allow a later slice touching the same route/component to degrade a prior slice's required screen mock parity; preserve prior mock parity or record a conflict, blocker, or approved deviation
- do not hide failed tests in logs; classify every failed required check and link it to a defect, blocker, waiver, deferred item, accepted risk, or retest plan
- do not close `unit-validation` or `component-validation` using browser E2E, API, visual parity, or manual evidence; generate/update the proper capability evidence or record an explicit not-applicable, waiver, blocker, or pending disposition
- do not satisfy a capability with tooling from the wrong stack family; evidence must match the selected stack/tool family or record an explicit blocker, waiver, or approved substitution
- do not reconcile a slice to `verified` unless every required project tool capability row has capability-specific pass evidence or an explicit `waived`, `blocked`, `pending`, or `not-applicable` disposition with rationale, owner, and downstream impact
- do not reconcile a slice to `verified` unless implementation evidence links QA verification evidence, security assurance evidence when applicable, and any defect or accepted-risk disposition needed to support that status
- do not use this activity to implement multiple slices in one run
- do not modify methodology assets, platform-storage methodology packages, or unrelated project stages from this activity

Required outputs by the end of a successful run:
- successful or explicitly blocked `EAC-03.03` closure validation result
- `slices/<slice-key>/low-level-design.md`
- `slices/<slice-key>/prompt.md`
- changed implementation files within package-bounded write paths
- generated or updated test files where practical and required
- generated or updated fixtures, seed data, or local test data helpers where required
- `slices/<slice-key>/implementation-evidence.md`
- `slices/<slice-key>/agent-run-record/<run-timestamp>/...`
- `slices/<slice-key>/latest-run.md`
- `stages/develop/implement-slice/latest-run.md`
- `stages/develop/implement-slice/agent-run-record/<run-timestamp>/...`
- updated Slice Execution Records status when evidence supports reconciliation

Completion criteria:
- `EAC-03.03` closure validation passes, or the failed/blocked contract checks are reported as incomplete/blocking items
- the selected slice has moved as far through implementation as the evidence safely supports
- each completed step produced its normal durable artifacts
- LLD, prompt, implementation, test, evidence, and status-reconciliation decisions are traceable as separate gate outcomes even when they happen in a single activity run
- changed files and verification commands are recorded in implementation evidence
- UI-bearing slices record Screen Mock Parity Evidence against every mapped required mock
- UI-bearing slices record Mock-To-Flow Implementation Evidence against every mapped required mock, including route/state/modal/panel/component placement and parity proof
- UI-bearing slices record UI Contract Continuity Evidence against every mapped required UI contract sidecar
- required project tool capability checks record pass/fail/blocked/waived/not-applicable evidence with requirement, flow, and mock trace
- required project tool capability checks preserve selected stack/tool-family context in low-level design, prompt, evidence, and handoff records
- required `unit-validation` and `component-validation` obligations are independently evidenced or explicitly dispositioned; they are not satisfied by other capability evidence
- a `verified` slice status is supported only when all required validation capability rows are evidenced or dispositioned; missing evidence remains visible as pending, blocked, waived, or not-applicable and prevents silent verification
- Review And Verification Evidence records QA, security, defect, and prompt-library reconciliation outcomes separately from the implementer's own build/test attempts
- any stop condition is recorded explicitly rather than silently bypassed
- the final slice status is reconciled from evidence, not optimistic narration

```
