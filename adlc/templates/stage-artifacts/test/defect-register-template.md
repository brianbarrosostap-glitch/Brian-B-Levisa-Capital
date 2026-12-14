# Defect Register

Use this file as the central QA/QE register for defects, review findings, regressions, and verification blockers discovered across implementation and verification runs.

This artifact is a visibility and reconciliation surface. It does not replace slice-local verification evidence, implementation evidence, or agent-run-record worklogs.

## Source Context

- Source verification evidence:
- Source implementation evidence:
- Source agent run records:
- Last updated:
- Maintained by: `qa-architect` during QA/verification reconciliation

## Register Summary

- Total findings recorded:
- Open critical:
- Open high:
- Open medium:
- Open low:
- Blocked findings:
- Retest pending:
- Closed in current period:
- Current defect risk posture:

## Defect And Finding Register

| Defect ID | Slice | Requirement / Flow / Mock | Run ID | Source Evidence | Type | Failure Classification | Severity | Priority | Status | Owner | Opened | Last Updated | Retest Evidence | Disposition | Summary |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `<DEF-####>` | `<Sx>` | `<REQ/FLOW/MOCK refs>` | `<run-id>` | `<verification evidence or run-record path>` | `<defect | regression | review-finding | blocker | risk>` | `<product defect | parity gap | regression | data issue | integration issue | tooling/environment blocker | accepted risk | deferred>` | `<critical | high | medium | low>` | `<P0 | P1 | P2 | P3>` | `<open | in-progress | blocked | retest-pending | closed | accepted-risk | deferred>` | `<owner>` | `<date-time>` | `<date-time>` | `<evidence path or n/a>` | `<fixed | duplicate | not-reproducible | accepted-risk | deferred | superseded>` | `<short summary>` |

## Retest Queue

| Defect ID | Slice | Fix Evidence | Retest Command Or Check | Retest Owner | Retest Status | Notes |
|---|---|---|---|---|---|---|
| `<DEF-####>` | `<Sx>` | `<implementation evidence path>` | `<command or check>` | `<owner>` | `<pending | passed | failed | blocked>` | `<notes>` |

## Severity Guidance

- `critical`: blocks release, corrupts data, breaks security, or prevents core workflow completion.
- `high`: materially breaks required behavior, verified contract, accessibility obligation, or approved parity requirement.
- `medium`: incorrect or incomplete behavior with a workaround or limited blast radius.
- `low`: cosmetic, minor, or documentation-level issue that does not block the slice outcome.

## Reconciliation Rules

- Verification evidence remains the primary source for findings.
- The register must cite source evidence for each row.
- Closed defects must cite retest evidence or an approved non-fix disposition.
- Do not delete historical defect rows; update status and disposition.
- Do not mark a slice verified when open critical or high defects remain unless an explicit accepted-risk disposition is recorded by the owning authority.
- Failed tests must either link to a defect row, a blocker, a deferred scope decision, or an accepted-risk/waiver disposition.
