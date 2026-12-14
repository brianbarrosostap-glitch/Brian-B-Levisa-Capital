# Adaptive Decision Closure Contract

This contract defines the behavior that agents and platform orchestration should apply when an activity owns material project decisions.

Use this file with:

- `agent-guidelines/adaptive-decision-closure-guidelines.md`
- `agent-guidelines/decision-vocabulary-guidelines.md`

## Governance Modes

| Mode | Meaning | Completion Standard |
|---|---|---|
| `checkpoint-governed` | The activity owns consequential decisions that must be closed before the artifact is final. | The run must stop for a Decision Checkpoint when required decisions are unresolved or marked mandatory human-confirmation. |
| `review-governed` | The activity can produce a coherent artifact from approved sources and safe inference, then highlight review areas. | The run may complete with inferred decisions recorded, unless a conflict, blocker, missing governing source, or high-impact unresolved choice prevents a coherent artifact. |
| `standard-closure` | The activity follows normal artifact production with adaptive interaction only for material unresolved choices. | The run may complete when decisions are resolved, inferred, not applicable, externally blocked, or explicitly deferred with owner and trigger. |

## Decision Checkpoint Contract

A Decision Checkpoint is a structured pause before normal completion. It must include:

| Field | Required | Meaning |
|---|---|---|
| `checkpointId` | yes | Stable identifier unique within the activity run. |
| `activityId` | yes | Methodology activity id, such as `03-architecture`, `06-solution`, or `qa-strategy`. |
| `decisionClass` | yes | Controlled class, such as `architecture-foundation`, `solution-contract`, `testing-types`, or `project-tool-capability`. |
| `decisionQuestion` | yes | Clear decision the user is being asked to confirm, override, defer, or block. |
| `whyItMatters` | yes | Delivery, quality, cost, security, UX, scope, or governance impact. |
| `optionsConsidered` | yes | Viable options and meaningful trade-offs. |
| `recommendedOption` | yes | Preferred option with rationale. |
| `sourceEvidence` | yes | Approved artifacts, standards, or project context used to form the recommendation. |
| `deferralImpact` | yes | Consequence of not deciding now. |
| `allowedResponses` | yes | `confirm`, `override`, `defer`, `mark-externally-blocked`, `not-applicable`. |
| `status` | yes | `awaiting-user`, `user-confirmed`, `overridden`, `deferred`, `externally-blocked`, or `not-applicable`. |
| `recordingTarget` | yes | Artifact section or run record where the decision outcome must be preserved. |

The agent must not report normal completion while any required checkpoint is `awaiting-user`.

### SAA Checkpoint Response Block

`codestudioSAA` is a local-file workbench, not a server-orchestrated dialog runtime. When an SAA activity reaches a required Decision Checkpoint, the agent must stop normal completion and return a user-visible block in this exact shape:

```text
Decision Checkpoint
- checkpointId: <stable activity-scoped id>
- activityId: <methodology activity id>
- decisionClass: <controlled decision class>
- status: awaiting-user
- decisionQuestion: <question requiring user response>
- whyItMatters: <delivery / quality / architecture / security / UX impact>
- recommendationTable:
  | Capability / Component | Recommended Option | Options Considered | Tool Names |
  | --- | --- | --- | --- |
  | <capability or component> | <recommended option> | <meaningful alternatives> | <specific tools, platforms, or not-applicable> |
- optionsConsidered:
  - <option id>: <label> - <description and trade-offs>
- recommendedOption: <option id or label>
- rationale: <source-grounded recommendation rationale>
- sourceEvidence:
  - <artifact or source path>
- deferralImpact: <what remains blocked or weakened if not decided now>
- allowedResponses: confirm | override | defer | mark-externally-blocked | not-applicable
- recordingTarget: <artifact section and run-record target>

Requested User Response
Reply with one of:
- Confirm <checkpointId>
- Override <checkpointId>: <selected option and rationale>
- Defer <checkpointId>: <owner, trigger, impact>
- Mark externally blocked <checkpointId>: <missing external input or access>
- Not applicable <checkpointId>: <rationale>
```

For grouped checkpoints such as architecture foundation or QA/tool capability selection, the `recommendationTable` is the primary user-facing decision surface. Keep it concise and scannable. Use `Capability / Component` for architecture components, testing capability classes, QA capabilities, or other decision dimensions. Use `Tool Names` only when named tools, platforms, providers, frameworks, libraries, or products apply; otherwise write `not-applicable`, `selection-pending`, or `none`. Richer rationale, source evidence, trade-offs, and deferral impact still belong below the table in the normal contract fields.

The activity must not report `complete`, `approved`, or normal finalization while this block is open. After the user responds, rerun or continue the activity using the response as a governing decision, update the recording target, and mark the checkpoint `user-confirmed`, `overridden`, `deferred`, `externally-blocked`, or `not-applicable`.

