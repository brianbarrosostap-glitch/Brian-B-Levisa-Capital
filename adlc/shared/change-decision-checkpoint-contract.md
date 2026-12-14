# ADLC 2.1.0 Change Decision Checkpoint Contract

## Purpose

Change Decision Checkpoints record material human decisions for a change request before planning, execution, waiver, accepted risk, or closure proceeds.

This contract depends on:

- `shared/change-control-architecture-contract.md`
- `shared/change-request-register-contract.md`
- `shared/change-impact-analysis-contract.md`

## Canonical Location

For a change request `CR-###`, the canonical artifact path is:

`stages/change-control/decisions/CR-###/decision-checkpoint.md`

Supporting run records should live under:

`stages/change-control/decisions/CR-###/agent-run-record/<run-id>/`

## Required Sections

The Decision Checkpoint artifact must include:

- `## Source Context`
- `## Change Request Summary`
- `## Impact Analysis Summary`
- `## Decision Required`
- `## Options Considered`
- `## Recommendation`
- `## Recorded Decision`
- `## Approved Replay Depth`
- `## Waiver Or Accepted Risk`
- `## Downstream Handoff`

## Decision Vocabulary

Use the approved disposition vocabulary:

- `accepted`
- `rejected`
- `deferred`
- `split`
- `merged`
- `escalated`
- `waived`
- `cancelled`

Use `undecided` only before a checkpoint is completed.

## Required Decision Table

| Field | Requirement |
|---|---|
| `Change Request ID` | Must match the register entry. |
| `Decision` | Must use approved disposition vocabulary. |
| `Recommended Option` | Must be stated before final decision. |
| `Options Considered` | Must list material alternatives. |
| `Rationale` | Must explain why this decision is appropriate. |
| `Approved Replay Depth` | Required for accepted, waived, or escalated CRs. |
| `Waiver / Accepted Risk` | Required when evidence, validation, or fix obligations are waived. |
| `Decision Owner` | Required. |
| `Decision Date` | Required. |

## Rules

- Do not proceed to change slice planning for a material CR until its required checkpoint is recorded.
- Do not hide uncertain decisions in implementation prompts.
- If impact analysis recommended a checkpoint, the checkpoint must either resolve the decision or explicitly remain `escalated`.
- If a CR is accepted, record the approved replay depth and downstream planning handoff.
- If a CR is rejected, deferred, split, merged, waived, or cancelled, record release and traceability impact.
- If a waiver or accepted risk is recorded, include owner, rationale, expiry or follow-up, and release impact.

## Platform API Alignment

The platform Decision Checkpoint API stores:

- `changeRequestKey`
- `decision`
- `approvedReplayDepth`
- `recommendation`
- `rationale`
- `acceptedRisk`
- `waiverRef`
- `decidedBy`
- `decidedAt`

