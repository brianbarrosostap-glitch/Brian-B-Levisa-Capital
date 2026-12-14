# Screen UI Contract

Sidecar contract for `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.html`. It inherits `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html`; the running React code is the source of truth where they differ.

## Contract Identity

- Mock ID: `SM-004`
- Mock HTML path: `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.html`
- Contract path: `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.ui-contract.md`
- Feature / screen / state: F04 Admin invoice management / Invoice detail modal / open over Master
- Route / workspace intent: admin page key `master`, modal opened from View Detail
- Primary role / persona: ACT-ADMIN
- Authority: `close reference`
- Parity readiness: `generated`
- Last updated: `2026-12-14T15:25:00+05:30`

## Source Trace

| Source Type | Source Reference | Used For |
|---|---|---|
| Requirements | `stages/plan/requirements/requirements.md` REQ-014, REQ-015 | fields, actions, rules |
| Flow | `stages/design/flow/flow.md` FLOW-008 | states and transitions |
| Feature End To End | `stages/design/solution/feature-end-to-end-architecture.md` F04 section | feature scope and data |
| Design System | `stages/design/ui-design/DESIGN.md` | tokens, components, layout primitives |
| Global Shell | `stages/design/ui-design/global-shell.html` | app chrome and content canvas |
| Security / QA / Architecture | as-built code `src/pages/admin/InvoiceDetailModal.jsx`; `stages/design/architecture-hld/high-level-design.md` | labels, columns, behaviour |

## Design System Dependencies

| Dependency Type | Approved Name / Token / Pattern | Required Usage | Implementation Mapping |
|---|---|---|---|
| Color token | `--lc-primary`, `--lc-sidebar`, `--lc-border`, `--lc-text*`, red, amber, info pairs | all colour via tokens | `C` in `src/tokens.js` |
| Typography token | page-title, table-heading, body, label-caps, code-id roles | identifiers in mono, money in tabular numerals | Inter plus `FONT_MONO` |
| Spacing / density token | page padding 24px 28px, card 20px, cell 12px | dense operations layout | inline styles in `ui.jsx` |
| Radius / elevation token | `R.md` controls, `R.lg` cards, 16px modal; shadow, shadowMd | cards and modals | `R`, `shadow` |
| Layout primitive | card, toolbar, table-wrap, grid, selection bar | standard list order from DESIGN.md | `Card`, `Grid` |
| Component pattern | modal head accent; timeline step; field tiles; field tiles, breakdown panel | reuse, do not restyle | `ui.jsx` components |
| Status language | ADMIN_STATUS_LABEL, ADMIN_JOB_STATUS, TONE | exact labels | `src/tokens.js`, `src/lib/documentJobs.js` |
| Responsive rule | 760px drawer, 900 and 560px grid collapse, table scroll | as in global-shell.html | `useIsMobile()`, `Grid`, `DataList` |

## Shell Contract

| Shell Region | Requirement | Source | Implementation Notes |
|---|---|---|---|
| Header | 56px topbar with title and subtitle, Install app, notification bell | global shell | `Topbar` in ui.jsx |
| Navigation | Admin grouped nav from global-shell.html: Dashboard, Alerts; Invoices (Master, Upload Review, Past Invoices, Deleted Invoices); Payments (Cheques); System (Automation, Connections, Audit Logs); Help (How It Works); active item: Master | global shell | `AdminApp.jsx NAV_GROUPS` |
| Content canvas | page-local cards only inside `.page` | global shell | `PageContent` |
| Page title / context | title for Master | global shell / mock | TITLES map |
| Page actions | primary action right-aligned in the toolbar | global shell / mock | `.toolbar .push` |
| App-level chrome exclusions | no footer, no breadcrumbs, Sign Out only in the sidebar footer | global shell | DESIGN.md Shared Shell Contract |

## Screen Region Contract

| Region ID | Region Name | Required Elements | Component Pattern | Responsive Behavior | Parity Obligation |
|---|---|---|---|---|---|
| R1 | Modal header | Invoice number title, client, unit and invoiced date, close button | modal head accent | top aligned on mobile | close reference |
| R2 | Status Timeline | seven lifecycle steps with done, current and pending | timeline step | vertical | close reference |
| R3 | Customer panel | Debtor, Contact, Email, Discount | field tiles | 2 to 1 columns | close reference |
| R4 | Invoice Details and Advance Breakdown | Invoice Amount, Advance @97%, Due Date, PO #, Unit #; face value, Factoring fee (3%), Advance to customer (97%) | field tiles, breakdown panel | stacks | close reference |
| R5 | Files and Payment Proof | Invoice document with View Invoice; cheque line or no-cheque text | file link | stacks | close reference |
| R6 | Ryder Tracking and Confirmations | Submitted, Conf. #, Days Out, Due Date, 60+ days warning; Customer (RZR) Confirmed, Ryder Confirmed | field tiles, notice-warn | stacks | close reference |
| R7 | Footer | Admin status select with Update status options and Next | modal foot, select, primary button | wraps | close reference |

## Field, Action, And State Contract

| Element ID | Type | Label / Text | Required Behavior / State | Source Trace | Parity Obligation |
|---|---|---|---|---|---|
| E1 | select | Update status | options Submitted to Ryder, Acknowledged by Ryder (enter conf #), Resubmitted to Ryder, Paid Cheque Received, Cancel Invoice (void) | REQ-015 | close reference |
| E2 | button | Next then Yes, Update | two-step confirm before calling mark-invoice-status (confirm step documented) | FLOW-008 | documented, not rendered |
| E3 | link | View Invoice | opens signed Storage URL or old Drive link | REQ-014 | close reference |

## Data And Example Content Contract

| Data Element | Representative Value Rule | Source / Constraint | Notes |
|---|---|---|---|
| Fee | 3% of face value | fn_factoring_rate | advance 97% |
| Ryder conf | 8-digit number | from Docufree confirmation | mono |
| Secrets | never shown | no keys, passwords or tokens in mocks | project refs and public URLs only |

## Accessibility And Responsive Contract

| Area | Requirement | Evidence Expected |
|---|---|---|
| Landmarks / structure | aside, nav labelled Main, header, main | DOM review of the live screen |
| Labels / names | visible labels on inputs; aria-label on icon-only buttons | accessibility scan |
| Keyboard focus | every control reachable; 2px focus outline in primMd | keyboard walk-through |
| Contrast / non-color cues | statuses carry text, alerts carry icon plus label | visual review |
| Desktop | layout as rendered at 1440px | screenshot comparison |
| Tablet | grids collapse to 2 columns under 900px | screenshot at 820px |
| Mobile | sidebar becomes hamburger drawer under 760px, tables scroll | screenshot at 390px |

## Approved Deviations

| Deviation ID | Deviation | Rationale | Approver / Source | Downstream Impact |
|---|---|---|---|---|
| DEV-004-1 | Confirm step not rendered | single static state | frontend-ui-designer | none |
