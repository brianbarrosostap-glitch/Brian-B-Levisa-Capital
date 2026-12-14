# Solution Architecture

Implementation-governing solution architecture contract for the Levisa Capital invoice factoring portal. This document is the project-specific contract that planners, LLD owners, prompt authors, implementers, and verifiers follow: it fixes where code belongs (route/page family, API family, data access path), which security and testing obligations apply, and how the shared shell and design-system are honored. It is written for a brownfield as-built baseline: decisions describe the running system and are `selected` unless stated otherwise; the one governed change in this run (CR-001 automated quality gate) is expressed in `stages/design/solution/target-state-delta.md`.

Template used: `templates/stage-artifacts/solution/solution-architecture-template.md` (default stack-neutral template; the React template's section numbering does not match the EAC-02.05 contract headings, so React-specific concerns are carried inside sections 4, 5 and 7).

## 1. Solution Context

- Project or scope: Levisa Capital invoice factoring portal — customer portal (RZR Inc), admin portal (Levisa), lifecycle automation engine, legacy n8n ingest API until PROD cutover.
- Engagement type: brownfield as-built baseline + governed change (backbone section 1). PROD Supabase `fhmdtbvpjqftwsbdihcu` on git `main`; DEV `zwvjkhtehkpdjjrfyhhv` on git `develop` / Vercel Preview.
- Approved architecture baseline: `stages/design/architecture-hld/high-level-design.md` (present; refreshed 2026-12-14) and the stack decisions fixed in `docs/levisa-adlc-run-backbone.md` section 7; data baseline at `stages/design/architecture-hld/mongodb-data-architecture.md` (backward-compatible path; documents PostgreSQL, MongoDB not-applicable).
- Approved stack decision source: backbone section 7 (all layers `selected`, as-built).
- Upstream sources consumed: requirements REQ-001..REQ-033 and NFR-001..NFR-008 (`stages/plan/requirements/requirements.md`); flows FLOW-001..FLOW-011 (`stages/design/flow/flow.md`); UI design `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html`; QA posture `stages/design/architecture-hld/qa-strategy.md`; charter `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md`; repo code at the repository root.
- Last updated: 2026-12-14T14:42:52+05:30
- Maintained by: `agents/solution-architect.md`

Source trace: backbone sections 1, 5, 7, 8; charter "Portal automation" and "Project Structure".

## 2. Delivery & Engineering Architecture

| Concern | Approved Direction | Selected Stack / Tooling | Status | Source / Rationale |
|---|---|---|---|---|
| Workspace topology | Single repository: React SPA in `src/`, Deno edge functions in `supabase/functions/` (one folder per function + `_shared/`), SQL migrations in `supabase/migrations/`, ops scripts at root and `scripts/`, ADLC workbench in `adlc/` | git (`main` = PROD, `develop` = DEV) | `selected` | As-built repo layout; charter "Environments" |
| Frontend runtime | React 19 SPA built with Vite 8, plain JS/JSX (no TypeScript), inline styles with `src/tokens.js`, lucide-react icons, recharts charts, vite-plugin-pwa | React 19.2, Vite 8, recharts 3, xlsx 0.20.3 (lazy chunk) | `selected` | `package.json`; backbone 7 frontend-react |
| Backend/runtime | Supabase Edge Functions (Deno TypeScript) for every privileged write + Postgres functions/triggers + pg_cron timers | Supabase Edge Runtime, `npm:@supabase/supabase-js@2` per-function `deno.json` | `selected` | Backbone 7 backend-node-typescript (Deno variant) |
| Datastore/persistence | Supabase Postgres with RLS; Storage buckets `invoices`, `cheques`; Vault for cron secrets | Postgres (Supabase Cloud) | `selected` | Backbone 7 datastore-postgres; MongoDB / MSSQL not-applicable |
| Integration pattern | Outbox-based outbound email (SMTP), polling inbound mailbox (Composio), synchronous calls to Gemini / Docufree downloader / converter inside functions, legacy service-role ingest API | SMTP 465, Composio v3, Gemini API | `selected` | Charter "Portal automation"; FLOW-003..FLOW-005, FLOW-011 |
| QA/tooling posture | CR-001 automated quality gate: Vitest + Testing Library (frontend), `deno test` (backend `_shared`), playwright-core + axe smoke, `npm run quality`; build/lint/deno check as static gate | Vitest 3, jsdom, @testing-library/react, playwright-core, axe-core | `selected` (delivery through CR-001, change slice `CS-001-automated-quality-gate`) | Backbone 8; `stages/design/architecture-hld/qa-strategy.md` |

Feature implementation contract:

- Feature behavior is defined by requirements (REQ-), flows (FLOW-) and SM screen mocks; this document defines where code belongs.
- Implementers MAY add or change files inside the owning feature's page/component files, its edge function folder, and `_shared/` modules that the feature already owns (section 6), plus the minimum wiring in `AdminApp.jsx` / `CustomerApp.jsx`.
- Implementers MUST NOT introduce TypeScript in `src/`, Tailwind or CSS frameworks, a client state library, a URL router, a new chart library, a new email channel, or a new external service without a Decision Log entry here.
- Any new outside service MUST add a check in `check-connections` and a `META` entry in `Connections.jsx` (charter).
- Any change to a flow, email, timing rule or screen MUST also update `src/pages/admin/HowItWorks.jsx` (charter).

## 3. Shared Platform Architecture

- Shared contract/package strategy: no shared package between frontend and backend (JS SPA vs Deno TS). Contracts are the edge function request bodies documented in each function's header comment and the Postgres schema/views. Frontend shared code lives in `src/components/` (UI primitives, `NotificationBell`, `FilePreview`, `FileLink`, `UploadDocumentModal`, `InstallPWA`), `src/lib/` (`supabase.js` client + `callFunction`, `files.js`, `alerts.js`, `documentJobs.js`, `masterFilters.js`, `errors.js`), `src/hooks/` (`usePersistentState`, `useRefreshOnReturn`, `useDateRange`, `useDebounced`). Backend shared code lives in `supabase/functions/_shared/` (`auth.ts`, `http.ts`, `settings.ts`, `outbox.ts`, `mailer.ts`, `emailHooks.ts`, `templates.ts`, `ryder.ts`, `ingest.ts`, `documents.ts`, `extract.ts`, `gemini.ts`, `files.ts`, `composio.ts`, `mailParse.ts`, `invoicePdf.ts`).
- Cross-layer type/schema/DTO rules: the invoice status enum is fixed (Uploaded … Cancelled, including Advance Agreed) and MUST NOT be renamed; display mapping happens only in `src/tokens.js` (`ADMIN_STATUS_LABEL`, `CUSTOMER_STATUS_LABEL`). Generated columns `advance_amount`, `factoring_fee` are never written. Every function returns JSON `{ error }` with an HTTP status on failure (`_shared/http.ts`).
- Configuration and environment model: frontend reads only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (`.env` / Vercel env). Functions read secrets by name (`supabase/functions/.env.example`): `INTERNAL_SECRET`, `SMTP_*`, `COMPOSIO_*`, `GEMINI_*`, `DOC_DOWNLOADER_URL`, `DOC_CONVERT_URL`; DEV-only `EMAIL_ALLOWED_DOMAINS`, `EMAIL_REDIRECT_TO`, `DISABLE_N8N_WEBHOOKS`. Business settings live in `public.app_settings` (addresses, timings, `automation` job switches).
- Logging, error, and observability baseline: functions log to Supabase function logs; durable operational records are `job_runs`, `email_outbox`, `processed_emails`, `document_jobs`, `connection_status`, `audit_logs`, `notifications` (section 11).
- Cross-cutting utilities and boundaries: `_shared/auth.ts` is the only place that resolves callers (`requireRole`, `isInternalCall`, `adminClient`); `_shared/outbox.ts` is the only email path; `_shared/settings.ts` is the only settings/job-switch reader.

Source trace: repo `src/`, `supabase/functions/_shared/`, charter "Portal automation".

## 4. UI / Experience Architecture

- Approved UI source artifacts: `stages/design/ui-design/DESIGN.md` (design-system contract) and `stages/design/ui-design/global-shell.html` (shared shell parity reference), screen mocks SM-001..SM-011 under `stages/design/ui-design/screen-mocks/` (authority level `close reference`, reconstructed from the as-built UI).
- Global shell and navigation contract: there is exactly one shared shell, the `Shell` component in `src/components/ui.jsx`, composed once per portal in `AdminApp.jsx` and `CustomerApp.jsx`, with `Topbar` (title, subtitle, `InstallPWA`, `NotificationBell`) and `PageContent` hosting the active screen. Admin sidebar is grouped via `NAV_GROUPS` + `NavSection`: Overview (Dashboard, Alerts), Invoices (Master, Upload Review, Past Invoices, Deleted Invoices), Payments (Cheques), System (Automation, Connections, Audit Logs), Help (How It Works). Customer sidebar: Invoices to Advance, Advanced Invoices, My Uploads. Sign Out lives only at the bottom of the sidebar (`onSignOut` prop of `Shell`). Badges: Upload Review (30 s poll), Alerts (2 min poll). Screens MUST NOT create a competing shell; any shared shell change MUST be reflected in `global-shell.html` and SM mocks.
- Routing contract (route families): the SPA has no URL router (`react-router-dom` is installed but unused). A "route" is a page key held in React state and persisted in `localStorage`: admin keys `dashboard`, `alerts`, `master`, `review`, `past`, `deleted`, `cheques`, `automation`, `connections`, `audit`, `guide` (`admin.page`); customer keys `invoices`, `advanced`, `uploads` (`customer.page`). Role routing happens once in `src/App.jsx` from `profiles.role`. New screens MUST be added as a page key + `NAV_GROUPS` entry + `TITLES` entry; deep links are out of scope.
- Design-system/token contract: all colors, shadows, status badge colors, row backgrounds, party styles and fonts come from `src/tokens.js` (`C`, `shadow`, `shadowMd`, `STATUS_COLOURS`, `ROW_BG`, `PARTY_STYLE`, `FONT_MONO`); layout uses inline `style` props; no Tailwind classes, no hardcoded hex values in new code. Shared primitives come from `src/components/ui.jsx` (Card, Btn, Badge, Field, TH/TD, Modal/ModalBody/ModalFooter, Tabs, SearchBar, FilterChip, KebabMenu, TimelineStep, Pager, Spinner, BusyPill, ToastStack, PartyTag, Grid, DataList, Label). Icons: lucide-react only. Charts: recharts only. Party labeling RZR / Ryder / Lavisa on every metric.
- Accessibility and responsive behavior contract: `useIsMobile()` breakpoint 760 px — `Shell` collapses the sidebar into a hamburger drawer; every table wrapped in `overflow-x: auto`; focus styles via the `lc-focus` class; reduced-motion respected in the guide. Login screen is the automated axe target (CR-001).
- Visual parity obligations: SM-001..SM-011 are `close reference`; visual parity is a manual screenshot review (TS-07).
- UI framework or library status: React 19 `selected`; no component library; PWA install prompt (`InstallPWA`) and service worker with NetworkOnly for every `*.supabase.co` request (financial data is never cached).

Source trace: `stages/design/ui-design/DESIGN.md`, `stages/design/ui-design/global-shell.html`, `src/pages/admin/AdminApp.jsx`, `src/components/ui.jsx`, `vite.config.js`.

## 5. Frontend Feature Architecture

| Feature / Route Family | User-Facing Surface | State / Data Needs | API Dependencies | UI Contract / Mock References | Notes |
|---|---|---|---|---|---|
| F01 auth / root | `Login.jsx`, `App.jsx` loading/error screens | session, profile keyed on `session.user.id` | Supabase Auth, `profiles` read | SM-001; FLOW-001 | REQ-001..003 |
| F02 upload (customer `uploads`, admin upload buttons) | `UploadDocumentModal.jsx`, `MyUploads.jsx`, `FilePreview.jsx` | per-file job results, preview state | Storage upload (`lib/files.js`), `process-document`, `document_jobs` read | SM-011; FLOW-002 | REQ-004..007 |
| F03 customer `invoices`, `advanced` | `InvoicesToAdvance.jsx`, `AdvancedInvoices.jsx` | own invoices, selection, hidden list (`customer.hiddenInvoices`) | `submit-advance-request`, `delete-invoice`, `invoices` read (RLS) | SM-009, SM-010; FLOW-003, FLOW-004 | Ryder-free; REQ-008..012 |
| F04 admin `master` | `Master.jsx`, `InvoiceDetailModal.jsx` | persisted tab/search/status, ADV summary, bulk selection | `mark-invoice-status`, `admin-delete-invoices`, `approve-batch` (legacy), `invoices`/`v_invoices`/`cheques`/`cheque_invoices`/`invoice_timeline` reads | SM-003, SM-004; FLOW-008 | REQ-013..017 |
| F05 admin `dashboard` | `Dashboard.jsx`, `DashboardCharts.jsx`, `AuditTodos.jsx` | date range (`useDateRange`), to-do selection | RPC `dashboard_metrics`, `dashboard_volume`; `v_audit_todos`; `toggle-audit-todo`, `send-to-ryder`, `fix-cheque-lines` | SM-002; FLOW-009 | REQ-018, REQ-019 |
| F06 admin `cheques` | `Checks.jsx` | persisted search | `v_cheques` read, Storage upload, `process-document` (cheque) | SM-005; FLOW-006 | REQ-020, REQ-021 |
| F07 admin `review` | `UploadReview.jsx`, `FilePreview.jsx` | job list, edited fields | `review-document`, `document_jobs` read | SM-006; FLOW-007 | REQ-022 |
| F08 admin `automation` | `Automation.jsx` | settings draft, job switches | `app_settings` upsert (admin RLS), `send-emails`, reads of `email_outbox`, `job_runs`, `processed_emails` | SM-007; FLOW-004, FLOW-005 | REQ-023..026 |
| F09 admin `alerts`, `connections`, bell | `Alerts.jsx`, `lib/alerts.js`, `Connections.jsx`, `NotificationBell.jsx` | alert feed, badge count, connection cards | `check-connections`; reads of `connection_status`, `job_runs`, `email_outbox`, `document_jobs`, `processed_emails`, `needs_attention`, `notifications`; notifications read-flag update | SM-008; FLOW-010 | REQ-027..029 |
| F10 admin `audit` | `AuditLogs.jsx` | persisted search | `v_audit_logs` read | none (no SM); FLOW-010 | REQ-030 |
| F11 admin `past`, `deleted` | `PastInvoices.jsx`, `DeletedInvoices.jsx` | list + restore | `restore-invoice`; reads of `invoices`, `deleted_invoices` | none (no SM); FLOW-008 | REQ-031 |
| F12 admin `guide` | `HowItWorks.jsx` | live settings | `app_settings` read | none; all flows | REQ-032 |
| F13 (no UI) | none | none | `ingest-*` service-role API | none; FLOW-011 | REQ-033 |

Frontend rules: all reads go through the anon Supabase client under RLS; all privileged writes go through `callFunction(name, body)` in `src/lib/supabase.js`. Approved direct-write exceptions (RLS-guarded, must not grow without a Decision Log entry): Storage upload of the user's own files, `notifications.read` update, admin `app_settings` upsert. New user-set filters MUST use `usePersistentState`; background refresh MUST use `useRefreshOnReturn` (no raw focus/visibility listeners).

## 6. Backend Service Architecture

| Service / API Area | Responsibility | Runtime / Framework | Contract Inputs | Persistence / Integration Dependencies | Notes |
|---|---|---|---|---|---|
| Document intake (`process-document`, `review-document`) | Extract, validate, auto-save or queue for review; admin approve/retry/reject | Deno edge, customer/admin JWT | `{kind, storage_path or sheet_url, original_filename, client_id?}`; `{job_id, action, fields?, note?}` | `document_jobs`, `invoices`, `cheques`, `cheque_invoices`, Storage; Gemini, converter, Composio Sheets | `_shared/documents.ts`, `extract.ts`, `gemini.ts`, `ingest.ts` |
| Advance request (`submit-advance-request`, `delete-invoice`) | Create batch + queue RZR email; archive-first customer delete | customer JWT | `{invoice_ids[]}`; `{invoice_id}` | `batches`, `invoices`, `email_outbox`, `deleted_invoices`, `notifications` | status guard Uploaded/Eligible |
| Admin invoice actions (`mark-invoice-status`, `send-to-ryder`, `admin-delete-invoices`, `restore-invoice`, `fix-cheque-lines`, `toggle-audit-todo`) | Manual overrides, manual Ryder send, bulk archive-delete, restore, cheque line fixes, to-do ticks | admin JWT | `{invoice_id, action, status?, note?}`; `{invoice_ids[]}` (max 25 / 200); `{deleted_id}`; `{cheque_id, action, invoice_number, amount?}`; `{todo_id or invoice_id, done, note?}` | `invoices`, `deleted_invoices`, `cheque_invoices`, `audit_todos`, `audit_logs`, `email_outbox` | every action writes an `audit_logs` row with the real actor |
| Email engine (`send-emails`) | Claim and send outbox rows over SMTP, retries, after-send hooks | internal secret (cron 2 min) or admin JWT | `{limit?, test_to?}` | `email_outbox` (`claim_email_outbox`), Storage attachments; SMTP | hooks in `_shared/emailHooks.ts` own status changes tied to emails |
| Scheduler (`scheduler`) | `auto_advance_paid` (12h), `submit_to_ryder` (7 d), `ryder_resubmit` (48h from last send) | internal secret (cron 10 min) or admin JWT | `{job?}` | `invoices`, `job_runs`, `needs_attention`, `email_outbox` | obeys `app_settings.automation` per job |
| Mailbox (`poll-mailbox`) | RZR approval replies, Docufree Ryder confirmations, mark read | internal secret (cron 5 min) or admin JWT | none | `processed_emails`, `invoices`, `email_outbox`; Composio Gmail, Docufree downloader | unread-only; once per message |
| Health (`check-connections`) | Read-only checks of every outside service and timers | internal secret (cron hourly :07) or admin JWT | none | `connection_status`, `notifications`, `email_outbox`; RPC `cron_status()` | add a check per new service |
| Migration (`import-drive-files`) | One-time Drive to Storage copy | admin JWT or internal | `{kind?, limit?}` | Storage, `invoices`, `cheques`; Composio Drive | idempotent batches |
| Legacy ingest (`ingest-invoice`, `ingest-check`, `ingest-confirmation`, `match-confirmation`, `approve-batch`) | n8n machine API + legacy admin helpers | service-role bearer (`verify_jwt=false`) or admin JWT | documented in function headers | same tables as the portal path | retire after cutover (SOL-OPEN-002) |
| Postgres functions/triggers | ADV numbering, to-do creation/re-point, timeline, audit, `advance_agreed_at` stamp, dashboards, restore, outbox claim, cron invoke | SQL / plpgsql | RPC args | all core tables | `dashboard_metrics`, `dashboard_volume`, `dashboard_profit_trend`, `fn_factoring_rate`, `assign_advance_number`, `create_cheque_todo`, `repoint_cheque_todo`, `restore_deleted_invoice`, `claim_email_outbox`, `invoke_edge_function`, `cron_status`, `record_audit_log`, `log_invoice_status_change`, `stamp_advance_agreed_at`, `handle_new_user` |

Backend rules: each function folder has its own `deno.json` import map; handlers use `preflight`/`json`/`HttpError` from `_shared/http.ts`; callers are resolved only through `_shared/auth.ts`; DB writes use the service-role client and MUST guard status transitions with the expected current status; email-linked transitions happen only in after-send hooks; no function sends mail outside `queueEmail`.

## 7. State And Data Flow Architecture

- Read-flow pattern: screen component → anon Supabase client (`supabase.from(view or table)` or `supabase.rpc(...)`) → RLS (`current_user_role()`, client ownership) → rows rendered; views `v_invoices`, `v_cheques`, `v_audit_logs`, `v_audit_todos` (security_invoker) provide live-computed fields. Files are read through `FileLink` / `src/lib/files.js` (signed Storage URL, Drive fallback).
- Write-flow pattern: screen → `callFunction` → edge function (`requireRole`) → service-role client writes with status guards → triggers append timeline/audit/ADV/to-dos → optional `queueEmail` + `kickOutbox` → after-send hook applies email-linked status → `notifications` row for the targeted audience → screen reloads.
- Automation flow: pg_cron → `invoke_edge_function()` (Vault `project_url` + `internal_secret`) → `send-emails` / `scheduler` / `poll-mailbox` / `check-connections` → same write path as above, recorded in `job_runs`.
- Validation and mapping boundaries: extraction validation in `_shared/extract.ts` (`validateInvoice`, `validateCheque`), mail parsing in `_shared/mailParse.ts`, request validation inside each function; status display mapping only in `src/tokens.js`.
- State ownership: component-local React state per screen; persisted UI state (page key, filters, date range, hidden invoices) in `localStorage` via `usePersistentState`; no global store. Profile re-fetch keyed on user id only.
- Error and recovery flow: functions return `{error}` with 4xx/5xx; UI shows toasts / inline errors (`src/lib/errors.js`); jobs never throw past the job boundary (`document_jobs.failed`, `job_runs.error`); outbox retries with backoff 1/5/15/60 min to 5 attempts; failures surface in Alerts and notifications.

Source trace: FLOW-002..FLOW-010; `supabase/functions/_shared/outbox.ts`, `emailHooks.ts`, `documents.ts`.

## 8. Data & Persistence Architecture

- Selected datastore posture: Supabase PostgreSQL (`selected`); MongoDB and MSSQL `not-applicable`. Governing persistence contract: `stages/design/architecture-hld/mongodb-data-architecture.md` (PostgreSQL content at the backward-compatible path).
- Logical data ownership: invoices lifecycle (F02..F06, F08), batches/advances (F03, F08), cheques (F06), documents/uploads (F02, F07), operations (F08, F09), audit (F10), archive (F11).
- Physical persistence model: tables `profiles`, `clients`, `batches`, `invoices`, `invoice_timeline`, `needs_attention`, `cheques`, `cheque_invoices`, `audit_logs`, `notifications`, `audit_todos`, `app_settings`, `email_outbox`, `job_runs`, `deleted_invoices`, `document_jobs`, `processed_emails`, `connection_status`; views `v_invoices`, `v_cheques`, `v_audit_logs`, `v_audit_todos`, `v_kpi` (legacy); Storage buckets `invoices` (`{client_id}/…`, customer-owned folder) and `cheques` (admin); Vault secrets for cron.
- Transaction/consistency posture: single-statement guarded updates (status-conditional `update … eq('status', expected)`); unique `email_outbox.dedupe_key`, unique `audit_todos.check_number`, unique per-invoice unconfirmed to-do; archive-first delete with compensating cleanup; `claim_email_outbox` row locking.
- Query/read-model posture: dashboard metrics computed by SQL functions over `invoice_date` ranges; overdue aging computed client-side; ADV totals in `v_audit_todos` exclude Void/Cancelled.
- Migration, seed, bootstrap, and reconciliation obligations: migrations in `supabase/migrations/` are applied by hand (psql / SQL editor), DEV first then PROD at go-live; `alter type … add value` runs alone; views selecting `i.*` are dropped and recreated after column changes; DEV is filled from PROD by `scripts/clone-prod-to-dev.ps1`; data fixes `BACKFILL_PROFILES.sql` and the `clients.owner_id` link. Data script readiness is catalogued in `stages/design/solution/data-scripts/data-script-manifest.md`.
- Data-quality evidence obligations: extraction validators unit-tested (CR-001); PO "O" to "0" normalisation (`…000007_fix_po_letter_o`) verified on PROD at go-live.

| Data Area | Logical Responsibility | Physical Store / Artifact | Read/Write Owner | Setup Or Migration Need | Evidence Need |
|---|---|---|---|---|---|
| Identity | users, roles, client ownership | `auth.users`, `profiles`, `clients` | read: App.jsx; write: trigger `handle_new_user`, admin SQL | `BACKFILL_PROFILES.sql`, owner link fix | login per role on DEV |
| Invoice lifecycle | status, amounts, PO, ADV, Ryder fields | `invoices`, `invoice_timeline`, `batches` | write: edge functions + triggers | baseline + 2026-06..2026-11 migrations | timeline + audit rows |
| Documents | upload jobs, files | `document_jobs`, Storage `invoices`/`cheques` | write: `process-document`, `review-document` | `20261124000004_documents_storage.sql` | job final states |
| Payments | cheques and lines | `cheques`, `cheque_invoices`, `v_cheques` | write: `ingestCheque`, `fix-cheque-lines`, `ingest-check` | cheque migrations; `20260617000005` on PROD | matched-line evidence |
| Operations | outbox, runs, mailbox, settings, health | `email_outbox`, `job_runs`, `processed_emails`, `app_settings`, `connection_status` | write: automation functions; admin settings | `20261124000001..06`, `20261125000001` + Vault | job_runs / outbox rows |
| Audit and to-dos | trail, reconciliation tasks | `audit_logs`, `v_audit_logs`, `audit_todos`, `v_audit_todos`, `needs_attention`, `notifications` | write: triggers + functions | audit + to-do migrations | audit rows per action |
| Archive | deleted invoices | `deleted_invoices` | write: delete functions; restore RPC | `20261124000003`, `…000005` | restore result |

## 9. Integration Architecture

- Integration style: outbound email via transactional outbox (queue → SMTP → after-send hook); inbound email by polling (Composio Gmail, unread-only, mark read); synchronous HTTP calls from functions to Gemini, Docufree downloader, converter; machine ingest API for legacy n8n.
- External systems: SMTP Gmail App Password (port 465; 25/587 blocked); Composio (Gmail read + label change; Drive/Sheets for Sheet links and one-time import); Google Gemini API (main + fallback model); Docufree downloader `DOC_DOWNLOADER_URL`; converter `DOC_CONVERT_URL`; legacy n8n until cutover; Vercel hosting.
- API/event/file/batch boundaries: email kinds `payment_request`, `advance_paid`, `ryder_submit`, `ryder_resubmit`, `not_approved_alert`, `connection_alert`, `test`; subjects fixed by `_shared/templates.ts` (Ryder subject "#{invoice}" with PDF, exactly as Ryder's system expects); scheduler batch of 10 invoices per job per run; mailbox max 4 Ryder confirmations and 30 mark-read calls per run.
- Contract versioning: no explicit API versioning; function request bodies are additive-only; legacy ingest bodies frozen ("Body unchanged") until retirement.
- Resilience and retry posture: outbox retries with backoff to 5 attempts; mailbox messages retried up to 3 attempts via `processed_emails`; scheduler raises one `needs_attention` per invoice when a Ryder PDF cannot be prepared; job switches allow `dry_run`.
- Reconciliation and error handling: audit to-dos reconcile advances against bank transfers and cheques against deposits; unmatched cheque lines never mark Paid; integration health in `connection_status` with break/recover notifications.

Detailed integration contracts: `stages/design/architecture-hld/integration-architecture.md` when present (owner `integration-architect`); this section is the implementation-governing summary.

## 10. Security Architecture

- Identity and authentication: Supabase Auth email + password only (`signInWithPassword` / `signOut`); no custom auth or JWT manipulation.
- Authorization/RBAC: `profiles.role` (`admin` | `customer`) drives routing and RLS (`current_user_role()`); customers see only rows of clients they own (`clients.owner_id`); admin-only tables (`audit_todos`, operations tables) have admin RLS; edge functions call `requireRole` (admin, customer) or `isInternalCall` (cron) or `isServiceRole` (ingest). `verify_jwt` per function in `supabase/config.toml` (true for user functions, false for cron/ingest functions that check their own secret).
- Session/token posture: supabase-js persisted session with auto refresh; profile fetch keyed on user id; PWA service worker never caches Supabase traffic.
- Secrets/configuration: anon key only in the frontend; service-role key only server-side (functions, n8n); function secrets by name only in `.env.example`; cron secret in Vault; DEV-only safety secrets never on PROD (NFR-004, NFR-008). No secret values in artifacts or git.
- Audit logging: generic trigger `record_audit_log` on core tables (before/after JSON) plus function rows with the real actor and note (NFR-007); `invoice_timeline` for status history.
- Security validation obligations: CR-001 adds guard-level tests (`_shared/auth.ts` internal-secret checks, role guards) and an `npm audit` review; RLS isolation (NFR-001) verified manually on DEV with a customer account; detailed posture in `stages/design/architecture-hld/security-strategy.md` when present.

## 11. Observability, Resilience, And Operational Architecture

- Logging: Supabase function logs; durable records in `job_runs` (one row per job run that did something or failed), `email_outbox` (status, attempts, `last_error`), `processed_emails`, `document_jobs.status_reason`.
- Metrics: dashboard business metrics (SQL functions); operational counts via Alerts badge and Upload Review badge.
- Tracing: not-applicable (single-hop functions; correlation via invoice id, batch id, dedupe key).
- Alerting: `notifications` (admin/customer), `connection_alert` and `not_approved_alert` emails to `admin_alert_email`, Alerts feed (30 days), `needs_attention`.
- Retry/fallback: outbox backoff; Gemini fallback model; Drive link fallback for files; job switches `off | dry_run | live` (fail-safe default `off`).
- Operational dashboards: Automation (settings, outbox, job runs, mailbox log), Connections (health cards with "How to fix"), Alerts, Audit Logs.

## 12. Runtime, Deployment, And Performance Architecture

- Runtime topology: browser SPA (Vercel) → Supabase (Auth, PostgREST, Storage, Edge Functions) ↔ external services; pg_cron inside Postgres drives timers.
- Hosting/deployment target: Vercel Production (`main`) and Preview (`develop`); Supabase PROD `fhmdtbvpjqftwsbdihcu`, DEV `zwvjkhtehkpdjjrfyhhv`.
- Build/package model: `npm run build` (Vite) for the SPA; `deploy-functions.ps1` / `.sh` per function (`-Target dev` default, `-Target prod` asks for confirmation); migrations applied by hand.
- Environment model: DEV first, PROD at go-live (`docs/GO_LIVE.md`); DEV uses test recipients and the "DEV Advance Approval for" subject phrase; PROD never carries DEV-only settings (`ryder_only_invoices`, `mailbox_never_mark_read_from`) or secrets.
- Performance-sensitive paths: Gemini extraction (seconds per document), Docufree PDF download (10-30 s, hence max 4 per mailbox run), Master table queries with search; polling budgets per NFR-006 (bell 20 s, alerts badge 2 min, review badge 30 s, refresh-on-return after 2 min).
- Scalability constraints: single customer, low volume; Supabase free/standard limits (no Supabase Pro); performance testing waived this cycle (backbone 8).

## 13. Testing And Verification Architecture

- QA Strategy source: `stages/design/architecture-hld/qa-strategy.md` (owner `qa-architect`) and backbone section 8; testing tools are delivered by CR-001.
- Unit validation expectations: Vitest for frontend pure logic (`src/tokens.js` status mapping, `src/lib/masterFilters.js`, `src/lib/errors.js`, `src/lib/alerts.js` helpers); `deno test` for `_shared/extract.ts` validators, `_shared/mailParse.ts`, `_shared/auth.ts` guards (TS-01, TS-03).
- Component validation expectations: Vitest + Testing Library on shared UI primitives and the Login page (TS-02).
- API/contract validation expectations: guard-level request/auth contract tests in Deno (TS-04); live endpoint contracts verified manually on DEV.
- Browser E2E expectations: playwright-core against `vite preview`, unauthenticated login smoke (TS-05); authenticated journeys FLOW-002..FLOW-010 are manual UAT on DEV.
- Visual/accessibility/security/performance/data-quality expectations: axe on the login screen (TS-06); visual parity manual vs SM mocks (TS-07); security partial (guard tests + `npm audit`); performance waived; data-quality via validator unit tests.
- Evidence paths: `stages/test/` (test reports and unit-test metrics), `tests/e2e/` screenshots, CR-001 change slice records.
- Build/static gate: `npm run build`, `npm run lint` (84 pre-existing react-hooks errors recorded as baseline debt), `deno check` (TS-08).

## 14. Bootstrap Implications

| Bootstrap Area | Required? | Selected Stack / Tool | Artifact / Script Path | Blocking Impact |
|---|---|---|---|---|
| Frontend scaffold | no (exists) | React 19 + Vite 8 | `package.json`, `vite.config.js`, `src/main.jsx` | none |
| Backend scaffold | no (exists) | Supabase Edge Functions | `supabase/functions/*`, `supabase/config.toml`, `deploy-functions.ps1` | none |
| Datastore setup | yes for a fresh environment only | Postgres migrations + data fixes | `supabase/migrations/`, `scripts/clone-prod-to-dev.ps1`, readiness check in `stages/design/solution/data-scripts/` | none for DEV/PROD (already provisioned) |
| Test tooling | yes (CR-001) | Vitest, Testing Library, jsdom, deno test, playwright-core, axe-core | `adlc/qa-harness/package.json` scripts `test`, `test:deno`, `test:e2e`, `quality` (isolated harness; root `package.json` unchanged) | CR-001 harness present and executed for TS-01..TS-08 (refreshed 2026-12-14; see `stages/test/test-exit-report.md`) |
| Environment/config | yes per environment | `.env` (anon key), function secrets, Vault, `app_settings` | `supabase/functions/.env.example`, `docs/GO_LIVE.md` | PROD automation blocked until go-live steps complete |

## 15. Open Decisions, Risks, Constraints, And Deferred Items

| Item ID | Type | Description | Status | Owner / Resolution Trigger | Downstream Impact |
|---|---|---|---|---|---|
| `SOL-OPEN-001` | constraint | Status enum kept as-is (no rename/migration) | `selected` | owner solution-architect; resolution trigger: explicit client instruction | all features |
| `SOL-OPEN-002` | deferred item | Retire legacy ingest API and n8n after PROD cutover | `deferred` | owner solution-architect + release-readiness-agent; resolution trigger: GO_LIVE cutover completed | F13 / S13 |
| `SOL-OPEN-003` | risk | `ryder_submissions` exists in PROD schema but not in repo migrations (migration drift) | `deferred` | owner data-architect; resolution trigger: next schema reconciliation (02.09 manifest DS-004) | F04 delete cascade, F08 |
| `SOL-OPEN-004` | risk | `agree-advance` listed in `config.toml` but function removed | `deferred` | owner solution-architect; resolution trigger: next config cleanup CR | F03 |
| `SOL-OPEN-005` | risk | Shared mailbox with PROD n8n during the pre-cutover window | `selected` (mitigated by DEV-only never-mark-read list) | owner operations-support-agent; resolution trigger: cutover | F08 |
| `SOL-OPEN-006` | constraint | No URL router; page keys in state + localStorage | `selected` | owner solution-architect; resolution trigger: requirement for deep links | all UI features |
| `SOL-OPEN-007` | risk | Lint baseline debt (84 react-hooks errors) | `deferred` | owner full-stack-feature-implementer; resolution trigger: CR after CR-001 | build gate |
| `SOL-OPEN-008` | deferred item | Migration `20260617000005` not applied to PROD | `deferred` | owner release-readiness-agent; resolution trigger: go-live | F06 alerts |

## Decision Log

| Decision ID | Decision Area | Decision | Options Considered | Recommendation | Final Decision | Status | Source / Rationale | Owner / Resolution Trigger | Downstream Impact |
|---|---|---|---|---|---|---|---|---|---|
| `SOL-DEC-001` | frontend | Frontend: React 19 + Vite SPA, plain JSX, inline styles from `src/tokens.js` | keep as-built; migrate to TS/Tailwind | keep as-built | React 19 + Vite, no TS, no Tailwind | `selected` | Backbone 7; charter conventions | owner solution-architect | all UI slices |
| `SOL-DEC-002` | frontend | Route families are state page keys persisted in localStorage, no URL router | add react-router; keep page keys | keep page keys | page keys + `NAV_GROUPS` | `inferred` | as-built `AdminApp.jsx`/`CustomerApp.jsx`; no deep-link requirement | owner solution-architect; resolution trigger: deep-link requirement | new screens follow key pattern |
| `SOL-DEC-003` | frontend | Single shared shell `Shell` from `ui.jsx`; parity with `global-shell.html` and DESIGN.md design-system | per-portal shells | one shared shell | one shared shell | `selected` | DESIGN.md, global-shell.html, charter UI conventions | owner frontend-ui-designer | SM-001..SM-011 parity |
| `SOL-DEC-004` | backend-runtime | Backend: every privileged write through an edge function using the service-role client; reads via anon client under RLS | direct client writes; edge functions | edge functions | edge functions, three RLS-guarded exceptions (Storage upload, notification read flag, admin settings upsert) | `selected` | charter Key Patterns; as-built code | owner solution-architect | API family per feature |
| `SOL-DEC-005` | integration | Email via transactional outbox with unique dedupe key; status changes in after-send hooks | send inline; outbox | outbox | outbox + hooks | `selected` | n8n parity; `_shared/outbox.ts` | owner integration-architect | F03, F04, F08 |
| `SOL-DEC-006` | integration | Inbound mail by polling unread Gmail via Composio every 5 min | Gmail push; polling | polling | polling + `processed_emails` | `selected` | charter Portal automation | owner integration-architect | F08 |
| `SOL-DEC-007` | datastore | Data & Persistence: Supabase Postgres + Storage + Vault; migrations applied by hand DEV then PROD | managed migration runner; manual | manual (no Supabase Pro, prod safety) | manual | `selected` | charter Environments; memory note no Supabase Pro | owner data-architect | 02.09 data scripts |
| `SOL-DEC-008` | security | Supabase Auth email+password, `profiles.role`, RLS, internal secret for cron, service-role check for ingest | custom auth | Supabase native | Supabase native | `selected` | charter Authentication | owner security-agent | F01, all functions |
| `SOL-DEC-009` | QA | QA Strategy: CR-001 quality gate (Vitest, Testing Library, deno test, playwright-core smoke, axe), authenticated journeys manual UAT on DEV | full Playwright E2E with auth; smoke only | smoke + unit/component | smoke + unit/component + guard tests | `selected` | backbone 8; qa-strategy.md | owner qa-architect | TS-01..TS-08 |
| `SOL-DEC-010` | deployment | Vercel for SPA, Supabase Cloud DEV/PROD, `deploy-functions.ps1` defaulting to DEV | single env | DEV + PROD | DEV + PROD | `selected` | charter Environments | owner release-readiness-agent | deploy stage |
| `SOL-DEC-011` | ownership | Automation jobs governed by `app_settings.automation` switch `off/dry_run/live`, default off | hardcoded | switches | switches | `selected` | `_shared/settings.ts` | owner operations-support-agent | F08, F09 |
| `SOL-DEC-012` | ownership | Any new outside service adds a `check-connections` check + `Connections.jsx` META; any flow change updates `HowItWorks.jsx` | ad hoc | enforce | enforce | `selected` | charter UI added | owner solution-architect | F09, F12 |

## Source Trace Notes

- Source trace: sections 1-2 — backbone sections 1, 5, 7, 8; `package.json`; charter "Environments".
- Source trace: sections 3-5 — `src/App.jsx`, `src/pages/admin/AdminApp.jsx`, `src/pages/customer/CustomerApp.jsx`, `src/components/ui.jsx`, `src/tokens.js`, `stages/design/ui-design/DESIGN.md`, `stages/design/ui-design/global-shell.html`.
- Source trace: sections 6-9 — `supabase/functions/*/index.ts`, `supabase/functions/_shared/*.ts`, `supabase/migrations/*.sql`, `stages/design/flow/flow.md` (FLOW-001..FLOW-011), REQ-001..REQ-033.
- Source trace: sections 10-13 — NFR-001..NFR-008, `supabase/config.toml`, `vite.config.js`, `stages/design/architecture-hld/qa-strategy.md`, `stages/design/architecture-hld/high-level-design.md`.
- Brownfield delta: `stages/design/solution/target-state-delta.md`.
