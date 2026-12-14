# Design System

Authoritative design-system contract for the Levisa Capital invoice factoring portal (admin portal for Levisa Capital, customer portal for RZR Inc). This is a brownfield as-built baseline: every token, region, primitive and pattern below is reconstructed from the running React code, and `global-shell.html` in this folder is the canonical shell contract.

- Status: `approved-as-built baseline` (EAC-02.04, run `2026-12-14T14-40-00+05-30`)
- Owner: `frontend-ui-designer`
- Global shell parity artifact: `stages/design/ui-design/global-shell.html`

## Source Context

- Scope target: `Levisa Capital invoice factoring portal — admin portal (Levisa) and customer portal (RZR Inc); Ryder is email-only and has no UI`
- Design scenario: `scenario-2-approved-imported-design` (brownfield equivalent: the approved design is the as-built UI on git main, imported from source code rather than from an external design tool)
- Source artifacts:
  - `stages/plan/requirements/requirements.md` (REQ-001..REQ-033, NFR-001..NFR-008; IDs fixed by `docs/levisa-adlc-run-backbone.md`)
  - `stages/design/flow/flow.md` (FLOW-001..FLOW-011)
  - `stages/design/architecture-hld/high-level-design.md` (HLD — stack decision "frontend-react: selected", inline styles plus tokens, PWA)
  - `stages/design/solution/feature-end-to-end-architecture.md` (F01..F13 feature map citing SM-001..SM-011)
  - `docs/levisa-adlc-run-backbone.md` (binding IDs, actors, features F01..F13, mock table SM-001..SM-011)
  - As-built UI code (repository root, one level above `adlc/`): `src/tokens.js`, `src/index.css`, `src/components/ui.jsx`, `src/components/NotificationBell.jsx`, `src/components/StatusPill.jsx`, `src/components/FileLink.jsx`, `src/components/UploadDocumentModal.jsx`, `src/components/InstallPWA.jsx`, `src/pages/admin/AdminApp.jsx`, `src/pages/customer/CustomerApp.jsx`, `src/pages/Login.jsx`, `src/lib/documentJobs.js`, `src/lib/masterFilters.js`
- Intake source paths:
  - `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` (Design System section, Shared UI Components list, UI conventions added 2026-06-18 and 2026-11-24)
  - `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt` (plain-language admin screen vocabulary)
  - `stages/00-project-intake/sources/uploads/documents/levisa-README-2026-12-14.md`
- Last updated: `2026-12-14T14:55:00+05:30`
- Maintained by: `agents/frontend-ui-designer.md`

Upstream-trace summary: the shell, navigation and status language implement REQ-001..REQ-003 (FLOW-001 sign-in and role routing), REQ-011 (Ryder-free customer portal), REQ-027 and REQ-029 (alerts badge, role-targeted notification bell), NFR-002 (responsive drawer under 760px), NFR-003 (design tokens only, no Tailwind) and NFR-006 (polling budgets surfaced as badges). Architecture HLD alignment: single React SPA, two role portals sharing one `Shell` implementation, Supabase Auth session decides the portal.

## Design Principles

