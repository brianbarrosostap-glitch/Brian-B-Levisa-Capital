# Flow

Process and experience flows for the Levisa Capital invoice factoring portal (brownfield as-built baseline, ADLC 2.1.0 run of 2026-12-14). Every flow below describes behavior observed in the running code and in the authoritative project charter; where the charter, the in-app guide, and the code disagree, the gap is recorded in "Dependencies And Open Gaps" instead of being silently resolved.

## Source Context

- Scope target: Levisa Capital invoice factoring portal — customer portal (RZR Inc), admin portal (Levisa), lifecycle automation engine (Supabase Edge Functions + pg_cron), legacy n8n ingest API until cutover.
- Source requirements:
  - `stages/plan/requirements/requirements.md` (REQ-001..REQ-033, NFR-001..NFR-008; present — refreshed 2026-12-14; IDs are fixed by `docs/levisa-adlc-run-backbone.md` section 3)
  - `docs/levisa-adlc-run-backbone.md` sections 2 (actors), 3 (REQ IDs), 4 (FLOW IDs and the invoice lifecycle enum)
- Intake source paths:
  - `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` (Source of status lifecycle, two-stage advance flow, notifications, advance numbers, audit to-dos, portal automation table, timings, data facts)
  - `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt` (Source of the plain-language seven-step lifecycle, email in/out tables, "when the system needs you", status meanings, settings)
  - `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md` (Source of PROD cutover sequencing that affects FLOW-011)
  - `stages/00-project-intake/codebase/README.md` (codebase manifest; current behavior verified directly in repo code: `src/App.jsx`, `src/pages/admin/AdminApp.jsx`, `src/pages/customer/CustomerApp.jsx`, `supabase/functions/*/index.ts`, `supabase/functions/_shared/*.ts`, `supabase/migrations/*.sql`)
  - Note: `stages/00-project-intake/intake-analysis/intake-analysis.md` does not exist in this run; direct raw-source review was explicitly authorized by the run instruction and the run backbone section 1.
- Current behavior vs intended behavior: the product is live, so the as-built behavior is the approved baseline (backbone section 1, "brownfield as-built baseline"). No flow change is promoted by this activity. The only governed change in this run (CR-001, automated quality gate) adds test tooling and does not alter any business flow.
- Last updated: 2026-12-14T14:40:26+05:30
- Maintained by: `agents/business-analyst.md`

## Flow Inventory

| Flow ID | Flow Name | Primary Actor | Trigger | Outcome | E2E Candidate | UAT Critical |
|---|---|---|---|---|---|---|
| `FLOW-001` | Sign in and route by role | ACT-ADMIN, ACT-CUSTOMER | User opens the portal URL | Admin portal or customer portal rendered from `profiles.role`; session survives tab focus / token refresh | yes (automated unauthenticated login smoke; authenticated routing manual on DEV) | yes |
| `FLOW-002` | Customer invoice upload and extraction | ACT-CUSTOMER (also ACT-ADMIN on behalf of a client) | "Upload invoice" on Invoices to Advance, My Uploads, or Master | Invoice created at `Uploaded`, or job `needs_review` / `duplicate` / `failed` shown on My Uploads | yes (manual on DEV — needs Gemini + Storage) | yes |
| `FLOW-003` | Advance request, RZR payment-request email, Advance Confirmed | ACT-CUSTOMER, then ACT-SYSTEM | Customer ticks invoices and presses Submit | Batch REQ-YYYY-NNN; invoices `Payment Requested` then `Advance Confirmed` once the email is sent; batch `Approved` | yes (manual on DEV — live email side effect) | yes |
| `FLOW-004` | RZR approval reply, Advance Agreed, 12h to Advance Paid, RZR paid email | ACT-RZR-MAILBOX, then ACT-SYSTEM | RZR replies to the payment-request email | Invoices `Advance Agreed` + ADV number; after 12h `Advance Paid` + "Invoice :- … is Paid" email to RZR | no (mailbox-driven; manual UAT) | yes |
| `FLOW-005` | Ryder submission at 7 days, 48h resends, Docufree confirmation | ACT-SYSTEM, ACT-RYDER | Invoice has been `Advance Paid` for 7 days | Invoice PDF emailed to Ryder AP; resent every 48h from the last send until Docufree confirmation moves it to `Acknowledged` with a 60-day due date | no (scheduler + mailbox; manual UAT) | yes |
| `FLOW-006` | Cheque upload, line matching, Paid or alert | ACT-ADMIN | "Upload cheques" on Cheques or from Audit To-Do | Cheque row + `cheque_invoices` lines; matched invoices `Paid`; unmatched lines raise alert + admin notification | yes (manual on DEV — needs Gemini) | yes |
| `FLOW-007` | Admin Upload Review resolution | ACT-ADMIN | A `document_jobs` row is `needs_review` or `failed` | Job approved (record saved with corrected fields), retried, or rejected | yes (manual on DEV) | yes |
| `FLOW-008` | Admin manual status actions, bulk delete, restore | ACT-ADMIN | Row menu / detail modal action, bulk "Delete selected", Deleted Invoices "Restore" | Status override with audit row (and email where the action implies one); archive-first delete; restore of the invoice row | yes (manual on DEV) | yes |
| `FLOW-009` | Dashboard review and audit to-do verification | ACT-ADMIN | Admin opens Dashboard / changes date range / ticks to-dos and presses Submit | Date-filtered metrics; to-dos verified or re-opened via `toggle-audit-todo`; manual send to Ryder | yes (manual on DEV) | yes |
| `FLOW-010` | Alerts, connection health, notifications | ACT-SYSTEM, ACT-ADMIN, ACT-CUSTOMER | Hourly health check, any job / email / upload failure, any role-targeted notification | Alerts feed and badge, Connections cards, bell notifications per audience | yes (manual on DEV) | yes |
| `FLOW-011` | Legacy n8n ingest (service role) | ACT-N8N | n8n workflow calls an `ingest-*` function with the service-role bearer | Invoice / cheque / confirmation recorded exactly as the portal pipeline would | no (machine API; contract-level checks only) | no (retired at cutover; regression only until then) |

