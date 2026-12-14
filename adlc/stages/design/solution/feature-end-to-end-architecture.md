# Feature End-To-End Architecture

Project-level feature-by-feature blueprint for the Levisa Capital invoice factoring portal. It translates `stages/design/solution/solution.md` into cross-layer structure for features F01..F13 so Develop can plan and refine slices S01..S13 without inventing cross-layer structure. It is a portable blueprint of the as-built system (brownfield baseline), not a slice-local low-level design or an implementation log.

## 1. Document Scope

- Project or scope: Levisa Capital invoice factoring portal — F01..F13 (backbone section 5) plus the shared foundation slice S00 (`S00-platform-foundation`).
- Owning solution architect: `solution-architect`
- Last updated: 2026-12-14T14:52:00+05:30
- Governing artifacts:
  - `stages/00-project-intake/` when checking provenance (charter `sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md`, guide `sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt`, codebase manifest `codebase/README.md`)
  - `stages/design/solution/solution.md` (implementation-governing contract; Decision Log SOL-DEC-001..012)
  - `stages/design/solution/target-state-delta.md` (DELTA-001 quality gate; preservation rules PRES-001..006)
  - `stages/design/architecture-hld/high-level-design.md`
  - `stages/design/architecture-hld/mongodb-data-architecture.md` (PostgreSQL data architecture at the backward-compatible path)
  - `stages/design/architecture-hld/qa-strategy.md`
  - approved requirements: `stages/plan/requirements/requirements.md` (REQ-001..REQ-033, NFR-001..NFR-008)
  - approved flows: `stages/design/flow/flow.md` (FLOW-001..FLOW-011)
  - UI design: `stages/design/ui-design/DESIGN.md`, `stages/design/ui-design/global-shell.html`, screen mocks SM-001..SM-011

## 2. How To Read This Artifact

- `Frontend artifacts`: React JSX files under `src/` (pages, shared components, hooks, lib helpers) that render the feature and call Supabase. Paths are repo-relative (repository root is one level above `adlc/`).
- `Shared artifacts`: cross-layer contracts that both sides honor — the invoice status enum, `src/tokens.js` label/colour maps, edge function request/response bodies (documented in each function header), `app_settings` keys, email kinds and subjects. There is no shared TS package (JS frontend, Deno backend).
- `Backend artifacts`: Deno edge functions under `supabase/functions/` and their `_shared/` modules, plus Postgres functions/triggers/RPCs in migrations.
- `Persistence artifacts`: Postgres tables/views, Storage buckets, Vault entries, pg_cron jobs.
- `Upstream dependencies`: requirements, flows, mocks, external systems feeding the feature.
- `Slice dependencies`: which slices must exist first (all slices are brownfield `implemented`; dependencies matter for regression and LLD reconciliation order).

## 3. Cross-Layer Reference Model

```mermaid
flowchart LR
    Sources["Uploads, RZR replies, Docufree confirmations, n8n"]
    Worker["pg_cron: send-emails 2m, poll-mailbox 5m, scheduler 10m, check-connections hourly"]
    Data["Postgres tables + views + RLS, Storage buckets, Vault"]
    Api["Edge functions (Deno) + _shared modules + SQL RPCs/triggers"]
    Shared["Status enum, tokens.js label maps, function request bodies, app_settings keys, email kinds"]
    Client["React SPA: App.jsx role routing, AdminApp/CustomerApp page keys, screens"]

    Sources --> Api
    Worker --> Api
    Api --> Data
    Data --> Client
    Shared --> Api
    Shared --> Client
    Client --> Api
```

Reads flow Client to Data directly (anon key under RLS); privileged writes flow Client to Api (`callFunction`) to Data; automation flows Worker to Api to Data; external email/AI services are called only from Api.

## 4. Shared Platform Baseline Used By Every Feature

