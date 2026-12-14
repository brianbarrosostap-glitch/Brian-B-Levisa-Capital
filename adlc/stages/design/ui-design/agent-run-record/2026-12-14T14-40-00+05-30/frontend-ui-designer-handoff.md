# Handoff — 02.04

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

## Outcomes Delivered

- Artifacts updated:
  - `stages/design/ui-design/DESIGN.md`
  - `stages/design/ui-design/global-shell.html`
  - `stages/design/ui-design/latest-run.md`
  - `this run folder triplet`
- Summary:
  - Reconstructed the as-built design system (tokens from `src/tokens.js`, interaction classes from `src/index.css`, shared components from `src/components/ui.jsx`) into DESIGN.md with token families, layout system, shell contract, UI contract continuity and a primitive catalog.
  - Built `global-shell.html` as the canonical shell: admin sidebar with the five nav groups and live badges, user card plus Sign Out at the bottom, 56px topbar with title, subtitle, Install app and notification bell popover, content canvas, toast stack, state cards, and the 760px hamburger drawer.
  - Checked `global-shell.html` in headless Chrome at 1440px and 600px widths (drawer, grid collapse, table scroll).

## Decisions

- Adopted:
  - UI-DEC-001: Adopt the as-built tokens as the design system; mirror them as --lc-* CSS variables
  - UI-DEC-002: One shared shell for admin and customer; global-shell.html renders the admin variant and documents customer differences
  - UI-DEC-003: Admin topbar has no avatar chip; admin avatar lives in the sidebar user card; customer topbar has an initials chip
  - UI-DEC-004: Customer remove follows the as-built archive-first delete; no UI-only hide
- Rejected or deferred:
  - UI-DEC-005: Bell poll interval is 15s in code versus 20s in the charter and NFR-006 (deferred)
- Dialog proposals:
  - not-applicable: direct run without Stage Dialog

## Status Signals

- Active plan path: not-applicable (Design stage)
- Governance mode: standard-closure
- Decision checkpoint status: not-applicable
- Decision checkpoint ids: none
- User response disposition: none
- Review Focus Summary: not-applicable (standard-closure activity)
- Bootstrap status: not-applicable (brownfield; frontend already built)
- Bootstrap blocking guidance: none
- Bootstrap status reason: React and Vite frontend exists on git main
- Reconciled status changes:
  - `stages/design/ui-design/DESIGN.md` written for this run
  - `stages/design/ui-design/global-shell.html` written for this run
  - `stages/design/ui-design/latest-run.md` written for this run
  - `this run folder triplet` written for this run
- Readiness notes:
  - Contract validation: `node adlc/scripts/validate-activity-contract.mjs --activity 02.04` (result recorded in the run report).

## Risks And Gaps

- Bell poll interval 15s in code versus 20s documented (NFR-006).
- Accessibility baseline gaps noted for QA: custom div checkboxes in tables; login password eye button has no accessible name.
- Upstream artifacts were authored concurrently in this session; IDs are fixed by the backbone and were re-checked against the written requirements and flow files.

## Downstream Guidance

- Screen mocks (02.07, 02.08): reuse the global-shell.html CSS and the primitive catalog; no new visual system.
- Develop: keep importing tokens from `src/tokens.js`; any new token is added there first.
- Quality: visual parity checks use global-shell.html regions and the 760px drawer rule; accessibility gaps listed in DESIGN.md Implementation Notes.
- ADC resume/rerun instruction: `downstream may proceed`

## Traceability And Evidence Continuity

- Requirement / flow links preserved:
  - REQ-001..REQ-029 (UI-facing), NFR-002, NFR-003, NFR-006
  - FLOW-001..FLOW-010
- Feature / screen links preserved:
  - F01..F09
  - SM-001..SM-011
- Evidence paths for downstream consumers:
  - `stages/design/ui-design/DESIGN.md`
  - `stages/design/ui-design/global-shell.html`
  - `stages/design/ui-design/latest-run.md`
  - `this run folder triplet`
- Known traceability gaps:
  - Bell poll interval 15s in code versus 20s documented (NFR-006).
  - Accessibility baseline gaps noted for QA: custom div checkboxes in tables; login password eye button has no accessible name.
  - Upstream artifacts were authored concurrently in this session; IDs are fixed by the backbone and were re-checked against the written requirements and flow files.

## Dialog Impact Summary

| Scope Lane | Artifact Or Stage | Outcome | Approval State | Downstream Refresh |
|---|---|---|---|---|
| stage-local | `stages/design/ui-design/DESIGN.md` | changed | not-required | Develop, Quality, Planning |
