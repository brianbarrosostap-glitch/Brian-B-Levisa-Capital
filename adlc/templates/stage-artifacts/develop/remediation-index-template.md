# Remediation Index

## Source Context

- Defect Triage And Remediation Plan:
- Defect Register:
- Test Slice Index:
- Develop Slice Execution Plan:
- Slice Execution Records:
- Last updated:
- Maintained by: `application-prompt-librarian`

## Ownership Rules

- `05.06 Defect Triage And Remediation Planning` owns remediation decisions.
- `03.04 Remediation Execution Records` owns executable remediation records.
- `03.05 Remediate Defect` owns implementation fixes and remediation evidence.
- `05.05 Execute Test Slice` owns retest evidence and defect closure.
- Develop may mark a defect `fixed-pending-retest`; only Test may mark a defect closed.

## Remediation Backlog

| remediationId | defectIds | affectedSlice | failedTestSlices | capabilities | selectedStackOrToolFamily | decision | status | remediationPath | lowLevelDesignPath | promptPath | evidencePath | retestTestSlices | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  | fix-existing-slice / new-remediation-slice | planned / ready / in-progress / remediated / fixed-pending-retest / blocked / waived / deferred | remediations/{remediationId}/ | remediations/{remediationId}/low-level-design.md | remediations/{remediationId}/prompt.md | remediations/{remediationId}/remediation-evidence.md |  |  |

## Capability Obligations

| remediationId | Capability | Selected Stack / Tool Family | Obligation | Evidence Expected | Disposition |
|---|---|---|---|---|---|
|  |  |  |  |  | pending / blocked / waived / not-applicable / pass / fail |

## Retest Handoff

| remediationId | Defects | Retest Test Slices | Expected Test Activity | Closure Owner |
|---|---|---|---|---|
|  |  |  | 05.05 Execute Test Slice | qa-engineer |
