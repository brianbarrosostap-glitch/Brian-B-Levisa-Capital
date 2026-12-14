# Screen Mock Inventory

Generated screen mock inventory for the Levisa Capital invoice factoring portal (brownfield, as-built baseline at HEAD 8f2818b). Every mock is a close-reference reconstruction of a running screen; the React code stays the source of truth where a mock and the code differ.

## Source Context

- Scope target: `Levisa Capital invoice factoring portal — admin portal (Levisa) and customer portal (RZR Inc)`
- Requirements discovery source: `stages/plan/requirements/requirements.md`
- Flow discovery source: `stages/design/flow/flow.md`
- Feature reconciliation source: `stages/design/solution/feature-end-to-end-architecture.md`
- Design-system source: `stages/design/ui-design/DESIGN.md`
- Global shell source: `stages/design/ui-design/global-shell.html`
- UI contract sidecar convention: `stages/design/ui-design/screen-mocks/SM-0NN-stem.ui-contract.md` (flat folder, one sidecar beside each `SM-0NN-stem.html`, as fixed by `docs/levisa-adlc-run-backbone.md`)
- Global-shell source: `stages/design/ui-design/global-shell.html`
- Binding mock IDs: `docs/levisa-adlc-run-backbone.md` screen mock table (SM-001..SM-011)
- Last updated: `2026-12-14T15:25:00+05:30`
- Maintained by: `agents/frontend-ui-designer.md`

## Screen Inventory Summary

- Feature screen sets analyzed: 13 (F01..F13)
- Route/workspace screen count: 12 routes covered by 11 mocks (SM-008 covers Alerts and Connections)
- Material state mock count: 4 files carry extra material states in the same file (SM-001 error cards, SM-005 upload window in progress, SM-009 confirm dialog, SM-011 upload window)
- Planned mock count: 11
- Generated mock count: 11
- Review-ready mock count: 0
- Approved authoritative mock count: 0
- Deferred mock count: 4 (Past Invoices, Deleted Invoices, Audit Logs, How It Works)
- Blocked mock count: 0
- Not-applicable feature count: 2 (F08 background jobs beyond the Automation screen, F13 legacy ingest API)
- Required-parity mock count: 0
- Close-reference mock count: 11
- Inspiration-only mock count: 0
- Required-parity ready count: 0
- Required-parity blocked/deferred count: 0

## Feature Screen Set Decisions

| Feature / Source Reference | Route Or Workspace Family | Required Screen Set | Generated Mock Rows | Deferred Or Blocked Rows | Not-Applicable Rows | Decision Notes |
|---|---|---|---|---|---|---|
| F01 Sign-in and role routing | public login | default, wrong password, email not verified | SM-001 | none | none | Shell-exempt; role routing itself has no screen |
| F02 Invoice upload and extraction | customer `uploads`, upload window (also opened from Invoices to Advance and Master) | uploads list, processing row, upload window with per-file results | SM-011 | none | none | Admin upload window is the same component, covered by SM-005 (cheque variant) and SM-011 |
| F03 Customer advance request | customer `invoices`, `advanced` | selectable list, sticky submit bar, confirm dialog, advanced list with friendly statuses and action-needed note | SM-009, SM-010 | none | none | Ryder-free; CUSTOMER_STATUS_LABEL only |
| F04 Admin invoice management | admin `master`, invoice detail modal | list with filters, tabs, selection bar, row menu, detail modal with timeline and status action | SM-003, SM-004 | Past Invoices and Deleted Invoices (deferred) | none | Delete-confirm and status-action confirm documented in sidecars |
| F05 Dashboard and audit to-dos | admin `dashboard` | audit to-do columns with action bar, date range, KPI sections, volume chart, needs attention | SM-002 | none | none | Volume chart drawn as static bars |
| F06 Cheque intake and matching | admin `cheques` | cheque list, upload window reading a cheque | SM-005 | none | none | Matching is automatic; warnings surface in Alerts |
| F07 Upload Review | admin `review` | needs-review queue, invoice and cheque review cards with checks and actions | SM-006 | none | none | All uploads tab documented, not rendered |
| F08 Email and scheduling automation | admin `automation` | settings, email outbox, job runs, mailbox log, collapsed switches | SM-007 | none | background jobs (no UI) | Scheduler, send-emails, poll-mailbox are server jobs |
| F09 Alerts, connections, notifications | admin `alerts`, `connections`, bell popover | alert feed with filters, connection cards with states, bell popover | SM-008 (bell popover in global-shell.html) | none | none | Two frames in one file |
| F10 Audit logs | admin `audit` | searchable log list | none | Audit Logs (deferred) | none | Reuses toolbar plus table primitives |
| F11 Deleted invoices and restore | admin `deleted` | restorable list | none | Deleted Invoices (deferred) | none | Reuses Master list primitives |
| F12 Admin guide | admin `guide` | long-form guide | none | How It Works (deferred) | none | Static content page |
| F13 Legacy n8n ingest | service-role API | none | none | none | F13 | Machine-only endpoints |

