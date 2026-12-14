# Requirements

Use this template to create or refresh generated requirements-stage artifacts under `stages/plan/requirements/`.

## Source Context

- Scope target: Levisa Capital invoice factoring portal, brownfield as-built baseline (PROD `fhmdtbvpjqftwsbdihcu` on `main`, DEV `zwvjkhtehkpdjjrfyhhv` on `develop`), codebase snapshot HEAD `8f2818b` on 2026-12-14. Requirements describe the as-built behaviour; where the charter and the code disagree, the as-built behaviour is recorded and the disagreement is carried as a TBD.
- Source inputs:
  - `docs/levisa-adlc-run-backbone.md` (binding REQ, NFR, FLOW, feature IDs for this run)
  - `stages/00-project-intake/intake-analysis/intake-analysis.md` (used only as the source-routing map to pick raw sources; conflicts INTAKE-GAP-001 to 016)
  - Repository code at HEAD `8f2818b` (as-built evidence only, per the codebase pointer)
- Intake source paths:
  - SRC-001 `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` (binding charter; cited below as SRC-001 plus section name)
  - SRC-002 `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md` (operational constraints)
  - SRC-005 `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt` (as-built lifecycle guide; cited as SRC-005 plus section id)
  - SRC-006 `stages/00-project-intake/codebase/README.md` (codebase pointer; code paths cited are repo-relative)
  - Not used by default: SRC-003 `stages/00-project-intake/sources/uploads/documents/levisa-README-2026-12-14.md` (generic starter), SRC-004 `stages/00-project-intake/sources/uploads/documents/levisa-SUPABASE_SETUP-2026-12-14.md` (superseded)
- Last updated: 2026-12-14T15:20:00+05:30
- Maintained by: `agents/business-analyst.md`

## Business Goals

- G1. Let Levisa Capital advance cash to its customer RZR Inc against RZR invoices owed by Ryder System, at a 97% advance rate with a 3% factoring margin (SRC-001 "What This Is", "Dashboard rebuilt"; SRC-005 `settings`).
- G2. Run the invoice lifecycle from upload to Ryder payment with minimal manual work: intake, advance request, RZR agreement, advance payout, Ryder submission and resends, Ryder acknowledgement, cheque application (SRC-005 `s1` to `s7`).
- G3. Replace the legacy n8n workflows and Google Drive folders with in-portal automation (Supabase Storage, edge functions, pg_cron, SMTP, Composio, Gemini) without changing the established status enum (SRC-001 "Automation now lives IN THE PORTAL", "Status enum — keep as-is"; SRC-002).
- G4. Give the admin a reliable financial control surface: dashboard metrics, audit to-dos against bank movements, alerts, connection health, and a complete audit trail (SRC-001 "Dashboard rebuilt", "Audit to-dos + cheque search", "UI added").
- G5. Keep the customer experience simple and free of Ryder and internal data (SRC-001 "Customer panel is Ryder-free", "Two-stage advance flow"; SRC-005 `customer`).

## Actors And User Roles

| Actor Or Role | Goal | Responsibilities | Notes |
|---|---|---|---|
| ACT-ADMIN Levisa admin (Brian) | Fund advances safely and collect from Ryder | Review uploads, manage invoices, mark manual statuses, apply cheques, verify to-dos against bank, watch alerts and connections, configure automation | Admin portal; `profiles.role = admin` (SRC-001 "Authentication") |
| ACT-CUSTOMER RZR Inc customer user | Get cash advanced on invoices | Upload invoices, request advances, remove not-yet-requested invoices, track progress | Customer portal; `profiles.role = customer`; sees only own client data (SRC-001 "RLS") |
| ACT-RZR-MAILBOX RZR approver by email | Agree to the 97% advance | Reply "Approved" or "Accepted" to the payment-request email | Allow-listed senders in `app_settings` (SRC-001 "Portal automation" poll-mailbox row; SRC-005 `s3`) |
| ACT-RYDER Ryder System via Docufree | Receive invoices and pay | Receives invoice PDF emails; Docufree sends confirmation emails; pays by cheque | Never logs in (SRC-005 `s5`, `s6`, `s7`) |
| ACT-SYSTEM pg_cron plus edge functions | Execute timed and queued automation | send-emails (2 min), poll-mailbox (5 min), scheduler (10 min), check-connections (hourly) | SRC-001 "Portal automation" Edge functions table |
| ACT-N8N legacy n8n automation | Keep production running until cutover | Calls `ingest-*` functions with the service_role key | SRC-001 "Auth bearer for ingest-* functions"; SRC-002 steps 3 to 8 |

## In-Scope Capabilities

| Capability | Description | Priority | Notes |
|---|---|---|---|
| F01 Authentication and role routing | Email and password sign-in, routing by role, session continuity | must | REQ-001 to REQ-003 |
| F02 Document upload and extraction | Customer and admin upload of invoices, automatic extraction and validation, duplicates, My Uploads | must | REQ-004 to REQ-007 |
| F03 Customer advance request | Request advance, RZR payment-request email, RZR agreement, Ryder-free customer view, customer remove | must | REQ-008 to REQ-012 |
| F04 Admin Master invoice management | Master table, detail modal, manual status actions, bulk delete, advance numbers | must | REQ-013 to REQ-017 |
| F05 Dashboard and audit to-dos | Date-filtered metrics and charts; bank verification to-dos | must | REQ-018, REQ-019 |
| F06 Cheques and payment matching | Cheque upload, amount-based matching, Paid, alerts; cheques list | must | REQ-020, REQ-021 |
| F07 Upload Review | Admin queue for failed or uncertain extractions | must | REQ-022 |
| F08 Lifecycle automation engine | Scheduler, email outbox, mailbox polling, automation switches | must | REQ-023 to REQ-026 |
| F09 Alerts, connections, notifications | Alerts feed, connection health checks, role-targeted bell | should | REQ-027 to REQ-029 |
| F10 Audit logs | Audit trail and invoice timeline | must | REQ-030 |
| F11 Past and deleted invoices | Archive views and restore | should | REQ-031 |
| F12 How It Works guide | Plain-language admin guide with live settings | could | REQ-032 |
| F13 Legacy ingest API | Service-role ingest until n8n cutover | should | REQ-033; retired after cutover step 8 (SRC-002) |

## Out Of Scope

- Changing the invoice status enum (Uploaded, Eligible, Payment Requested, Ready for Payment, Advance Confirmed, Advance Agreed, Advance Paid, Submitted to Ryder, Acknowledged, Resubmitted, Paid, Void, Cancelled) without explicit instruction (SRC-001 "Status enum — keep as-is").
- Adding new n8n dependencies (SRC-001 "Automation now lives IN THE PORTAL").
- Custom authentication, portal selectors, or JWT manipulation (SRC-001 "Authentication", "Key Patterns & Conventions").
- Showing Ryder data, cheques, raw internal statuses, or Ryder/RZR confirmation columns to the customer (SRC-001 "Customer panel is Ryder-free"; SRC-005 `customer`).
- A login or portal for Ryder; Ryder interacts by email only (SRC-005 `s5`, `s6`).
- Supabase Pro-only features (user auto-memory note "no Supabase Pro"; treated as an assumption, see TBDs).
- Multiple debtors or multiple customers as a product capability: sources describe one customer (RZR) and one debtor (Ryder); data model allows more clients but no source requires it.
- Performance and load engineering beyond current single-customer volume (backbone section 8: performance-validation waived).

