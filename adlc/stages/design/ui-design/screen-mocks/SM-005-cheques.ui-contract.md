# Screen UI Contract

Sidecar contract for `stages/design/ui-design/screen-mocks/SM-005-cheques.html`. It inherits `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html`; the running React code is the source of truth where they differ.

## Contract Identity

- Mock ID: `SM-005`
- Mock HTML path: `stages/design/ui-design/screen-mocks/SM-005-cheques.html`
- Contract path: `stages/design/ui-design/screen-mocks/SM-005-cheques.ui-contract.md`
- Feature / screen / state: F06 Cheque intake and matching / Cheques list plus upload window in progress
- Route / workspace intent: admin page key `cheques`
- Primary role / persona: ACT-ADMIN
- Authority: `close reference`
- Parity readiness: `generated`
- Last updated: `2026-12-14T15:25:00+05:30`

## Source Trace

| Source Type | Source Reference | Used For |
|---|---|---|
| Requirements | `stages/plan/requirements/requirements.md` REQ-020, REQ-021 | fields, actions, rules |
| Flow | `stages/design/flow/flow.md` FLOW-006 | states and transitions |
| Feature End To End | `stages/design/solution/feature-end-to-end-architecture.md` F06 section | feature scope and data |
| Design System | `stages/design/ui-design/DESIGN.md` | tokens, components, layout primitives |
| Global Shell | `stages/design/ui-design/global-shell.html` | app chrome and content canvas |
| Security / QA / Architecture | as-built code `src/pages/admin/Checks.jsx`, `src/components/UploadDocumentModal.jsx`; `stages/design/architecture-hld/high-level-design.md` | labels, columns, behaviour |

## Design System Dependencies

| Dependency Type | Approved Name / Token / Pattern | Required Usage | Implementation Mapping |
|---|---|---|---|
| Color token | `--lc-primary`, `--lc-sidebar`, `--lc-border`, `--lc-text*`, red, amber, info pairs | all colour via tokens | `C` in `src/tokens.js` |
| Typography token | page-title, table-heading, body, label-caps, code-id roles | identifiers in mono, money in tabular numerals | Inter plus `FONT_MONO` |
| Spacing / density token | page padding 24px 28px, card 20px, cell 12px | dense operations layout | inline styles in `ui.jsx` |
| Radius / elevation token | `R.md` controls, `R.lg` cards, 16px modal; shadow, shadowMd | cards and modals | `R`, `shadow` |
| Layout primitive | card, toolbar, table-wrap, grid, selection bar | standard list order from DESIGN.md | `Card`, `Grid` |
| Component pattern | toolbar, search, primary button; table-wrap, status pill, file link; modal frame, status pill | reuse, do not restyle | `ui.jsx` components |
| Status language | ADMIN_STATUS_LABEL, ADMIN_JOB_STATUS, TONE | exact labels | `src/tokens.js`, `src/lib/documentJobs.js` |
| Responsive rule | 760px drawer, 900 and 560px grid collapse, table scroll | as in global-shell.html | `useIsMobile()`, `Grid`, `DataList` |

## Shell Contract

| Shell Region | Requirement | Source | Implementation Notes |
|---|---|---|---|
| Header | 56px topbar with title and subtitle, Install app, notification bell | global shell | `Topbar` in ui.jsx |
| Navigation | Admin grouped nav from global-shell.html: Dashboard, Alerts; Invoices (Master, Upload Review, Past Invoices, Deleted Invoices); Payments (Cheques); System (Automation, Connections, Audit Logs); Help (How It Works); active item: Cheques | global shell | `AdminApp.jsx NAV_GROUPS` |
| Content canvas | page-local cards only inside `.page` | global shell | `PageContent` |
| Page title / context | title for Cheques | global shell / mock | TITLES map |
| Page actions | primary action right-aligned in the toolbar | global shell / mock | `.toolbar .push` |
| App-level chrome exclusions | no footer, no breadcrumbs, Sign Out only in the sidebar footer | global shell | DESIGN.md Shared Shell Contract |

## Screen Region Contract

| Region ID | Region Name | Required Elements | Component Pattern | Responsive Behavior | Parity Obligation |
|---|---|---|---|---|---|
| R1 | Toolbar | search cheque, conf or invoice number; Upload cheques | toolbar, search, primary button | wraps | close reference |
| R2 | Cheque table | Received, Cheque #, Invoice #, Ryder Conf #, Amount, Status, File | table-wrap, status pill, file link | horizontal scroll | close reference |
| R3 | Upload window | Upload cheques title and subtitle, dropzone, file rows with Preview and remove, per-file states and results, Cancel and Upload N items | modal frame, status pill | top aligned on mobile | close reference |

## Field, Action, And State Contract

| Element ID | Type | Label / Text | Required Behavior / State | Source Trace | Parity Obligation |
|---|---|---|---|---|---|
| E1 | status | Matched, Unmatched, Unreadable | text plus colour | REQ-021 | close reference |
| E2 | state | Waiting, Uploading, Reading cheque, result pill | per-file progress | REQ-020, FLOW-006 | close reference |
| E3 | button | View file, View existing | open inside the window with Back to upload | REQ-020 | close reference |
| E4 | state | empty list | No cheques yet. Use Upload cheque to add one. | REQ-020 | documented, not rendered |

## Data And Example Content Contract

| Data Element | Representative Value Rule | Source / Constraint | Notes |
|---|---|---|---|
| Cheque numbers | 10-digit | as read from MICR | mono |
| Line warnings | lines total versus cheque amount | matchLinesToInvoices | warn tone |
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
| DEV-005-1 | Upload window shown open over the list | show the intake state | frontend-ui-designer | none |
