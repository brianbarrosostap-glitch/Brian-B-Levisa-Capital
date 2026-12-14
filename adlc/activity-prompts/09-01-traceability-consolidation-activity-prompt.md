# Traceability Consolidation Activity Prompt

## Purpose

Use this prompt to consolidate end-to-end ADLC traceability and audit the agent run-record triplets across stages and implementation slices.

## Prompt

```text
Use the Code Studio ADLC Govern Traceability Consolidation activity to produce the authoritative traceability rollup for the current project.

Run this activity through `governance-agent`. The governance agent owns only the Govern traceability outputs and Govern run records. It must not rewrite Plan, Design, Develop, Build, Test, Deploy, Operate, Monitor, or slice-owned artifacts unless a future methodology action explicitly grants that ownership.

Use this `codestudioSAA/` workbench for project artifacts and methodology assets. Do not read runtime inputs from immutable baseline source folders outside this workbench.

Path resolution is mandatory:
- Resolve all methodology artifact paths in this prompt relative to the `codestudioSAA/` workbench root.
- Therefore `stages/...`, `slices/...`, `agents/...`, `agent-guidelines/...`, `templates/...`, `techstack-guidelines/...`, and `shared/...` mean paths under `codestudioSAA/`.
- Govern output writes are limited to `stages/govern/traceability/` and its `agent-run-record/` folder.

Read:
- `code-studio-adlc-methodology.md`
- `methodology.json`
- `agents.md`
- `templates/agent-run-record/agent-run-record-contract.md`
- `templates/agent-run-record/worklog-template.md`
- `templates/agent-run-record/traceability-template.md`
- `templates/agent-run-record/handoff-template.md`
- `templates/stage-artifacts/govern/traceability-matrix-template.md`
- `templates/stage-artifacts/govern/traceability-index-template.json`
- `shared/adlc-tech-stack-decision-contract.md`
- `shared/qa-tooling-stack-matrix.md`
- `docs/tech-stack-extension-verification-checklist.md`
- `stages/00-project-intake/intake-analysis/intake-analysis.md` when present
- `stages/plan/requirements/requirements.md` and related requirements artifacts when present
- `stages/design/flow/flow.md` and related flow artifacts when present
- `stages/design/architecture-hld/` architecture, QA, security, integration, and data architecture artifacts when present
- `stages/design/ui-design/DESIGN.md`, `stages/design/ui-design/global-shell.html`, `stages/design/ui-design/screen-mocks/screen-mock-inventory.md`, and generated screen mocks when present
- `stages/design/solution/solution.md` and `stages/design/solution/feature-end-to-end-architecture.md` when present
- `stages/develop/implementation-plan/implementation-plan.md`
- `stages/develop/prompt-library/prompt-index.md`
- all slice-local `low-level-design.md`, `prompt.md`, `implementation-evidence.md`, `latest-run.md`, and `agent-run-record/**` files under `slices/`
- `stages/test/test-planning/test-plan.md` when present
- `stages/test/test-case-design/test-case-catalog.md` when present
- `stages/test/test-data-environment/test-data-environment-readiness.md` when present
- `stages/test/test-slices/test-slice-index.md` when present
- all test-slice-local `test-slice-plan.md`, `test-automation-record.md`, `test-execution-record.md`, `latest-run.md`, and `agent-run-record/**` files under `stages/test/test-slices/`
- `stages/test/qa-status-dashboard.md`, `stages/test/defect-register.md`, and `stages/test/test-exit-report.md` when present
- stage-local `latest-run.md` and `agent-run-record/**` files under every `stages/` folder

Create or refresh:
- `stages/govern/traceability/traceability-matrix.md`
- `stages/govern/traceability/traceability-index.json`
- `stages/govern/traceability/latest-run.md`
- `stages/govern/traceability/agent-run-record/<run-timestamp>/governance-agent-worklog.md`
- `stages/govern/traceability/agent-run-record/<run-timestamp>/governance-agent-traceability.md`
- `stages/govern/traceability/agent-run-record/<run-timestamp>/governance-agent-handoff.md`

Traceability consolidation rules:
- Use requirements and flows as primary source authorities for user-visible and business behavior.
- Use feature end-to-end architecture, solution design, HLD, screen mock inventory, generated screen mocks, implementation plan, prompt index, and slice evidence as downstream realization checkpoints.
- Use Test-stage artifacts as the primary source authority for independent QA execution evidence, defect status, waiver status, blocker status, retest status, and release impact.
- Govern does not redo QA planning, automation, execution, or slice implementation. Govern consolidates, audits, and reports the evidence trail.
- Trace requirements to flows, features, screens, slices, capability obligations, implementation evidence, test cases, test slices, execution evidence, defects, waivers, blockers, retests, security evidence, and release/operate/monitor evidence when present.
- Trace stack decisions from HLD `Stack Decision Checkpoint` to Solution Design, Develop capability obligations, implementation evidence, Test evidence, remediation/change evidence, specialist contributions, waivers, blockers, and release impact.
- Use `docs/tech-stack-extension-verification-checklist.md` to produce the Tech Stack Extension Verification section when non-MEAN/MERN backend/runtime options or non-MongoDB datastore options were selected, recommended, materially considered, or selection-pending.
- Preserve selected stack/tool-family context from QA Strategy, Develop, Test, remediation, and change-control artifacts; do not normalize findings into MEAN/MERN, MongoDB, Node, or any other default unless that stack was selected.
- Report specialist coverage for selected or materially considered stacks, including generalist `solution-architect` and `data-architect` ownership plus applicable Python, .NET, Java, PostgreSQL, Microsoft SQL, MongoDB, frontend, integration, QA, and security contributors when evidence exists.
- Produce a QA truth view that includes requirement-to-evidence trace, flow-to-evidence trace, slice-to-capability-obligation trace, mock-to-visual-parity trace, test case/test slice-to-execution trace, defect/waiver/blocker/retest status, and release impact.
- Record each untraced or partially traced requirement as a gap rather than silently dropping it.
- Record each slice that lacks a requirement, flow, screen, QA, security, or evidence link as a gap unless the source says the link is not applicable.
- Record each generated screen mock and its mapped feature, flow, role/persona, route/workspace, requirement IDs, and slice relevance when present.
- Preserve validation capability independence. `unit-validation`, `component-validation`, API, browser E2E, visual parity, accessibility, security, data, performance, and manual/UAT evidence must be represented independently.
- Do not use browser E2E, API, visual, manual, or review evidence to close `unit-validation` or `component-validation` obligations.
- Treat each missing required capability evidence item as a Govern gap unless it has an explicit disposition of `not-applicable`, `waived`, `blocked`, or `pending` with rationale, owner, and downstream/release impact.
- For UI-bearing slices, trace generated screen mocks to visual parity obligations and evidence. Missing visual parity evidence must remain visible as a gap, pending item, waiver, or blocker.
- Trace each test case to its requirement, flow, slice, capability, test slice, automation disposition, latest execution result, evidence path, defect/waiver/blocker/retest status, and release impact when available.
- Preserve exact source paths and IDs from the source artifacts.
- Use `unknown` only when the evidence is genuinely unavailable after source review.

Run-record integrity rules:
- For each stage activity and each slice with generated or changed artifacts, check whether `latest-run.md` points to a populated run folder.
- For each latest run, verify the triplet exists: worklog, traceability, and handoff.
- Verify each triplet uses the canonical Run Summary fields and matching run id.
- Verify source artifacts, upstream handoffs reviewed, active action key, scope lanes, status, outputs updated, and downstream guidance are populated with meaningful values or explicit `not-applicable`.
- Identify stale latest-run pointers, missing triplet members, empty/template-only records, mismatched run ids, and status claims not supported by artifacts or evidence.
- Do not fix another stage's run records from Govern. Report the finding, owner, impacted path, and recommended next action.

Required `traceability-matrix.md` structure:
- Follow `templates/stage-artifacts/govern/traceability-matrix-template.md`.
- Include an executive coverage summary.
- Include requirement-to-flow-to-feature-to-screen-to-slice-to-evidence rows.
- Include QA Overlay Truth View.
- Include Requirement To Evidence Trace.
- Include Flow To Evidence Trace.
- Include Slice Capability Obligation Trace.
- Include Mock To Visual Parity Trace.
- Include Test Case And Test Slice Execution Trace.
- Include Defect Waiver Blocker Retest Trace.
- Include Stack Decision Trace.
- Include Specialist Coverage Trace.
- Include Stack-Specific Evidence Gap Trace.
- Include Tech Stack Extension Verification.
- Include screen mock coverage, slice coverage, QA/security/release/operate/monitor coverage, run-record triplet audit, gap register, and recommended next actions.

Required `traceability-index.json` structure:
- Follow `templates/stage-artifacts/govern/traceability-index-template.json`.
- Produce valid JSON only.
- Include arrays for requirements, flows, features, screens, slices, testCases, testSlices, capabilityObligations, stackDecisions, specialistContributions, stackEvidenceGaps, defects, waivers, blockers, retests, releaseImpacts, artifacts, runRecords, traceLinks, and gaps.
- Each trace link must include source, target, relationship, confidence, and evidencePaths.
- Each gap must include id, severity, owner, sourcePath, description, impact, and recommendedAction.

Stage Dialog orchestration rules:
- For simple direct/default drafting, produce only the requested Govern artifacts and support records.
- When this prompt is run through Stage Dialog, classify Govern artifact changes as stage-local.
- Treat changes outside `stages/govern/traceability/` as cross-stage proposals and do not write them.
- Record blockers when required sources are missing, blocked path patterns would be touched, or stage ownership would be violated.
- Keep handoff and traceability records explicit about source evidence, gaps found, cross-stage proposals, and downstream refresh recommendations.

Completion criteria:
- Govern artifacts allow a reviewer to see whether every requirement and flow has downstream design, screen, slice, implementation, QA/security, and operational evidence where applicable.
- Govern artifacts provide a QA truth view that shows capability obligations, actual evidence, defects, waivers, blockers, retests, pending items, and release impact without claiming unexecuted evidence.
- Missing links are visible as governed gaps with owners and next actions.
- Run-record triplet health is explicit enough for dashboard/audit consumers to trust or challenge lifecycle status claims.
```
