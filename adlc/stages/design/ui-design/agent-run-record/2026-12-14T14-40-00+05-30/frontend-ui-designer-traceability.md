# Traceability — 02.04

## Run Summary

- Run id: `2026-12-14T14-40-00+05-30`
- Owner: `frontend-ui-designer`
- Stage: `design / 02.04 Experience Design System`
- Scope target: `Levisa Capital invoice factoring portal (brownfield as-built baseline)`
- Primary artifact: `stages/design/ui-design/DESIGN.md`
- Dialog session id: `not-applicable`
- Active action key: `02-ui-design`
- Scope lanes used:
  - `stage-local`: stages/design/ui-design/DESIGN.md, stages/design/ui-design/global-shell.html
- Source artifacts:
  - `docs/levisa-adlc-run-backbone.md`
  - `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md`
  - `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt`
  - `stages/plan/requirements/requirements.md`
  - `stages/design/flow/flow.md`
  - `stages/design/architecture-hld/high-level-design.md`
  - `stages/design/solution/feature-end-to-end-architecture.md`
  - repo UI code: `src/tokens.js`, `src/index.css`, `src/components/ui.jsx`, `src/components/*`, `src/pages/**`, `src/lib/documentJobs.js`, `src/lib/masterFilters.js`
  - `activity-contracts/02-04-experience-design-system.contract.json`
  - `templates/stage-artifacts/ui-design/design-system-template.md`
- Upstream handoffs reviewed:
  - `stages/plan/requirements/latest-run.md`, `stages/design/flow/latest-run.md`, `stages/design/solution/latest-run.md` (authored in the same session)
- Status: `complete`
- Last updated: `2026-12-14T14:58:00+05:30`

## Decision Ledger

| Source Artifact | Decision / Checkpoint ID | Decision Summary | Disposition | Target Artifact Or Section | Rationale / Notes | Follow-Up |
|---|---|---|---|---|---|---|
| src/tokens.js | UI-DEC-001 | Adopt the as-built tokens as the design system; mirror them as --lc-* CSS variables | adopted | DESIGN.md Token Families, Token Adoption Decisions | brownfield parity; NFR-003 | none |
| ui.jsx Shell | UI-DEC-002 | One shared shell for admin and customer; global-shell.html renders the admin variant and documents customer differences | adopted | Shared Shell Contract | AdminApp and CustomerApp both use Shell | none |
| AdminApp.jsx Topbar | UI-DEC-003 | Admin topbar has no avatar chip; admin avatar lives in the sidebar user card; customer topbar has an initials chip | adopted | Shared Shell Contract | as-built behaviour, recorded as intentional | none |
| requirements.md REQ-012 | UI-DEC-004 | Customer remove follows the as-built archive-first delete; no UI-only hide | adopted | Shared Experience Coverage | REQ-012 already reconciled (INTAKE-GAP-003) | none |
| NotificationBell.jsx | UI-DEC-005 | Bell poll interval is 15s in code versus 20s in the charter and NFR-006 | deferred | Implementation Notes | design records the gap; no code change in this activity | architect or developer to align NFR-006 or the constant |

## Dialog Proposal Ledger

| Proposal ID | Finding ID | Scope Lane | Operation | Target Artifact Or Path | Approval Required | Decision | Evidence |
|---|---|---|---|---|---|---|---|
| not-applicable | not-applicable | stage-local | create | `stages/design/ui-design/DESIGN.md` | no | not-applicable | direct run |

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
  - `stages/design/ui-design/DESIGN.md`
  - `stages/design/ui-design/global-shell.html`
  - `stages/design/ui-design/latest-run.md`
  - `this run folder triplet`
