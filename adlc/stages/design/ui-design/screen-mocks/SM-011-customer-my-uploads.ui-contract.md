# Screen UI Contract

Sidecar contract for `stages/design/ui-design/screen-mocks/SM-011-customer-my-uploads.html`. It inherits `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html`; the running React code is the source of truth where they differ.

## Contract Identity

- Mock ID: `SM-011`
- Mock HTML path: `stages/design/ui-design/screen-mocks/SM-011-customer-my-uploads.html`
- Contract path: `stages/design/ui-design/screen-mocks/SM-011-customer-my-uploads.ui-contract.md`
- Feature / screen / state: F02 Invoice upload and extraction / My Uploads with processing row and upload window
- Route / workspace intent: customer page key `uploads`
- Primary role / persona: ACT-CUSTOMER
- Authority: `close reference`
- Parity readiness: `generated`
- Last updated: `2026-12-14T15:25:00+05:30`

## Source Trace

| Source Type | Source Reference | Used For |
|---|---|---|
| Requirements | `stages/plan/requirements/requirements.md` REQ-004, REQ-005, REQ-006, REQ-007 | fields, actions, rules |
| Flow | `stages/design/flow/flow.md` FLOW-002 | states and transitions |
| Feature End To End | `stages/design/solution/feature-end-to-end-architecture.md` F02 section | feature scope and data |
| Design System | `stages/design/ui-design/DESIGN.md` | tokens, components, layout primitives |
| Global Shell | `stages/design/ui-design/global-shell.html` | app chrome and content canvas |
| Security / QA / Architecture | as-built code `src/pages/customer/MyUploads.jsx`, `src/components/UploadDocumentModal.jsx`, `src/lib/documentJobs.js`; `stages/design/architecture-hld/high-level-design.md` | labels, columns, behaviour |

## Design System Dependencies

| Dependency Type | Approved Name / Token / Pattern | Required Usage | Implementation Mapping |
|---|---|---|---|
| Color token | `--lc-primary`, `--lc-sidebar`, `--lc-border`, `--lc-text*`, red, amber, info pairs | all colour via tokens | `C` in `src/tokens.js` |
| Typography token | page-title, table-heading, body, label-caps, code-id roles | identifiers in mono, money in tabular numerals | Inter plus `FONT_MONO` |
| Spacing / density token | page padding 24px 28px, card 20px, cell 12px | dense operations layout | inline styles in `ui.jsx` |
| Radius / elevation token | `R.md` controls, `R.lg` cards, 16px modal; shadow, shadowMd | cards and modals | `R`, `shadow` |
| Layout primitive | card, toolbar, table-wrap, grid, selection bar | standard list order from DESIGN.md | `Card`, `Grid` |
| Component pattern | notice-info; table-wrap, status pill, file link; modal frame, status pill | reuse, do not restyle | `ui.jsx` components |
| Status language | CUSTOMER_STATUS_LABEL and customerJobStatus only | exact labels | `src/tokens.js`, `src/lib/documentJobs.js` |
| Responsive rule | 760px drawer, 900 and 560px grid collapse, table scroll | as in global-shell.html | `useIsMobile()`, `Grid`, `DataList` |

## Shell Contract

| Shell Region | Requirement | Source | Implementation Notes |
|---|---|---|---|
| Header | 56px topbar with title and subtitle, Install app, notification bell with role customer and the initials chip | global shell | `Topbar` in ui.jsx |
| Navigation | Customer flat nav: Invoices to Advance, Advanced Invoices, My Uploads; active item: My Uploads | global shell | `CustomerApp.jsx` |
| Content canvas | page-local cards only inside `.page` | global shell | `PageContent` |
| Page title / context | title for My Uploads | global shell / mock | TITLES map |
| Page actions | primary action right-aligned in the toolbar | global shell / mock | `.toolbar .push` |
| App-level chrome exclusions | no footer, no breadcrumbs, Sign Out only in the sidebar footer | global shell | DESIGN.md Shared Shell Contract |

## Screen Region Contract

| Region ID | Region Name | Required Elements | Component Pattern | Responsive Behavior | Parity Obligation |
|---|---|---|---|---|---|
| R1 | Refresh banner | Some files are still being read and the list refreshes automatically | notice-info | wraps | close reference |
| R2 | Uploads table | File with View or Open link and View existing invoice, Uploaded, Invoice #, Amount, Status with note | table-wrap, status pill, file link | scroll | close reference |
| R3 | Upload window | Upload invoices title, dropzone, Or paste a Google Sheets link, per-file rows and results, Upload more, Done | modal frame, status pill | top aligned on mobile | close reference |

## Field, Action, And State Contract

| Element ID | Type | Label / Text | Required Behavior / State | Source Trace | Parity Obligation |
|---|---|---|---|---|---|
| E1 | status | Processing, Added, Deleted, Already uploaded, Under review, Not accepted | customerJobStatus friendly labels with notes | REQ-005, REQ-006 | close reference |
| E2 | link | View existing invoice | for duplicates; opens inside the window | REQ-007 | close reference |
| E3 | input | Google Sheets link | accepts a Sheet URL | REQ-004 | close reference |
| E4 | state | not linked and empty | not-linked company message; No uploads yet text (documented) | REQ-004 | documented, not rendered |

## Data And Example Content Contract

| Data Element | Representative Value Rule | Source / Constraint | Notes |
|---|---|---|---|
| File names | realistic PDF and Sheet names | no customer secrets | mono not used |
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
| DEV-011-1 | Upload window shown open over the list | show the intake state | frontend-ui-designer | none |
