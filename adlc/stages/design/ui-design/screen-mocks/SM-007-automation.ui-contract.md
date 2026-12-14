# Screen UI Contract

Sidecar contract for `stages/design/ui-design/screen-mocks/SM-007-automation.html`. It inherits `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html`; the running React code is the source of truth where they differ.

## Contract Identity

- Mock ID: `SM-007`
- Mock HTML path: `stages/design/ui-design/screen-mocks/SM-007-automation.html`
- Contract path: `stages/design/ui-design/screen-mocks/SM-007-automation.ui-contract.md`
- Feature / screen / state: F08 Email and scheduling automation / Automation screen default
- Route / workspace intent: admin page key `automation`
- Primary role / persona: ACT-ADMIN
- Authority: `close reference`
- Parity readiness: `generated`
- Last updated: `2026-12-14T15:25:00+05:30`

## Source Trace

| Source Type | Source Reference | Used For |
|---|---|---|
| Requirements | `stages/plan/requirements/requirements.md` REQ-023, REQ-024, REQ-025, REQ-026 | fields, actions, rules |
| Flow | `stages/design/flow/flow.md` FLOW-004, FLOW-005 | states and transitions |
| Feature End To End | `stages/design/solution/feature-end-to-end-architecture.md` F08 section | feature scope and data |
| Design System | `stages/design/ui-design/DESIGN.md` | tokens, components, layout primitives |
| Global Shell | `stages/design/ui-design/global-shell.html` | app chrome and content canvas |
| Security / QA / Architecture | as-built code `src/pages/admin/Automation.jsx`; `stages/design/architecture-hld/high-level-design.md` | labels, columns, behaviour |

## Design System Dependencies

| Dependency Type | Approved Name / Token / Pattern | Required Usage | Implementation Mapping |
|---|---|---|---|
| Color token | `--lc-primary`, `--lc-sidebar`, `--lc-border`, `--lc-text*`, red, amber, info pairs | all colour via tokens | `C` in `src/tokens.js` |
| Typography token | page-title, table-heading, body, label-caps, code-id roles | identifiers in mono, money in tabular numerals | Inter plus `FONT_MONO` |
| Spacing / density token | page padding 24px 28px, card 20px, cell 12px | dense operations layout | inline styles in `ui.jsx` |
| Radius / elevation token | `R.md` controls, `R.lg` cards, 16px modal; shadow, shadowMd | cards and modals | `R`, `shadow` |
| Layout primitive | card, toolbar, table-wrap, grid, selection bar | standard list order from DESIGN.md | `Card`, `Grid` |
| Component pattern | card, form fields; card, table-wrap, status pill; table-wrap; details disclosure, segmented control | reuse, do not restyle | `ui.jsx` components |
| Status language | ADMIN_STATUS_LABEL, ADMIN_JOB_STATUS, TONE | exact labels | `src/tokens.js`, `src/lib/documentJobs.js` |
| Responsive rule | 760px drawer, 900 and 560px grid collapse, table scroll | as in global-shell.html | `useIsMobile()`, `Grid`, `DataList` |

## Shell Contract

| Shell Region | Requirement | Source | Implementation Notes |
|---|---|---|---|
| Header | 56px topbar with title and subtitle, Install app, notification bell | global shell | `Topbar` in ui.jsx |
| Navigation | Admin grouped nav from global-shell.html: Dashboard, Alerts; Invoices (Master, Upload Review, Past Invoices, Deleted Invoices); Payments (Cheques); System (Automation, Connections, Audit Logs); Help (How It Works); active item: Automation | global shell | `AdminApp.jsx NAV_GROUPS` |
| Content canvas | page-local cards only inside `.page` | global shell | `PageContent` |
| Page title / context | title for Automation | global shell / mock | TITLES map |
| Page actions | primary action right-aligned in the toolbar | global shell / mock | `.toolbar .push` |
| App-level chrome exclusions | no footer, no breadcrumbs, Sign Out only in the sidebar footer | global shell | DESIGN.md Shared Shell Contract |

## Screen Region Contract

| Region ID | Region Name | Required Elements | Component Pattern | Responsive Behavior | Parity Obligation |
|---|---|---|---|---|---|
| R1 | Settings | RZR email, RZR reply senders, Admin alert email, Ryder AP email, Ryder confirmation senders, Auto-paid after (hours), Send to Ryder after (days), Resubmit every (hours), Save settings | card, form fields | 2 to 1 columns | close reference |
| R2 | Emails | Send queued now, test email, table Created, Kind, To, Subject, Status, Attempts, Sent, Last Error | card, table-wrap, status pill | scroll | close reference |
| R3 | Scheduled job runs | Job, Mode, Status, Started, Duration, Summary | table-wrap | scroll | close reference |
| R4 | Mailbox | Processed, Kind, From, Subject, Result, Invoices | table-wrap | scroll | close reference |
| R5 | Advanced switches | collapsed disclosure; Off, Dry run (log only), Live per job | details disclosure, segmented control | stacks | close reference |

## Field, Action, And State Contract

| Element ID | Type | Label / Text | Required Behavior / State | Source Trace | Parity Obligation |
|---|---|---|---|---|---|
| E1 | button | Save settings | writes app_settings through an edge function | REQ-026 | close reference |
| E2 | button | Send queued now | invokes send-emails | REQ-023 | close reference |
| E3 | status | email status | queued, sent, failed with tone | REQ-023 | close reference |
| E4 | switch | job mode | off, dry_run, live | REQ-026 | documented, not rendered |

## Data And Example Content Contract

| Data Element | Representative Value Rule | Source / Constraint | Notes |
|---|---|---|---|
| Addresses | payments@rzrinc.com, ap-invoices@ryder.com, workflow@docufree.com style | no credentials, no App Password | test recipients never shown |
| Timings | 12 hours, 7 days, 48 hours | app_settings | editable |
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
| DEV-007-1 | Switches collapsed | matches as-built default | frontend-ui-designer | none |
