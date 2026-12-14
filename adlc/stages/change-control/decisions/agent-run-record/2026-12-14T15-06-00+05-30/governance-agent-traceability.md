# Traceability

## Run Summary

- Run id: `2026-12-14T15-06-00+05-30`
- Owner: `governance-agent`
- Stage: `change-control`
- Scope target: `Levisa Capital portal — activity 01.03 (change-decision-checkpoint)`
- Primary artifact: `stages/change-control/decisions/decision-checkpoint.md`
- Dialog session id: `not-applicable`
- Active action key: `change-decision-checkpoint`
- Scope lanes used:
  - `stage-local: stages/change-control/decisions/decision-checkpoint.md`
  - `stage-local: stages/change-control/decisions/latest-run.md`
- Source artifacts:
  - `docs/levisa-adlc-run-backbone.md`
  - `stages/change-control/change-register.md`
  - `stages/change-control/impact-analysis/change-impact-analysis.md`
  - `shared/change-decision-checkpoint-contract.md`
- Upstream handoffs reviewed:
  - `stages/change-control/impact-analysis/agent-run-record/2026-12-14T15-02-00+05-30/business-analyst-handoff.md`
- Status: `complete`
- Last updated: `2026-12-14T15:09:00+05:30`

## Decision Ledger

| Source Artifact | Decision / Checkpoint ID | Decision Summary | Disposition | Target Artifact Or Section | Rationale / Notes | Follow-Up |
| --- | --- | --- | --- | --- | --- | --- |
| decision-checkpoint.md | CR-001-decision | Accepted; approved replay depth test-replay; isolated harness | user-confirmed | Recorded Decision | User confirmed no portal code change | 03.06 |
| decision-checkpoint.md | CR-002-decision | Rejected — accepted risk | overridden | Recorded Decision | Client decision 2026-12-14 ("ignore these known risks, we can avoid it"): CR-002 and CR-003 rejected — accepted risk; DEF-001 to DEF-008 accepted-risk; REM-001 to REM-008 waived | Reopen trigger: client; review at n8n cutover |
| decision-checkpoint.md | CR-003-decision | Rejected — accepted risk | overridden | Recorded Decision | Client decision 2026-12-14 ("ignore these known risks, we can avoid it"): CR-002 and CR-003 rejected — accepted risk; DEF-001 to DEF-008 accepted-risk; REM-001 to REM-008 waived | Reopen trigger: client |

## Dialog Proposal Ledger

| Proposal ID | Finding ID | Scope Lane | Operation | Target Artifact Or Path | Approval Required | Decision | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| not-applicable | not-applicable | stage-local | create | stages/change-control/decisions/decision-checkpoint.md | no | not-applicable | direct run |

## Notes

- Binding IDs from `docs/levisa-adlc-run-backbone.md`; no new REQ, FLOW, F, S, SM or TS IDs invented.
- Client decision 2026-12-14 ("ignore these known risks, we can avoid it"): CR-002 and CR-003 rejected — accepted risk; DEF-001 to DEF-008 accepted-risk; REM-001 to REM-008 waived.
- No portal file changed; no request sent to Supabase by this activity.

## Govern Rollup Signals

- Requirement IDs touched:
  - REQ-001, REQ-010, REQ-011, REQ-018, REQ-025, REQ-030, REQ-033, NFR-001, NFR-008
- Flow IDs touched:
  - FLOW-001, FLOW-003, FLOW-004, FLOW-009, FLOW-011
- Feature IDs touched:
  - F01, F03, F05, F08, F10, F13
- Screen mock IDs touched:
  - SM-001
- Slice IDs touched:
  - CS-001-automated-quality-gate; S00, S01, S03, S05, S08, S10, S13 (no change)
- Evidence paths for Govern:
  - `stages/change-control/decisions/decision-checkpoint.md`