## Functional Requirements

| ID | Requirement | Acceptance Signal | Source |
|---|---|---|---|
| `REQ-001` | Users sign in with email and password through Supabase Auth only; there is a single sign-in page and sign-out is available from the bottom of the sidebar. | Valid credentials open a portal; invalid credentials show an error and no portal. | SRC-001 "Authentication", "Key Patterns & Conventions", "UI conventions" (Sign Out); code `src/pages/Login.jsx` |
| `REQ-002` | After sign-in the app reads `profiles.role` and opens the admin portal for `admin` and the customer portal for `customer`. | Admin user lands in Admin portal; customer user lands in Customer portal. | SRC-001 "Authentication", "Known data fixes"; code `src/App.jsx` |
| `REQ-003` | The portal does not reload or unmount on token refresh or tab focus (profile re-fetched only when the user id changes); the active tab and user-set filters, searches, and date ranges persist across screen switches and page refresh via localStorage; background refresh on return happens only after 2 or more minutes away. | Open modal survives tab switch; refresh keeps the same screen and filters. | SRC-001 "UI conventions added 2026-06-18"; code `src/hooks/usePersistentState.js`, `src/hooks/useRefreshOnReturn.js` |
| `REQ-004` | Customers (Invoices to Advance, My Uploads) and admins (Master, choosing the customer) upload invoices as PDF, photo, Excel/CSV, or Google Sheet link, several at once; files are stored in the `invoices` Storage bucket under the client folder. | Uploaded file is stored and a document job is created per file. | SRC-001 "Portal automation" Migrations, process-document row, "UI added"; SRC-005 `s1` |
| `REQ-005` | Each invoice file is extracted automatically (Gemini for PDF and photo, SheetJS label parser for Excel and Sheets) and validated: invoice number, grand total, invoice date, PO number, Ryder vendor number when configured, charges plus parts equal total before taxes, total plus taxes equal grand total; a failed check retries once with a stronger model; the invoice is created only when every check passes, otherwise the file goes to admin Upload Review. PO numbers are normalised to digits. | Passing file creates an Uploaded invoice; failing file creates no invoice and appears in Upload Review. | SRC-001 "Portal automation" process-document row, "Data facts"; SRC-005 `s1` |
| `REQ-006` | Duplicate detection by file hash (sha256) and by existing invoice number marks the upload Duplicate and creates nothing; an earlier upload counts only while its invoice or cheque still exists, so a deleted invoice file can be uploaded again. | Re-uploading a live file shows Duplicate with "View existing invoice"; after delete, the same file is accepted. | SRC-001 "Portal automation" process-document row (`findDuplicateFile`); SRC-005 `s1`, `s2` callout |
| `REQ-007` | Customers see every uploaded file and its outcome (added, duplicate, waiting for review, failed) on My Uploads with customer-friendly wording; files can be previewed inside the upload window (PDF, image, Excel/CSV table) without leaving it. | My Uploads lists each upload with outcome; Preview opens in-window with "Back to upload". | SRC-001 "UI added", process-document row (FilePreview); SRC-005 `s1`, `customer` |
| `REQ-008` | On Invoices to Advance, a customer selects Uploaded or Eligible invoices and submits an advance request; the selection becomes one batch numbered REQ-YYYY-NNN and the invoices move to Payment Requested. | New batch with REQ number exists; selected invoices show Payment Requested (customer label "Submitted"). | SRC-001 "Edge Functions" submit-advance-request; SRC-005 `s2` |
| `REQ-009` | Submitting an advance request queues a payment-request email to RZR (subject phrase from `app_settings`, table of invoices, PO, amount, 97% advance, asking for Approved or Accepted); once that email is sent, the invoices become Advance Confirmed and the batch Approved, with no admin approval step. | Outbox row sent; invoices at Advance Confirmed; batch Approved. | SRC-001 "Portal automation" submit-advance-request row; SRC-005 `s2`, `emails` |
| `REQ-010` | When an allow-listed RZR sender replies with "Approved" or "Accepted" in the new (unquoted) text, every invoice listed in the subject moves to Advance Agreed; any other reply changes nothing and raises a not-approved alert email and admin bell notification. | Approved reply yields Advance Agreed; other reply yields alert, status unchanged. | SRC-001 "Portal automation" poll-mailbox row; SRC-005 `s3`, `emails`. Conflict: SRC-001 "Two-stage advance flow" describes an in-portal agree button (INTAKE-GAP-001) |
| `REQ-011` | The customer portal never shows Ryder data, cheques, or raw internal statuses; statuses are mapped to friendly labels (`customerStatus()` in `src/tokens.js`); the 97% advance amount is shown only once the invoice status is in the approved list (Advance Confirmed or later). Customer views show invoice number, amount, submitted date, status, and file link. | Customer pages contain no Ryder or cheque columns; advance shows a dash before approval. | SRC-001 "Customer panel is Ryder-free", "Two-stage advance flow"; SRC-005 `customer`; code `src/pages/customer/AdvancedInvoices.jsx` |
| `REQ-012` | A customer can remove an invoice that has not yet been requested. As built, removal calls `delete-invoice`, which accepts only Uploaded or Eligible invoices and archives a snapshot to `deleted_invoices` (restorable by admin) before deleting. The charter's earlier UI-only localStorage hide (`customer.hiddenInvoices`) is no longer present in code. | Removed invoice disappears for the customer and appears in admin Deleted Invoices. | SRC-001 "Other UI" (UI-only, earlier) vs "Portal automation" delete-invoice row (archive-first, later); SRC-005 `s2` callout; code `supabase/functions/delete-invoice/index.ts`. Conflict INTAKE-GAP-003 |
| `REQ-013` | Admin Master invoice table supports search by invoice number, PO, advance number (ADV-NNNN or a bare 1 to 4 digit number when that advance exists) and cheque number; status-group filters (for example "Overdue with Ryder"); persistent filters; an ADV search shows a summary bar (count, invoice total, advance total = expected bank transfer) that ignores the Status filter; clicking an Advance number cell runs that search; the nav badge shows the live unresolved needs-attention count. | Searching ADV-12 lists exactly that advance with a summary bar. | SRC-001 "Advance numbers", "Audit to-dos + cheque search", "UI conventions" (nav badge), "Filters persist"; code `src/lib/masterFilters.js` |
| `REQ-014` | The invoice detail modal shows invoice fields including PO number, advance number, file links (signed Storage URL with Drive fallback), confirmations (customer and Ryder), and the status timeline. | Opening an invoice shows timeline entries for each status change and a working file link. | SRC-001 "PO number", "Database Schema" (confirmation columns), "UI added" (FileLink); code `src/pages/admin/InvoiceDetailModal.jsx` |
| `REQ-015` | Admins perform manual status actions: Mark Advance Paid (sets Advance Paid only and emails RZR), Resubmit (immediate Ryder email; shows Resubmitted until sent), Send to Ryder from Audit To-Do (one email per invoice, max 25), Void, mark Ryder paid, Mark Paid override, and set status; Master row actions show a busy spinner and a toast result. | Mark Advance Paid never jumps to Paid; Resubmit queues a Ryder email. | SRC-001 "UI conventions" (`mark_advance_paid`), "Portal automation" mark-invoice-status row, "UI added" (BusyPill, ToastStack); SRC-005 `s4`, `s5`; code `supabase/functions/mark-invoice-status/index.ts`, `supabase/functions/send-to-ryder/index.ts` (not in charter, INTAKE-GAP-011) |
| `REQ-016` | Admins delete invoices of any status from Master (row menu or bulk "Delete selected", max 200 per call, optional reason); each invoice is archived to `deleted_invoices` first and an audit row is written; the confirm dialog warns that timeline, cheque links, Ryder submissions and needs-attention rows are not restored and requires a tick for in-progress statuses; results report deleted and failed per invoice. | Bulk delete of N invoices returns per-invoice results; all appear in Deleted Invoices. | SRC-001 "Portal automation" admin-delete-invoices row; SRC-005 `s2` callout |
| `REQ-017` | Advance numbers (ADV-NNNN from `advance_number_seq`) are assigned by DB trigger the first time an invoice reaches Advance Agreed or a later paid-out stage, or gets `customer_confirmed_at`; all invoices in a batch share the number; a batch-less invoice gets its own; once set it never changes; edge functions never assign it. | Every invoice of an agreed batch carries the same ADV number, unchanged after later status changes. | SRC-001 "Advance numbers"; SRC-005 `s3` |
| `REQ-018` | The admin Dashboard is fully data-driven and filtered by a shared date range on invoice date (presets This Month, This Quarter, Last 6 Months, This Year, All Time, custom); tiles cover pipeline status, financial summary, and operational metrics; profit uses `fn_factoring_rate()` (3%); every tile and chart is tagged RZR, Ryder, or Levisa; the Volume chart and Overdue Aging buckets are shown (Pipeline Breakdown chart removed). | Changing the date range changes every tile and chart consistently. | SRC-001 "Dashboard rebuilt", "Audit to-dos" (chart removal); code `src/pages/admin/Dashboard.jsx`, `src/hooks/useDateRange.js` |
| `REQ-019` | Dashboard Audit To-Do (not date-filtered) lists: one to-do per cheque number to compare with the bank deposit; one per advance number to compare with the bank transfer; and a live "Ryder — no confirmation" list (Advance Paid, Submitted to Ryder or Resubmitted, no Ryder confirmation, and at least 3 sends or at least 7 days since submission). Checkboxes only select; a sticky bar submits all selected items via `toggle-audit-todo` (verify or re-open); failures stay selected; a verified to-do re-opens when its advance or cheque gains rows. | Selecting items and pressing Submit moves them between "To verify" and "Verified". | SRC-001 "Audit to-dos + cheque search"; SRC-005 `s4`, `s5`, `s7`, `you`; code `src/pages/admin/AuditTodos.jsx` |
| `REQ-020` | Admins upload cheques (Cheques page or Audit To-Do); extraction reads number, date, total, and remittance lines; each line is matched to an invoice by amount across the whole cheque; matched invoices go to Paid immediately with no approval; unmatched lines are never marked Paid and, with short-pays or totals that do not add up, raise a needs-attention alert and admin notification; only unreadable cheques (no amount, or no number and no lines) go to Upload Review; admins can correct cheque lines (`fix-cheque-lines`). | Cheque with matching lines marks those invoices Paid; mismatch raises an alert and leaves invoices unchanged. | SRC-001 "Portal automation" process-document row (cheques); SRC-005 `s7`; code `supabase/functions/_shared/documents.ts`, `supabase/functions/fix-cheque-lines/index.ts` (not in charter, INTAKE-GAP-011) |
| `REQ-021` | The Cheques screen lists cheques with cheque number, amount, the invoice numbers they pay (via `cheque_invoices` and `cheques.invoice_id`), and file links. | Each cheque row shows its invoice references and opens its file. | SRC-001 "PO number" (cheque to invoice ref), "Views" (`v_cheques`); code `src/pages/admin/Checks.jsx` |
| `REQ-022` | Upload Review lists invoice files that failed a check and unreadable cheques; the admin can preview the file, correct fields and "Approve and save", "Retry reading", or Reject; the sidebar shows a red badge count. | Approving a corrected job creates the invoice; rejecting creates nothing. | SRC-001 "Portal automation" process-document / review-document row, "UI added"; SRC-005 `s1`, `you` |
| `REQ-023` | The scheduler (every 10 minutes) moves Advance Agreed invoices to Advance Paid after `auto_paid_hours` (12) and emails RZR "paid"; emails the invoice PDF to Ryder AP `ryder_wait_days` (7) after Advance Paid (Submitted to Ryder); resends every `resubmit_hours` (48) counted from the last send, without limit, until acknowledged, incrementing the resend count. | An invoice agreed 12h ago becomes Advance Paid on the next run; unacknowledged submissions are resent at 48h intervals. | SRC-001 "Portal automation" scheduler row; SRC-005 `s4`, `s5`, `settings`; migration `20261124000001_email_outbox.sql` defaults |
| `REQ-024` | Every portal email is queued in `email_outbox` with a unique dedupe key (never queued twice), sent by `send-emails` over SMTP every 2 minutes (or on demand), retried up to 5 attempts, and after-send hooks perform the dependent status changes. | Duplicate queue attempts with the same key create one row; failed sends show in Automation Emails. | SRC-001 "Portal automation" send-emails row; SRC-005 `emails` callout |
| `REQ-025` | `poll-mailbox` (every 5 minutes) reads only unread mail via Composio Gmail, handles each message once (`processed_emails`), marks handled mail read (errors stay unread); RZR replies are handled per REQ-010; Docufree "Invoice Confirmation from Ryder" emails are resolved to an invoice number (View Invoice link PDF, or portal invoice number in text) and move the invoice to Acknowledged with the confirmation number and a 60-day due date (no-op if already acknowledged). | A Docufree confirmation sets Acknowledged and the conf number; the email is marked read. | SRC-001 "Portal automation" poll-mailbox row; SRC-005 `s6`, `emails` |
| `REQ-026` | Each automation job (`send_emails`, `auto_advance_paid`, `submit_to_ryder`, `ryder_resubmit`, `poll_mailbox`) has a switch off, dry_run, or live in `app_settings.automation`; the Automation screen shows settings (addresses, timings), the email outbox, job runs, and the mailbox log, with job switches in a collapsed Advanced card. | Setting a job to dry_run records what would happen without sending or changing status. | SRC-001 "Portal automation" Migrations, "UI added"; SRC-002 steps 5, 6, "Rollback" |
| `REQ-027` | The Alerts screen shows one feed built from connection problems, job-run errors, failed emails, failed document jobs, mailbox errors, and unresolved needs-attention items for the last 30 days; the sidebar badge counts current connection problems plus the last 24 hours, polled every 2 minutes. | A failed email appears in Alerts and increments the badge. | SRC-001 "UI added" (Alerts); code `src/lib/alerts.js`, `src/pages/admin/AdminApp.jsx` |
| `REQ-028` | `check-connections` runs hourly (and on "Check now") and checks SMTP login, Gemini main and fallback models, Composio Gmail/Drive/Sheets accounts, Docufree downloader, PDF converter, and pg_cron timers, read-only; results are stored in `connection_status`; a change to broken raises an admin notification and a `connection_alert` email (not when SMTP itself is down); recovery raises a notification; each service card has "How to fix" guidance. | Breaking a key turns the card red and notifies the admin once. | SRC-001 "Portal automation" check-connections row, "UI added" (Connections); SRC-002 step 3 |
| `REQ-029` | Notifications are inserted by edge functions with an explicit audience (admin or customer) and client id; the NotificationBell in both portals shows only its role's audience, customer reads are RLS-scoped to their own client; there is no blanket DB status trigger. | Customer bell never shows admin-audience notifications. | SRC-001 "Notifications are ROLE-TARGETED"; code `src/components/NotificationBell.jsx` |
| `REQ-030` | Every insert, update, and delete on core tables is written to `audit_logs` by a generic trigger (before/after JSON), and edge functions add rows with the real human actor and note; every status change is appended to `invoice_timeline`; the admin Audit Logs screen reads `v_audit_logs` newest-first with actor names and persistent search. | A manual status action produces a trigger row and a function row with the admin as actor. | SRC-001 "Key Triggers", "Views", "Other UI"; code `src/pages/admin/AuditLogs.jsx` |
| `REQ-031` | Past Invoices lists finished invoices (Paid, Void, Cancelled) with source (portal upload vs before-portal Drive); Deleted Invoices lists archived invoices and lets the admin restore one (`restore-invoice`), which brings back the invoice but not its timeline, cheque links, or Ryder history. | Restoring a deleted invoice makes it reappear in Master. | SRC-001 "UI added", "Portal automation" restore-invoice row; SRC-005 `s2` callout; code `src/pages/admin/PastInvoices.jsx` |
| `REQ-032` | The How It Works screen explains every step, email in and out, screen, and status in plain language, reading timings and addresses live from `app_settings`; it must be updated whenever a flow, email, timing rule, or screen changes. | Changing `auto_paid_hours` changes the hours shown on the guide. | SRC-001 "UI added" (HowItWorks); SRC-005 whole file |
| `REQ-033` | Until n8n cutover completes, service-role callers can use `ingest-invoice`, `ingest-check`, `ingest-confirmation` (accepting the injected service_role key or any JWT whose role claim is service_role, otherwise 403); admin `match-confirmation` and `approve-batch` remain available; `import-drive-files` copies Drive files into Storage in batches. These are retired after cutover step 8. | A call with the anon key returns 403 "service role required". | SRC-001 "Auth bearer for ingest-* functions", "Edge Functions"; SRC-002 steps 7, 8 |