| Concern                                        | Expected artifacts | Used by |
| ---------------------------------------------- | ------------------ | ------- |
| shell / layout / app frame                     | `src/components/ui.jsx` (`Shell`, `Topbar`, `PageContent`, `NavSection`, `NavItem`, `useIsMobile`), `src/pages/admin/AdminApp.jsx` (`NAV_GROUPS`, `TITLES`), `src/pages/customer/CustomerApp.jsx`; parity reference `stages/design/ui-design/global-shell.html` | F01..F12 |
| frontend transport / observability             | `src/lib/supabase.js` (client + `callFunction`), `src/lib/errors.js`, `ToastStack`/`BusyPill`, `useRefreshOnReturn`, `usePersistentState` | F01..F12 |
| shared contracts / schemas / constants / types | `src/tokens.js` (`C`, `STATUS_COLOURS`, `ROW_BG`, `ADMIN_STATUS_LABEL`, `CUSTOMER_STATUS_LABEL`, `PARTY_STYLE`), invoice status enum (migrations), function body contracts in headers, `app_settings` keys | all |
| backend runtime baseline                       | `supabase/functions/_shared/http.ts`, `_shared/auth.ts`, `_shared/settings.ts`, per-function `deno.json`, `supabase/config.toml` `verify_jwt` | F02..F13 |
| auth / authorization                           | Supabase Auth, `profiles.role`, `current_user_role()`, RLS policies, `requireRole`, `isInternalCall`, `isServiceRole` | all |
| persistence bootstrap / readiness              | `supabase/migrations/` (manual apply DEV then PROD), `BACKFILL_PROFILES.sql`, `scripts/clone-prod-to-dev.ps1`, `stages/design/solution/data-scripts/data-script-manifest.md` | all |
| integration / materialization baseline         | `_shared/outbox.ts`, `_shared/mailer.ts`, `_shared/emailHooks.ts`, `_shared/composio.ts`, `_shared/gemini.ts`, `_shared/files.ts`, pg_cron + `invoke_edge_function()` | F02, F03, F04, F06, F08, F09, F13 |

## 5. Standard Artifact Pattern Per Feature

```text
Frontend (repo root src/)
  pages/admin/FeatureScreen.jsx        admin screen, page key in AdminApp NAV_GROUPS
  pages/customer/FeatureScreen.jsx     customer screen, page key in CustomerApp NAV_ITEMS
  components/                          shared primitives only (no per-feature folders)
  lib/featureHelper.js                 pure helpers (unit-testable)
  hooks/                               shared hooks only

Shared contracts
  src/tokens.js                        labels, colours, party styles
  function header comment              request body and response shape
  app_settings key                     configurable timings/addresses/switches

Backend (supabase/functions/)
  feature-function/index.ts            Deno.serve handler: preflight, auth, validate, act, json
  feature-function/deno.json           import map
  _shared/featureModule.ts             reusable domain logic (validators, parsers, hooks)
  _shared/featureModule_test.ts        deno test (CR-001)

Persistence (supabase/migrations/)
  YYYYMMDDNNNNNN_feature.sql           tables, RLS, triggers, views, RPCs (manual apply DEV then PROD)
```

## 6. Feature-By-Feature Blueprint

### 6.1 F01 Authentication and role routing

- Route or page family: root (`src/App.jsx`), `Login` page; portal selection by role; page keys restored from `admin.page` / `customer.page`.
- API family: Supabase Auth (`signInWithPassword`, `getSession`, `onAuthStateChange`, `signOut`); PostgREST read of `profiles`.
- Primary implementation slices: S01 `S01-auth-role-routing` (on S00).
- Frontend artifacts: `src/App.jsx`, `src/pages/Login.jsx`, `src/main.jsx`, `src/components/InstallPWA.jsx`.
- Shared artifacts: `user_role` enum (`admin`, `customer`); `src/tokens.js`.
- Backend artifacts: trigger function `handle_new_user` (`on_auth_user_created`); `current_user_role()`.
- Persistence artifacts: `auth.users`, `profiles`, `clients.owner_id`.
- Upstream sources feeding the feature: REQ-001..REQ-003, NFR-001, NFR-005; FLOW-001; SM-001.
- End-to-end read flow: browser → `getSession` → `profiles` select by `session.user.id` (RLS own row) → role → AdminApp or CustomerApp.
- End-to-end write flow: Login form → Supabase Auth → session persisted by supabase-js; no app writes.
- QA, security, integration touchpoints: QA — TS-02 Login component test, TS-05 login smoke, TS-06 axe; security — profile fetch keyed on user id, no custom auth, anon key only; integration — none beyond Supabase Auth.
- Dependencies: S00 shell + tokens + Supabase client.
- Blockers / open items: none; data fixes (FLOW-001A/B) are operational.

### 6.2 F02 Document upload and extraction

