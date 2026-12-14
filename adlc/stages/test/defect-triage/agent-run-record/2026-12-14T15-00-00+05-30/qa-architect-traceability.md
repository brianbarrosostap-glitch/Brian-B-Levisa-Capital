# Traceability

## Run Summary

- Run id: `2026-12-14T15-00-00+05-30`
- Owner: `qa-architect`
- Stage: `Test`
- Scope target: `Levisa Capital portal — defect triage DEF-001 to DEF-008`
- Primary artifact: `stages/test/defect-triage/remediation-plan.md`
- Dialog session id: `not-applicable`
- Active action key: `05-6-defect-triage-remediation-planning`
- Scope lanes used:
  - `stage-local: stages/test/defect-triage/remediation-plan.md`
  - `stage-local: stages/test/defect-register.md`
- Source artifacts:
  - `docs/levisa-adlc-run-backbone.md`
  - `stages/design/architecture-hld/qa-strategy.md`
  - `stages/design/architecture-hld/security-strategy.md`
  - `qa-harness/README.md`
  - `activity-contracts/05-06-defect-triage-remediation-planning.contract.json`
  - `templates/stage-artifacts/test/defect-triage-remediation-plan-template.md`
  - `templates/stage-artifacts/test/defect-register-template.md`
- Upstream handoffs reviewed:
  - `stages/design/architecture-hld/latest-run.md`
  - `stages/test/test-slices/execution/latest-run.md (concurrent run)`
- Status: `complete`
- Last updated: `2026-12-14T15:00:00+05:30`

## Decision Ledger

| Source Artifact | Decision / Checkpoint ID | Decision Summary | Disposition | Target Artifact Or Section | Rationale / Notes | Follow-Up |
| --- | --- | --- | --- | --- | --- | --- |
| `docs/levisa-adlc-run-backbone.md` s14 | TRI-001 | DEF-001 to DEF-008 triaged as accepted-risk | user-confirmed | `remediation-plan.md` Remediation Decisions | Client: "ignore these known risks, we can avoid it" | Reopen trigger: client reopens the risk |
| `stages/design/architecture-hld/security-strategy.md` | TRI-002 | DEF-006 = RISK-02, DEF-007 = RISK-01 mapped | adopted | Defect To Remediation Map | Same findings, confirmed | none |
| `stages/design/architecture-hld/qa-strategy.md` | TRI-003 | Retest slices per capability (TS-01, TS-03, TS-04, TS-05, TS-06, TS-07, TS-08) | adopted | Retest Plan | QA-DEC-003 to QA-DEC-010 | Retest waived, not scheduled |
| backbone s14 | TRI-004 | Earlier blocked state superseded | overridden | Triage Summary | Client decision replaces pending approval | none |

## Dialog Proposal Ledger

| Proposal ID | Finding ID | Scope Lane | Operation | Target Artifact Or Path | Approval Required | Decision | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| not-applicable | not-applicable | stage-local | create | `stages/test/defect-triage/remediation-plan.md` | no | not-applicable | direct run |

## Notes

- Portal is live; portal files are byte-identical to HEAD `8f2818b`; nothing outside `adlc/` was changed and no request was sent to Supabase.
- Client decision 2026-12-14: all DEF-001 to DEF-008 `accepted-risk`; REM-001 to REM-008 `waived`; resolution trigger: client reopens the risk.

## Govern Rollup Signals

- Requirement IDs touched:
  - `REQ-001`
  - `REQ-010`
  - `REQ-011`
  - `REQ-013`
  - `REQ-018`
  - `REQ-021`
  - `REQ-025`
  - `REQ-030`
  - `REQ-033`
  - `NFR-001`
  - `NFR-002`
  - `NFR-003`
  - `NFR-008`
- Flow IDs touched:
  - `FLOW-001`
  - `FLOW-003`
  - `FLOW-004`
  - `FLOW-005`
  - `FLOW-006`
  - `FLOW-008`
  - `FLOW-009`
  - `FLOW-011`
- Feature IDs touched:
  - `F01`
  - `F03`
  - `F04`
  - `F05`
  - `F06`
  - `F08`
  - `F10`
  - `F13`
- Screen mock IDs touched:
  - `SM-001`
  - `SM-002`
  - `SM-003`
  - `SM-005`
  - `SM-009`
  - `SM-010`
- Slice IDs touched:
  - `S00`
  - `S01`
  - `S03`
  - `S04`
  - `S05`
  - `S06`
  - `S08`
  - `S10`
  - `S13`
- Evidence paths for Govern:
  - `stages/test/defect-register.md`
  - `stages/test/defect-triage/remediation-plan.md`
  - `qa-harness/tests/e2e/artifacts/axe-report.json`