## Start And End Conditions

- Start conditions:
  - FLOW-001: a Supabase Auth user exists; for a usable portal the user has a `profiles` row (created by `on_auth_user_created` or `BACKFILL_PROFILES.sql`) and, for customers, a `clients` row with `owner_id` equal to the user id.
  - FLOW-002: signed-in customer (own client folder `invoices/{client_id}/…`) or admin (chooses the client); a supported file (PDF, photo, Excel/CSV, Google Sheet link).
  - FLOW-003: at least one own invoice at `Uploaded` or `Eligible`; `app_settings.rzr_email` set; `automation.send_emails` not `off` for the email to leave.
  - FLOW-004: invoices at `Advance Confirmed` whose numbers appear in the reply subject; sender in `app_settings.rzr_reply_senders`; `automation.poll_mailbox` = `live`; for the 12h step `automation.auto_advance_paid` = `live`.
  - FLOW-005: invoice at `Advance Paid` with `advance_paid_at` at least `ryder_wait_days` (7) old and a PDF in Storage (`pdf_path`, or Drive fallback); `automation.submit_to_ryder` / `ryder_resubmit` = `live`; `app_settings.ryder_ap_email` set.
  - FLOW-006: admin session; cheque photo or PDF; target invoices exist (normally `Acknowledged` or later in the Ryder stage).
  - FLOW-007: at least one `document_jobs` row with status `needs_review` or `failed`.
  - FLOW-008: admin session; an invoice row (or a `deleted_invoices` row for restore).
  - FLOW-009: admin session; dashboard SQL functions deployed (`dashboard_metrics`, `dashboard_volume`, `fn_factoring_rate`); audit to-dos created by DB triggers.
  - FLOW-010: pg_cron timers registered (`send-emails` every 2 min, `poll-mailbox` every 5 min, `scheduler` every 10 min, `check-connections` hourly at minute 7) with the Vault `project_url` + `internal_secret`.
  - FLOW-011: n8n still live on PROD (pre-cutover) and holding the service-role key.
- End conditions:
  - FLOW-001: correct portal rendered, or an explicit error screen (no profile / unknown role) with Sign Out.
  - FLOW-002: `document_jobs` in a final state `added | duplicate | needs_review | failed`; on `added` an `invoices` row at `Uploaded` with `storage_path`, `pdf_path`, `file_sha256`.
  - FLOW-003: batch `Approved`, invoices `Advance Confirmed`, customer notification "Advance approved — REQ-…", or (email failed after 5 attempts) invoices left at `Payment Requested` with an admin notification.
  - FLOW-004: invoices `Advance Paid`, `advance_paid_at` stamped, RZR "paid" email queued; or a not-approved alert to the admin.
  - FLOW-005: invoice `Acknowledged` with `ryder_conf_number`, `ryder_confirmed_at`, `due_date` = confirmation + 60 days. Unlimited resends otherwise (no terminal failure state).
  - FLOW-006: matched invoices `Paid` (`paid_at`, `ryder_paid_at`), audit to-do for the cheque, warnings as `needs_attention` + notification; unreadable cheques in Upload Review.
  - FLOW-007: job `added` (record saved), `processing` again (retry), or `rejected` (customer sees "Not accepted").
  - FLOW-008: new status + timeline + audit rows; deleted invoices only in `deleted_invoices`; restored invoice back in `invoices` without its cascaded history.
  - FLOW-009: to-dos moved between "To verify" and "Verified"; failures stay selected for retry.
  - FLOW-010: `connection_status` upserted; notification/email sent once on break and once on recovery; alerts visible for 30 days.
  - FLOW-011: same persisted outcome as the portal path, or a 403 "service role required".

## Main Flow

### `FLOW-001` - Sign in and route by role (REQ-001, REQ-002, REQ-003)

