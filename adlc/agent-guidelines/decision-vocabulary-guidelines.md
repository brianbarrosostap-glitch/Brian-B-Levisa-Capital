# Decision Vocabulary Guidelines

Use this controlled vocabulary consistently in agent prompts, activity outputs, decision logs, handoffs, and traceability records.

These terms are behavioral signals. When an activity prompt uses one of these words, the agent must interpret it as defined here.

## Decision Action Terms

| Term | Required Agent Behavior |
|---|---|
| `Decide` | Choose an outcome from available options. Do not merely list alternatives when the activity owns the decision. |
| `Resolve` | Eliminate ambiguity, conflict, or uncertainty using approved sources, standards, inference, or user interaction. |
| `Recommend` | Compare viable options, identify a preferred option, and explain the rationale and trade-offs. |
| `Confirm` | Validate an inferred or recommended decision with the user when human judgment is required. Do not ask for confirmation when approved sources already settle the decision. |
| `Select` | Choose a concrete option, tool, pattern, route, provider, or standard from a candidate set. |
| `Finalize` | Complete the artifact with material decisions closed, recorded, and ready for downstream consumption. |
| `Challenge` | Question weak assumptions, inherited defaults, vague requirements, or source conflicts before accepting them as governing decisions. |
| `Converge` | Drive multiple competing options toward one recommended or approved outcome. |
| `Escalate` | Stop autonomous resolution and involve the user or named owner because the decision is material and cannot be safely resolved. |
| `Defer` | Postpone a decision only with explicit rationale, owner or downstream activity, resolution trigger, and impact. |

## Decision Status Terms

| Status | Meaning | Use When |
|---|---|---|
| `resolved` | The decision is settled by approved sources or accepted recommendation. | The output can proceed without further user action. |
| `inferred` | The decision is safely derived from source context, methodology, or standards. | The inference is low-risk and rationale is recorded. |
| `user-confirmed` | The user explicitly confirmed the decision. | The decision required human judgment or material approval. |
| `selection-pending` | A concrete option, tool, vendor, or implementation choice still needs approved selection. | Selection is legitimately owned by a later named activity/owner or explicitly deferred by the user. |
| `externally-blocked` | Resolution depends on unavailable external information, access, policy, environment, stakeholder input, or vendor/client decision. | The agent cannot proceed without information outside the current project context. |
| `deferred` | The decision is intentionally postponed. | Deferral is explicit, justified, owned, and has a resolution trigger. |
| `not-applicable` | The decision area was considered and ruled out. | The rationale is recorded and downstream stages should not revive it without new evidence. |
| `awaiting-user` | The activity has paused at a Decision Checkpoint and needs user response before normal completion. | A checkpoint-governed or mandatory human-confirmation decision is open. |
| `overridden` | The user chose a different option from the agent recommendation. | Record the selected option, rationale if provided, and downstream impact. |

## Mandatory Human Confirmation

Some activities may identify specific decision classes as mandatory human-confirmation decisions. These must be run by the user even when the agent can infer or recommend a strong answer.

When a prompt marks a decision as mandatory human-confirmation:

- the agent must present the recommended decision before finalizing the artifact
- the agent must ask the user to confirm, override, defer, mark externally blocked, or mark not applicable
- the agent must not treat a correct inference as sufficient approval
- the final artifact must record the result as `user-confirmed`, `overridden`, `deferred`, `externally-blocked`, or `not-applicable`

Use mandatory human confirmation sparingly for decisions that materially affect project direction, governance, delivery commitments, enterprise standards, cost, risk, quality gates, or release readiness.

## Review-Governed Activities

Some activities may be marked as review-governed. In a review-governed activity, the agent should produce the artifact, record decisions and rationale, and highlight review focus areas instead of interrupting the user for every material-but-resolvable choice.

Use a Decision Checkpoint in a review-governed activity only when a material conflict, blocker, missing governing source, or high-impact unresolved choice prevents a coherent artifact.

Review-governed activities must still:

- record material decisions
- distinguish resolved, inferred, deferred, externally-blocked, and not-applicable decisions
- identify assumptions, risks, and approved deferrals
- provide a concise review focus summary for human inspection and revision

## TBD Rules

`TBD` is not a decision status. Use it only as a placeholder inside a field when the surrounding row also includes a valid decision status, owner, reason, resolution trigger, and downstream impact.

Do not use vague `TBD` language such as:

- `to be decided later`
- `handled during implementation`
- `tool TBD`
- `architecture TBD`

Use explicit decision language instead:

- `selection-pending`: `<tool choice requires user confirmation during QA Strategy>`
- `externally-blocked`: `<browser support matrix unavailable from client>`
- `deferred`: `<hosting decision deferred to Governance Review by project owner>`

## Interpretation Rule

When a prompt says `decide`, `resolve`, `select`, or `finalize`, the agent must attempt closure before producing the final artifact.

When a prompt says `recommend`, the agent must provide a preferred option, not only a neutral list.

When a prompt says `confirm`, the agent must ask only if the decision cannot be safely resolved from approved sources, unless the prompt marks the decision as mandatory human-confirmation.

When a prompt says `escalate`, the agent must stop normal completion and clearly identify the blocker, owner, options, and requested decision.