## Screen Mock Catalog

| Mock ID | Feature / Source Reference | Screen Or State | Mock Path | UI Contract Path | Authority Level | Requirement References | Flow References | Primary Role | Route / Workspace | State Coverage | Rendered Elements Summary | Design-System Dependencies | Parity Readiness | Candidate Slice Relevance | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| SM-001 | F01 Sign-in and role routing (`src/pages/Login.jsx`) | Sign-in | `stages/design/ui-design/screen-mocks/SM-001-login.html` | `stages/design/ui-design/screen-mocks/SM-001-login.ui-contract.md` | close reference | REQ-001, REQ-002 | FLOW-001 | ACT-ADMIN, ACT-CUSTOMER | public login | default, wrong-password error, email-not-verified error | Levisa Capital lockup, Invoice Factoring Portal, Welcome back, Email Address, Password with show toggle, Sign In, error banners, access contact line | tokens, buttons, inputs, notice-danger, focus ring | generated | F01 sign-in capability | Shell-exempt |
| SM-002 | F05 Dashboard and audit to-dos (`Dashboard.jsx`, `AuditTodos.jsx`, `DashboardCharts.jsx`) | Admin Dashboard with Audit To-Dos | `stages/design/ui-design/screen-mocks/SM-002-admin-dashboard.html` | `stages/design/ui-design/screen-mocks/SM-002-admin-dashboard.ui-contract.md` | close reference | REQ-018, REQ-019 | FLOW-009 | ACT-ADMIN | admin `dashboard` | default with selections, overdue alert tiles | Audit To-Do with To verify and Verified, three columns (Cheques to bank deposit, Advances to bank transfer, Ryder no confirmation), Select all, sticky action bar, date range presets, RZR and Ryder KPI sections, Financial Summary, Volume chart, Needs Attention | shell, section head, KPI tile, party tags, segmented control, selection bar, grid | generated | F05 dashboard capability | Chart is static bars |
| SM-003 | F04 Admin invoice management (`Master.jsx`, `masterFilters.js`) | Master invoice table | `stages/design/ui-design/screen-mocks/SM-003-admin-master.html` | `stages/design/ui-design/screen-mocks/SM-003-admin-master.ui-contract.md` | close reference | REQ-013, REQ-015, REQ-016, REQ-017 | FLOW-008 | ACT-ADMIN | admin `master` | default with selection, open row menu, busy row, toast | search, Status filter, Clear filters, Upload invoice, Active and Cancelled tabs, selection bar with Delete selected, columns Invoice Date to Status, row menu actions, totals footer, pager | toolbar, tabs, table-wrap, badge, kebab menu, busy pill, toast, pager | generated | F04 Master capability | ADV summary bar and delete-confirm documented only |
| SM-004 | F04 Admin invoice management (`InvoiceDetailModal.jsx`) | Invoice detail modal | `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.html` | `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.ui-contract.md` | close reference | REQ-014, REQ-015 | FLOW-008 | ACT-ADMIN | admin `master` modal | open modal over Master | Status Timeline, Customer panel, Invoice Details, Advance Breakdown, Files and Payment Proof, Ryder Tracking, Confirmations, Admin status select with Next | modal frame, field tiles, timeline step, file link, select | generated | F04 invoice detail capability | Confirm step documented only |
| SM-005 | F06 Cheque intake and matching (`Checks.jsx`, `UploadDocumentModal.jsx`) | Cheques list plus upload window | `stages/design/ui-design/screen-mocks/SM-005-cheques.html` | `stages/design/ui-design/screen-mocks/SM-005-cheques.ui-contract.md` | close reference | REQ-020, REQ-021 | FLOW-006 | ACT-ADMIN | admin `cheques` | list default, upload window reading and result rows | search, Upload cheques, columns Received to File, Matched, Unmatched and Unreadable statuses, upload window with dropzone, per-file states and result details | toolbar, table-wrap, status pill, modal frame, file link | generated | F06 cheque capability | none |
| SM-006 | F07 Upload Review (`UploadReview.jsx`, `documentJobs.js`) | Upload Review queue | `stages/design/ui-design/screen-mocks/SM-006-upload-review.html` | `stages/design/ui-design/screen-mocks/SM-006-upload-review.ui-contract.md` | close reference | REQ-022 | FLOW-007 | ACT-ADMIN | admin `review` | needs-review list with invoice and cheque cards | Needs review and All uploads tabs, Kind and Status filters, search, review cards with status reason, check results, editable fields, cheque lines with Add line, Approve and save, Retry reading, Reject | tabs, toolbar, notice-warn, form fields, status pill, table | generated | F07 review capability | All uploads tab documented only |
| SM-007 | F08 Email and scheduling automation (`Automation.jsx`) | Automation | `stages/design/ui-design/screen-mocks/SM-007-automation.html` | `stages/design/ui-design/screen-mocks/SM-007-automation.ui-contract.md` | close reference | REQ-023, REQ-024, REQ-025, REQ-026 | FLOW-004, FLOW-005 | ACT-ADMIN | admin `automation` | default with data, collapsed switches | Settings form with Save settings, Emails table with Send queued now, Scheduled job runs, Mailbox log, Advanced automation switches collapsed | cards, form fields, tables, status pills, details disclosure | generated | F08 automation settings capability | Test recipients are not shown |
| SM-008 | F09 Alerts, connections, notifications (`Alerts.jsx`, `Connections.jsx`, `src/lib/alerts.js`) | Alerts feed plus Connections health | `stages/design/ui-design/screen-mocks/SM-008-alerts-connections.html` | `stages/design/ui-design/screen-mocks/SM-008-alerts-connections.ui-contract.md` | close reference | REQ-027, REQ-028, REQ-029 | FLOW-010 | ACT-ADMIN | admin `alerts` and `connections` | alerts with errors and warnings, connections mixed states | summary tiles, source chips, severity segment, Refresh, alert items with What to do and Technical details, connection summary with Check now, connection cards Connected, Needs attention, Broken, Not checked yet | KPI tiles, chips, segmented control, cards, status pills | generated | F09 alerts and connections capability | Two shell frames in one file |
| SM-009 | F03 Customer advance request (`InvoicesToAdvance.jsx`) | Customer Invoices to Advance | `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.html` | `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.ui-contract.md` | close reference | REQ-008, REQ-011 | FLOW-003 | ACT-CUSTOMER | customer `invoices` | selection, sticky submit bar, confirm dialog | Updated time, Upload invoice, columns Invoice Date to Invoice, remove control, sticky bar Selected and Invoice Total with Submit Advance Request, Confirm Advance Request dialog with Go back | customer shell, table-wrap, selection bar, modal frame | generated | F03 advance request capability | Ryder-free; dialog shown inline |
| SM-010 | F03 Customer advance request (`AdvancedInvoices.jsx`) | Customer Advanced Invoices | `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.html` | `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.ui-contract.md` | close reference | REQ-011, REQ-012 | FLOW-003, FLOW-004 | ACT-CUSTOMER | customer `advanced` | default list, action-needed row, advance hidden before approval | search, Status and Submitted filters, columns Invoice # to Invoice, friendly statuses Submitted, Pending Your Confirmation, Advance Approved, Paid, Cancelled, Action needed note, pager | customer shell, toolbar, chips, badge, notice-warn, pager | generated | F03 advanced list capability | No Agree to 97% button and no remove control (as-built) |
| SM-011 | F02 Invoice upload and extraction (`MyUploads.jsx`, `UploadDocumentModal.jsx`) | Customer My Uploads plus upload window | `stages/design/ui-design/screen-mocks/SM-011-customer-my-uploads.html` | `stages/design/ui-design/screen-mocks/SM-011-customer-my-uploads.ui-contract.md` | close reference | REQ-004, REQ-005, REQ-006, REQ-007 | FLOW-002 | ACT-CUSTOMER | customer `uploads` | processing row, mixed results, upload window | auto-refresh banner, columns File to Status with notes, View and View existing invoice, upload window with dropzone, Google Sheets link field, per-file results, Upload more and Done | customer shell, table-wrap, status pill, notice-info, modal frame | generated | F02 upload capability | Friendly job statuses only |

