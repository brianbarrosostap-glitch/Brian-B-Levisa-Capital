# Stage Dialog Orchestration Guidelines

Use these guidelines when a stage action runs through Stage Dialog instead of simple direct/default drafting.

## Core Rule

Default to the active stage action and its primary artifact. Treat every broader change as an explicit scope decision, not as implied permission to edit other artifacts.

The model may notice broadly, but it may act only through one of these lanes:

| Lane                   | Allowed behavior                                                                                | Write rule                                                                                                       |
| ---------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `stage-local`          | Draft or revise artifacts owned by the active stage action.                                     | May be executed when action preflight and artifact governance pass.                                              |
| `declared-companion`   | Draft or revise configured companion artifacts named by the methodology action or stage policy. | Requires the companion artifact to be declared by methodology policy and approved when policy requires approval. |
| `cross-stage-proposal` | Identify impact to another stage, owner, artifact, or path.                                     | Proposal only until explicitly approved through the dialog decision flow.                                        |

## Dialog Behavior

1. Start from the user instruction, active stage id, active action key, and methodology policy.
2. Classify every possible artifact change into `stage-local`, `declared-companion`, or `cross-stage-proposal`.
3. Ask a clarifying question when the instruction is ambiguous, source authority conflicts, or approval intent is unclear.
4. Record blockers when required sources are missing, the requested path is blocked, or the change would violate stage ownership.
5. Generate artifact content only for approved executable operations.
6. Keep rejected or deferred proposals visible in the decision log so later turns do not repeat the same recommendation.

## Impact Analysis Output

When the platform asks for an impact-analysis turn, return structured content compatible with the Stage Dialog impact-analysis contract:

- summary
- findings
- clarifyingQuestions
- blockers
- companionCandidates
- proposedArtifactOperations
- sourceRefs

Use stable ids for findings, questions, blockers, and proposed operations. Link proposed operations back to finding ids.

## Approval Discipline

- Never silently write a cross-stage artifact.
- Never use `declared-companion` for an artifact that is not listed in methodology policy.
- Never write to blocked relative path patterns.
- Treat support records, handoffs, and traceability files as audit artifacts; update them when a material dialog decision changes scope.
- If the user approves only one proposal, execute only that proposal and leave the rest pending, rejected, or deferred.

## Handoff Discipline

Every dialog-aware run record should identify:

- dialog session id
- active stage id and action key
- scope lane used for each material artifact change
- proposal ids and decisions
- downstream refresh recommendations
- unresolved questions or blockers

The handoff must make it clear which changes were made, which changes were only proposed, and which proposals were rejected or deferred.