1. User opens the portal; `App.jsx` calls `supabase.auth.getSession()` and subscribes to `onAuthStateChange` (loading splash while the session is `undefined`).
2. No session → single Login page; user submits email + password → `supabase.auth.signInWithPassword` (no other auth method exists).
3. On a session, `App.jsx` reads `profiles.role, full_name, initials` for `session.user.id` — keyed on the user id only, so token refresh / tab focus never re-fetches or unmounts the portal.
4. `role = admin` → AdminApp (grouped sidebar: Overview, Invoices, Payments, System, Help); `role = customer` → CustomerApp (Invoices to Advance, Advanced Invoices, My Uploads).
5. The last screen is restored from `localStorage` (`admin.page` / `customer.page`); persisted filters restore through `usePersistentState`.
6. Returning to the tab after 2+ minutes triggers a quiet background refresh (`useRefreshOnReturn`) — rows stay on screen.
7. Sign Out (bottom of the sidebar) calls `supabase.auth.signOut()` → Login.

### `FLOW-002` - Customer invoice upload and extraction (REQ-004, REQ-005, REQ-006, REQ-007)

1. Customer (or admin, choosing the client) opens the upload window, picks one or more files or pastes a Google Sheet link; "Preview" renders each file inside the window.
2. The portal uploads the file to Storage bucket `invoices` under `{client_id}/uploads/…` and calls `process-document` `{kind:'invoice', storage_path, original_filename, client_id?}` (or `{sheet_url}`).
3. `process-document` creates a `document_jobs` row (`processing`), computes `file_sha256`, and runs the duplicate check: an earlier upload counts only if its invoice still exists.
4. Extraction: PDF/photo → Gemini; Excel/CSV/Sheet → SheetJS label parser plus a PDF copy via the converter service (Sheet links exported through Composio). RZR's sheet date is read at upload time (`=TODAY()` cell).
5. Validation: invoice number, grand total, invoice date, PO number (letter O normalised to 0), Ryder vendor number when configured, charges + parts = total before taxes, total + taxes = grand total. On a failed check the document is re-read once with the fallback model.
6. All checks pass → `createInvoice` inserts the invoice at `Uploaded` (existing invoice number = duplicate, never overwritten) → job `added`.
7. Any check still failing → job `needs_review` (no invoice yet) + admin notification "Upload needs review" → continues in FLOW-007.
8. Customer sees each result on My Uploads with friendly labels and in-window "View file" / "View existing invoice".

### `FLOW-003` - Advance request, RZR payment-request email, Advance Confirmed (REQ-008, REQ-009, REQ-011)

1. On Invoices to Advance the customer ticks invoices (only `Uploaded` / `Eligible`) and presses Submit.
2. `submit-advance-request` (customer JWT) verifies ownership and status, creates a `batches` row with REQ-YYYY-NNN, sets invoices `Payment Requested`, links them to the batch.
3. It queues one `payment_request` email in `email_outbox` to `app_settings.rzr_email`, subject "Payment Request for #…" with a table of invoice, PO, amount and 97% advance, asking for "Approved" or "Accepted"; dedupe key prevents a second email for the same batch.
4. `send-emails` sends over SMTP (immediately via kick, else the 2-minute cron).
5. After-send hook `payment_request`: invoices `Payment Requested` → `Advance Confirmed` (`confirmed_at`), batch `Pending` → `Approved`, audit row (source `send-emails`), customer notification "Advance approved — REQ-…". No admin approval step exists in this path.
6. Customer sees "Submitted" until approval, then "Pending Your Confirmation"; the 97% advance amount appears only from `Advance Confirmed` onward; no Ryder data is ever shown.

### `FLOW-004` - RZR approval reply, Advance Agreed, 12h to Advance Paid, RZR paid email (REQ-010, REQ-023, REQ-024)

1. `poll-mailbox` (cron every 5 min) reads only UNREAD mail through Composio; `processed_emails` guarantees each message is handled once.
2. A reply from an allow-listed RZR sender: invoice numbers are taken from the subject; quoted text is stripped and only the NEW text is tested for "Approved" / "Accepted".
3. Approval → `markAdvanceAgreed`: invoices `Advance Confirmed` → `Advance Agreed`; DB trigger stamps `advance_agreed_at` and `trg_assign_advance_number` gives the batch one ADV-NNNN number and creates the "advance vs bank transfer" audit to-do. The email is marked read.
4. `scheduler` (cron every 10 min), job `auto_advance_paid`: invoices `Advance Agreed` for at least `auto_paid_hours` (12) → `Advance Paid` (`advance_paid_at`), audit row, `advance_paid` email "Invoice :- … is Paid" queued to RZR.
5. Customer sees "Advance Approved" then "Paid".

### `FLOW-005` - Ryder submission at 7 days, 48h resends, Docufree confirmation (REQ-023, REQ-024, REQ-025)

