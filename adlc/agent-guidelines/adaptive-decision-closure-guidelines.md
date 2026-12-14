# Adaptive Decision Closure Guidelines

Use these guidelines when an activity must make or facilitate material project decisions.

Use `agent-guidelines/decision-vocabulary-guidelines.md` as the controlled vocabulary for decision action terms, decision status terms, and `TBD` usage.

Use `agent-guidelines/adaptive-decision-closure-contract.md` as the canonical contract for governance modes, Decision Checkpoint fields, mandatory human confirmation, review-governed behavior, reference activity mapping, and acceptance checks.

## Core Principle

Agents must be decision-aware, not conversation-hungry.

Resolve decisions autonomously when the answer is already explicit in approved artifacts, methodology standards, engineering guidelines, or safe low-risk defaults. Interact with the user only when a material unresolved choice remains and the decision meaningfully affects scope, architecture, cost, delivery risk, quality, security, UX, implementation, or release readiness.

## Decision Loop

For each activity:

1. Identify the material decisions required to complete the activity.
2. Resolve decisions already settled by approved sources.
3. Infer low-risk decisions when the source set and guidelines make the answer clear.
4. For consequential unresolved choices, run a Decision Checkpoint before finalizing the artifact.
5. Present options, recommend one, and request user confirmation, override, deferral, or blocker acknowledgement.
6. Record every material decision, source, rationale, status, and downstream impact in the output artifact.
7. Leave `TBD` or `selection-pending` only when the decision depends on unavailable external information, an explicit future stakeholder decision, or an approved downstream owner.

## Decision Checkpoint

If material decisions remain unresolved after source review and safe inference, the agent must pause before completing the activity and present a Decision Checkpoint. For `checkpoint-governed` activities, the agent must also checkpoint any mandatory human-confirmation decision even when it can recommend a strong answer.

The checkpoint must include:

- `checkpointId`
- `activityId`
- `decisionClass`
- `decisionQuestion`
- `whyItMatters`
- `optionsConsidered`
- `recommendedOption`
- `sourceEvidence`
- `deferralImpact`
- `allowedResponses`
- `status`
- `recordingTarget`

The agent must then ask the user to confirm, override, defer, mark the decision externally blocked, or mark it not applicable.

Do not complete the artifact while a material decision remains `selection-pending` unless the user explicitly confirms that deferral, the decision is externally blocked, or the methodology names a downstream owner/activity responsible for resolving it.

In `codestudioSAA`, use the exact `SAA Checkpoint Response Block` from `agent-guidelines/adaptive-decision-closure-contract.md`. The local SAA workbench has no automatic Project Dialog pause/resume; the visible checkpoint block and the subsequent rerun/continue instruction are the control mechanism.

## Foundational Decision Rule

Foundational decisions must be closed during the owning activity whenever the user is available. They must not be silently passed downstream as `selection-pending`.

Examples of foundational decisions include:

- frontend framework and UI runtime
- backend runtime and service architecture
- datastore and persistence posture
- identity and access management posture
- hosting and deployment model
- integration architecture style
- project-local QA/tool capability selections that become downstream implementation gates
- security, compliance, or evidence obligations that affect delivery approach

If a foundational decision cannot be resolved, the activity should finish as `blocked-pending-decision`, `awaiting-user`, or `finalized-with-approved-deferral`, not as a normal complete run.

For project-local QA/tool capability selections, the absence of existing package manifests, test dependencies, CI configuration, or scripts is not an external blocker by itself. If the project stack is already selected, recommend a coherent baseline toolset and run a Decision Checkpoint before completing the activity.

When an activity marks a decision as mandatory human-confirmation, do not complete the artifact based on inference alone. Present the recommendation and wait for user confirmation, override, deferral, not-applicable marking, or blocker acknowledgement before reporting the activity complete.

## Decision Status Vocabulary

Use these statuses consistently. Their canonical definitions live in `agent-guidelines/decision-vocabulary-guidelines.md`.

- `resolved`: directly settled by approved sources or confirmed user decision.
- `inferred`: safely derived from governing sources or standards; include rationale.
- `user-confirmed`: explicitly decided through user interaction.
- `selection-pending`: a tool, vendor, or option must be selected later by an approved owner.
- `externally-blocked`: blocked by unavailable client, environment, access, policy, or vendor information.
- `deferred`: intentionally postponed to a named downstream activity or owner.
- `not-applicable`: considered and ruled out with rationale.

## Interaction Rules

Ask the user only when:

- multiple valid options exist with meaningful trade-offs
- sources conflict
- the choice materially changes implementation, quality, security, UX, cost, schedule, or governance
- a business owner or stakeholder judgment is required
- an unresolved decision would otherwise become a vague downstream `TBD`

Do not ask when:

- approved artifacts already answer the question
- methodology or engineering standards decide the matter
- a safe default is low-impact and easily reversible
- the activity can record an inferred decision with rationale

## Closure Standard

An activity output is not complete if ordinary design, architecture, QA, security, tool, or implementation-shaping choices are left as unexplained `TBD`s.

An activity output is also not complete if foundational decisions remain `selection-pending` without an explicit user-approved deferral, named downstream owner/activity, or external blocker.

Every unresolved item must include:

- what is unresolved
- why it cannot be resolved now
- owner or downstream activity
- expected resolution trigger
- impact if unresolved

## SAA Dashboard Signals

When producing SAA artifacts and run records, include machine-detectable text for dashboard visibility:

- `Decision Checkpoint` and `status: awaiting-user` for open checkpoints.
- `status: user-confirmed`, `status: overridden`, `status: deferred`, `status: externally-blocked`, or `status: not-applicable` after a response.
- `Review Focus Summary` for review-governed completion.
- `governanceMode: checkpoint-governed`, `governanceMode: review-governed`, or `governanceMode: standard-closure` in `latest-run.md` and handoff records.
