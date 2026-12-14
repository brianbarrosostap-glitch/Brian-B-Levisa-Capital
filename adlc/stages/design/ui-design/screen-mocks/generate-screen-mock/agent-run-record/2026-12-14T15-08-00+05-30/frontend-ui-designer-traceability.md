# Traceability — 02.08

## Run Summary

- Run id: `2026-12-14T15-08-00+05-30`
- Owner: `frontend-ui-designer`
- Stage: `design / 02.08 Generate Screen Mock`
- Scope target: `Levisa Capital invoice factoring portal (brownfield as-built baseline)`
- Primary artifact: `stages/design/ui-design/screen-mocks/SM-001-login.html (and SM-002..SM-011)`
- Dialog session id: `not-applicable`
- Active action key: `02-generate-screen-mock`
- Scope lanes used:
  - `stage-local`: stages/design/ui-design/screen-mocks/SM-0NN-*.html, stages/design/ui-design/screen-mocks/SM-0NN-*.ui-contract.md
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
  - `stages/design/ui-design/screen-mocks/screen-mock-inventory.md`
  - `activity-contracts/02-08-generate-screen-mock.contract.json`
  - `templates/stage-artifacts/ui-design/screen-ui-contract-template.md`
- Upstream handoffs reviewed:
  - `stages/plan/requirements/latest-run.md`, `stages/design/flow/latest-run.md`, `stages/design/solution/latest-run.md` (authored in the same session)
- Status: `complete`
- Last updated: `2026-12-14T15:25:00+05:30`

## Decision Ledger

| Source Artifact | Decision / Checkpoint ID | Decision Summary | Disposition | Target Artifact Or Section | Rationale / Notes | Follow-Up |
|---|---|---|---|---|---|---|
| Login.jsx | GSM-DEC-001 | SM-001 shows the default card plus the two error cards side by side as a state row | adopted | SM-001 contract | one file covers the material states | none |
| Alerts.jsx, Connections.jsx | GSM-DEC-002 | SM-008 stacks two shell frames (Alerts, Connections) in one file | adopted | SM-008 contract | one backbone mock covers two routes | none |
| InvoicesToAdvance.jsx | GSM-DEC-003 | SM-009 renders the Confirm Advance Request dialog inline below the page instead of as an overlay | adopted | SM-009 contract Approved Deviations | keeps the table readable in a static review file | none |
| AdvancedInvoices.jsx | GSM-DEC-004 | SM-010 shows the as-built "Action needed" email note, no Agree to 97% button and no remove control | adopted | SM-010 contract | as-built; REQ-010 agreement is by email reply | none |

## Dialog Proposal Ledger

| Proposal ID | Finding ID | Scope Lane | Operation | Target Artifact Or Path | Approval Required | Decision | Evidence |
|---|---|---|---|---|---|---|---|
| not-applicable | not-applicable | stage-local | create | `stages/design/ui-design/screen-mocks/SM-001-login.html (and SM-002..SM-011)` | no | not-applicable | direct run |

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
  - `stages/design/ui-design/screen-mocks/SM-001-login.html .. SM-011-customer-my-uploads.html`
  - `stages/design/ui-design/screen-mocks/SM-0NN-*.ui-contract.md (11 files)`
  - `stages/design/ui-design/screen-mocks/screen-mock-inventory.md (readiness column)`
  - `stages/design/ui-design/screen-mocks/generate-screen-mock/latest-run.md`
  - `this run folder triplet`