- Route or page family: customer `uploads` (My Uploads) + upload window from `invoices`; admin upload buttons on `master`.
- API family: Storage upload (bucket `invoices`), edge function `process-document`; reads of `document_jobs`.
- Primary implementation slices: S02 `S02-document-upload-extraction`.
- Frontend artifacts: `src/components/UploadDocumentModal.jsx`, `src/components/FilePreview.jsx`, `src/components/FileLink.jsx`, `src/pages/customer/MyUploads.jsx`, `src/lib/files.js`, `src/lib/documentJobs.js`.
- Shared artifacts: job statuses `processing | added | duplicate | needs_review | failed | rejected`; `customerStatus()` labels; body `{kind, storage_path or sheet_url, original_filename, client_id?}`.
- Backend artifacts: `supabase/functions/process-document/index.ts`, `_shared/documents.ts` (`processJob`), `_shared/extract.ts` (`validateInvoice`, parsers, `normalizePo`), `_shared/gemini.ts`, `_shared/files.ts` (`sha256Hex`, `convertToPdf`), `_shared/composio.ts` (Sheet export), `_shared/ingest.ts` (`createInvoice`).
- Persistence artifacts: `document_jobs`, `invoices` (`storage_path`, `pdf_path`, `file_sha256`, `po_number`), Storage `invoices/{client_id}/uploads/…`, `notifications`.
- Upstream sources feeding the feature: REQ-004..REQ-007; FLOW-002; SM-011; Gemini, converter, Composio Sheets.
- End-to-end read flow: My Uploads → `document_jobs` (RLS own client) → friendly status + "View file" (signed URL via `files.js`).
- End-to-end write flow: file → Storage upload → `process-document` (customer/admin JWT) → job row → hash + duplicate check → extract → validate → `createInvoice` (`Uploaded`) or `needs_review` + admin notification → result returned to the window.
- QA, security, integration touchpoints: QA — TS-03 validator tests, data-quality validation, manual DEV upload set; security — customer writes only to its own Storage folder, function checks client ownership; integration — Gemini fallback model, converter, Composio.
- Dependencies: S01 (session/role), S00 (Storage buckets migration `20261124000004`).
- Blockers / open items: none.

### 6.3 F03 Customer advance request

- Route or page family: customer `invoices` (Invoices to Advance), `advanced` (Advanced Invoices).
- API family: `submit-advance-request`, `delete-invoice`; reads of `invoices` (RLS).
- Primary implementation slices: S03 `S03-customer-advance-request`.
- Frontend artifacts: `src/pages/customer/InvoicesToAdvance.jsx`, `src/pages/customer/AdvancedInvoices.jsx`, `src/components/StatusPill.jsx`.
- Shared artifacts: `CUSTOMER_STATUS_LABEL`; `APPROVED` status list (97% shown from Advance Confirmed); `localStorage` key `customer.hiddenInvoices`; email kind `payment_request`.
- Backend artifacts: `supabase/functions/submit-advance-request/index.ts`, `supabase/functions/delete-invoice/index.ts`, `_shared/outbox.ts` (`queueEmail`), `_shared/templates.ts`, `_shared/emailHooks.ts` (`paymentRequestSent`).
- Persistence artifacts: `batches` (REQ-YYYY-NNN), `invoices`, `email_outbox`, `deleted_invoices`, `notifications`.
- Upstream sources feeding the feature: REQ-008..REQ-012; FLOW-003, FLOW-004; SM-009, SM-010.
- End-to-end read flow: Invoices to Advance / Advanced Invoices → `invoices` filtered by own client (RLS) → `customerStatus()` labels; hidden invoices filtered client-side.
- End-to-end write flow: Submit → `submit-advance-request` → batch + `Payment Requested` + queued email → `send-emails` → hook → `Advance Confirmed` + batch `Approved` + customer notification. Delete → `delete-invoice` → `deleted_invoices` snapshot → delete → admin notification.
- QA, security, integration touchpoints: QA — TS-01 status-label tests, manual DEV UAT with test recipients; security — ownership + status guard in functions, Ryder-free UI; integration — SMTP via outbox.
- Dependencies: S02 (invoices exist), S08 (outbox + hooks), S01.
- Blockers / open items: GAP-FLOW-01 (guide says delete only at Uploaded; code allows Uploaded/Eligible).

### 6.4 F04 Admin Master invoice management

