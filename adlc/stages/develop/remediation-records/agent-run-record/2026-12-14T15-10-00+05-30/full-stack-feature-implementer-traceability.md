# Traceability

## Run Summary

- Run id: `2026-12-14T15-10-00+05-30`
- Owner: `full-stack-feature-implementer`
- Stage: `Develop`
- Scope target: `Levisa Capital portal — remediation records REM-001 to REM-008`
- Primary artifact: `stages/develop/remediation-records/remediation-index.md`
- Dialog session id: `not-applicable`
- Active action key: `03-4-remediation-execution-records`
- Scope lanes used:
  - `stage-local: stages/develop/remediation-records/remediation-index.md`
  - `declared-companion: remediations/REM-001 to REM-008`
- Source artifacts:
  - `stages/test/defect-triage/remediation-plan.md`
  - `stages/test/defect-register.md`
  - `docs/levisa-adlc-run-backbone.md`
  - `stages/design/architecture-hld/qa-strategy.md`
  - `stages/design/architecture-hld/security-strategy.md`
  - `qa-harness/README.md`
  - `shared/qa-tooling-stack-matrix.md`
  - `templates/stage-artifacts/develop/remediation-index-template.md`
- Upstream handoffs reviewed:
  - `stages/test/defect-triage/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-handoff.md`
- Status: `complete`
- Last updated: `2026-12-14T15:10:00+05:30`

## Decision Ledger

| Source Artifact | Decision / Checkpoint ID | Decision Summary | Disposition | Target Artifact Or Section | Rationale / Notes | Follow-Up |
| --- | --- | --- | --- | --- | --- | --- |
| `stages/test/defect-triage/remediation-plan.md` | IDX-001 | Register 8 rows with status waived | user-confirmed | Remediation Backlog | Preserves Test accepted-risk decisions | Move to ready only if client reopens |
| `shared/qa-tooling-stack-matrix.md` | IDX-002 | Stack/tool family per row (frontend-react, Deno TypeScript, datastore-postgres, npm) | adopted | Capability Obligations | Matches QA Strategy selections | none |

## Dialog Proposal Ledger

| Proposal ID | Finding ID | Scope Lane | Operation | Target Artifact Or Path | Approval Required | Decision | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| not-applicable | not-applicable | stage-local | create | `stages/develop/remediation-records/remediation-index.md` | no | not-applicable | direct run |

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
  - `stages/develop/remediation-records/remediation-index.md`
  - `remediations/`