- **One shell, two audiences.** Admin and customer portals render the same `Shell` (sidebar, topbar, content canvas). Only the navigation set, the user card text and the topbar avatar chip differ. No route builds its own chrome.
- **Tokens, not hex.** Every colour comes from `src/tokens.js` (`C`, `STATUS_COLOURS`, `PARTY_STYLE`, `TONE`, `R`, shadows). Inline styles plus the small `lc-*` interaction classes in `src/index.css`; no Tailwind colour or spacing classes (NFR-003).
- **Plain language over internal state.** Admin badges show friendly labels from `ADMIN_STATUS_LABEL` (for example "Advance Paid to RZR"); customers only see `CUSTOMER_STATUS_LABEL` words ("Submitted", "Pending Your Confirmation", "Advance Approved", "Paid", "Cancelled"). The database enum is never renamed.
- **Party is always explicit.** Every money figure on the dashboard and audit to-dos carries a party tag: RZR (customer we advance to), Ryder (debtor who pays), Lavisa (our earnings).
- **Customer portal is Ryder-free.** No Ryder columns, confirmation numbers, cheque data or internal statuses ever render for the customer role (REQ-011).
- **Dense, scannable operations UI.** 14 to 14.5px body, tabular numerals, monospace identifiers (invoice #, PO #, cheque #, ADV #), sticky action bars for multi-select work.
- **Nothing reloads under the user.** Session refresh never unmounts the portal; background refresh happens only after 2+ minutes away and keeps rows visible; tabs and filters persist in localStorage (REQ-003).
- **Status is never colour-only.** Badges carry text, alerts carry an icon plus a label, KPI alert tiles carry a red border plus red text plus a sub-caption.

## Token Families

### Color

| Token | Value | Usage |
|---|---|---|
| `C.primary` / `--lc-primary` | `#007953` | Brand green: primary buttons, active tab, accent values (advance amounts), links, focus ring base |
| `C.primDk` / `--lc-prim-dk` | `#005741` | Primary hover, breakdown label text |
| `C.primLt` / `--lc-prim-lt` | `#eaf4ef` | Subtle button, selected tab fill, success tone background, avatar fill |
| `C.primMd` / `--lc-prim-md` | `#00a870` | Active nav bar and icon, focus-visible outline (2px) |
| `C.sidebar` / `--lc-sidebar` | `#072418` | Sidebar background, sticky dark action bar (audit to-do submit) |
| `C.bg` / `--lc-bg` | `#f2f5f8` | Page background, muted tone background |
| `C.card` / `--lc-card` | `#ffffff` | Cards, topbar, modals, table rows |
| `C.border` / `--lc-border` | `#dde4ec` | Card, input and table borders |
| `C.borderMd` / `--lc-border-md` | `#c4cdd8` | Stronger control borders, empty-value dash |
| `C.borderLt` / `--lc-border-lt` | `#e9eef3` | Row dividers, field borders |
| `C.text` / `--lc-text` | `#0d1b14` | Body text |
| `C.textB` / `--lc-text-b` | `#162414` | Titles and emphasised values |
| `C.textSm` / `--lc-text-sm` | `#4a6070` | Secondary text, muted table cells |
| `C.textMut` / `--lc-text-mut` | `#8fa3b0` | Hints, empty states, timestamps |
| `C.textLbl` / `--lc-text-lbl` | `#6b7f8c` | Table headers, field and KPI labels |
| `C.red` / `C.redLt` | `#dc2626` / `#fee2e2` | Danger: delete actions, overdue tiles, failed tone, nav and bell count badges |
| `C.amber` / `C.amberLt` | `#b45309` / `#fef9c3` | Warning tone (needs review), status reason banners |
| `C.info` / `C.infoLt` | `#0369a1` / `#e0f2fe` | Info tone (processing), bulk-selection bar, busy pill |
| `C.link` / `C.linkBg` | `#1e40af` / `#eff6ff` | File links ("View", "View Invoice", "View cheque") |
| `C.panel` | `#f8fafc` | Table header fill, field background, modal footer, review well |
| `STATUS_COLOURS[status]` | bg and text pairs per status (for example Advance Paid `#d1fae5` on `#065f46`; Resubmitted `#ffedd5` on `#7c2d12`; Void `#fee2e2` on `#991b1b`) | Status badges, keyed by the raw enum value |
| `ROW_BG[status]` | Resubmitted and Acknowledged `#fffbeb`, Paid `#f8fffe`, Payment Requested `#fffdf5` | Master row tint |
| `PARTY_STYLE` | RZR `#eff6ff` on `#1e40af`; Ryder `#f5f3ff` on `#6d28d9`; Lavisa `#ecfdf5` on `#047857` | Party tags |
| `TONE` | success, warn, danger, info, muted (built from `C`) | `StatusPill` for uploads, emails, job runs, mailbox results |
| Signal: blocked / unauthorized | warn tone plus alert-triangle icon | "Your account is not linked to a company yet" and similar access states |
| Signal: stale | 0.55 opacity on the list plus `aria-busy` while a quiet refresh runs | Master, Alerts, Connections refresh |

### Typography

| Token | Font | Size | Weight | Line Height | Usage |
|---|---|---|---|---|---|
| `type.app-title` | Inter | 16px (sidebar) / 24px (login) | 700 / 800 | 1.15 | "Levisa Capital" brand lockup |
| `type.app-subtitle` | Inter | 10.5px uppercase, 0.12em tracking | 600 | 1.2 | "Invoice Factoring" under the brand |
| `type.page-title` | Inter | 17.5px | 700 | 1.2 | Topbar title; subtitle 14px `textMut` prefixed by an em dash |
| `type.modal-title` | Inter | 20px | 700 | 1.25 | Modal headers ("Invoice 2215-7055") |
| `type.section-heading` | Inter | 14px uppercase, 0.07em tracking | 700 | 1.3 | Dashboard section headers ("RZR — Customer Side"), "Audit To-Do" |
| `type.card-heading` | Inter | 15.5px to 16px | 700 | 1.3 | Card titles (Automation "Settings", "Needs Attention") |
| `type.table-heading` | Inter | 12.5px, title case | 600 | 40px row | `TH` cells, colour `textLbl`, `panel` fill |
| `type.body` | Inter | 14px (table cells) / 14.5px (controls) | 400 to 500 | 1.35 to 1.5 | Table cells, buttons, inputs, menu items |
| `type.label-caps` | Inter | 11px to 12px uppercase, 0.05em tracking | 600 to 700 | 1.2 | Field labels, KPI labels, sticky-bar labels |
| `type.metadata` | Inter | 12.5px to 13px | 400 to 600 | 1.4 | Hints, timestamps, row meta lines |
| `type.kpi-value` | Inter | 26.5px (tile) / clamp(23px, 1.6vw, 31px) (big) | 700 | 1.1 | Dashboard figures, tabular numerals |
| `type.code-id` | `FONT_MONO` (ui-monospace, SF Mono, Cascadia Mono, Consolas) | 13.5px in tables, 15px in fields | 600 to 700 | 1.3 | Invoice #, PO #, Unit #, cheque #, conf #, ADV-NNNN |
| `type.action-label` | Inter | 14.5px (default) / 12.5px (sm) | 600, -0.01em | 1 | Button labels |

### Spacing, Radius, And Elevation

- Spacing scale: 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28px. Page padding 24px 28px desktop, 14px 12px under 760px. Card padding 20px; toolbars 12 to 14px by 16px; table cell 12px; grid gaps 11 to 14px; section header margin 28px top, 12px bottom.
- Radius scale: `R.sm` 6px (small controls, file link badge), `R.md` 8px (buttons, inputs, chips), `R.lg` 12px (cards, KPI tiles), 9 to 10px (nav items, menus, popovers), 16px (modals), 9999px (badges, pills, counts).
- Elevation scale: `shadow` (cards, controls: 1 to 3px soft), `shadowHover` (hovered cards and tiles), `shadowMd` (raised panels), menu and popover shadow (10px 30px), modal shadow (24px 70px, scrim `rgba(7,36,24,0.46)`), toast shadow (8px 24px).
- Motion: 0.12 to 0.18s ease transitions on background, border and shadow only; spinner rotation 1s linear. `prefers-reduced-motion` disables transitions and spinner animation in the shell CSS.

## Layout System

- App shell: full-viewport flex row. Left sidebar 224px (`C.sidebar`), right main column with a 56px white topbar and a scrolling content canvas (`PageContent`). Implemented once in `Shell` / `Topbar` / `PageContent` (`src/components/ui.jsx`) and reproduced in `global-shell.html`.
- Navigation: vertical sidebar. Brand lockup at the top, `nav` with grouped `NavSection`s in the middle (admin) or a flat list (customer), user card plus Sign Out pinned at the bottom. Active item: green tint, hairline ring, 3px green left bar, green icon, `aria-current="page"`. Live count badges (red pill) for Upload Review and Alerts.
- Content regions: the canvas holds page-local cards only. Standard order inside a list page: toolbar card (search, filter chips, clear filters, primary action pushed right), optional summary bar, tabs row with counts, optional selection bar, table, pager. Modals and toasts overlay the canvas; they never add app chrome.
- Responsive behavior: desktop at 900px and above keeps the sidebar; 760 to 900px collapses multi-column grids to 2 columns and keeps the sidebar; under 760px the sidebar becomes a hamburger drawer (menu button inside the topbar, backdrop closes it), topbar subtitle and Install app button hide, page padding shrinks, modals align to the top, and inputs use 16px text to stop iOS zoom; under 560px (grids) and 640px (`DataList`) lists become stacked label/value cards. Tables always sit in an `overflow-x:auto` wrapper (NFR-002).

## Shared Experience Coverage

- Shell and layout structure: one `Shell` for both roles (REQ-002 routing picks `AdminApp` or `CustomerApp`); `Topbar` title plus subtitle; `PageContent` canvas; no footer region.
- Navigation model: admin `NAV_GROUPS` = Overview (unlabelled: Dashboard, Alerts) · Invoices (Master, Upload Review, Past Invoices, Deleted Invoices) · Payments (Cheques) · System (Automation, Connections, Audit Logs) · Help (How It Works). Customer: Invoices to Advance, Advanced Invoices, My Uploads (no groups). Active page persists in localStorage keys `admin.page` / `customer.page` (REQ-003).
- Responsive behavior: see Layout System; drawer under 760px is mandatory parity (NFR-002).
- Design-system expectations: all colours via tokens; shared components from `ui.jsx` (Shell, Topbar, PageContent, Card, Btn, Badge, Field, TH, TD, Modal, ModalBody, ModalFooter, Tabs, SearchBar, FilterChip, KebabMenu, TimelineStep, Pager, DataList, Grid, PartyTag, Spinner, BusyPill, ToastStack).
- Theming and token usage: single light theme; no dark mode; CSS variables in `global-shell.html` mirror `src/tokens.js` names one-to-one.
- Accessibility expectations: semantic landmarks (aside, nav labelled "Main", header, main), `aria-current` on the active nav item, `aria-label` on icon-only buttons (Notifications, Row actions, Close, Open menu), role="menu" and role="menuitem" on kebab menus, `aria-live` on toasts, role="alert" on blocking errors, visible 2px focus outline in `C.primMd`.
- Legacy interactions preserved: notification bell polling, kebab row menus, multi-select with sticky action bars, persisted filters, in-window file preview (no new tab for previews), Install app button for the PWA (NFR-005).
- Legacy interactions modernized: none in this baseline; the reconstruction is parity-only.
- Recommended upstream requirement or flow refinements: (1) REQ-012 already records the as-built archive-first customer delete (`delete-invoice`, restorable from Deleted Invoices) on Invoices to Advance and conflict INTAKE-GAP-003; the design follows that as-built behaviour and Advanced Invoices has no remove control. (2) The charter mentions an "Agree to 97%" button on Advanced Invoices; the as-built screen shows an "Action needed" email-confirmation note instead (RZR agrees by email reply, REQ-010, FLOW-004; the stale agree-advance entry is flow gap GAP-FLOW-02). Requirements and flow already carry both points; no new upstream change is proposed.
- Shared architecture decisions: shell, navigation, tokens, status language, notification bell, toasts, modal frame, pager and file-link pattern are shared and owned here.
- Slice-local decisions: page layouts, column sets, filters and per-screen states belong to the feature (F01..F13) screen contracts produced by 02.07 and 02.08.
- Design conflicts, unresolved ambiguities, and `TBD` items: the two points above are already carried upstream; no other open design conflicts. The admin topbar has no avatar chip (the admin avatar lives in the sidebar user card); the customer topbar shows an initials chip — both are as-built and intentional.

## Component Guidance

- Buttons: `Btn` variants primary (green), secondary (white, bordered), ghost (text), danger (red), outline (green border), subtle (green tint); sizes default (36px) and sm (28px). One primary action per toolbar, pushed right ("Upload invoice", "Upload cheques", "Check now"). Destructive actions use danger and require a confirm modal; disabled state is 45% opacity with `not-allowed`.
- Forms: label above field (13px semibold `textSm`; login uses 12.5px uppercase), 36 to 38px inputs with `borderMd` border and a green focus ring; inline validation text in `C.red`; hints in 12.5px `textMut`. Date inputs use `lc-date`. Selects use `lc-select`.
- Tables and lists: `TH` / `TD` primitives, tabular numerals, right-aligned money, monospace identifiers, hover tint, optional status row tint (`ROW_BG`), sticky right kebab column, green totals footer (`Total (N shown)`), `Pager` with rows-per-page. Under 640px use `DataList` stacked cards. Empty, loading and error rows are centred 14.5px text.
- Cards and panels: `Card` (12px radius, shadow, 20px padding or `noPad` for toolbar-plus-table cards), `Field` (label/value tile with panel fill), KPI tile (3px coloured left border, party tag, value, amount, sub-caption, arrow on hover when clickable), review card inside a light-grey well.
- Feedback and status: `Badge` (status, friendly label), `StatusPill` (tone), `PartyTag`, resubmit counter pill (amber, red at 3+), `BusyPill` plus `Spinner` for row actions, `ToastStack` bottom-right (success, warn, danger), banners (info, warn, danger, success), `NotificationBell` popover with unread dots and "Mark all read".

## Mock Adoption Notes

- Authoritative shared-shell parity: `global-shell.html` (sidebar, brand lockup, grouped navigation, badges, user card, Sign Out at the bottom, topbar title plus subtitle, Install app, notification bell and popover, content canvas, toast region, hamburger drawer).
- Authoritative shared-navigation parity: admin `NAV_GROUPS` order and labels; customer three-item list.
- Authoritative shared-shell structure only: the demonstration content inside the `global-shell.html` canvas (toolbar, table, status language strip, state cards) shows composition rules, not a specific route.
- Route-local composition reference: SM-001..SM-011 under `stages/design/ui-design/screen-mocks/`, planned by 02.07.
- Required parity: shell regions, tokens and status language defined in this file.
- Close reference: all SM-001..SM-011 screen mocks (reconstructed from as-built code; implementation is the source of truth where a mock and the code differ).
- Inspiration-only: none.
- Deferred: Past Invoices, Deleted Invoices, Audit Logs and How It Works screens have no mock in this run (they reuse the same list primitives); see the screen-mock inventory deferral table.

## Token Adoption Decisions

| Token Family | Decision | Reason | Downstream Artifact |
|---|---|---|---|
| `colors` | `adopted` | As-built `src/tokens.js` is the single colour source and already in production | `src/tokens.js`; `global-shell.html` CSS variables; every SM-0NN mock |
| `typography roles` | `adopted` | Inter plus `FONT_MONO` roles are consistent across `ui.jsx` primitives | `src/index.css`, `src/components/ui.jsx`; screen UI contracts |
| `spacing rhythm` | `adopted` | Inline-style values in `ui.jsx` define the rhythm; recorded here as a scale | `src/components/ui.jsx` |
| `radii` | `adopted` | `R` (6/8/12) plus modal 16 and pill 9999 | `src/tokens.js` `R` |
| `elevation` | `adopted` | `shadow`, `shadowMd`, `shadowHover` plus modal/menu/toast shadows | `src/tokens.js`, `src/components/ui.jsx` |
| `shell component rules` | `adopted` | `Shell`, `Topbar`, `NavSection`, `NavItem`, `PageContent` are shared by both portals | `src/components/ui.jsx`, `src/pages/admin/AdminApp.jsx`, `src/pages/customer/CustomerApp.jsx` |
| `responsive shell transformations` | `adopted` | `useIsMobile()` at 760px drives the drawer; `Grid` 900/560; `DataList` 640 | `src/components/ui.jsx`; `global-shell.html` media queries |

## Shared Shell Contract

- Parity-critical shared shell regions, controls, and placements: (1) sidebar 224px `C.sidebar`, brand tile (Layers icon on `C.primary`) plus "Levisa Capital" plus "Invoice Factoring"; (2) `nav` labelled "Main" with the admin groups Overview (no header) · Invoices · Payments · System · Help, or the three customer items; (3) red count badges on Upload Review and Alerts; (4) user card (initials avatar, name, role "Owner" or "RZR Inc") and Sign Out button pinned at the bottom — never inside the nav list; (5) topbar: menu button (mobile only), page title, em-dash subtitle (desktop only), right-aligned Install app (when installable), notification bell with red unread count and popover, plus the customer initials chip; (6) scrolling content canvas with page-local cards only; (7) bottom-right toast stack.
- Allowed deviations and rationale: the Install app button appears only when the browser offers PWA install (hidden in standalone mode); the customer topbar adds an initials chip; badge counts are live data. Login (SM-001) is shell-exempt because the user is not yet authenticated.
- Deferred or intentionally excluded elements: no footer, no breadcrumbs beyond title plus subtitle, no global search, no secondary context panel, no dark mode.
- Bootstrap acceptance dependency: `App.jsx` resolves the session and `profiles.role` before mounting `AdminApp` or `CustomerApp`; the shell must not flash or remount on token refresh (keyed on `session.user.id`, REQ-003).
- Outcome-level obligations: every authenticated screen renders inside this shell; the active nav item matches the current page; the drawer works under 760px; the customer shell never exposes admin navigation or Ryder data.

## UI Contract Continuity

Screen mocks, implementation slices and Test-stage visual parity checks inherit this contract. Screen mocks are standalone HTML for review but must reuse the `global-shell.html` CSS and must not invent a separate design system.

| Contract Area | Canonical Source | Required Downstream Use | Allowed Local Deviation |
|---|---|---|---|
| Design tokens | `src/tokens.js` mirrored as `--lc-*` CSS variables in `global-shell.html`; Token Families above | Screen mocks use the `--lc-*` variables; implementation imports `C`, `STATUS_COLOURS`, `PARTY_STYLE`, `TONE`, `R`, shadows | Page-local accent colours already in code (KPI left-border colours, cheque status colours, connection state colours) |
| Shell regions | `global-shell.html` regions: `.sidebar`, `.brand`, `.nav` / `.nav-section` / `.nav-item`, `.sidebar-foot`, `.topbar`, `.page`, `.toast-stack` | Every authenticated mock and route renders inside these regions with the correct active nav item | Login is shell-exempt; SM-008 stacks two shell frames (Alerts and Connections) in one review file |
| Layout primitives | Card, toolbar, tabs row, selection bar, table-wrap, pager, grid (g2..g5), section head, modal frame, sticky action bar | Mocks and routes compose pages from these primitives in the standard order | Feature-specific panels (timeline, review card, connection card) built from the same tokens |
| Component patterns | Btn, Badge, StatusPill, PartyTag, Field, SearchBar, FilterChip, Tabs, KebabMenu, TimelineStep, FileLink, NotificationBell, ToastStack, BusyPill | Reuse the pattern and its states; do not restyle | None |
| Status and feedback language | `ADMIN_STATUS_LABEL`, `CUSTOMER_STATUS_LABEL`, `ADMIN_JOB_STATUS`, `customerJobStatus()`, toast and banner copy in code | Use the exact labels; customers only see customer labels | None |
| Responsive behavior | 760px drawer, 900/560px grid collapse, 640px `DataList` cards, horizontal table scroll | Mocks include the media queries from `global-shell.html`; implementation uses `useIsMobile()` / `Grid` / `DataList` | None |

## Component And Layout Primitive Catalog

Screen mocks and implementation should reference these names instead of inventing one-off visual systems.

| Primitive / Component Name | Type | Required Structure / Classes / Tokens | Usage Rules | Implementation Mapping Notes |
|---|---|---|---|---|
| App frame | `shell region` | `.app` flex row; `.sidebar` + `.main` (`.topbar` + `.page`) | One per authenticated screen | `Shell` in `ui.jsx` |
| Sidebar brand | `shell region` | `.brand`, `.brand-tile`, `.brand-name`, `.brand-sub` | Always top of sidebar | `Shell` brand block (Layers icon) |
| Navigation group | `shell region` | `.nav` (aria-label Main), `.nav-section` (role group), `.nav-section-label` | Admin uses five groups; first group has no label | `NavSection`, `NAV_GROUPS` in `AdminApp.jsx` |
| Nav item | `component` | `.nav-item`, `.is-active` (left bar, ring, green icon), `.nav-badge` | Badge only for live counts over 0; label ellipsis | `NavItem` |
| Sidebar footer | `shell region` | `.sidebar-foot`, `.user-card`, `.avatar`, `.signout` | Sign Out only here | `Shell` `onSignOut` |
| Topbar | `shell region` | `.topbar`, `.menu-btn` (under 760px), `.topbar-title`, `.topbar-sub`, `.topbar-actions` | Title from page map; subtitle hidden on mobile | `Topbar`, `TITLES` maps |
| Notification bell | `component` | `.icon-btn`, `.bell-count`, `.popover`, `.notif.is-unread` | Role prop decides audience; polls | `NotificationBell` |
| Install app | `component` | `.btn-install` | Only when installable | `InstallPWA` |
| Content canvas | `layout` | `.page` (24px 28px; 14px 12px mobile) | Holds page-local cards only | `PageContent` |
| Card | `layout` | `.card`, `.card.nopad` | `noPad` for toolbar plus table | `Card` |
| Toolbar | `layout` | `.toolbar`, `.push` for the right-aligned primary action | Search first, chips, clear filters, primary action last | Inline flex rows in pages |
| Grid | `layout` | `.grid` with `.g2` to `.g5` | Collapses at 1200 (g5), 900, 560px | `Grid` (`cols`, `tabletCols`, `mobileCols`) |
| Section head | `layout` | `.section-head`, `.section-title`, `.section-hint` | Uppercase title plus hint | `SectionHeader` in `Dashboard.jsx` |
| Data table | `component` | `.table-wrap`, `table.data`, `th`, `td`, `.mono`, `.num`, `tfoot` green totals | Always inside `.table-wrap` | `TH`, `TD`, `DataList` |
| Pager | `component` | `.pager`, `.pager-nav`, `.pg`, `.pg.is-on`, rows-per-page select | Under every paged list | `Pager` |
| Tabs | `component` | `.tabs`, `.tab.is-on`, `.tab-count` | Counts in pills | `Tabs` |
| Segmented control | `component` | `.seg`, `.seg.light` | Date presets, severity filter, to-do view | Inline in `Dashboard.jsx`, `Alerts.jsx`, `AuditTodos.jsx` |
| Search bar | `component` | `.search` with icon and input | Persisted value (`usePersistentState`) | `SearchBar` |
| Filter chip | `component` | `.chip`, `.chip.is-on` | Dropdown listbox; X clears | `FilterChip` |
| Clear filters | `component` | `.btn-clear` (red tint) | Only when a filter is set | Master, Advanced Invoices |
| Button | `component` | `.btn` + `.btn-primary/secondary/ghost/danger/outline/subtle`, `.btn-sm` | One primary per region | `Btn` |
| Status badge | `component` | `.badge` + `.b-*` status classes | Friendly label, colour by raw status | `Badge` + `adminStatus()` / `customerStatus()` |
| Status pill | `token bundle` | `.pill` + `.tone-success/warn/danger/info/muted` | Upload, email, job, mailbox states | `StatusPill`, `TONE` |
| Party tag | `token bundle` | `.party` + `.party-rzr/ryder/lavisa` | On every dashboard figure | `PartyTag`, `PARTY_STYLE` |
| Field tile | `component` | `.field`, `.field-label`, `.field-value` (`.accent`, `.red`, `.mono`) | Empty value renders a light dash | `Field` |
| KPI tile | `component` | `.kpi`, `.kpi-head`, `.kpi-value`, `.kpi-amount`, `.kpi-sub`, `.kpi.is-alert` | Clickable tiles open Master filtered | `KpiCard` in `Dashboard.jsx` |
| Kebab menu | `component` | `.kebab`, `.menu`, `.menu-item`, `.menu-item.is-danger`, `.menu-sep` | Divider before destructive items | `KebabMenu` |
| File link | `component` | `.filelink`, `.filelink.btnlike` | Opens in-window preview or signed URL | `FileLink`, `src/lib/files.js` |
| Modal frame | `layout` | `.modal-scrim`, `.modal`, `.modal-head(.accent)`, `.modal-body`, `.modal-foot` | Close button top-right; footer actions right | `Modal`, `ModalBody`, `ModalFooter` |
| Timeline step | `component` | done, current (ring plus dot), pending; extra attempt list | Invoice lifecycle only | `TimelineStep` |
| Selection bar | `layout` | Sticky bar with count, total, actions | Appears only when rows are selected | Master bulk bar, Audit To-Do action bar, Invoices to Advance bar |
| Busy pill and spinner | `component` | `.busy`, `.spin` | Row-level action in progress | `BusyPill`, `Spinner` |
| Toast stack | `component` | `.toast-stack`, `.toast-success/warn/danger` | aria-live polite; dismissible | `ToastStack` |
| Banner | `component` | `.notice-info/warn/danger/success` | Inline status reason, refresh notice, action needed | Inline in pages |
| State card | `layout` | `.state-card` with icon tile | Loading, empty, error, blocked patterns | Inline empty and error rows |

## Implementation Notes

- CSS variables or tokens: production code keeps importing `C`, `R`, `FONT_MONO`, `STATUS_COLOURS`, `ROW_BG`, `PARTY_STYLE`, `TONE`, `CUSTOMER_STATUS_LABEL`, `ADMIN_STATUS_LABEL`, `shadow`, `shadowMd`, `shadowHover` from `src/tokens.js`. Static HTML artifacts mirror them as `--lc-*` variables (see the `:root` block of `global-shell.html`). Any new token is added to `src/tokens.js` first, then mirrored.
- Framework-specific mapping: React 19 plus Vite, plain JSX, inline `style` objects plus the `lc-*` interaction classes in `src/index.css` (hover, focus-visible, active cannot be expressed inline). Icons from `lucide-react` by name. Charts via Recharts (`DashboardCharts.jsx`) using `C.primary`. No Tailwind, no CSS-in-JS library, no TypeScript.
- Accessibility requirements: keyboard access for every control (native buttons, `tabIndex` plus Enter/Space on clickable tiles and rows), visible `:focus-visible` outline 2px `C.primMd`, semantic landmarks, safe ARIA only where native semantics are missing (menus, tabs, listboxes, live regions), non-colour status cues (text labels, icons, counts), reduced-motion respected, error states state what happened and what to do next ("What to do:" hints in Alerts, "How to fix" in Connections). Known baseline gaps for QA: custom checkbox elements in tables are `div`s in the as-built code, and the login password eye button has no accessible name — tracked for accessibility validation, not changed by this design activity.