## Mandatory Human Confirmation

Mandatory human-confirmation decisions must be presented to the user even when the agent can infer or recommend a strong answer.

Use mandatory human confirmation only for decisions that materially affect:

- project direction or delivery commitments
- architecture foundation
- enterprise standards, cost, or licensing
- quality gates, testing scope, evidence expectations, or release readiness
- security, compliance, or regulated evidence obligations
- user-facing UX authority where downstream implementation parity depends on approval

The final artifact must record the outcome as `user-confirmed`, `overridden`, `deferred`, `externally-blocked`, or `not-applicable`.

## Review-Governed Activities

Review-governed activities should avoid noisy approval loops. The agent should:

1. produce the artifact from approved sources and safe inference
2. record material decisions and rationale
3. identify assumptions, risks, and approved deferrals
4. provide a concise review focus summary
5. escalate to a Decision Checkpoint only when the artifact cannot be made coherent without user decision

### SAA Review Focus Summary

For SAA review-governed activities, the completion response and run handoff must include a concise block in this shape:

```text
Review Focus Summary
- governanceMode: review-governed
- artifactStatus: finalized-for-review
- inferredDecisions: <count and one-line summary>
- approvedDeferrals: <count and one-line summary>
- risksOrAssumptions: <count and one-line summary>
- checkpointEscalation: none | required
- recommendedReview: <2-5 areas the user should inspect before downstream planning>
```

Use a Decision Checkpoint instead of the review focus summary only when a material conflict, blocker, missing governing source, or high-impact unresolved choice prevents a coherent artifact.

## SAA Run Record And Trace Guidance

Every SAA activity governed by this contract must preserve decision state in local artifacts:

| Surface | Required ADC Content |
|---|---|
| Final artifact | Decision log rows for resolved, inferred, user-confirmed, overridden, deferred, externally-blocked, and not-applicable decisions. |
| `latest-run.md` | Governance mode, checkpoint status, checkpoint ids, user response disposition, and final artifact status. |
| Worklog | Source review, options considered, recommendation rationale, user interaction, and any approved deferral/blocker. |
| Handoff | Downstream consumption contract, unresolved decision impact, rerun/resume instruction, and whether downstream work may proceed. |
| Traceability | Decision id to source evidence, requirement/flow/artifact refs, checkpoint id, response status, and downstream owner/activity. |

Do not claim user confirmation unless the user explicitly provided it during the run or in the instruction being processed.

## Reference Activity Mapping

| Activity | Governance Mode | Mandatory Human Confirmation | Checkpoint Trigger | Expected User Experience |
|---|---|---|---|---|
| `02.02 Architecture Decisioning` / `03-architecture` | `checkpoint-governed` | Foundational architecture decisions when not already user-confirmed. | Stack, datastore, IAM, hosting, integration style, reporting/BI, notification, or major tooling posture unresolved or only inferable without approval. | Agent recommends decisions and pauses before final HLD completion when confirmation is needed. |
| `02.03 QA Strategy` / `qa-strategy` | `checkpoint-governed` | Supported testing types, validation capability classes, and selected concrete tools/tool families. | Any testing type, capability, evidence expectation, browser profile, test-data obligation, failure policy, or quality gate remains unresolved. | Agent recommends testing scope and tools, then pauses for user confirmation before final QA Strategy completion. |
| `02.05 Solution Design` / `06-solution` | `review-governed` | None by default. | Source conflict, missing governing artifact, blocker, or high-impact choice prevents a coherent solution contract. | Agent completes `solution.md` and highlights review focus instead of asking many micro-decisions. |

## Acceptance And Regression Checklist

Use this checklist when validating ADC behavior in platform and `codestudioSAA`.

| Check | Expected Result |
|---|---|
| Methodology package exposes ADC guideline assets. | `adaptive-decision-closure-guidelines.md`, `decision-vocabulary-guidelines.md`, and this contract are available as methodology assets. |
| Reference activities include ADC metadata. | `03-architecture`, `06-solution`, and `qa-strategy` carry explicit `adcGovernance` metadata. |
| `02.02` honors checkpoint-governed behavior. | Foundational decisions are confirmed, explicitly deferred, externally blocked, or user-approved before normal completion. |
| `02.03` honors mandatory confirmation. | Testing types and tool selections are run through a user Decision Checkpoint before final completion. |
| `02.05` honors review-governed behavior. | Coherent inferred decisions complete with a review focus summary; only true blockers trigger a checkpoint. |
| Vocabulary remains controlled. | Decision actions, statuses, TBD usage, and checkpoint outcomes match the vocabulary guidelines. |
| No vague TBD closure. | Unresolved items have status, owner, reason, trigger, and downstream impact. |
| Platform and SAA are aligned. | Platform methodology registry and repo `codestudioSAA` contain equivalent ADC contract, metadata, prompts, and source-hash entries. |