- Route or page family: admin `master` (Master table) + InvoiceDetailModal overlay.
- API family: `mark-invoice-status`, `admin-delete-invoices`, `send-to-ryder`, legacy `approve-batch`; reads of `invoices`/`v_invoices`, `cheques`, `cheque_invoices`, `invoice_timeline`, `batches`.
- Primary implementation slices: S04 `S04-admin-master-invoices`.
- Frontend artifacts: `src/pages/admin/Master.jsx`, `src/pages/admin/InvoiceDetailModal.jsx`, `src/lib/masterFilters.js` (`STATUS_GROUPS`, `presetMasterFilters`), `src/hooks/usePersistentState.js`, `src/hooks/useDebounced.js`.
- Shared artifacts: `ADMIN_STATUS_LABEL`, `STATUS_COLOURS`, `ROW_BG`; ADV format `ADV-0001`; action names `set_status`, `mark_advance_paid`, `mark_ryder_paid`, `mark_paid_override`, `resubmit`, `set_void`.
- Backend artifacts: `supabase/functions/mark-invoice-status/index.ts`, `admin-delete-invoices/index.ts`, `send-to-ryder/index.ts`, `_shared/ryder.ts` (`queueRyderSubmission`, `queueAdvancePaidEmail`); trigger `assign_advance_number`.
- Persistence artifacts: `invoices` (`advance_number`), `batches.advance_number`, `advance_number_seq`, `invoice_timeline`, `audit_logs`, `deleted_invoices`, `email_outbox`.
- Upstream sources feeding the feature: REQ-013..REQ-017; FLOW-008; SM-003, SM-004.
- End-to-end read flow: Master → persisted tab/search/status → `invoices` query (+ separate `cheques` query for cheque-number search, ADV exact match) → table + ADV summary bar → detail modal reads timeline and confirmations.
- End-to-end write flow: row/modal action → `mark-invoice-status` → guarded status update + timestamps → timeline trigger + audit row → optional RZR/Ryder email via outbox; bulk delete → `admin-delete-invoices` → archive → delete → `{deleted, failed}`.
- QA, security, integration touchpoints: QA — TS-01 `masterFilters` tests, manual DEV UAT of actions; security — admin-only functions, audit row with actor; integration — outbox emails for Advance Paid / Resubmit.
- Dependencies: S02, S03, S08 (emails), S11 (deleted list/restore).
- Blockers / open items: SOL-OPEN-003 (`ryder_submissions` migration drift affects delete cascade documentation).

### 6.5 F05 Dashboard and audit to-dos

- Route or page family: admin `dashboard` (Dashboard + Audit To-Do + Needs Attention).
- API family: RPC `dashboard_metrics`, `dashboard_volume` (and `dashboard_profit_trend`, `fn_factoring_rate`); `toggle-audit-todo`, `send-to-ryder`, `fix-cheque-lines`; reads of `v_audit_todos`, `invoices`, `needs_attention`.
- Primary implementation slices: S05 `S05-dashboard-audit-todos`.
- Frontend artifacts: `src/pages/admin/Dashboard.jsx`, `src/pages/admin/DashboardCharts.jsx` (recharts Volume chart, Overdue aging), `src/pages/admin/AuditTodos.jsx` (`UNCONF_MIN_ATTEMPTS` 3, `UNCONF_MIN_DAYS` 7), `src/hooks/useDateRange.js`.
- Shared artifacts: party tags RZR / Ryder / Lavisa (`PartyTag`, `PARTY_STYLE`); `STATUS_GROUPS` for tile drill-down; to-do kinds `advance`, `cheque`, `unconfirmed`.
- Backend artifacts: `supabase/functions/toggle-audit-todo/index.ts`, `fix-cheque-lines/index.ts`, `send-to-ryder/index.ts`; SQL `dashboard_metrics`, `dashboard_volume`, `fn_factoring_rate`, `create_cheque_todo`, `repoint_cheque_todo`, `assign_advance_number`.
- Persistence artifacts: `audit_todos` (admin RLS), `v_audit_todos` (security_invoker), `invoices`, `cheques`, `cheque_invoices`, `needs_attention`, `audit_logs`.
- Upstream sources feeding the feature: REQ-018, REQ-019; FLOW-009; SM-002.
- End-to-end read flow: date range → RPCs → tiles/charts; Audit To-Do reads `v_audit_todos` + live unconfirmed query; tile click presets Master filters.
- End-to-end write flow: select to-dos → Submit → parallel `toggle-audit-todo` → `audit_todos.done` + `audit_logs` → reload; "send to Ryder now" → `send-to-ryder` → outbox → hooks.
- QA, security, integration touchpoints: QA — metric values cross-checked with SQL on DEV, UAT Critical for reconciliation; security — admin-only RLS on to-dos; integration — Ryder email via outbox.
- Dependencies: S04 (Master drill-down), S06 (cheque to-dos), S08 (Ryder sends).
- Blockers / open items: none.

### 6.6 F06 Cheques and payment matching