## Required-Parity Checklist

No mock is required parity in this brownfield run; the checklist records close-reference coverage for visual review.

| Mock ID | Labels Rendered | Fields / Columns Rendered | Actions Rendered | Navigation / Shell Rendered | States / Validations Rendered | Missing Or Deferred Elements | Functional And Visual Parity Ready |
|---|---|---|---|---|---|---|---|
| SM-001 | yes | yes | yes | not-applicable (shell-exempt) | yes | none | no (close reference) |
| SM-002 | yes | yes | yes | yes | partial | chart interaction, custom date range picker | no (close reference) |
| SM-003 | yes | yes | yes | yes | partial | ADV summary bar, delete-confirm modal, status action modal | no (close reference) |
| SM-004 | yes | yes | yes | yes | partial | confirm step of the status action | no (close reference) |
| SM-005 | yes | yes | yes | yes | yes | empty list text documented only | no (close reference) |
| SM-006 | yes | yes | yes | yes | partial | All uploads tab, reject confirm | no (close reference) |
| SM-007 | yes | yes | yes | yes | partial | expanded automation switches | no (close reference) |
| SM-008 | yes | yes | yes | yes | yes | none | no (close reference) |
| SM-009 | yes | yes | yes | yes | yes | empty list text documented only | no (close reference) |
| SM-010 | yes | yes | yes | yes | yes | none | no (close reference) |
| SM-011 | yes | yes | yes | yes | yes | not-linked company message documented only | no (close reference) |

