# Traceability — 02.07

## Run Summary

- Run id: `2026-12-14T14-58-00+05-30`
- Owner: `frontend-ui-designer`
- Stage: `design / 02.07 Screen Mock Planning`
- Scope target: `Levisa Capital invoice factoring portal (brownfield as-built baseline)`
- Primary artifact: `stages/design/ui-design/screen-mocks/screen-mock-inventory.md`
- Dialog session id: `not-applicable`
- Active action key: `02-screen-mock-planning`
- Scope lanes used:
  - `stage-local`: stages/design/ui-design/screen-mocks/screen-mock-inventory.md
- Source artifacts:
  - `docs/levisa-adlc-run-backbone.md`
  - `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md`
  - `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt`
  - `stages/plan/requirements/requirements.md`
  - `stages/design/flow/flow.md`
  - `stages/design/architecture-hld/high-level-design.md`
  - `stages/design/solution/feature-end-to-end-architecture.md`
  - repo UI code: `src/tokens.js`, `src/index.css`, `src/components/ui.jsx`, `src/components/*`, `src/pages/**`, `src/lib/documentJobs.js`, `src/lib/masterFilters.js`
  - `stages/design/ui-design/DESIGN.md`
  - `stages/design/ui-design/global-shell.html`
  - `activity-contracts/02-07-screen-mock-planning.contract.json`
  - `templates/stage-artifacts/ui-design/screen-mock-inventory-template.md`
- Upstream handoffs reviewed:
  - `stages/plan/requirements/latest-run.md`, `stages/design/flow/latest-run.md`, `stages/design/solution/latest-run.md` (authored in the same session)
- Status: `complete`
- Last updated: `2026-12-14T15:08:00+05:30`

## Decision Ledger

| Source Artifact | Decision / Checkpoint ID | Decision Summary | Disposition | Target Artifact Or Section | Rationale / Notes | Follow-Up |
|---|---|---|---|---|---|---|
| backbone mock table | SMP-DEC-001 | Use the backbone mock IDs and flat file stems under screen-mocks/ (no feature subfolders) | adopted | Screen Mock Catalog | binding IDs and paths | none |
| brownfield code | SMP-DEC-002 | Authority is close reference for every mock; the running code stays the source of truth | adopted | Screen Mock Catalog | reconstructed from code, not a forward design | none |
| feature map | SMP-DEC-003 | Defer mocks for Past Invoices, Deleted Invoices, Audit Logs and How It Works | deferred | Deferred Or Blocked Mock Coverage | they reuse list primitives already shown; outside the backbone mock set | frontend-ui-designer in a later run if needed |
| candidate slice relevance | SMP-DEC-004 | Express slice relevance as features F01..F13 only | adopted | Screen Mock Catalog | final mapping is owned by 03.01 | none |

## Dialog Proposal Ledger

| Proposal ID | Finding ID | Scope Lane | Operation | Target Artifact Or Path | Approval Required | Decision | Evidence |
|---|---|---|---|---|---|---|---|
| not-applicable | not-applicable | stage-local | create | `stages/design/ui-design/screen-mocks/screen-mock-inventory.md` | no | not-applicable | direct run |

## Notes

- Brownfield retro-application: artifacts describe the as-built UI at HEAD 8f2818b (2026-12-14).
- No secret values are copied into any artifact.

## Govern Rollup Signals

- Requirement IDs touched:
  - REQ-001..REQ-029 (UI-facing), NFR-002, NFR-003, NFR-006
- Flow IDs touched:
  - FLOW-001..FLOW-010
- Feature IDs touched:
  - F01..F09
- Screen mock IDs touched:
  - SM-001..SM-011
- Evidence paths for Govern:
  - `stages/design/ui-design/screen-mocks/screen-mock-inventory.md`
  - `stages/design/ui-design/screen-mocks/latest-run.md`
  - `this run folder triplet`