- Route or page family: admin `cheques` (Cheques list + upload).
- API family: Storage upload (bucket `cheques`), `process-document {kind:'cheque'}`, `fix-cheque-lines`; read of `v_cheques`.
- Primary implementation slices: S06 `S06-cheques-payment-matching`.
- Frontend artifacts: `src/pages/admin/Checks.jsx`, `src/components/UploadDocumentModal.jsx` (cheque mode), `src/components/FileLink.jsx`.
- Shared artifacts: `check_status` enum (`unmatched`, `matched`, `unreadable`); cheque line shape `{invoice_number, amount_paid}`; attention types `check_unreadable`, `check_unmatched`.
- Backend artifacts: `_shared/documents.ts` (`processCheque`, `matchLinesToInvoices`), `_shared/extract.ts` (`validateCheque`, `chequeKey`), `_shared/ingest.ts` (`ingestCheque`), `supabase/functions/fix-cheque-lines/index.ts`; trigger `trg_cheque_todo`, `trg_repoint_cheque_todo`.
- Persistence artifacts: `cheques` (`storage_path`, `check_date`, `batch_number`), `cheque_invoices` (`amount`), `invoices` (`paid_at`, `ryder_paid_at`), `needs_attention` (cheque-anchored), `audit_todos`, Storage `cheques`.
- Upstream sources feeding the feature: REQ-020, REQ-021; FLOW-006; SM-005; Gemini.
- End-to-end read flow: Cheques → `v_cheques` (cheque + comma-separated invoice numbers) → file link.
- End-to-end write flow: upload → `process-document` → Gemini read → readable? → amount-based line matching → `ingestCheque` → matched invoices `Paid` → to-do trigger → warnings as `needs_attention` + notification; unreadable → Upload Review (F07).
- QA, security, integration touchpoints: QA — TS-03 `validateCheque` tests, financial UAT on DEV; security — cheques bucket admin-only; integration — Gemini.
- Dependencies: S02 pipeline (`processJob`), S05 (to-dos), S07 (review path).
- Blockers / open items: SOL-OPEN-008 (`20260617000005` not on PROD until go-live).

### 6.7 F07 Upload Review

- Route or page family: admin `review` (Upload Review, sidebar badge polled every 30 s).
- API family: `review-document` (`approve`, `retry`, `reject`); read of `document_jobs`.
- Primary implementation slices: S07 `S07-upload-review`.
- Frontend artifacts: `src/pages/admin/UploadReview.jsx`, `src/components/FilePreview.jsx`, `src/lib/documentJobs.js` (`REVIEW_JOB_STATUSES`).
- Shared artifacts: approve `fields` contract (invoice: number, PO, unit, date, amount; cheque: number, date, batch, amount, lines).
- Backend artifacts: `supabase/functions/review-document/index.ts`, `_shared/documents.ts` (`processJob` for retry), `_shared/ingest.ts`.
- Persistence artifacts: `document_jobs`, `invoices`, `cheques`, `cheque_invoices`, `audit_logs`.
- Upstream sources feeding the feature: REQ-022; FLOW-007; SM-006.
- End-to-end read flow: badge count + queue list → job detail with failed checks + in-window preview.
- End-to-end write flow: approve with corrected fields → record saved → job `added`; retry → re-extract; reject → job `rejected` → customer sees "Not accepted".
- QA, security, integration touchpoints: QA — manual DEV UAT; security — admin JWT only; integration — Gemini on retry.
- Dependencies: S02, S06.
- Blockers / open items: none.

### 6.8 F08 Lifecycle automation engine