## Not-Applicable Feature Surfaces

| Feature / Source Reference | Reason UI Mock Is Not Applicable | Evidence Source | Downstream Note |
|---|---|---|---|
| F08 background jobs (`scheduler`, `send-emails`, `poll-mailbox`, `check-connections` edge functions) | Server-side jobs with no screen; their only UI is SM-007 and SM-008 | `stages/design/solution/feature-end-to-end-architecture.md`; `supabase/functions/` | Test through job runs and email outbox, not visual parity |
| F13 Legacy n8n ingest (`ingest-invoice`, `ingest-check`, `ingest-confirmation`) | Machine-to-machine API called with the service role | `stages/design/flow/flow.md` FLOW-011 | API contract tests only |

## Deferred Or Blocked Mock Coverage

| Feature / Screen | Status | Blocking Or Deferral Reason | Required Upstream Decision | Owner / Follow-Up |
|---|---|---|---|---|
| F04 Past Invoices (admin `past`) | deferred | Outside the backbone mock set; reuses Master list primitives | none | frontend-ui-designer, later run if needed |
| F11 Deleted Invoices and restore (admin `deleted`) | deferred | Outside the backbone mock set; list plus restore action | none | frontend-ui-designer, later run if needed |
| F10 Audit Logs (admin `audit`) | deferred | Outside the backbone mock set; toolbar plus table | none | frontend-ui-designer, later run if needed |
| F12 How It Works (admin `guide`) | deferred | Static guide content, no data states | none | frontend-ui-designer, later run if needed |

## Design Adherence Summary

| Check | Result | Evidence |
|---|---|---|
| `DESIGN.md` token and component adherence | pass | All mocks use the `--lc-*` variables and primitive classes from `global-shell.html` |
| UI contract sidecar present for generated mocks | pass | 11 sidecars beside the HTML files |
| Global shell inheritance documented | pass | Each sidecar Shell Contract table |
| `global-shell.html` shell/navigation/content-region adherence | pass | Admin mocks reuse the grouped nav; customer mocks use the three-item nav; SM-001 is shell-exempt |
| Responsive desktop/tablet/mobile behavior | pass | Media queries at 1200, 900, 760 and 560px shared with `global-shell.html`; checked in headless Chrome at desktop and narrow widths |
| Accessibility and non-color-only status cues | partial | Landmarks, labels and text status present; as-built gaps (div checkboxes, unnamed password toggle) recorded in `DESIGN.md` |

## Downstream Recommendations

- Planning updates: map work to mocks through the feature column (F01..F09); F10..F12 screens have no mock yet.
- Slice-mock mapping recommendations: final mapping is owned by 03.01 Develop Slice Execution Plan using the Candidate Slice Relevance column.
- Prompt-library updates: none.
- Slice implementation notes: the running React code stays the source of truth; mocks guide layout and labels for changes.
- QA and visual-parity notes: compare live screens to the mocks with the sidecar region tables; run the customer data-exposure check (REQ-011) on SM-009, SM-010 and SM-011 screens.
