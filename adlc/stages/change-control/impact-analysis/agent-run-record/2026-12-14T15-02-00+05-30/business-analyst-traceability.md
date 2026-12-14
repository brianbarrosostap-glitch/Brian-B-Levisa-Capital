# Traceability

## Run Summary

- Run id: `2026-12-14T15-02-00+05-30`
- Owner: `business-analyst`
- Stage: `change-control`
- Scope target: `Levisa Capital portal — activity 01.02 (change-impact-analysis)`
- Primary artifact: `stages/change-control/impact-analysis/change-impact-analysis.md`
- Dialog session id: `not-applicable`
- Active action key: `change-impact-analysis`
- Scope lanes used:
  - `stage-local: stages/change-control/impact-analysis/change-impact-analysis.md`
  - `stage-local: stages/change-control/impact-analysis/latest-run.md`
- Source artifacts:
  - `docs/levisa-adlc-run-backbone.md`
  - `stages/change-control/change-register.md`
  - `shared/change-impact-analysis-contract.md`
  - `stages/design/architecture-hld/qa-strategy.md`
  - `stages/design/architecture-hld/security-strategy.md`
  - `stages/deploy/release-readiness.md`
  - `adlc/qa-harness/tests/e2e/smoke.mjs`
- Upstream handoffs reviewed:
  - `stages/change-control/agent-run-record/2026-12-14T14-58-00+05-30/business-analyst-handoff.md`
- Status: `complete`
- Last updated: `2026-12-14T15:05:30+05:30`

## Decision Ledger

| Source Artifact | Decision / Checkpoint ID | Decision Summary | Disposition | Target Artifact Or Section | Rationale / Notes | Follow-Up |
| --- | --- | --- | --- | --- | --- | --- |
| change-impact-analysis.md | CR-001-impact | Recommend test-replay; release risk low | adopted | Recommended Replay Depth | No runtime change; new validation scope | 01.03 |
| change-impact-analysis.md | CR-002-impact | Release risk critical; develop-replay only if reopened | adopted | Release Risk | DEF-006 confirmed on PROD | 01.03 |
| change-impact-analysis.md | CR-003-impact | Release risk medium; develop-replay only if reopened | adopted | Release Risk | DEF-003 functional risk, DEF-004 a11y critical | 01.03 |
| smoke.mjs | HARNESS-OBS-01 | e2e GET requests can reach Supabase | adopted | QA And Security Obligations | Observed in route handler | Owner full-stack-feature-implementer |

## Dialog Proposal Ledger

| Proposal ID | Finding ID | Scope Lane | Operation | Target Artifact Or Path | Approval Required | Decision | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| not-applicable | not-applicable | stage-local | create | stages/change-control/impact-analysis/change-impact-analysis.md | no | not-applicable | direct run |

## Notes

- Binding IDs from `docs/levisa-adlc-run-backbone.md`; no new REQ, FLOW, F, S, SM or TS IDs invented.
- Client decision 2026-12-14 ("ignore these known risks, we can avoid it"): CR-002 and CR-003 rejected — accepted risk; DEF-001 to DEF-008 accepted-risk; REM-001 to REM-008 waived.
- No portal file changed; no request sent to Supabase by this activity.

## Govern Rollup Signals

- Requirement IDs touched:
  - REQ-001, REQ-002, REQ-005, REQ-010, REQ-011, REQ-013, REQ-018, REQ-019, REQ-020, REQ-024, REQ-025, REQ-027, REQ-030, REQ-033, NFR-001, NFR-003, NFR-004, NFR-008
- Flow IDs touched:
  - FLOW-001 to FLOW-006, FLOW-008, FLOW-009, FLOW-011
- Feature IDs touched:
  - F01, F02, F03, F04, F05, F06, F08, F09, F10, F13
- Screen mock IDs touched:
  - SM-001, SM-002, SM-009, SM-010
- Slice IDs touched:
  - S00, S01, S02, S03, S04, S05, S06, S08, S09, S10, S13
- Evidence paths for Govern:
  - `stages/change-control/impact-analysis/change-impact-analysis.md`