- Route or page family: admin `automation` (Settings, Emails, Job runs, Mailbox; job switches under "Advanced"); no customer surface.
- API family: `send-emails`, `scheduler`, `poll-mailbox` (cron with internal secret or admin JWT); `app_settings` upsert (admin RLS).
- Primary implementation slices: S08 `S08-lifecycle-automation`.
- Frontend artifacts: `src/pages/admin/Automation.jsx`.
- Shared artifacts: `app_settings` keys (`rzr_email`, `rzr_reply_senders`, `ryder_ap_email`, `ryder_confirmation_senders`, `admin_alert_email`, `auto_paid_hours`, `ryder_wait_days`, `resubmit_hours`, `automation`, `mailbox_mark_read`, DEV-only `mailbox_never_mark_read_from`, `ryder_only_invoices`); job names `send_emails`, `auto_advance_paid`, `submit_to_ryder`, `ryder_resubmit`, `poll_mailbox`; email kinds and subjects.
- Backend artifacts: `supabase/functions/send-emails/index.ts`, `scheduler/index.ts`, `poll-mailbox/index.ts`, `_shared/outbox.ts`, `_shared/mailer.ts`, `_shared/emailHooks.ts`, `_shared/templates.ts`, `_shared/ryder.ts`, `_shared/mailParse.ts`, `_shared/composio.ts`, `_shared/invoicePdf.ts`, `_shared/settings.ts`, `_shared/ingest.ts` (`markAdvanceAgreed`, `applyRyderConfirmation`); SQL `claim_email_outbox`, `invoke_edge_function`, `stamp_advance_agreed_at`.
- Persistence artifacts: `email_outbox`, `job_runs`, `processed_emails`, `app_settings`, `invoices`, `batches`, `needs_attention`, pg_cron jobs, Vault `project_url` + `internal_secret`.
- Upstream sources feeding the feature: REQ-023..REQ-026; FLOW-003, FLOW-004, FLOW-005; SM-007; SMTP, Composio Gmail, Docufree downloader.
- End-to-end read flow: Automation → `app_settings`, `email_outbox`, `job_runs`, `processed_emails` (admin RLS).
- End-to-end write flow: cron → function → settings + job switch → guarded invoice updates / queue emails → SMTP → after-send hooks → audit rows + notifications → `job_runs` row.
- QA, security, integration touchpoints: QA — TS-03 `mailParse` tests (`isApproval`, `newReplyText`, `invoiceNumbersFromSubject`), dry_run on DEV; security — internal secret (timing-safe compare), DEV redirect secrets never on PROD; integration — SMTP, Composio, Docufree.
- Dependencies: S00 (cron migration + Vault), S03 (batches), S09 (alerting surfaces).
- Blockers / open items: SOL-OPEN-005 (shared mailbox with PROD n8n until cutover).

### 6.9 F09 Alerts, connections, notifications

- Route or page family: admin `alerts`, `connections`; NotificationBell in both Topbars.
- API family: `check-connections`; RPC `cron_status()` (service-role only); reads of operational tables; `notifications` read-flag update.
- Primary implementation slices: S09 `S09-alerts-connections-notifications`.
- Frontend artifacts: `src/pages/admin/Alerts.jsx`, `src/lib/alerts.js` (`countRecentAlerts`), `src/pages/admin/Connections.jsx` (`META` "How to fix"), `src/components/NotificationBell.jsx` (20 s poll, `role` prop).
- Shared artifacts: notification `audience` (`admin`, `customer`) + `client_id`; connection keys `smtp`, `gemini`, `composio_gmail`, `composio_drive`, `composio_sheets`, `doc_downloader`, `doc_converter`, `cron`.
- Backend artifacts: `supabase/functions/check-connections/index.ts`, `_shared/mailer.ts` (`verifySmtp`), `_shared/composio.ts`, `_shared/gemini.ts`; notification inserts across functions.
- Persistence artifacts: `connection_status`, `notifications`, `job_runs`, `email_outbox`, `document_jobs`, `processed_emails`, `needs_attention`.
- Upstream sources feeding the feature: REQ-026..REQ-029, NFR-006; FLOW-010; SM-008.
- End-to-end read flow: Alerts builds one feed client-side (30 days); badge = current connection problems + last 24 h (2 min poll); bell reads role-filtered notifications (RLS).
- End-to-end write flow: hourly cron → `check-connections` → upsert status → on break notification + `connection_alert` email; on recovery notification; bell "mark read" updates `notifications.read`.
- QA, security, integration touchpoints: QA — TS-01 alert helper tests where pure, manual forced-failure UAT; security — customer notifications RLS-scoped to own client; integration — every outside service has a check.
- Dependencies: S08 (outbox), S01.
- Blockers / open items: none.

### 6.10 F10 Audit logs

- Route or page family: admin `audit` (Audit Logs).
- API family: read of `v_audit_logs`; no write API (trigger + function rows).
- Primary implementation slices: S10 `S10-audit-logs`.
- Frontend artifacts: `src/pages/admin/AuditLogs.jsx`.
- Shared artifacts: `audit_action` enum (`insert`, `update`, `delete`, `status_change`); `source` values (`trigger` or function name).
- Backend artifacts: trigger function `record_audit_log` (`trg_audit_invoices`, `trg_audit_batches`, `trg_audit_clients`, `trg_audit_needs_attention`, cheques), `log_invoice_status_change`; function-side `audit_logs` inserts.
- Persistence artifacts: `audit_logs`, `v_audit_logs`, `invoice_timeline`.
- Upstream sources feeding the feature: REQ-030, NFR-007; FLOW-008, FLOW-010.
- End-to-end read flow: Audit Logs → `v_audit_logs` newest-first with `actor_name` → persisted search.
- End-to-end write flow: every state change → trigger row (actor null for service role) + function row with real actor and note.
- QA, security, integration touchpoints: QA — evidence for every UAT action; security — admin-only reads; integration — none.
- Dependencies: S00 (audit migration).
- Blockers / open items: none.