1. `scheduler` job `submit_to_ryder`: invoices `Advance Paid` for at least `ryder_wait_days` (7), at most 10 per run → one `ryder_submit` email per invoice to `app_settings.ryder_ap_email`, subject "#{invoice number}", invoice PDF attached; dedupe key per invoice and attempt.
2. After-send hook `ryder_submit`: `Advance Paid` / `Resubmitted` → `Submitted to Ryder`, `ryder_submitted_at` stamped.
3. Job `ryder_resubmit`: `Submitted to Ryder` / `Resubmitted`, `ryder_confirmed_at` null, last send (`last_resubmitted_at`, else `ryder_submitted_at`) at least `resubmit_hours` (48) ago → `ryder_resubmit` email; after-send hook increments `resubmit_count`, stamps `last_resubmitted_at`, and returns a `Resubmitted` invoice to `Submitted to Ryder`. No limit until acknowledged.
4. After 3 sends or 7 days without confirmation, Dashboard → Audit To-Do → "Ryder — no confirmation" lists the invoice (computed live in `AuditTodos.jsx`).
5. Docufree email "Invoice Confirmation from Ryder #conf" from a `ryder_confirmation_senders` address → `poll-mailbox` opens the "View Invoice" link through the Docufree downloader, reads "Invoice #" from the PDF text (or, for a confirmation without the link, matches portal invoice numbers in the text).
6. `applyRyderConfirmation`: invoice → `Acknowledged`, `ryder_conf_number`, `ryder_confirmed_at`, `due_date` = today + 60 days; a repeated confirmation is a no-op (due date is never pushed out).

### `FLOW-006` - Cheque upload, line matching, Paid or alert (REQ-020, REQ-021)

