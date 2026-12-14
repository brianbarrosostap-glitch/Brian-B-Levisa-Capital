# Screen UI Contract

Sidecar contract for `stages/design/ui-design/screen-mocks/SM-008-alerts-connections.html`. It inherits `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html`; the running React code is the source of truth where they differ.

## Contract Identity

- Mock ID: `SM-008`
- Mock HTML path: `stages/design/ui-design/screen-mocks/SM-008-alerts-connections.html`
- Contract path: `stages/design/ui-design/screen-mocks/SM-008-alerts-connections.ui-contract.md`
- Feature / screen / state: F09 Alerts, connections, notifications / Alerts feed and Connections health (two frames)
- Route / workspace intent: admin page keys `alerts` and `connections`
- Primary role / persona: ACT-ADMIN
- Authority: `close reference`
- Parity readiness: `generated`
- Last updated: `2026-12-14T15:25:00+05:30`

## Source Trace

| Source Type | Source Reference | Used For |
|---|---|---|
| Requirements | `stages/plan/requirements/requirements.md` REQ-027, REQ-028, REQ-029 | fields, actions, rules |
| Flow | `stages/design/flow/flow.md` FLOW-010 | states and transitions |
| Feature End To End | `stages/design/solution/feature-end-to-end-architecture.md` F09 section | feature scope and data |
| Design System | `stages/design/ui-design/DESIGN.md` | tokens, components, layout primitives |
| Global Shell | `stages/design/ui-design/global-shell.html` | app chrome and content canvas |
| Security / QA / Architecture | as-built code `src/pages/admin/Alerts.jsx`, `src/pages/admin/Connections.jsx`, `src/lib/alerts.js`, `src/components/NotificationBell.jsx`; `stages/design/architecture-hld/high-level-design.md` | labels, columns, behaviour |

## Design System Dependencies

| Dependency Type | Approved Name / Token / Pattern | Required Usage | Implementation Mapping |
|---|---|---|---|
| Color token | `--lc-primary`, `--lc-sidebar`, `--lc-border`, `--lc-text*`, red, amber, info pairs | all colour via tokens | `C` in `src/tokens.js` |
| Typography token | page-title, table-heading, body, label-caps, code-id roles | identifiers in mono, money in tabular numerals | Inter plus `FONT_MONO` |
| Spacing / density token | page padding 24px 28px, card 20px, cell 12px | dense operations layout | inline styles in `ui.jsx` |
| Radius / elevation token | `R.md` controls, `R.lg` cards, 16px modal; shadow, shadowMd | cards and modals | `R`, `shadow` |
| Layout primitive | card, toolbar, table-wrap, grid, selection bar | standard list order from DESIGN.md | `Card`, `Grid` |
| Component pattern | KPI tiles, grid g4; chips, segmented control; card list, status pill; card, primary button | reuse, do not restyle | `ui.jsx` components |
| Status language | ADMIN_STATUS_LABEL, ADMIN_JOB_STATUS, TONE | exact labels | `src/tokens.js`, `src/lib/documentJobs.js` |
| Responsive rule | 760px drawer, 900 and 560px grid collapse, table scroll | as in global-shell.html | `useIsMobile()`, `Grid`, `DataList` |

## Shell Contract

| Shell Region | Requirement | Source | Implementation Notes |
|---|---|---|---|
| Header | 56px topbar with title and subtitle, Install app, notification bell | global shell | `Topbar` in ui.jsx |
| Navigation | Admin grouped nav from global-shell.html: Dashboard, Alerts; Invoices (Master, Upload Review, Past Invoices, Deleted Invoices); Payments (Cheques); System (Automation, Connections, Audit Logs); Help (How It Works); active item: Alerts, then Connections | global shell | `AdminApp.jsx NAV_GROUPS` |
| Content canvas | page-local cards only inside `.page` | global shell | `PageContent` |
| Page title / context | title for Alerts, then Connections | global shell / mock | TITLES map |
| Page actions | primary action right-aligned in the toolbar | global shell / mock | `.toolbar .push` |
| App-level chrome exclusions | no footer, no breadcrumbs, Sign Out only in the sidebar footer | global shell | DESIGN.md Shared Shell Contract |

## Screen Region Contract

| Region ID | Region Name | Required Elements | Component Pattern | Responsive Behavior | Parity Obligation |
|---|---|---|---|---|---|
| R1 | Alert summary | Open alerts, Errors, Last 24 hours, Connections tiles | KPI tiles, grid g4 | 4 to 2 to 1 | close reference |
| R2 | Alert filters | source chips All, Connections, Scheduled jobs, Emails, Uploads, Mailbox, Needs attention; severity All, Errors, Warnings; Refresh | chips, segmented control | wraps | close reference |
| R3 | Alert items | icon, title, time, source tag, What to do, Technical details, Open link | card list, status pill | stacks | close reference |
| R4 | Connections summary | All connections working or N need attention; Check now | card, primary button | wraps | close reference |
| R5 | Connection cards | SMTP, Gemini, Composio Gmail, Drive, Sheets, Docufree downloader, converter, timers; Connected, Needs attention, Broken, Not checked yet; If this breaks, How to fix | card grid, status pill | 2 to 1 columns | close reference |

## Field, Action, And State Contract

| Element ID | Type | Label / Text | Required Behavior / State | Source Trace | Parity Obligation |
|---|---|---|---|---|---|
| E1 | button | Check now | invokes check-connections (read-only checks) | REQ-028 | close reference |
| E2 | filter | source and severity | client-side feed filter | REQ-027 | close reference |
| E3 | badge | Alerts nav badge | countRecentAlerts, polled every 2 minutes | REQ-027, NFR-006 | close reference |
| E4 | popover | notification bell | role-targeted, Mark all read (rendered in global-shell.html) | REQ-029 | close reference |

## Data And Example Content Contract

| Data Element | Representative Value Rule | Source / Constraint | Notes |
|---|---|---|---|
| Technical details | short error text such as an SMTP timeout | never secrets or keys | collapsible |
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
| DEV-008-1 | Two shell frames in one file | one backbone mock covers two routes | frontend-ui-designer | second frame uses a section region, not a second main |
