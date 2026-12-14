# Screen UI Contract

Sidecar contract for `stages/design/ui-design/screen-mocks/SM-001-login.html`. It inherits `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html`; the running React code is the source of truth where they differ.

## Contract Identity

- Mock ID: `SM-001`
- Mock HTML path: `stages/design/ui-design/screen-mocks/SM-001-login.html`
- Contract path: `stages/design/ui-design/screen-mocks/SM-001-login.ui-contract.md`
- Feature / screen / state: F01 Sign-in and role routing / Sign-in / default plus two error states
- Route / workspace intent: public login page shown when no Supabase session exists
- Primary role / persona: ACT-ADMIN and ACT-CUSTOMER (unauthenticated)
- Authority: `close reference`
- Parity readiness: `generated`
- Last updated: `2026-12-14T15:25:00+05:30`

## Source Trace

| Source Type | Source Reference | Used For |
|---|---|---|
| Requirements | `stages/plan/requirements/requirements.md` REQ-001, REQ-002 | fields, actions, rules |
| Flow | `stages/design/flow/flow.md` FLOW-001 | states and transitions |
| Feature End To End | `stages/design/solution/feature-end-to-end-architecture.md` F01 section | feature scope and data |
| Design System | `stages/design/ui-design/DESIGN.md` | tokens, components, layout primitives |
| Global Shell | `stages/design/ui-design/global-shell.html` | app chrome and content canvas |
| Security / QA / Architecture | as-built code `src/pages/Login.jsx`, `src/App.jsx`; `stages/design/architecture-hld/high-level-design.md` | labels, columns, behaviour |

## Design System Dependencies

| Dependency Type | Approved Name / Token / Pattern | Required Usage | Implementation Mapping |
|---|---|---|---|
| Color token | `--lc-primary`, `--lc-sidebar`, `--lc-border`, `--lc-text*`, red, amber, info pairs | all colour via tokens | `C` in `src/tokens.js` |
| Typography token | page-title, table-heading, body, label-caps, code-id roles | identifiers in mono, money in tabular numerals | Inter plus `FONT_MONO` |
| Spacing / density token | page padding 24px 28px, card 20px, cell 12px | dense operations layout | inline styles in `ui.jsx` |
| Radius / elevation token | `R.md` controls, `R.lg` cards, 16px modal; shadow, shadowMd | cards and modals | `R`, `shadow` |
| Layout primitive | centred card layout | standard list order from DESIGN.md | `Card`, `Grid` |
| Component pattern | page background; brand lockup; card, form fields, primary button; notice-danger | reuse, do not restyle | `ui.jsx` components |
| Status language | ADMIN_STATUS_LABEL, ADMIN_JOB_STATUS, TONE | exact labels | `src/tokens.js`, `src/lib/documentJobs.js` |
| Responsive rule | 760px drawer, 900 and 560px grid collapse, table scroll | as in global-shell.html | `useIsMobile()`, `Grid`, `DataList` |

## Shell Contract

| Shell Region | Requirement | Source | Implementation Notes |
|---|---|---|---|
| Header | not rendered; login is shell-exempt | global shell | Shell mounts only after a session exists |
| Navigation | not rendered | global shell | none |
| Content canvas | full-page centred layout instead of the canvas | global shell | uses the same tokens and focus ring |
| Page title / context | Welcome back card heading | mock | none |
| Page actions | Sign In only | mock | none |
| App-level chrome exclusions | no sidebar, topbar, bell or toasts | global shell | approved shell exemption in DESIGN.md |

## Screen Region Contract

| Region ID | Region Name | Required Elements | Component Pattern | Responsive Behavior | Parity Obligation |
|---|---|---|---|---|---|
| R1 | Background | Brand gradient using primary and sidebar tokens | page background | fills viewport at all widths | close reference |
| R2 | Brand lockup | Layers tile, Levisa Capital, Invoice Factoring Portal | brand lockup | centred, stays above card | close reference |
| R3 | Sign-in card | Welcome back heading, sub text, Email Address, Password with show toggle, Sign In button | card, form fields, primary button | card max width 400px, full width on mobile | close reference |
| R4 | Error state row | Card with wrong-password banner; card with email-not-verified banner | notice-danger | cards stack under 760px | close reference |
| R5 | Access line | Need access? Contact brian@levisacapital.com | metadata text | wraps | close reference |

## Field, Action, And State Contract

| Element ID | Type | Label / Text | Required Behavior / State | Source Trace | Parity Obligation |
|---|---|---|---|---|---|
| E1 | input email | Email Address | required; 16px text on mobile | REQ-001 | close reference |
| E2 | input password | Password | required; eye button toggles visibility | REQ-001 | close reference |
| E3 | button | Sign In | calls signInWithPassword; shows Signing in and disables while pending | REQ-001, FLOW-001 | close reference |
| E4 | banner | Incorrect email or password. Please try again. | shown on invalid credentials | FLOW-001 alternate path | close reference |
| E5 | banner | Email not verified message | shown when Supabase reports an unconfirmed email | FLOW-001 alternate path | close reference |
| E6 | routing | Role routing after sign-in | profiles.role admin opens the admin portal, customer opens the customer portal (no visible element) | REQ-002 | documented, not rendered |

## Data And Example Content Contract

| Data Element | Representative Value Rule | Source / Constraint | Notes |
|---|---|---|---|
| Email | a realistic company address such as brian@levisacapital.com | never a real password or key | password field shows masked dots |
| Secrets | never shown | no keys, passwords or tokens in mocks | project refs and public URLs only |

## Accessibility And Responsive Contract

| Area | Requirement | Evidence Expected |
|---|---|---|
| Landmarks / structure | single main landmark with the sign-in form | DOM review of the live screen |
| Labels / names | visible labels on inputs; aria-label on icon-only buttons | accessibility scan |
| Keyboard focus | every control reachable; 2px focus outline in primMd | keyboard walk-through |
| Contrast / non-color cues | statuses carry text, alerts carry icon plus label | visual review |
| Desktop | layout as rendered at 1440px | screenshot comparison |
| Tablet | grids collapse to 2 columns under 900px | screenshot at 820px |
| Mobile | card full width, inputs 16px | screenshot at 390px |

## Approved Deviations

| Deviation ID | Deviation | Rationale | Approver / Source | Downstream Impact |
|---|---|---|---|---|
| DEV-001-1 | Two error cards rendered beside the default card | show all material states in one static file | frontend-ui-designer (this run) | none; live page shows one card at a time |
