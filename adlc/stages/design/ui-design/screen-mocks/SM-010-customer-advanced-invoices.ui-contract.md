# Screen UI Contract

Sidecar contract for `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.html`. It inherits `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html`; the running React code is the source of truth where they differ.

## Contract Identity

- Mock ID: `SM-010`
- Mock HTML path: `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.html`
- Contract path: `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.ui-contract.md`
- Feature / screen / state: F03 Customer advance request / Advanced Invoices default list
- Route / workspace intent: customer page key `advanced`
- Primary role / persona: ACT-CUSTOMER
- Authority: `close reference`
- Parity readiness: `generated`
- Last updated: `2026-12-14T15:25:00+05:30`

## Source Trace

| Source Type | Source Reference | Used For |
|---|---|---|
| Requirements | `stages/plan/requirements/requirements.md` REQ-011, REQ-012 | fields, actions, rules |
| Flow | `stages/design/flow/flow.md` FLOW-003, FLOW-004 | states and transitions |
| Feature End To End | `stages/design/solution/feature-end-to-end-architecture.md` F03 section | feature scope and data |
| Design System | `stages/design/ui-design/DESIGN.md` | tokens, components, layout primitives |
| Global Shell | `stages/design/ui-design/global-shell.html` | app chrome and content canvas |
| Security / QA / Architecture | as-built code `src/pages/customer/AdvancedInvoices.jsx`, `src/tokens.js` CUSTOMER_STATUS_LABEL; `stages/design/architecture-hld/high-level-design.md` | labels, columns, behaviour |

## Design System Dependencies

| Dependency Type | Approved Name / Token / Pattern | Required Usage | Implementation Mapping |
|---|---|---|---|
| Color token | `--lc-primary`, `--lc-sidebar`, `--lc-border`, `--lc-text*`, red, amber, info pairs | all colour via tokens | `C` in `src/tokens.js` |
| Typography token | page-title, table-heading, body, label-caps, code-id roles | identifiers in mono, money in tabular numerals | Inter plus `FONT_MONO` |
| Spacing / density token | page padding 24px 28px, card 20px, cell 12px | dense operations layout | inline styles in `ui.jsx` |
| Radius / elevation token | `R.md` controls, `R.lg` cards, 16px modal; shadow, shadowMd | cards and modals | `R`, `shadow` |
| Layout primitive | card, toolbar, table-wrap, grid, selection bar | standard list order from DESIGN.md | `Card`, `Grid` |
| Component pattern | toolbar, search, chips; table-wrap, badge, file link; notice-warn; pager | reuse, do not restyle | `ui.jsx` components |
| Status language | CUSTOMER_STATUS_LABEL and customerJobStatus only | exact labels | `src/tokens.js`, `src/lib/documentJobs.js` |
| Responsive rule | 760px drawer, 900 and 560px grid collapse, table scroll | as in global-shell.html | `useIsMobile()`, `Grid`, `DataList` |

## Shell Contract

| Shell Region | Requirement | Source | Implementation Notes |
|---|---|---|---|
| Header | 56px topbar with title and subtitle, Install app, notification bell with role customer and the initials chip | global shell | `Topbar` in ui.jsx |
| Navigation | Customer flat nav: Invoices to Advance, Advanced Invoices, My Uploads; active item: Advanced Invoices | global shell | `CustomerApp.jsx` |
| Content canvas | page-local cards only inside `.page` | global shell | `PageContent` |
| Page title / context | title for Advanced Invoices | global shell / mock | TITLES map |
| Page actions | primary action right-aligned in the toolbar | global shell / mock | `.toolbar .push` |
| App-level chrome exclusions | no footer, no breadcrumbs, Sign Out only in the sidebar footer | global shell | DESIGN.md Shared Shell Contract |

## Screen Region Contract

| Region ID | Region Name | Required Elements | Component Pattern | Responsive Behavior | Parity Obligation |
|---|---|---|---|---|---|
| R1 | Toolbar | search invoice or PO number; Status and Submitted filters; Clear filters appears only when a filter is set (not rendered, no filter active) | toolbar, search, chips | wraps | close reference |
| R2 | Invoice table | Invoice #, PO #, Invoice Amount, Advance, Submitted, Status, Invoice link | table-wrap, badge, file link | scroll | close reference |
| R3 | Action needed row | amber note asking the customer to confirm by email | notice-warn | wraps | close reference |
| R4 | Pager | rows per page 10, 25, 50, 100 | pager | wraps | close reference |

## Field, Action, And State Contract

| Element ID | Type | Label / Text | Required Behavior / State | Source Trace | Parity Obligation |
|---|---|---|---|---|---|
| E1 | badge | Submitted, Pending Your Confirmation, Advance Approved, Paid, Cancelled | friendly labels only | REQ-011 | close reference |
| E2 | cell | Advance | dash until the status is approved, then 97% amount | REQ-011 AC-011-3 | close reference |
| E3 | note | Action needed | agreement is by email reply (REQ-010); no Agree to 97% button as built | FLOW-004 | close reference |

## Data And Example Content Contract

| Data Element | Representative Value Rule | Source / Constraint | Notes |
|---|---|---|---|
| Advance | 97% of invoice amount | shown only after approval | dash before |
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
| DEV-010-1 | No remove control and no Agree to 97% button | as-built; charter text is older | requirements REQ-012, flow GAP-FLOW-02 | none |
