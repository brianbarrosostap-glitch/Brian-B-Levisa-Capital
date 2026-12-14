# Screen UI Contract

Sidecar contract for `stages/design/ui-design/screen-mocks/SM-002-admin-dashboard.html`. It inherits `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html`; the running React code is the source of truth where they differ.

## Contract Identity

- Mock ID: `SM-002`
- Mock HTML path: `stages/design/ui-design/screen-mocks/SM-002-admin-dashboard.html`
- Contract path: `stages/design/ui-design/screen-mocks/SM-002-admin-dashboard.ui-contract.md`
- Feature / screen / state: F05 Dashboard and audit to-dos / Admin Dashboard / default with selected to-dos
- Route / workspace intent: admin page key `dashboard`
- Primary role / persona: ACT-ADMIN
- Authority: `close reference`
- Parity readiness: `generated`
- Last updated: `2026-12-14T15:25:00+05:30`

## Source Trace

| Source Type | Source Reference | Used For |
|---|---|---|
| Requirements | `stages/plan/requirements/requirements.md` REQ-018, REQ-019 | fields, actions, rules |
| Flow | `stages/design/flow/flow.md` FLOW-009 | states and transitions |
| Feature End To End | `stages/design/solution/feature-end-to-end-architecture.md` F05 section | feature scope and data |
| Design System | `stages/design/ui-design/DESIGN.md` | tokens, components, layout primitives |
| Global Shell | `stages/design/ui-design/global-shell.html` | app chrome and content canvas |
| Security / QA / Architecture | as-built code `src/pages/admin/Dashboard.jsx`, `src/pages/admin/AuditTodos.jsx`, `src/pages/admin/DashboardCharts.jsx`, `src/hooks/useDateRange.js`; `stages/design/architecture-hld/high-level-design.md` | labels, columns, behaviour |

## Design System Dependencies

| Dependency Type | Approved Name / Token / Pattern | Required Usage | Implementation Mapping |
|---|---|---|---|
| Color token | `--lc-primary`, `--lc-sidebar`, `--lc-border`, `--lc-text*`, red, amber, info pairs | all colour via tokens | `C` in `src/tokens.js` |
| Typography token | page-title, table-heading, body, label-caps, code-id roles | identifiers in mono, money in tabular numerals | Inter plus `FONT_MONO` |
| Spacing / density token | page padding 24px 28px, card 20px, cell 12px | dense operations layout | inline styles in `ui.jsx` |
| Radius / elevation token | `R.md` controls, `R.lg` cards, 16px modal; shadow, shadowMd | cards and modals | `R`, `shadow` |
| Layout primitive | card, toolbar, table-wrap, grid, selection bar | standard list order from DESIGN.md | `Card`, `Grid` |
| Component pattern | card, segmented control, party tag; selection bar on sidebar colour; segmented control, date inputs; KPI tile, grid g5 | reuse, do not restyle | `ui.jsx` components |
| Status language | ADMIN_STATUS_LABEL, ADMIN_JOB_STATUS, TONE | exact labels | `src/tokens.js`, `src/lib/documentJobs.js` |
| Responsive rule | 760px drawer, 900 and 560px grid collapse, table scroll | as in global-shell.html | `useIsMobile()`, `Grid`, `DataList` |

## Shell Contract

| Shell Region | Requirement | Source | Implementation Notes |
|---|---|---|---|
| Header | 56px topbar with title and subtitle, Install app, notification bell | global shell | `Topbar` in ui.jsx |
| Navigation | Admin grouped nav from global-shell.html: Dashboard, Alerts; Invoices (Master, Upload Review, Past Invoices, Deleted Invoices); Payments (Cheques); System (Automation, Connections, Audit Logs); Help (How It Works); active item: Dashboard | global shell | `AdminApp.jsx NAV_GROUPS` |
| Content canvas | page-local cards only inside `.page` | global shell | `PageContent` |
| Page title / context | title for Dashboard | global shell / mock | TITLES map |
| Page actions | primary action right-aligned in the toolbar | global shell / mock | `.toolbar .push` |
| App-level chrome exclusions | no footer, no breadcrumbs, Sign Out only in the sidebar footer | global shell | DESIGN.md Shared Shell Contract |

## Screen Region Contract

| Region ID | Region Name | Required Elements | Component Pattern | Responsive Behavior | Parity Obligation |
|---|---|---|---|---|---|
| R1 | Audit To-Do | title, To verify and Verified segment, three columns: Cheques to bank deposit, Advances to bank transfer, Ryder no confirmation; Select all per column; item rows with checkbox, amounts and party tags | card, segmented control, party tag | columns stack under 900px | close reference |
| R2 | Sticky action bar | N selected text, Clear, Submit as verified, Send to Ryder | selection bar on sidebar colour | full width; wraps on mobile | close reference |
| R3 | Date range bar | This Month, This Quarter, Last 6 Months, This Year, All Time, custom from and to | segmented control, date inputs | scrolls horizontally on mobile | close reference |
| R4 | RZR Customer Side | five KPI tiles with RZR tags | KPI tile, grid g5 | 5 to 3 to 2 to 1 columns | close reference |
| R5 | Ryder Debtor Side | four KPI tiles with Ryder tags, overdue tiles in alert style | KPI tile alert variant | grid collapse | close reference |
| R6 | Financial Summary | three tiles including Total Profit with Lavisa tag | KPI tile | grid collapse | close reference |
| R7 | Charts and operational metrics | Volume bar chart and three metric cards | card, chart | chart full width on mobile | close reference |
| R8 | Needs Attention | overdue invoices with days late and OVERDUE label | card list | stacks | close reference |

## Field, Action, And State Contract

| Element ID | Type | Label / Text | Required Behavior / State | Source Trace | Parity Obligation |
|---|---|---|---|---|---|
| E1 | checkbox | to-do item select | selects only (client state); submit is a separate action | REQ-019 | close reference |
| E2 | button | Submit N as verified | calls toggle-audit-todo for every selected item; failures stay selected | REQ-019, FLOW-009 | close reference |
| E3 | button | Send N to Ryder | shown for Ryder no-confirmation items; queues Ryder email | REQ-019 | close reference |
| E4 | segment | date preset | one range drives every metric; persisted | REQ-018 | close reference |
| E5 | tile | KPI tile | click opens Master filtered | REQ-018 | close reference |
| E6 | state | loading and empty | quiet refresh keeps values; empty columns show a short empty line | REQ-003 | documented, not rendered |

## Data And Example Content Contract

| Data Element | Representative Value Rule | Source / Constraint | Notes |
|---|---|---|---|
| Amounts | US dollar values with cents, tabular numerals | synthetic but realistic | party tag on every figure |
| Advance numbers | ADV-0006 to ADV-0012 format | trigger-assigned in production | read-only |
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
| DEV-002-1 | Volume chart drawn as static bars | no chart library in a static mock | frontend-ui-designer | implementation keeps Recharts |