### 6.11 F11 Past and deleted invoices

- Route or page family: admin `past` (Past Invoices), `deleted` (Deleted Invoices).
- API family: `restore-invoice`; reads of `invoices` (Paid/Void/Cancelled) and `deleted_invoices`.
- Primary implementation slices: S11 `S11-past-deleted-invoices`.
- Frontend artifacts: `src/pages/admin/PastInvoices.jsx`, `src/pages/admin/DeletedInvoices.jsx`.
- Shared artifacts: terminal statuses `Paid`, `Void`, `Cancelled`; body `{deleted_id}`.
- Backend artifacts: `supabase/functions/restore-invoice/index.ts`, SQL `restore_deleted_invoice()`.
- Persistence artifacts: `invoices`, `deleted_invoices` (with backfill from `audit_logs`).
- Upstream sources feeding the feature: REQ-031; FLOW-008.
- End-to-end read flow: lists filtered by terminal status / archive table.
- End-to-end write flow: Restore → `restore-invoice` → `restore_deleted_invoice()` → invoice row back (cascaded history not restored) → audit row.
- QA, security, integration touchpoints: QA — manual DEV restore check; security — admin-only; integration — none.
- Dependencies: S03 and S04 (deletes feed the archive).
- Blockers / open items: none.

### 6.12 F12 How It Works guide

- Route or page family: admin `guide` (How It Works).
- API family: read of `app_settings`.
- Primary implementation slices: S12 `S12-how-it-works-guide`.
- Frontend artifacts: `src/pages/admin/HowItWorks.jsx` (sections, `Rail` at 1360 px, `onNavigate` to other page keys).
- Shared artifacts: `adminStatus()`, `customerStatus()`, `STATUS_COLOURS`, `PartyTag`; timing defaults 12 / 7 / 48.
- Backend artifacts: none.
- Persistence artifacts: `app_settings` (read-only here).
- Upstream sources feeding the feature: REQ-032; all FLOWs; intake reference `levisa-HowItWorks-guide-2026-12-14.jsx.txt`.
- End-to-end read flow: guide → `app_settings` → live timings/addresses rendered; defaults when unreadable.
- End-to-end write flow: none.
- QA, security, integration touchpoints: QA — content review against flow.md whenever a flow changes (SOL-DEC-012); security — none beyond admin role; integration — none.
- Dependencies: S08 (settings keys).
- Blockers / open items: GAP-FLOW-01 wording alignment.

### 6.13 F13 Legacy ingest API

- Route or page family: none (machine API).
- API family: `ingest-invoice`, `ingest-check`, `ingest-confirmation` (service-role bearer, `verify_jwt=false`); admin legacy `match-confirmation`, `approve-batch`; `import-drive-files` (one-time migration).
- Primary implementation slices: S13 `S13-legacy-ingest-api`.
- Frontend artifacts: none (Master still calls `approve-batch` for the legacy batch approval modal).
- Shared artifacts: ingest bodies (frozen); `ingest-confirmation` body `{kind, invoice_number, conf_number?, conf_email?, confirmed_at?}`.
- Backend artifacts: the five function folders, each with its own `deno.json`; `isServiceRole` check; `_shared/ingest.ts` parity with the portal path.
- Persistence artifacts: `invoices` (`drive_file_id/url`), `cheques`, `cheque_invoices`, `needs_attention`, `batches`.
- Upstream sources feeding the feature: REQ-033; FLOW-011; n8n workflows; `docs/GO_LIVE.md`.
- End-to-end read flow: none (callers do not read through this API).
- End-to-end write flow: n8n → service-role call → validation → same writes as portal path → JSON result.
- QA, security, integration touchpoints: QA — TS-04 guard-level contract tests; security — service-role key never in frontend, 403 otherwise; integration — n8n until cutover.
- Dependencies: S00, S02/S06 domain modules.
- Blockers / open items: SOL-OPEN-002 retirement after cutover.

## 6.a Required Blueprint Coverage

Each feature family entry above identifies:

- route or page ownership (admin/customer page key, or none for F13)
- expected frontend artifact families (screens, shared components, lib helpers, hooks)
- expected shared contract families (enum, token maps, function bodies, settings keys, email kinds)
- expected backend function, `_shared` module, trigger and RPC families
- persistence artifacts consumed or written
- upstream source and external-service dependencies
- end-to-end read and write flow across frontend, shared, backend, integration, and persistence layers
- blockers, prerequisite slices, and explicit open items (SOL-OPEN-, GAP-FLOW-)