1. Admin uploads one or more cheque photos/PDFs on Cheques (or Audit To-Do → Cheques → Upload) to bucket `cheques`; portal calls `process-document {kind:'cheque'}`.
2. Gemini reads cheque number, date, total, batch number and every remittance line (invoice number + amount paid).
3. Unreadable (no amount, or neither number nor lines) → job `needs_review` → FLOW-007. Otherwise the cheque is applied at once (client decision 2026-11-24: no approval step).
4. `matchLinesToInvoices` matches each line by AMOUNT across the whole cheque: as read → exact amount among named and near-number open invoices → one-digit amount misread → genuine short-pay.
5. `ingestCheque` writes one `cheques` row per physical cheque and one `cheque_invoices` row per line with the amount; matched invoices → `Paid` (`paid_at`, `ryder_paid_at`, `due_date` cleared). Unmatched lines are never marked Paid.
6. `trg_cheque_todo` creates one "cheque vs bank deposit" to-do per `check_number`.
7. Warnings (unmatched line, short pay, totals that don't add up) → `needs_attention` (cheque-anchored allowed) + admin notification "Cheque applied — please check".

### `FLOW-007` - Admin Upload Review resolution (REQ-022)

1. Sidebar Upload Review badge counts `document_jobs` in review statuses (polled every 30 s); admin opens the queue.
2. Admin previews the file in-window and sees the failed checks and the extracted fields.
3. Approve: `review-document {action:'approve', fields}` saves with the corrected fields (invoice: number, PO, unit, date, amount; cheque: number, date, batch, amount, lines) → job `added`; cheques then follow FLOW-006 steps 4-7.
4. Retry: `review-document {action:'retry'}` re-runs `processJob` → back into FLOW-002/FLOW-006 extraction.
5. Reject: `review-document {action:'reject', note}` → job `rejected`; the customer sees "Not accepted" on My Uploads.

### `FLOW-008` - Admin manual status actions, bulk delete, restore (REQ-013, REQ-014, REQ-015, REQ-016, REQ-017, REQ-031)

1. Admin searches Master by invoice #, PO, unit, cheque # or ADV number (`ADV-12` or a bare 1-4 digit number filters to that advance exactly and shows count, invoice total, advance total) and/or a status group; filters persist.
2. Opening a row shows InvoiceDetailModal: fields, PO, file links (signed Storage URL, Drive fallback), timeline, confirmations.
3. Row menu / modal actions call `mark-invoice-status` (`set_status` generic plus `mark_advance_paid`, `mark_ryder_paid`, `mark_paid_override`, `resubmit`, `set_void`): manual `Advance Paid` queues the RZR "paid" email; `Resubmitted` queues an immediate Ryder email; each writes timeline + audit rows. Row actions show a spinner, busy pill and toast.
4. Delete: row menu "Delete Invoice" or checkbox bulk "Delete selected" (max 200) → confirm dialog (requires a tick for in-progress statuses and warns that cascaded history is not restorable) → `admin-delete-invoices` archives each invoice to `deleted_invoices` first, then deletes; result lists `deleted` and `failed`.
5. Restore: Deleted Invoices → "Restore" → `restore-invoice {deleted_id}` → invoice row back in `invoices`.
6. Past Invoices lists `Paid`, `Void`, `Cancelled` (read-only).

### `FLOW-009` - Dashboard review and audit to-do verification (REQ-018, REQ-019)

1. Admin opens Dashboard; the sticky date range (preset or custom, persisted) drives `dashboard_metrics(p_start,p_end)` and `dashboard_volume(...)` — filtered by `invoice_date`; tiles carry RZR / Ryder / Lavisa party tags; Total Profit uses `fn_factoring_rate()` (3%).
2. Clicking a tile opens Master with the matching status group pre-set.
3. Audit To-Do (not date-filtered) shows three columns: Advances (ADV total vs bank transfer), Cheques (cheque amount vs bank deposit, grouped by `check_number`), Ryder — no confirmation.
4. Admin ticks items (selection only, "Select all" per column) and presses Submit in the sticky action bar → parallel `toggle-audit-todo` calls (`done:true` from "To verify", `done:false` to re-open) → reload; failures stay selected.
5. From the Ryder column, admin may send selected invoices to Ryder now → `send-to-ryder` (max 25, one email per invoice) → FLOW-005 after-send hooks.
6. From the Cheques column, "Fix invoices" calls `fix-cheque-lines` (add / remove an invoice link) when the AI misread a line.

### `FLOW-010` - Alerts, connection health, notifications (REQ-026, REQ-027, REQ-028, REQ-029)

1. `check-connections` (hourly at minute 7, or "Check now") runs read-only checks: SMTP login, Gemini main + fallback model, Composio Gmail/Drive/Sheets account status, Docufree downloader, PDF converter, pg_cron recency (`cron_status()`).
2. Results upsert `connection_status`; a change to broken → admin notification + `connection_alert` email (not when SMTP itself is down); recovery → notification.
3. Alerts screen builds one feed client-side (last 30 days) from `connection_status`, `job_runs` errors, failed `email_outbox`, failed `document_jobs`, `processed_emails` errors, unresolved `needs_attention`; sidebar badge = current connection problems + last 24 h (polled every 2 min).
4. Edge functions insert role-targeted `notifications` (`audience` admin or customer, `client_id`); NotificationBell polls every 20 s, filtered by role and RLS; reading marks them read.
5. Automation screen: settings (addresses, timings), per-job switch `off | dry_run | live` under "Advanced", email outbox (send queued now / test email), job runs, mailbox log.

### `FLOW-011` - Legacy n8n ingest (service role) (REQ-033)

1. n8n (Drive or Gmail trigger) extracts data and calls `ingest-invoice`, `ingest-check`, or `ingest-confirmation` with the service-role bearer.
2. `isServiceRole` accepts the exact injected key or any JWT whose `role` claim is `service_role`; anything else → 403.
3. `ingest-invoice` upserts the invoice (with `drive_file_id/url`, `po_number`); `ingest-check` creates the cheque, matches by `invoice_number`, links `cheque_invoices`, advances matched invoices, raises a cheque-only `needs_attention` when unmatched; `ingest-confirmation` stamps customer or Ryder confirmation by `invoice_number`.
4. Admin-triggered legacy helpers remain: `match-confirmation`, `approve-batch` (keeps invoices at `Advance Confirmed`).
5. At PROD cutover (`docs/GO_LIVE.md`) n8n workflows are switched off and these functions become regression-only.

## Alternate And Exception Flows

| Flow ID | Condition | Behavior | Resolution |
|---|---|---|---|
| `FLOW-001A` | Auth user has no `profiles` row (PGRST116) | Error screen "Couldn't load your account" with Sign Out & Retry | Data fix: run `BACKFILL_PROFILES.sql` (charter Known data fixes) |
| `FLOW-001B` | Customer has no `clients.owner_id` link | Customer portal renders but shows zero rows | Data fix: link `clients.owner_id` (charter Known data fixes) |
| `FLOW-001C` | Profile role is neither admin nor customer | "Access error" screen with Sign Out | Admin corrects `profiles.role` |
| `FLOW-001D` | Wrong password | Login shows the Supabase error; no portal state | User retries |
| `FLOW-002A` | Same file already uploaded and its invoice still exists, or invoice number already exists | Job `duplicate`; nothing created; "View existing invoice" offered | None needed; after a delete the same file may be uploaded again |
| `FLOW-002B` | A validation check fails after the fallback re-read | Job `needs_review`, admin notification | FLOW-007 |
| `FLOW-002C` | Converter, Gemini, Composio or Storage error | Job `failed` with `status_reason`; admin notification; Alerts entry | FLOW-007 retry, or fix the connection (FLOW-010) |
| `FLOW-003A` | Selected invoice not owned or not `Uploaded`/`Eligible` | `submit-advance-request` rejects the whole request (4xx) | Customer reselects |
| `FLOW-003B` | Payment-request email fails | Retries with backoff 1, 5, 15, 60 min; after 5 attempts `failed` + admin notification; invoices remain `Payment Requested` | Admin fixes the address/SMTP, then "Send queued now" in Automation |
| `FLOW-003C` | Email sent but after-send hook fails | Email stays `sent` (never re-sent); `last_error` "after-send: …" + admin notification | Admin applies the status manually in Master (FLOW-008) |
| `FLOW-003D` | Customer deletes an invoice before requesting | `delete-invoice` archives to `deleted_invoices`, deletes the row, notifies admin; allowed only at `Uploaded`/`Eligible` | Admin may restore (FLOW-008) |
| `FLOW-003E` | Customer "removes" an invoice from view | Hidden in `localStorage` (`customer.hiddenInvoices`) only; no DB change | Clearing browser storage shows it again |
| `FLOW-004A` | Reply without "Approved"/"Accepted" in new text | No status change; `not_approved_alert` email to `admin_alert_email` + admin notification | Admin follows up with RZR |
| `FLOW-004B` | Sender not allow-listed, or no invoice numbers in subject | Recorded in mailbox log as skipped/ignored | None; add the sender in Automation → Settings if legitimate |
| `FLOW-004C` | Job switch `dry_run` | Reports what would happen in `job_runs`; no writes, mail not marked read | Switch to `live` |
| `FLOW-004D` | Admin marks Advance Paid before 12h | `mark-invoice-status` → `Advance Paid` + same RZR email | Scheduler then skips the invoice |
| `FLOW-005A` | PDF cannot be prepared for the Ryder email | One open `needs_attention` "Ryder email could not be prepared" per invoice (no repeat every 10 min) | Admin fixes the file (import or re-upload) |
| `FLOW-005B` | Admin needs an immediate resend | Master → Resubmit (`Resubmitted` until the email leaves) or Audit To-Do → send to Ryder | Hook returns status to `Submitted to Ryder` |
| `FLOW-005C` | Confirmation PDF unreadable or invoice not found | `processed_emails` error; email stays unread; Alerts entry | Admin investigates; legacy `match-confirmation` remains available |
| `FLOW-005D` | Acknowledged invoice passes `due_date` without cheque | Counts as Overdue: Dashboard Needs Attention + Master "Overdue with Ryder" | Admin chases Ryder |
| `FLOW-006A` | Cheque line matches no invoice | Line stored, invoice not marked Paid; alert + notification | Audit To-Do "Fix invoices" (`fix-cheque-lines`) |
| `FLOW-006B` | Same physical cheque arrives as several rows (n8n) | One to-do per `check_number`; cheque amount = max, never a sum | Automatic (view + client grouping) |
| `FLOW-006C` | Verified cheque/advance to-do gains a new row / invoice | To-do re-opened by trigger | Admin re-verifies |
| `FLOW-007A` | Retry fails again | Job returns to `needs_review` / `failed` | Admin approves with typed fields or rejects |
| `FLOW-008A` | Bulk delete partially fails | Per-invoice `{deleted, failed}`; failures listed in the dialog | Admin retries the failed ones |
| `FLOW-008B` | Restore after admin delete | Invoice row only; timeline, `cheque_invoices`, Ryder send history, `needs_attention` not restored | Accepted limitation (dialog warns before delete) |
| `FLOW-009A` | Some to-do toggles fail on Submit | Failed items stay selected | Admin presses Submit again |
| `FLOW-010A` | SMTP itself is broken | Notification only (no alert email) | Follow the Connections "How to fix" text |
| `FLOW-010B` | pg_cron timers stopped | `cron` connection error | Re-run the cron migration / Vault check |
| `FLOW-011A` | Wrong key (anon instead of service_role) or stale deployment | 403 "service role required" | Use the service-role key or redeploy the function |

## Data And Integration Touchpoints

- Inputs:
  - Files: invoice PDF / photo / Excel / CSV / Google Sheet link (FLOW-002); cheque photo / PDF (FLOW-006).
  - Emails read (FLOW-004, FLOW-005): RZR replies; Docufree "Invoice Confirmation from Ryder #…".
  - Settings (`app_settings`): `rzr_email`, `rzr_reply_senders`, `ryder_ap_email`, `ryder_confirmation_senders`, `admin_alert_email`, `auto_paid_hours` (12), `ryder_wait_days` (7), `resubmit_hours` (48), `automation` per-job switches, `mailbox_mark_read`, DEV-only `mailbox_never_mark_read_from` and `ryder_only_invoices`.
  - Fixed rules: advance rate 97% (generated `advance_amount`), fee 3% (`fn_factoring_rate()`), due date 60 days after confirmation, outbox max 5 attempts, unconfirmed to-do at 3 sends or 7 days.
- Outputs:
  - Status changes on `invoices` (timeline rows by `trg_invoice_status_log`, audit rows by `record_audit_log` plus function rows with the real actor).
  - Emails sent (`email_outbox`): `payment_request` (to RZR, "Payment Request for #…"), `advance_paid` (to RZR, "Invoice :- … is Paid"), `ryder_submit` / `ryder_resubmit` (to Ryder AP, "#{invoice}", PDF attached), `not_approved_alert` and `connection_alert` (to admin), `test`.
  - Records: `batches`, `document_jobs`, `cheques`, `cheque_invoices`, `audit_todos`, `needs_attention`, `notifications`, `deleted_invoices`, `job_runs`, `processed_emails`, `connection_status`.
- External systems:
  - Supabase Auth, Postgres, Storage (`invoices`, `cheques`), Vault, pg_cron.
  - SMTP (Gmail App Password, port 465).
  - Composio (Gmail read + mark read; Drive/Sheets for Sheet links and one-time import).
  - Google Gemini API (main + fallback model).
  - Docufree PDF downloader and the Excel-to-PDF converter service.
  - Legacy n8n (until cutover).

## QA And Evidence Touchpoints

| Flow ID | Persona / Role Variant | Test Data Setup | External Dependency Setup | Evidence To Capture | Notes |
|---|---|---|---|---|---|
| `FLOW-001` | admin; customer; user without profile; unknown role | DEV auth users with `profiles` rows; one customer linked via `clients.owner_id` | Browser (Chromium via playwright-core) against `vite preview`; DEV Supabase | Login screen screenshot + axe result (automated); manual screenshots of both portals and the error screens | E2E Candidate: login smoke automated (TS-05, TS-06); UAT Critical |
| `FLOW-002` | customer; admin uploading for a client | Clean PDF, failing-arithmetic PDF, Excel with `=TODAY()`, duplicate file, file of a deleted invoice | Gemini key, converter, Composio Sheets on DEV | `document_jobs` final status, My Uploads screenshot, Upload Review notification; validator unit-test results (`validateInvoice`) | E2E Candidate (manual); UAT Critical; data-quality validation |
| `FLOW-003` | customer | Two `Uploaded` invoices owned by the DEV customer | DEV SMTP with `EMAIL_REDIRECT_TO` / allow-list; `rzr_email` = DEV test recipient; subject phrase "DEV Advance Approval for" | Batch REQ number, `email_outbox` row `sent`, invoices `Advance Confirmed`, customer notification, Advanced Invoices screenshot (no Ryder data) | UAT Critical; live email side effect keeps it manual |
| `FLOW-004` | RZR approver (test address in `rzr_reply_senders`) | Invoices at `Advance Confirmed` | DEV Gmail via Composio; `poll_mailbox` = live; shortened `auto_paid_hours` allowed on DEV | `processed_emails` row, mail marked read, ADV number, `advance_agreed_at`, then `Advance Paid` + `advance_paid` email | UAT Critical; never test with a sender on the PROD mailbox phrase |
| `FLOW-005` | system; Ryder test sender | Invoice at `Advance Paid` with old `advance_paid_at`; `ryder_only_invoices` (DEV only) | DEV Ryder AP = test recipient; Docufree downloader reachable | `ryder_submit` email with PDF, `ryder_submitted_at`, `resubmit_count` increments, `Acknowledged` + `due_date` | UAT Critical; time-based — set timestamps on DEV rather than waiting |
| `FLOW-006` | admin | Invoices at `Acknowledged`; cheque image covering exact, misread-number, short-pay lines | Gemini on DEV | `cheques` + `cheque_invoices` rows, invoices `Paid`, alert + notification, audit to-do | E2E Candidate (manual); UAT Critical; financial correctness |
| `FLOW-007` | admin | `needs_review` invoice job and unreadable cheque job | Gemini for retry | Job transitions approve / retry / reject, customer "Not accepted" label | UAT Critical |
| `FLOW-008` | admin | Invoices in several statuses; one archived invoice | DEV SMTP for actions that email | Timeline + audit rows, `deleted_invoices` snapshot, restore result, ADV search summary bar | UAT Critical; bulk delete confirm dialog |
| `FLOW-009` | admin | Invoices across dates; cheques; advances | none beyond DEV DB | Metric values vs SQL, to-do moves, `audit_logs` rows from `toggle-audit-todo` | UAT Critical for bank reconciliation |
| `FLOW-010` | admin; customer (bell) | Forced failures: bad Gemini key, failed email, failed job | Connections to all services on DEV | `connection_status` rows, alert email, Alerts feed, badge counts, notifications per audience | UAT Critical for operations |
| `FLOW-011` | n8n service caller | Sample payloads per ingest function | Service-role key on DEV only | 200 / 403 responses, created rows; guard-level unit tests (TS-04) | Regression only until cutover |

## Validation And Decision Rules

- Only `Uploaded` / `Eligible` invoices may be submitted for an advance or deleted by the customer (FLOW-003, FLOW-003D).
- Invoice auto-save only when every extraction check passes; one fallback re-read; otherwise Upload Review (FLOW-002).
- An invoice number that already exists is a duplicate and is never overwritten (FLOW-002, FLOW-011).
- Duplicate file detection counts only uploads whose invoice/cheque still exists (FLOW-002).
- Every status update in automation is guarded by the expected current status (`.eq('status', …)`) so a step never moves an invoice that already progressed (FLOW-003..FLOW-005).
- RZR approval: allow-listed sender AND "Approved"/"Accepted" in the new text only (FLOW-004).
- Timings: 12h Agreed → Paid; 7 days Paid → Ryder; resend every 48h from the last send, unlimited; due date 60 days after confirmation; scheduler granularity 10 min, mailbox 5 min, outbox 2 min (FLOW-004, FLOW-005).
- Cheque lines are matched by amount; unmatched lines never mark an invoice Paid (FLOW-006).
- ADV number assigned once by DB trigger at the first `Advance Agreed` (or later paid-out stage / `customer_confirmed_at`), shared by the whole batch, never changed (FLOW-004).
- Each automation job obeys `off | dry_run | live`; unknown or missing = `off` (fail safe) (FLOW-010).
- Customer never sees internal statuses or Ryder data; 97% amount only from `Advance Confirmed` onward (FLOW-003).
- Notifications are role-targeted by explicit `audience`; there is no blanket DB status trigger (FLOW-010).

## Warnings, Confirmations, And Transactions

- Warnings:
  - Upload window shows Duplicate / Needs review / Failed per file with the reason.
  - Cheque warnings ("Cheque applied — please check") list unmatched lines and short pays.
  - Not-approved RZR reply alert email + notification.
  - Connection broken / recovered notifications; failed email after 5 attempts; "Email sent but follow-up update failed".
- Confirmation behavior:
  - Admin delete confirm dialog warns that timeline, cheque links, Ryder send history and alerts are not restored and requires an explicit tick for in-progress statuses.
  - Customer delete asks for confirmation in a modal before calling `delete-invoice`.
  - Audit to-do changes take effect only on Submit (selection is client state).
- Persistence or transaction checkpoints:
  - Email first, then status: status transitions tied to emails run only in after-send hooks (send succeeded), mirroring n8n.
  - `email_outbox.dedupe_key` unique → at most one email per batch / invoice attempt.
  - `processed_emails` → each mailbox message handled once; handled mail marked read, errors stay unread.
  - Archive-first delete: `deleted_invoices` snapshot before the delete; if archive fails nothing is deleted, if delete fails the archive row is removed.
  - `claim_email_outbox` row locking makes concurrent sends safe.

## Dependencies And Open Gaps

- External approvals or data inputs:
  - RZR replies and Docufree confirmations arrive in the shared Levisa mailbox; during the pre-cutover period PROD n8n reads the same mailbox (DEV never marks Docufree mail read).
  - Client decisions: no admin approval for advance requests (n8n parity) and no approval for readable cheques (2026-11-24).
  - PROD cutover steps and timing in `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md`.
- Unresolved flow gaps:
  - GAP-FLOW-01: customer delete allows `Uploaded` and `Eligible` (`delete-invoice` code), while the in-app guide says only `Uploaded`. Code behavior is the current baseline; the guide wording should be aligned (owner: business-analyst with the client).
  - GAP-FLOW-02: `supabase/config.toml` still lists `agree-advance` (customer "Agree to 97%" button, charter 2026-06-18) but the function directory no longer exists; the email reply path (FLOW-004) is the only live agreement path. Owner: solution-architect to confirm retirement.
  - GAP-FLOW-03: the `ryder_submissions` table (cascaded on delete, per charter) exists in the PROD schema dump but is not created by any repo migration. Owner: data-architect.
  - GAP-FLOW-04: `Eligible` and `Ready for Payment` statuses exist in the enum but no current flow sets them; kept as-is per charter ("Status enum — keep as-is").
  - GAP-FLOW-05: migration `20260617000005` (cheque-only `needs_attention`) is not yet applied to PROD; FLOW-006 cheque-anchored alerts depend on it at go-live.
  - GAP-FLOW-06: RZR "Not approved" reply has no structured rejection path (status stays `Advance Confirmed`); handled manually by the admin. Recorded as current behavior, not a defect.

## Downstream Notes

- Architecture: HLD and Solution Design must preserve "email first, status in after-send hook", dedupe keys, per-job switches, and the status-guarded updates as architecture constraints; the 11 flows map one-to-one onto F01..F13 (FLOW-011 covers F13; F10..F12 are supporting screens referenced by FLOW-008/FLOW-010).
- UI design: screen mocks SM-001..SM-011 must show the flow states listed here (customer friendly labels, Upload Review states, delete confirmation, to-do sticky action bar, alerts badge); customer screens stay Ryder-free.
- Quality: QA Strategy should automate FLOW-001 (login smoke + axe) and the pure decision rules behind FLOW-002/FLOW-004/FLOW-006 (`validateInvoice`, `validateCheque`, `isApproval`, `newReplyText`, `invoiceNumbersFromSubject`, status label mapping); FLOW-003..FLOW-010 authenticated journeys are UAT Critical manual runs on DEV with test recipients; financial flows (FLOW-006, FLOW-009) need reconciliation evidence.
- Browser and project-tool capability considerations: only unauthenticated browser journeys are automated (playwright-core + local Chromium); authenticated journeys need DEV credentials and produce live email side effects, so they stay manual; time-based steps are tested by adjusting timestamps on DEV.
- Planning: slices S01..S13 trace to these flows (FLOW-001 → S01; FLOW-002 → S02; FLOW-003/FLOW-004 → S03 + S08; FLOW-005 → S08; FLOW-006 → S06; FLOW-007 → S07; FLOW-008 → S04 + S11; FLOW-009 → S05; FLOW-010 → S08 + S09 + S10; FLOW-011 → S13). Gaps GAP-FLOW-01..06 should be carried into the backlog, not fixed silently.