## UI, Journey, And QA Classification

| Requirement ID | UI-Bearing | Browser-Facing | Critical Journey | Regulated Evidence Needed | Quality Notes |
|---|---|---|---|---|---|
| `REQ-001` | yes | yes | yes | no | SM-001; FLOW-001; automatable unauthenticated smoke plus accessibility on login |
| `REQ-002` | yes | yes | yes | no | SM-001; FLOW-001; role isolation also covered by NFR-001 |
| `REQ-003` | yes | yes | no | no | FLOW-001; regression-prone (modal unmount on token refresh) |
| `REQ-004` | yes | yes | yes | no | SM-011; FLOW-002; multi-format files |
| `REQ-005` | no | no | yes | TBD | FLOW-002; validator unit tests (`validateInvoice`); financial data accuracy |
| `REQ-006` | yes | yes | no | no | SM-011; FLOW-002 |
| `REQ-007` | yes | yes | no | no | SM-011; FLOW-002; in-window preview |
| `REQ-008` | yes | yes | yes | no | SM-009; FLOW-003 |
| `REQ-009` | no | no | yes | TBD | FLOW-003; live email side effect, manual UAT on DEV with test recipients |
| `REQ-010` | no | no | yes | TBD | FLOW-004; quoted-text stripping and allow-list are high risk |
| `REQ-011` | yes | yes | yes | no | SM-009, SM-010; data-exposure check |
| `REQ-012` | yes | yes | no | no | SM-009; conflict INTAKE-GAP-003 |
| `REQ-013` | yes | yes | no | no | SM-003; FLOW-008 |
| `REQ-014` | yes | yes | no | no | SM-004; FLOW-008 |
| `REQ-015` | yes | yes | no | TBD | SM-003, SM-004; FLOW-008; triggers external emails |
| `REQ-016` | yes | yes | no | TBD | SM-003; FLOW-008; destructive, archive-first |
| `REQ-017` | yes | yes | no | TBD | SM-003; DB trigger; ADV numbers reconcile to bank transfers |
| `REQ-018` | yes | yes | no | no | SM-002; FLOW-009 |
| `REQ-019` | yes | yes | no | TBD | SM-002; FLOW-009; bank reconciliation control |
| `REQ-020` | yes | yes | yes | TBD | SM-005; FLOW-006; matching logic unit tests (`validateCheque`, `matchLinesToInvoices`) |
| `REQ-021` | yes | yes | no | no | SM-005; FLOW-006 |
| `REQ-022` | yes | yes | no | no | SM-006; FLOW-007 |
| `REQ-023` | no | no | yes | TBD | FLOW-004, FLOW-005; time-based, dry_run evidence on DEV |
| `REQ-024` | yes | yes | yes | TBD | SM-007; FLOW-004, FLOW-005; dedupe guarantees |
| `REQ-025` | yes | yes | yes | TBD | SM-007; FLOW-004, FLOW-005; mailbox log |
| `REQ-026` | yes | yes | no | no | SM-007; FLOW-010 |
| `REQ-027` | yes | yes | no | no | SM-008; FLOW-010 |
| `REQ-028` | yes | yes | no | no | SM-008; FLOW-010; external dependencies |
| `REQ-029` | yes | yes | no | no | SM-008; FLOW-010; role targeting |
| `REQ-030` | yes | yes | no | TBD | FLOW-008; NFR-007 auditability |
| `REQ-031` | yes | yes | no | no | FLOW-008 |
| `REQ-032` | yes | yes | no | no | must track flow changes |
| `REQ-033` | no | no | no | no | FLOW-011; guard-level contract tests; retired after cutover |

