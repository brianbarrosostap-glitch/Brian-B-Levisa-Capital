# Screen UI Contract

Sidecar contract for `stages/design/ui-design/screen-mocks/SM-003-admin-master.html`. It inherits `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html`; the running React code is the source of truth where they differ.

## Contract Identity

- Mock ID: `SM-003`
- Mock HTML path: `stages/design/ui-design/screen-mocks/SM-003-admin-master.html`
- Contract path: `stages/design/ui-design/screen-mocks/SM-003-admin-master.ui-contract.md`
- Feature / screen / state: F04 Admin invoice management / Master invoice table / default with selection, open row menu, busy row
- Route / workspace intent: admin page key `master`
- Primary role / persona: ACT-ADMIN
- Authority: `close reference`
- Parity readiness: `generated`
- Last updated: `2026-12-14T15:25:00+05:30`

## Source Trace

| Source Type | Source Reference | Used For |
|---|---|---|
| Requirements | `stages/plan/requirements/requirements.md` REQ-013, REQ-015, REQ-016, REQ-017 | fields, actions, rules |
| Flow | `stages/design/flow/flow.md` FLOW-008 | states and transitions |
| Feature End To End | `stages/design/solution/feature-end-to-end-architecture.md` F04 section | feature scope and data |
| Design System | `stages/design/ui-design/DESIGN.md` | tokens, components, layout primitives |
| Global Shell | `stages/design/ui-design/global-shell.html` | app chrome and content canvas |
| Security / QA / Architecture | as-built code `src/pages/admin/Master.jsx`, `src/lib/masterFilters.js`; `stages/design/architecture-hld/high-level-design.md` | labels, columns, behaviour |

## Design System Dependencies

| Dependency Type | Approved Name / Token / Pattern | Required Usage | Implementation Mapping |
|---|---|---|---|
| Color token | `--lc-primary`, `--lc-sidebar`, `--lc-border`, `--lc-text*`, red, amber, info pairs | all colour via tokens | `C` in `src/tokens.js` |
| Typography token | page-title, table-heading, body, label-caps, code-id roles | identifiers in mono, money in tabular numerals | Inter plus `FONT_MONO` |
| Spacing / density token | page padding 24px 28px, card 20px, cell 12px | dense operations layout | inline styles in `ui.jsx` |
| Radius / elevation token | `R.md` controls, `R.lg` cards, 16px modal; shadow, shadowMd | cards and modals | `R`, `shadow` |
| Layout primitive | card, toolbar, table-wrap, grid, selection bar | standard list order from DESIGN.md | `Card`, `Grid` |
| Component pattern | toolbar, search, chip, primary button; tabs; selection bar, danger button; table-wrap, badge, kebab menu, busy pill | reuse, do not restyle | `ui.jsx` components |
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
| R1 | Toolbar | search for invoice, PO, unit, cheque or advance number; Status filter chip; Clear filters; Upload invoice | toolbar, search, chip, primary button | wraps; search full width on mobile | close reference |
| R2 | Tabs | Active and Cancelled with counts | tabs | scrolls | close reference |
| R3 | Selection bar | N selected with amount, Select all N on this page, Clear, Delete selected | selection bar, danger button | wraps | close reference |
| R4 | Invoice table | checkbox, Invoice Date, Invoice #, PO #, Unit #, Invoice Amount, Advance @97%, Advance #, Cheque #, Conf #, Status, row menu | table-wrap, badge, kebab menu, busy pill | horizontal scroll | close reference |
| R5 | Totals and pager | Total N shown, page total, rows per page 25, 50, 100 | tfoot, pager | pager wraps | close reference |
| R6 | Toast | action result notice | toast stack | bottom right; full width on mobile | close reference |

## Field, Action, And State Contract

| Element ID | Type | Label / Text | Required Behavior / State | Source Trace | Parity Obligation |
|---|---|---|---|---|---|
| E1 | menu | View Detail, Mark Advance Paid, Mark Ryder Paid, Mark Paid (override), Resubmit, Cancel Invoice, Delete Invoice | each action shows a busy pill and a toast | REQ-015, FLOW-008 | close reference |
| E2 | search | ADV search | ADV-12 or a bare number filters to one advance and shows the summary bar (documented, not rendered) | REQ-016 | documented, not rendered |
| E3 | button | Delete selected | opens Delete invoice confirm with optional reason saved in Audit Logs; in-progress statuses need a tick (documented) | REQ-017, REQ-031 | documented, not rendered |
| E4 | link | Advance # cell | click runs the ADV search | REQ-016 | close reference |
| E5 | state | filters persisted | search, tab and status survive refresh | REQ-003 | close reference |

## Data And Example Content Contract

| Data Element | Representative Value Rule | Source / Constraint | Notes |
|---|---|---|---|
| Invoice numbers | 2215-7055 style | as-built format | mono |
| PO numbers | 10-digit starting 0245 | letter O normalised to 0 | mono |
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
| DEV-003-1 | ADV summary bar and delete-confirm modal not rendered | keep the default state readable | frontend-ui-designer | QA checks these in the live app |
