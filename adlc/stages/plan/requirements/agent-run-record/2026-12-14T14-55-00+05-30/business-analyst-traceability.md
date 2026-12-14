# Traceability

## Run Summary

- Run id: `2026-12-14T14-55-00+05-30`
- Owner: `business-analyst`
- Stage: `plan`
- Scope target: `Levisa Capital invoice factoring portal (brownfield as-built baseline)`
- Primary artifact: `stages/plan/requirements/requirements.md`
- Dialog session id: `not-applicable`
- Active action key: `01.01-requirements-definition`
- Scope lanes used:
  - `stage-local`: `stages/plan/requirements/requirements.md`
- Source artifacts:
  - `docs/levisa-adlc-run-backbone.md`
  - `stages/00-project-intake/intake-analysis/intake-analysis.md` (routing map only)
  - `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md`
  - `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md`
  - `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt`
  - `stages/00-project-intake/codebase/README.md` and repo code at HEAD `8f2818b` (as-built evidence)
- Upstream handoffs reviewed:
  - `stages/00-project-intake/intake-analysis/agent-run-record/2026-12-14T14-40-00+05-30/business-analyst-handoff.md`
- Status: `complete`
- Last updated: `2026-12-14T15:20:00+05:30`

## Decision Ledger

| Source Artifact | Decision / Checkpoint ID | Decision Summary | Disposition | Target Artifact Or Section | Rationale / Notes | Follow-Up |
| --------------- | ------------------------ | ---------------- | ----------- | -------------------------- | ----------------- | --------- |
| backbone | DEC-REQ-001 | Use REQ-001 to REQ-033 and NFR-001 to NFR-008 exactly | adopted | Functional Requirements; Non-Functional Requirements | binding IDs for the run | none |
| SRC-001 Portal automation; SRC-005 s2, s3 | DEC-REQ-002 | Advance Confirmed after email sent; Advance Agreed via RZR email reply | adopted | REQ-009, REQ-010 | newer dated section matches code | TBD-01, TBD-02 |
| SRC-001 Other UI vs delete-invoice row; code | DEC-REQ-003 | Customer remove documented as archive-first delete (as built) | adopted | REQ-012 | localStorage hide absent from code | TBD-03 |
| code send-to-ryder, fix-cheque-lines | DEC-REQ-004 | Include as-built functions not in charter | adopted | REQ-015, REQ-020 | brownfield as-built scope | confirm (A2) |
| code vite.config.js | DEC-REQ-005 | NFR-005 PWA from code evidence only | adopted | Non-Functional Requirements | backbone NFR, no intake statement | confirm (A3) |
| migration 20260619000001 | DEC-REQ-006 | Profit rule = Paid invoices times 3% | adopted | AC-018-2 | code formula | none |
| all sources | DEC-REQ-007 | Regulated evidence marked TBD for money-moving REQs | deferred | UI, Journey, And QA Classification | no regime stated | TBD-06 |
| SRC-001 vs code NotificationBell | DEC-REQ-008 | Bell interval conflict kept open | deferred | Non-Functional Requirements | 20s vs 15s | TBD-04 |

## Dialog Proposal Ledger

| Proposal ID | Finding ID | Scope Lane | Operation | Target Artifact Or Path | Approval Required | Decision | Evidence |
| ----------- | ---------- | ---------- | --------- | ----------------------- | ----------------- | -------- | -------- |
| `not-applicable` | `not-applicable` | `stage-local` | `create` | `stages/plan/requirements/requirements.md` | `no` | `not-applicable` | direct run |

## Notes

- Requirements describe as-built behaviour at HEAD `8f2818b`; the routing map was used only to select raw sources.
- No secret values were read or copied. Email addresses held in `app_settings` are referenced by setting name.

## Govern Rollup Signals

- Requirement IDs touched:
  - REQ-001 to REQ-033; NFR-001 to NFR-008; AC-001-1 to AC-033-3
- Flow IDs touched:
  - FLOW-001 to FLOW-011 (referenced in classification quality notes)
- Feature IDs touched:
  - F01 to F13
- Screen mock IDs touched:
  - SM-001 to SM-011 (referenced only)
- Slice IDs touched:
  - `not-applicable`
- Evidence paths for Govern:
  - `stages/plan/requirements/requirements.md`
  - `stages/00-project-intake/intake-analysis/intake-analysis.md`