Regulated Evidence Needed is `TBD` where the requirement moves money or records financial state: no intake source names a regulatory regime, retention period, or evidence standard (INTAKE-GAP-015). `no` means no evidence need beyond normal QA.

## Acceptance Criteria

Use this section for business or user acceptance criteria that should be carried into low-level design, feature prompts, and `stages/test/acceptance-uat-matrix.md`.

| AC ID | Related Requirement | User Outcome Or Business Rule | Acceptance Criterion | UAT Needed | Source |
|---|---|---|---|---|---|
| `AC-001-1` | `REQ-001` | Sign in | Given a valid email and password, sign-in calls Supabase `signInWithPassword` and opens a portal. | yes | SRC-001 "Authentication" |
| `AC-001-2` | `REQ-001` | Bad credentials | Given an invalid password, an error message is shown and no portal is rendered. | yes | SRC-001 "Authentication" |
| `AC-001-3` | `REQ-001` | Sign out | The Sign Out control is at the bottom of the sidebar in both portals and returns the user to the sign-in page. | yes | SRC-001 "UI conventions" |
| `AC-002-1` | `REQ-002` | Admin route | A user whose `profiles.role` is admin sees the Admin portal navigation (Dashboard, Alerts, Invoices, Payments, System, Help groups). | yes | SRC-001 "Authentication", "UI added" |
| `AC-002-2` | `REQ-002` | Customer route | A user whose role is customer sees only Invoices to Advance, Advanced Invoices, and My Uploads. | yes | SRC-001 "Authentication"; SRC-005 `customer` |
| `AC-002-3` | `REQ-002` | Missing profile | A user with no profiles row does not receive admin data (RLS returns no rows); the fix is the backfill script. | no | SRC-001 "Known data fixes" |
| `AC-003-1` | `REQ-003` | No reload on focus | Switching browser tabs and returning does not show the loading screen or close an open modal. | yes | SRC-001 "UI conventions" |
| `AC-003-2` | `REQ-003` | Persistent tab | Refreshing the page reopens the same screen (`admin.page` or `customer.page`). | yes | SRC-001 "UI conventions" |
| `AC-003-3` | `REQ-003` | Persistent filters | Master search and status, Cheques search, Audit Logs search, and Dashboard date range survive screen switches and refresh until "Clear filters". | yes | SRC-001 "Filters persist" |
| `AC-004-1` | `REQ-004` | Accepted formats | PDF, image, Excel/CSV, and Google Sheet link uploads are accepted; several files can be submitted in one action. | yes | SRC-005 `s1` |
| `AC-004-2` | `REQ-004` | Storage location | A customer upload is stored in the `invoices` bucket under that customer's client folder, and the customer cannot read other clients' folders. | no | SRC-001 "Portal automation" Migrations |
| `AC-004-3` | `REQ-004` | Admin upload | An admin can upload from Master after choosing the customer. | yes | SRC-005 `s1` |
| `AC-005-1` | `REQ-005` | Auto-save | A file whose extracted fields pass every check creates exactly one invoice with status Uploaded. | yes | SRC-005 `s1` |
| `AC-005-2` | `REQ-005` | Arithmetic check | When charges plus parts do not equal total before taxes, or total plus taxes do not equal the grand total, no invoice is created and the job goes to Upload Review. | yes | SRC-001 "Portal automation" process-document row |
| `AC-005-3` | `REQ-005` | PO normalisation | A PO read as a letter O followed by digits is stored with a leading digit 0. | no | SRC-001 "Data facts", Migrations (`000007_fix_po_letter_o`) |
| `AC-006-1` | `REQ-006` | Same file | Uploading a file whose sha256 matches an existing live invoice marks it Duplicate and creates nothing. | yes | SRC-001 process-document row |
| `AC-006-2` | `REQ-006` | Same invoice number | Uploading a different file with an invoice number that already exists marks it Duplicate. | yes | SRC-005 `s1` |
| `AC-006-3` | `REQ-006` | After delete | After the original invoice is deleted, the same file is accepted as a new upload. | yes | SRC-001 process-document row; SRC-005 `s2` callout |
| `AC-007-1` | `REQ-007` | Outcome list | My Uploads shows each file with an outcome of added, duplicate, waiting for review, or failed, in customer wording. | yes | SRC-005 `customer` |
| `AC-007-2` | `REQ-007` | In-window preview | Preview of a picked file, View file, and View existing invoice open inside the upload window with "Back to upload", and the upload screen stays mounted. | yes | SRC-001 process-document row (FilePreview) |
| `AC-008-1` | `REQ-008` | Selectable invoices | Only Uploaded or Eligible invoices can be selected for an advance request. | yes | SRC-001 "Invoice Status Lifecycle" |
| `AC-008-2` | `REQ-008` | Batch number | Submitting creates one batch with a REQ-YYYY-NNN number linking all selected invoices. | yes | SRC-005 `s2` |
| `AC-008-3` | `REQ-008` | Status change | Selected invoices move to Payment Requested, shown to the customer as "Submitted". | yes | SRC-005 `statuses`; code `src/tokens.js` |
| `AC-009-1` | `REQ-009` | Email queued | One payment-request email to the configured RZR address is queued with the configured subject phrase and a table of invoice, PO, amount, and 97% advance. | yes | SRC-005 `s2`, `emails` |
| `AC-009-2` | `REQ-009` | No admin approval | Once that email is sent, invoices are Advance Confirmed and the batch is Approved without any admin action. | yes | SRC-001 submit-advance-request row; SRC-005 `s2` |
| `AC-009-3` | `REQ-009` | DEV safety | On DEV the subject phrase differs from PROD's so live n8n ignores DEV emails. | no | SRC-001 "Portal automation" Environments |
| `AC-010-1` | `REQ-010` | Approval reply | A reply from an allow-listed sender whose new text contains "Approved" or "Accepted" moves every invoice listed in the subject to Advance Agreed. | yes | SRC-005 `s3` |
| `AC-010-2` | `REQ-010` | Quoted text ignored | A reply whose only "Approved" appears in quoted earlier text does not change status. | yes | SRC-001 poll-mailbox row |
| `AC-010-3` | `REQ-010` | Other replies | Any other reply leaves statuses unchanged and sends a not-approved alert email to the admin alert address plus an admin bell notification. | yes | SRC-005 `s3`, `emails` |
| `AC-010-4` | `REQ-010` | Non-allow-listed sender | A reply from a sender not in `rzr_reply_senders` never moves an invoice to Advance Agreed. | yes | SRC-001 poll-mailbox row; migration `20261124000001_email_outbox.sql` |
| `AC-011-1` | `REQ-011` | No Ryder data | Customer pages show no Ryder confirmation, RZR confirmation, advance-paid, cheque, or Ryder columns. | yes | SRC-001 "Customer panel is Ryder-free" |
| `AC-011-2` | `REQ-011` | Friendly labels | Every status shown to the customer is the `CUSTOMER_STATUS_LABEL` mapping (for example Advance Confirmed shows "Pending Your Confirmation"). | yes | SRC-001 "Two-stage advance flow"; code `src/tokens.js` |
| `AC-011-3` | `REQ-011` | Advance visibility | The 97% advance amount shows a dash until status is Advance Confirmed or later. | yes | SRC-001 "Two-stage advance flow"; code `src/pages/customer/AdvancedInvoices.jsx` |
| `AC-012-1` | `REQ-012` | Remove allowed | A customer can remove an Uploaded or Eligible invoice; the action is refused for any other status. | yes | code `supabase/functions/delete-invoice/index.ts`; SRC-005 `s2` callout |
| `AC-012-2` | `REQ-012` | Archive first | A removed invoice is snapshotted to `deleted_invoices` before deletion and is visible to the admin in Deleted Invoices. | yes | SRC-001 delete-invoice row |
| `AC-013-1` | `REQ-013` | ADV search | Searching `ADV-12`, or `12` when that advance exists, lists exactly the invoices of that advance and shows count, invoice total, and advance total regardless of the Status filter. | yes | SRC-001 "Advance numbers", "Review fixes" |
| `AC-013-2` | `REQ-013` | Cheque search | Searching a cheque number lists the invoices that cheque pays. | yes | SRC-001 "Audit to-dos + cheque search" |
| `AC-013-3` | `REQ-013` | Status groups | Choosing "Overdue with Ryder" lists Acknowledged invoices whose due date is before today. | yes | code `src/lib/masterFilters.js`; SRC-005 `s6` |
| `AC-013-4` | `REQ-013` | Nav badge | The Master nav badge equals the live count of unresolved needs-attention rows. | no | SRC-001 "UI conventions" |
| `AC-014-1` | `REQ-014` | Timeline | The detail modal lists one timeline entry per status change in time order. | yes | SRC-001 "Key Triggers" |
| `AC-014-2` | `REQ-014` | Fields | The modal shows PO number, advance number, and customer and Ryder confirmation timestamps when present. | yes | SRC-001 "PO number", "Database Schema" |
| `AC-014-3` | `REQ-014` | File link | The file link opens a signed Storage URL, or the old Drive link for pre-portal invoices. | yes | SRC-001 "UI added" (FileLink) |
| `AC-015-1` | `REQ-015` | Advance paid manual | Mark Advance Paid sets Advance Paid only (never Paid) and queues the RZR "paid" email. | yes | SRC-001 "UI conventions"; SRC-005 `s4` |
| `AC-015-2` | `REQ-015` | Resubmit | Resubmit queues an immediate Ryder email; the invoice shows Resubmitted until the email is sent, then Submitted to Ryder. | yes | SRC-005 `s5`, `statuses` |
| `AC-015-3` | `REQ-015` | Send to Ryder | Sending from Audit To-Do accepts at most 25 invoices in Advance Paid, Submitted to Ryder, or Resubmitted, and queues one email per invoice with its PDF. | yes | code `supabase/functions/send-to-ryder/index.ts` |
| `AC-015-4` | `REQ-015` | Admin only | Status action functions reject non-admin callers. | no | SRC-001 "Edge Functions" |
| `AC-016-1` | `REQ-016` | Archive first | Each deleted invoice has a `deleted_invoices` snapshot and an `audit_logs` row. | yes | SRC-001 admin-delete-invoices row |
| `AC-016-2` | `REQ-016` | Limits | A request with more than 200 invoice ids is rejected. | no | SRC-001 admin-delete-invoices row |
| `AC-016-3` | `REQ-016` | Warning | Deleting an in-progress invoice requires ticking a confirmation that timeline, cheque links, Ryder submissions, and needs-attention rows will not be restored. | yes | SRC-001 admin-delete-invoices row |
| `AC-017-1` | `REQ-017` | Shared number | All invoices of a batch reaching Advance Agreed share one ADV number. | yes | SRC-001 "Advance numbers" |
| `AC-017-2` | `REQ-017` | Immutable | An ADV number, once set, is unchanged by any later status change. | no | SRC-001 "Advance numbers" |
| `AC-017-3` | `REQ-017` | Batch-less | An invoice without a batch reaching a paid-out stage gets its own ADV number. | no | SRC-001 "Advance numbers" |
| `AC-018-1` | `REQ-018` | One range | A single date range drives every tile and chart; changing it updates all of them. | yes | SRC-001 "Dashboard rebuilt" |
| `AC-018-2` | `REQ-018` | Margin | Total Profit equals the face value of Paid invoices in range times `fn_factoring_rate()` (0.03). | yes | SRC-001 "Dashboard rebuilt"; migration `20260619000001_dashboard_metrics.sql` |
| `AC-018-3` | `REQ-018` | Labels | Every tile and chart carries an RZR, Ryder, or Levisa party label. | yes | SRC-001 "Dashboard rebuilt"; brand spelling INTAKE-GAP-013 |
| `AC-019-1` | `REQ-019` | Cheque to-do | Exactly one to-do exists per cheque number; its amount is the cheque amount (maximum, not sum, of repeated rows). | yes | SRC-001 "One cheque to-do per check_number" |
| `AC-019-2` | `REQ-019` | Ryder no-confirmation | An invoice appears in "Ryder — no confirmation" when unconfirmed and resubmit count is at least 3 or 7 days have passed since Ryder submission, and disappears once Ryder confirms. | yes | SRC-001 "Third to-do column"; SRC-005 `s5` |
| `AC-019-3` | `REQ-019` | Batch submit | Ticking items only selects them; Submit calls `toggle-audit-todo` for each selected item, moves successes between tabs, and keeps failures selected. | yes | SRC-001 "Batch submit" |
| `AC-019-4` | `REQ-019` | Re-open | A verified advance or cheque to-do re-opens when another invoice joins that advance or another row arrives for that cheque number. | no | SRC-001 "Review fixes" |
| `AC-020-1` | `REQ-020` | Match and pay | Each cheque line that matches an open invoice by amount marks that invoice Paid without an approval step. | yes | SRC-005 `s7` |
| `AC-020-2` | `REQ-020` | Never pay unmatched | A line that cannot be matched safely leaves all invoices unchanged and raises a needs-attention alert and admin notification ("Cheque applied — please check"). | yes | SRC-001 process-document row; SRC-005 `s7` |
| `AC-020-3` | `REQ-020` | Unreadable | A cheque with no readable amount (or no number and no lines) goes to Upload Review and changes no invoice. | yes | SRC-001 process-document row |
| `AC-020-4` | `REQ-020` | Line correction | An admin can add or remove a cheque-to-invoice link from Audit To-Do; terminal-status rules are enforced. | yes | code `supabase/functions/fix-cheque-lines/index.ts` |
| `AC-021-1` | `REQ-021` | Invoice refs | Each cheque row shows the invoice numbers it pays. | yes | SRC-001 "PO number" (Cheques Invoice # column) |
| `AC-021-2` | `REQ-021` | File link | Each cheque row opens its file (Storage or legacy Drive). | yes | SRC-001 "UI added" (FileLink) |
| `AC-022-1` | `REQ-022` | Approve | Approve and save on a corrected invoice job creates the invoice and removes the job from the queue. | yes | SRC-005 `you` |
| `AC-022-2` | `REQ-022` | Retry and reject | Retry reading re-runs extraction; Reject creates nothing. | yes | SRC-005 `you` |
| `AC-022-3` | `REQ-022` | Badge | The Upload Review nav badge shows the count of jobs waiting for review. | no | SRC-005 `you`; code `src/pages/admin/AdminApp.jsx` |
| `AC-023-1` | `REQ-023` | Auto paid | With `auto_advance_paid` live, an invoice Advance Agreed for at least `auto_paid_hours` becomes Advance Paid within one scheduler cycle and RZR's "paid" email is queued. | yes | SRC-005 `s4` |
| `AC-023-2` | `REQ-023` | Ryder submit | With `submit_to_ryder` live, an invoice Advance Paid for at least `ryder_wait_days` is emailed to Ryder AP with its PDF and becomes Submitted to Ryder. | yes | SRC-005 `s5` |
| `AC-023-3` | `REQ-023` | Resend | With `ryder_resubmit` live, an unacknowledged invoice is resent every `resubmit_hours` counted from the last send, with no maximum, and its resend count increments. | yes | SRC-001 scheduler row; SRC-005 `s5` |
| `AC-023-4` | `REQ-023` | DEV allow-list | When `ryder_only_invoices` is set (DEV only), scheduled Ryder jobs act only on the listed invoices. | no | SRC-001 scheduler row; SRC-002 step 6 |
| `AC-024-1` | `REQ-024` | Dedupe | Queuing a second email with an existing dedupe key creates no second row. | no | SRC-001 send-emails row |
| `AC-024-2` | `REQ-024` | Retry | A failed send is retried up to 5 attempts and then shown as failed in Automation Emails. | yes | SRC-005 `emails` callout |
| `AC-024-3` | `REQ-024` | Hooks | Status changes that depend on an email (for example Advance Confirmed, Submitted to Ryder) happen only after that email is sent. | yes | SRC-001 send-emails row |
| `AC-025-1` | `REQ-025` | Unread only | Only unread messages are processed; each processed message is recorded once in `processed_emails` and marked read; a message that errors stays unread. | yes | SRC-001 poll-mailbox row; SRC-005 `emails` callout |
| `AC-025-2` | `REQ-025` | Ryder confirmation | A Docufree confirmation for a Submitted to Ryder invoice sets Acknowledged, stores the confirmation number, and sets a due date 60 days later. | yes | SRC-005 `s6` |
| `AC-025-3` | `REQ-025` | Idempotent | A confirmation for an already Acknowledged invoice changes nothing. | no | SRC-001 poll-mailbox row |
| `AC-026-1` | `REQ-026` | Off | A job set to off does nothing on its scheduled run. | yes | SRC-002 "Rollback" |
| `AC-026-2` | `REQ-026` | Dry run | A job set to dry_run records what it would do in job runs without sending email or changing status. | yes | SRC-002 steps 5, 6 |
| `AC-026-3` | `REQ-026` | Screen | The Automation screen shows settings, email outbox, job runs, and mailbox log, with job switches inside the collapsed Advanced card. | yes | SRC-001 "UI added"; SRC-002 intro |
| `AC-027-1` | `REQ-027` | Feed | Alerts lists items from the six source types for the last 30 days, newest first, each linking to where it is fixed. | yes | SRC-001 "UI added"; SRC-005 `you` |
| `AC-027-2` | `REQ-027` | Badge | The sidebar badge counts current connection problems plus alerts from the last 24 hours and refreshes every 2 minutes. | no | SRC-001 "UI added" |
| `AC-028-1` | `REQ-028` | Checks | A check run updates `connection_status` for SMTP, Gemini, Composio Gmail, Drive, Sheets, Docufree downloader, PDF converter, and pg_cron timers without sending anything. | yes | SRC-001 check-connections row; SRC-002 step 3 |
| `AC-028-2` | `REQ-028` | Break alert | A service changing to broken produces one admin notification and one `connection_alert` email (email skipped when SMTP is the broken service). | yes | SRC-001 check-connections row |
| `AC-028-3` | `REQ-028` | Recovery | A broken service returning to healthy produces a recovery notification. | no | SRC-001 check-connections row |
| `AC-029-1` | `REQ-029` | Audience | Admin bell shows only admin-audience notifications; customer bell shows only customer-audience notifications for that customer's client. | yes | SRC-001 "Notifications are ROLE-TARGETED" |
| `AC-029-2` | `REQ-029` | No blanket trigger | A status change by itself does not create a notification unless an edge function inserts one. | no | SRC-001 "Notifications are ROLE-TARGETED" |
| `AC-030-1` | `REQ-030` | Trigger row | Any insert, update, or delete on invoices, batches, clients, or needs_attention writes an `audit_logs` row with before/after JSON. | no | SRC-001 "Key Triggers" |
| `AC-030-2` | `REQ-030` | Actor row | Edge-function actions write a second row naming the human actor and the function as source. | no | SRC-001 "Key Triggers" |
| `AC-030-3` | `REQ-030` | Screen | Audit Logs shows newest-first entries with readable actor names and a persistent search. | yes | SRC-001 "Other UI", "Filters persist" |
| `AC-031-1` | `REQ-031` | Past | Past Invoices lists only Paid, Void, and Cancelled invoices. | yes | code `src/pages/admin/PastInvoices.jsx` |
| `AC-031-2` | `REQ-031` | Restore | Restoring a deleted invoice recreates it in Master; its timeline, cheque links, and Ryder history are not restored. | yes | SRC-005 `s2` callout |
| `AC-032-1` | `REQ-032` | Live values | Timings and addresses shown on How It Works equal the current `app_settings` values. | yes | SRC-001 "UI added"; SRC-005 `settings` |
| `AC-032-2` | `REQ-032` | Kept current | Any change to a flow, email, timing rule, or screen includes a matching How It Works update in the same change. | no | SRC-001 "UI added" |
| `AC-033-1` | `REQ-033` | Service role only | An `ingest-*` call with the anon key or a user JWT returns 403; a call with the service_role key or a service_role JWT succeeds. | no | SRC-001 "Auth bearer for ingest-* functions" |
| `AC-033-2` | `REQ-033` | Ryder confirmation ingest | `ingest-confirmation` with kind ryder stamps `ryder_confirmed_at` and conf number and advances Submitted to Ryder to Acknowledged, matching by invoice number only. | no | SRC-001 "Edge Functions" |
| `AC-033-3` | `REQ-033` | Drive import | `import-drive-files` reports a remaining count that reaches 0 when all files are copied. | no | SRC-002 step 7 |

## Non-Functional Requirements

- Performance: NFR-006 polling budgets: notification bell every 20s per charter (code uses 15s, INTAKE-GAP-004); alerts badge every 2 minutes; refresh-on-return only after 2 or more minutes away; automation cadences send-emails 2 min, poll-mailbox 5 min, scheduler 10 min, check-connections hourly (SRC-001 "UI conventions", "Portal automation"; SRC-005 `settings`). No throughput target is source-stated; volume is one customer.
- Security: NFR-001 RLS role isolation: admin sees all rows, customer sees only rows of clients it owns (`clients.owner_id`); Storage customers own only their client folder; cheques bucket admin only (SRC-001 "RLS", "Portal automation" Migrations). NFR-008 secrets only in function secrets and Vault; only the anon key in frontend env; service_role never in the frontend; no secret values in docs (SRC-001 "Environment Variables"; SRC-002 step 1). Mutations go through edge functions that verify the caller's role (SRC-001 "Key Patterns & Conventions").
- Accessibility: No accessibility standard is source-stated (INTAKE-GAP-015). Baseline expectation for QA: keyboard-reachable controls and labelled inputs on the sign-in screen; WCAG level TBD.
- Reliability: Emails are idempotent by dedupe key and retried up to 5 attempts; each inbound email is handled once; jobs are switchable off for rollback (SRC-001 "Portal automation"; SRC-002 "Rollback").
- Observability: Job runs, email outbox, mailbox log, connection status, and the Alerts feed expose automation health to the admin (SRC-001 "UI added").
- Data governance: NFR-007 auditability of every state change (audit_logs trigger plus function rows, invoice_timeline, deleted_invoices archive) (SRC-001 "Key Triggers", "Portal automation"). Retention period TBD.
- Compliance: None stated in sources (INTAKE-GAP-015). Regulated evidence needs are TBD.
- Operations: NFR-004 DEV/PROD separation and email safety: DEV-only `EMAIL_ALLOWED_DOMAINS`, `EMAIL_REDIRECT_TO`, `DISABLE_N8N_WEBHOOKS`, `ryder_only_invoices`, `mailbox_never_mark_read_from` must never be set on PROD; DEV uses test recipients and a distinct subject phrase; migrations applied DEV first, PROD at go-live; deploy script defaults to DEV and asks for confirmation for PROD (SRC-001 "Portal automation" Environments; SRC-002 steps 1, 5, 6). NFR-002 responsive layout: sidebar collapses into a hamburger drawer under 760px; tables wrapped in horizontal scroll (SRC-001 "UI conventions"). NFR-003 design tokens only: colours from `src/tokens.js`, inline styles, no Tailwind colour or spacing classes, lucide-react icons (SRC-001 "Design System", "Key Patterns & Conventions"). NFR-005 installable PWA (code `vite.config.js` VitePWA, `src/components/InstallPWA.jsx`; no intake source states it, INTAKE-GAP-014).
- Reporting: Dashboard figures use one shared date range and the named `fn_factoring_rate()` so metrics never drift (SRC-001 "Dashboard rebuilt").

Source-stated technology constraints preserved (not analyst-invented): React plus Vite, plain JS/JSX with no TypeScript in the frontend; Supabase Auth, Postgres, Storage, edge functions, pg_cron; inline styles with design tokens; Lucide React; Recharts as the only chart dependency; SMTP via Gmail App Password on port 465; Composio for Gmail read and Drive/Sheets; Gemini API; Docufree downloader and PDF converter services (SRC-001 header "Stack", "Dashboard rebuilt", "Portal automation").

## Assumptions, Risks, And TBDs

- Assumptions:
  - A1. Where the charter's dated sections disagree, the later section (2026-11-24 "Portal automation") reflects the approved current intent, and the as-built code confirms it (applies to REQ-009, REQ-010, REQ-012).
  - A2. `send-to-ryder` and `fix-cheque-lines`, present in code but not in the charter, are approved as-built additions (REQ-015, REQ-020; INTAKE-GAP-011).
  - A3. Installable PWA (NFR-005) is intended, based on code evidence only (INTAKE-GAP-014).
  - A4. The 97% advance rate and 3% factoring margin are fixed business rules (SRC-005 `settings`; SRC-001 "Dashboard rebuilt").
  - A5. Supabase Pro features are not available (user auto-memory note; not in intake).
- Risks:
  - R1. The charter still describes an `agree-advance` function and customer "Agree to 97%" button that do not exist; anyone following the charter would build or test the wrong flow (INTAKE-GAP-001).
  - R2. Master still contains the `approve-batch` batch-approval modal; its role after automation is unclear and could double-handle batches (INTAKE-GAP-002).
  - R3. PROD automation job states after the 2026-12-02 cutover progress are not recorded in any source; scheduled emails to Ryder may or may not be live (INTAKE-GAP-010).
  - R4. Email-driven state changes (RZR replies, Docufree confirmations) depend on Composio, Gmail, and external services outside the project's control.
  - R5. No automated tests exist at the snapshot; QA tooling arrives with CR-001.
- TBDs:
  - TBD-01. Confirm the email-reply path is the only way to reach Advance Agreed, and retire the agree-advance description in the charter (INTAKE-GAP-001). Owner: client (Brian) and developer.
  - TBD-02. Confirm whether the admin batch-approval modal is retained, for legacy Pending batches only, or removed (INTAKE-GAP-002).
  - TBD-03. Confirm customer delete eligibility: Uploaded only (guide) or Uploaded and Eligible (code) (INTAKE-GAP-003).
  - TBD-04. Confirm notification bell polling interval: 20s (charter) or 15s (code) (INTAKE-GAP-004).
  - TBD-05. Record current PROD job switch states and remaining go-live steps 4 to 8 (INTAKE-GAP-010).
  - TBD-06. Browser support matrix, accessibility level, compliance regime, regulated evidence and data retention (INTAKE-GAP-015).
  - TBD-07. Brand spelling "Levisa" vs "Lavisa" in dashboard labels (INTAKE-GAP-013).
  - TBD-08. Date at which the legacy ingest API (REQ-033) is removed.

## Downstream Notes

- Architecture: Preserve the source-stated stack constraints listed under Non-Functional Requirements; do not re-decide them. Design around the per-job automation switches, outbox dedupe, and archive-first deletes. Treat REQ-033 as a time-boxed legacy surface. Resolve TBD-02 before documenting the batch lifecycle.
- UI design: UI-bearing requirements map to screen mocks SM-001 to SM-011 per the backbone; reconstruct from the as-built UI because no design handoff exists. Apply NFR-002 (760px drawer) and NFR-003 (tokens only). The customer portal must stay Ryder-free (REQ-011).
- Quality: Critical journeys are REQ-001, 002, 004, 005, 008, 009, 010, 011, 020, 023, 024, 025 (FLOW-001 to FLOW-006). Email and time-based journeys need manual UAT on DEV with test recipients and dry_run evidence. Validators (`validateInvoice`, `validateCheque`) and cheque line matching are prime unit-test targets. Regulated evidence is TBD (TBD-06).
- Browser and project-tool capability considerations: No browser support matrix is stated; QA should at least cover a current Chromium desktop and a viewport under 760px. Authenticated browser journeys require DEV credentials and trigger live email side effects; keep them manual unless email is redirected on DEV.
- Planning: Delivery is brownfield; all slices S00 to S13 are implemented. Plan the governed change CR-001 (automated quality gate) and owner clarifications TBD-01 to TBD-08 as the open work items. Keep How It Works in step with any flow change (REQ-032).
