# Screen UI Contract

Sidecar contract for `stages/design/ui-design/screen-mocks/SM-006-upload-review.html`. It inherits `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html`; the running React code is the source of truth where they differ.

## Contract Identity

- Mock ID: `SM-006`
- Mock HTML path: `stages/design/ui-design/screen-mocks/SM-006-upload-review.html`
- Contract path: `stages/design/ui-design/screen-mocks/SM-006-upload-review.ui-contract.md`
- Feature / screen / state: F07 Upload Review / Needs review queue with invoice and cheque cards
- Route / workspace intent: admin page key `review`
- Primary role / persona: ACT-ADMIN
- Authority: `close reference`
- Parity readiness: `generated`
- Last updated: `2026-12-14T15:25:00+05:30`

## Source Trace

| Source Type | Source Reference | Used For |
|---|---|---|
| Requirements | `stages/plan/requirements/requirements.md` REQ-022 | fields, actions, rules |
| Flow | `stages/design/flow/flow.md` FLOW-007 | states and transitions |
| Feature End To End | `stages/design/solution/feature-end-to-end-architecture.md` F07 section | feature scope and data |
| Design System | `stages/design/ui-design/DESIGN.md` | tokens, components, layout primitives |
| Global Shell | `stages/design/ui-design/global-shell.html` | app chrome and content canvas |
| Security / QA / Architecture | as-built code `src/pages/admin/UploadReview.jsx`, `src/lib/documentJobs.js`, `supabase/functions/_shared/extract.ts`; `stages/design/architecture-hld/high-level-design.md` | labels, columns, behaviour |

## Design System Dependencies

| Dependency Type | Approved Name / Token / Pattern | Required Usage | Implementation Mapping |
|---|---|---|---|
| Color token | `--lc-primary`, `--lc-sidebar`, `--lc-border`, `--lc-text*`, red, amber, info pairs | all colour via tokens | `C` in `src/tokens.js` |
| Typography token | page-title, table-heading, body, label-caps, code-id roles | identifiers in mono, money in tabular numerals | Inter plus `FONT_MONO` |
| Spacing / density token | page padding 24px 28px, card 20px, cell 12px | dense operations layout | inline styles in `ui.jsx` |
| Radius / elevation token | `R.md` controls, `R.lg` cards, 16px modal; shadow, shadowMd | cards and modals | `R`, `shadow` |
| Layout primitive | card, toolbar, table-wrap, grid, selection bar | standard list order from DESIGN.md | `Card`, `Grid` |
| Component pattern | tabs, chips, search; card, notice-warn, form fields; card, table, form fields; primary, secondary, danger buttons | reuse, do not restyle | `ui.jsx` components |
| Status language | ADMIN_STATUS_LABEL, ADMIN_JOB_STATUS, TONE | exact labels | `src/tokens.js`, `src/lib/documentJobs.js` |
| Responsive rule | 760px drawer, 900 and 560px grid collapse, table scroll | as in global-shell.html | `useIsMobile()`, `Grid`, `DataList` |

## Shell Contract

| Shell Region | Requirement | Source | Implementation Notes |
|---|---|---|---|
| Header | 56px topbar with title and subtitle, Install app, notification bell | global shell | `Topbar` in ui.jsx |
| Navigation | Admin grouped nav from global-shell.html: Dashboard, Alerts; Invoices (Master, Upload Review, Past Invoices, Deleted Invoices); Payments (Cheques); System (Automation, Connections, Audit Logs); Help (How It Works); active item: Upload Review | global shell | `AdminApp.jsx NAV_GROUPS` |
| Content canvas | page-local cards only inside `.page` | global shell | `PageContent` |
| Page title / context | title for Upload Review | global shell / mock | TITLES map |
| Page actions | primary action right-aligned in the toolbar | global shell / mock | `.toolbar .push` |
| App-level chrome exclusions | no footer, no breadcrumbs, Sign Out only in the sidebar footer | global shell | DESIGN.md Shared Shell Contract |

## Screen Region Contract

| Region ID | Region Name | Required Elements | Component Pattern | Responsive Behavior | Parity Obligation |
|---|---|---|---|---|---|
| R1 | Tabs and filters | Needs review and All uploads; Kind and Status filters; search | tabs, chips, search | wraps | close reference |
| R2 | Invoice review card | file name with View file, meta, status pill, amber status reason, checks passed and failed list, fields Invoice #, PO #, Unit #, Invoice date, Invoice amount | card, notice-warn, form fields | fields 2 to 1 columns | close reference |
| R3 | Cheque review card | Cheque #, Cheque date, Cheque amount, lines table Invoice #, Invoice amt, Deduction, Amount paid, Add line | card, table, form fields | table scrolls | close reference |
| R4 | Card actions | Approve and save, Retry reading, Reject | primary, secondary, danger buttons | wrap | close reference |

## Field, Action, And State Contract

| Element ID | Type | Label / Text | Required Behavior / State | Source Trace | Parity Obligation |
|---|---|---|---|---|---|
| E1 | button | Approve and save | calls review-document with edited fields | REQ-022, FLOW-007 | close reference |
| E2 | button | Retry reading | re-runs extraction | REQ-022 | close reference |
| E3 | button | Reject | asks Confirm reject first (documented) | REQ-022 | documented, not rendered |
| E4 | list | check results | names from extract.ts such as Line items add up | REQ-005 | close reference |

## Data And Example Content Contract

| Data Element | Representative Value Rule | Source / Constraint | Notes |
|---|---|---|---|
| Status reason | plain sentence from the check that failed | documentJobs status_reason | amber banner |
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
| DEV-006-1 | All uploads tab not rendered | same table primitives | frontend-ui-designer | none |