Coverage check: F01..F13 all present; S00 baseline in section 4.

## 7. Persistence-To-Feature Map

| Persistence artifact | Features that read it | Features or jobs that write it | Notes |
| -------------------- | --------------------- | ------------------------------ | ----- |
| `profiles`, `clients` | F01, all RLS | trigger `handle_new_user`, admin SQL | owner link required for customers |
| `invoices` / `v_invoices` | F03, F04, F05, F06, F11, F12 | F02, F03, F04, F06, F07, F08, F11, F13 | status-guarded updates; generated amounts never written |
| `invoice_timeline` | F04 | trigger `log_invoice_status_change` | append-only |
| `batches` | F04 | F03, F08 hook, F13 `approve-batch` | REQ-YYYY-NNN, ADV number |
| `document_jobs` | F02, F07, F09 | F02, F07 | final states drive My Uploads / Upload Review |
| `cheques`, `cheque_invoices`, `v_cheques` | F04, F05, F06 | F06, F07, F13, `fix-cheque-lines` | one cheque per physical cheque |
| `audit_todos`, `v_audit_todos` | F05 | triggers, `toggle-audit-todo` | admin RLS |
| `needs_attention` | F05, F09 | F06, F08 scheduler, F13 | cheque-anchored allowed after `20260617000005` |
| `notifications` | F09 (bell) | F02, F03, F06, F08, F09 | audience-targeted |
| `email_outbox` | F08, F09 | F03, F04, F05, F08, F09 | unique dedupe key |
| `job_runs`, `processed_emails` | F08, F09 | F08 | |
| `app_settings` | F08, F12, all automation | F08 (admin upsert) | DEV-only keys never on PROD |
| `connection_status` | F09 | F09 | |
| `audit_logs` / `v_audit_logs` | F10 | triggers + all write functions | |
| `deleted_invoices` | F11 | F03, F04 | restore RPC |
| Storage `invoices`, `cheques` | F02, F04, F06, F07, F08 (attachments) | F02, F06, `import-drive-files` | signed URLs only |
| pg_cron jobs + Vault | F09 (`cron_status`) | migrations | `send-emails`, `poll-mailbox`, `scheduler`, `check-connections` |

## 8. Dependency Summary By Feature

| Feature | Platform baseline dependencies | Data / integration dependencies | Main blockers |
| ------- | ------------------------------ | ------------------------------- | ------------- |
| F01 | S00 shell, tokens, Supabase client | Supabase Auth, `profiles` | none |
| F02 | S00, S01 | Storage, Gemini, converter, Composio Sheets | none |
| F03 | S00, S01, S02 | outbox (S08), SMTP | GAP-FLOW-01 wording |
| F04 | S00, S01 | S02, S03, S08, S11 | SOL-OPEN-003 |
| F05 | S00, S01 | S04, S06, S08; dashboard RPCs | none |
| F06 | S00, S01, S02 | Gemini, S05 to-dos, S07 | SOL-OPEN-008 (PROD) |
| F07 | S00, S01 | S02, S06 | none |
| F08 | S00 cron + Vault | SMTP, Composio Gmail, Docufree | SOL-OPEN-005 |
| F09 | S00, S01 | S08, all external services | none |
| F10 | S00 | audit triggers | none |
| F11 | S00, S01 | S03, S04 | none |
| F12 | S00, S01 | S08 settings | none |
| F13 | S00 | n8n, service-role key | SOL-OPEN-002 |

## 9. Planning And LLD Guidance

- Planning should consume this blueprint and should not invent feature-to-layer structure locally; delivery phases follow backbone section 5 (P1 S00/S01; P2 S02/S03; P3 S04/S05/S06/S07/S11; P4 S08/S09/S10; P5 S12/S13). The CR-001 change slice `CS-001-automated-quality-gate` cuts across S01..S13 test surfaces without changing feature code.
- Low-level design should refine one ready slice at a time from this blueprint, reconciling the LLD to the as-built files named here.
- Prompt authoring should use this blueprint to stay inside approved artifact ownership and dependency boundaries (no URL router, no new state library, writes only through edge functions, tokens only).
- Implementation should not use this artifact as permission to invent unresolved upstream behavior. Preserve explicit open items (SOL-OPEN-, GAP-FLOW-) and blocker notes; any new outside service adds a `check-connections` check, and any flow change updates `HowItWorks.jsx`.
