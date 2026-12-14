# Screen UI Contract

Sidecar contract for `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.html`. It inherits `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html`; the running React code is the source of truth where they differ.

## Contract Identity

- Mock ID: `SM-009`
- Mock HTML path: `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.html`
- Contract path: `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.ui-contract.md`
- Feature / screen / state: F03 Customer advance request / Invoices to Advance with selection and confirm dialog
- Route / workspace intent: customer page key `invoices`
- Primary role / persona: ACT-CUSTOMER
- Authority: `close reference`
- Parity readiness: `generated`
- Last updated: `2026-12-14T15:25:00+05:30`

## Source Trace

| Source Type | Source Reference | Used For |
|---|---|---|
| Requirements | `stages/plan/requirements/requirements.md` REQ-008, REQ-011 | fields, actions, rules |
| Flow | `stages/design/flow/flow.md` FLOW-003 | states and transitions |
| Feature End To End | `stages/design/solution/feature-end-to-end-architecture.md` F03 section | feature scope and data |
| Design System | `stages/design/ui-design/DESIGN.md` | tokens, components, layout primitives |
| Global Shell | `stages/design/ui-design/global-shell.html` | app chrome and content canvas |
| Security / QA / Architecture | as-built code `src/pages/customer/InvoicesToAdvance.jsx`; `stages/design/architecture-hld/high-level-design.md` | labels, columns, behaviour |

## Design System Dependencies

| Dependency Type | Approved Name / Token / Pattern | Required Usage | Implementation Mapping |
|---|---|---|---|
| Color token | `--lc-primary`, `--lc-sidebar`, `--lc-border`, `--lc-text*`, red, amber, info pairs | all colour via tokens | `C` in `src/tokens.js` |
| Typography token | page-title, table-heading, body, label-caps, code-id roles | identifiers in mono, money in tabular numerals | Inter plus `FONT_MONO` |
| Spacing / density token | page padding 24px 28px, card 20px, cell 12px | dense operations layout | inline styles in `ui.jsx` |
| Radius / elevation token | `R.md` controls, `R.lg` cards, 16px modal; shadow, shadowMd | cards and modals | `R`, `shadow` |
| Layout primitive | card, toolbar, table-wrap, grid, selection bar | standard list order from DESIGN.md | `Card`, `Grid` |
| Component pattern | toolbar, primary button; table-wrap, file link; selection bar; modal frame | reuse, do not restyle | `ui.jsx` components |
| Status language | CUSTOMER_STATUS_LABEL and customerJobStatus only | exact labels | `src/tokens.js`, `src/lib/documentJobs.js` |
| Responsive rule | 760px drawer, 900 and 560px grid collapse, table scroll | as in global-shell.html | `useIsMobile()`, `Grid`, `DataList` |

## Shell Contract

| Shell Region | Requirement | Source | Implementation Notes |
|---|---|---|---|
| Header | 56px topbar with title and subtitle, Install app, notification bell with role customer and the initials chip | global shell | `Topbar` in ui.jsx |
| Navigation | Customer flat nav: Invoices to Advance, Advanced Invoices, My Uploads; active item: Invoices to Advance | global shell | `CustomerApp.jsx` |
| Content canvas | page-local cards only inside `.page` | global shell | `PageContent` |
| Page title / context | title for Invoices to Advance | global shell / mock | TITLES map |
| Page actions | primary action right-aligned in the toolbar | global shell / mock | `.toolbar .push` |
| App-level chrome exclusions | no footer, no breadcrumbs, Sign Out only in the sidebar footer | global shell | DESIGN.md Shared Shell Contract |

## Screen Region Contract

| Region ID | Region Name | Required Elements | Component Pattern | Responsive Behavior | Parity Obligation |
|---|---|---|---|---|---|
| R1 | Header row | Updated N min ago, Upload invoice | toolbar, primary button | wraps | close reference |
| R2 | Invoice table | checkbox, Invoice Date, Invoice #, Unit #, Invoice Amount, Invoice View link, remove control | table-wrap, file link | scroll | close reference |
| R3 | Sticky submit bar | Selected N of M, Invoice Total, Submit Advance Request | selection bar | wraps | close reference |
| R4 | Confirm dialog | Confirm Advance Request, summary, funds wired after Levisa reviews, Go back and confirm | modal frame | full width on mobile | close reference |

## Field, Action, And State Contract

| Element ID | Type | Label / Text | Required Behavior / State | Source Trace | Parity Obligation |
|---|---|---|---|---|---|
| E1 | button | Submit Advance Request | opens confirm; confirm calls submit-advance-request | REQ-008, FLOW-003 | close reference |
| E2 | button | remove (X) | real archive-first delete via delete-invoice, restorable by admin | REQ-012 | close reference |
| E3 | rule | Ryder-free | no Ryder, cheque, confirmation or advance-paid columns | REQ-011 | close reference |
| E4 | state | empty list | friendly empty text (documented) | REQ-008 | documented, not rendered |

## Data And Example Content Contract

| Data Element | Representative Value Rule | Source / Constraint | Notes |
|---|---|---|---|
| Statuses | only Uploaded or Eligible invoices appear | CUSTOMER_STATUS_LABEL | no internal labels |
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
| DEV-009-1 | Confirm dialog rendered inline below the page | keep the table readable in a static file | frontend-ui-designer | implementation keeps the overlay modal |
