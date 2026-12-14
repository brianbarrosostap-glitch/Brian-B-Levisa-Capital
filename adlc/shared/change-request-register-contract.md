# ADLC 2.1.0 Change Request Register Contract

## Purpose

The Change Request Register is the canonical list of enhancements and change requests after a project baseline exists. It is the file-based `codestudioSAA` equivalent of the platform Change Control register API introduced by CC1.

This contract depends on `shared/change-control-architecture-contract.md` and uses the same state, disposition, replay-depth, and evidence vocabulary.

## Canonical Location

The register path is:

`stages/change-control/change-register.md`

Later Change Control activities may create supporting folders under `stages/change-control/`, but the register remains the summary entry point.

## Required Register Columns

| Column | Meaning | Required |
|---|---|---|
| `Change Request ID` | Stable key such as `CR-001`. | yes |
| `Title` | Short human-readable summary. | yes |
| `Type` | One of the approved change request types. | yes |
| `Source` | Source type and source reference where available. | yes |
| `Rationale` | Why the change is needed after the approved baseline. | yes |
| `Owner` | Business, product, technical, or governance owner. | yes |
| `Priority` | `low`, `medium`, `high`, or `critical`. | yes |
| `Urgency` | `normal`, `expedite`, `fixed-date`, or `emergency`. | yes |
| `Status` | Current Change Request state from the architecture contract. | yes |
| `Disposition` | `undecided`, `accepted`, `rejected`, `deferred`, `split`, `merged`, `escalated`, `waived`, or `cancelled`. | yes |
| `Replay Depth` | Required lifecycle replay scope where known. | no |
| `Impacted Artifacts` | Known impacted requirements, flows, mocks, slices, tests, defects, waivers, blockers, and Govern artifacts. | no |
| `Decision Checkpoint` | Link or status for material decision capture. | no |
| `Validation Scope` | Direct and regression validation obligations. | no |
| `Release Impact` | Known or pending release impact. | no |
| `Last Updated` | Latest update timestamp or date. | yes |

## Approved Types

- `enhancement`
- `change-request`
- `late-requirement`
- `defect-driven-change`
- `compliance-change`
- `security-hardening`
- `data-change`
- `ui-parity-correction`

## Approved Source Types

- `user`
- `client`
- `internal`
- `defect`
- `test-failure`
- `governance`
- `security`
- `compliance`
- `external-tool`

## Required Register Rules

- Every non-draft CR must have an owner, rationale, priority, urgency, status, and disposition.
- A CR may not move to `accepted` without impact analysis or an explicit impact-analysis waiver.
- A CR may not move to `ready-for-execution` unless change slices or a documented `not-applicable` execution rationale exist.
- A CR may not move to `validated` without direct validation and impacted regression evidence, or explicit waiver/accepted-risk disposition.
- A CR may not move to `closed` until Govern can trace what changed, why, what was touched, how it was validated, and what risk remains.
- Missing trace surfaces must be recorded as `pending`, `blocked`, `waived`, `deferred`, or `not-applicable`; missing must not silently pass.

## Platform API Alignment

The platform register API stores the same domain fields:

- `changeRequestKey`
- `projectKey`
- `title`
- `type`
- `source`
- `rationale`
- `owner`
- `priority`
- `urgency`
- `status`
- `disposition`
- `requestedOutcome`
- `acceptanceExpectation`
- `replayDepth`
- `impactedArtifactRefs`
- `tags`
- audit metadata

When project work moves between platform and `codestudioSAA`, the file register and platform register should preserve these fields without changing vocabulary.

