# Monitoring Model

## Purpose

Describe the monitoring model for the ADLC 2.1.0 Monitor phase.

This model inventories how the Levisa Capital portal is monitored today. All monitoring is **in-portal**: signals are rows in Postgres tables written by edge functions, triggers and pg_cron, surfaced on admin screens (Alerts, Connections, Automation, Dashboard, Audit To-Dos, Audit Logs) and through the notifications bell and a small set of alert emails. There is **no external** uptime monitor, APM, tracing or frontend error tracking. The model also maps signals to requirements (coverage), defines metrics and thresholds, and lists what is not monitored. Improvement items are in `stages/monitor/continuous-improvement-log.md`.

## Source Inputs

| Source | Relevance | Decision |
| --- | --- | --- |
| `src/lib/alerts.js` | Alerts feed: 6 sources, last 30 days, merged with counts; badge = current connection problems + last 24 h | Adopted |
| `src/pages/admin/Connections.jsx`, `supabase/functions/check-connections/index.ts` | 8 hourly health checks, notify on break / recovery, alert email | Adopted |
| `supabase/migrations/20261125000001_connections.sql` | `connection_status` table (admin-read RLS), `cron_status()` (service_role only), hourly cron at :07 | Adopted |
| `supabase/migrations/20261124000002_cron_send_emails.sql`, `20261124000006_cron_scheduler_mailbox.sql` | Timer schedule (2, 5, 10 min) | Adopted |
| `supabase/functions/scheduler/index.ts`, `_shared/settings.ts`, `_shared/outbox.ts`, `poll-mailbox` | `job_runs` logging (only when a job did something or failed), outbox statuses, mailbox results | Adopted |
| Charter sections on notifications, Dashboard (`dashboard_metrics`), Audit To-Dos, Audit Logs | Business-level monitoring | Adopted |
| `stages/operate/operating-model.md`, `stages/operate/support-readiness.md` | Rhythm and failure modes the signals must detect | Adopted |
| ESLint run on 2026-12-14 (`npx eslint .`: 86 problems, 84 errors, 2 warnings) | Code-quality baseline signal | Adopted as quality metric baseline |

## Phase Decisions

| Decision | Rationale | Owner | Status |
| --- | --- | --- | --- |
| MON-D01: The Alerts page plus its sidebar badge is the single operational inbox for the admin; every new failure source must be added to `loadAlerts()` and `countRecentAlerts()` | Keeps one place to look; matches how the feed is already built | Developer | adopted |
| MON-D02: A new outside service is not considered monitored until it has a check in `check-connections` and a `META` entry in `Connections.jsx` | Charter rule | Developer | adopted |
| MON-D03: Business monitoring (money and lifecycle) stays on the Dashboard and Audit To-Dos, with RZR / Ryder / Lavisa labels on every metric | Charter labelling convention; REQ-018, REQ-019 | Brian | adopted |
| MON-D04: The absence of external uptime / APM monitoring is an accepted gap for now and tracked as an improvement | One customer, low volume, no budget decision recorded | Brian + Developer | accepted with follow-up (CI-003) |
| MON-D05: The CR-001 quality gate results and the lint count are tracked as engineering-quality metrics per release | Gives Monitor a coverage and trend signal for code quality | Developer; qa-architect | proposed |

### Signal inventory

| Signal | Written by | Cadence | Surface | Notification path | Retention / window |
| --- | --- | --- | --- | --- | --- |
| `connection_status` (smtp, gemini, composio_gmail, composio_drive, composio_sheets, doc_downloader, doc_converter, cron) | `check-connections` | hourly at :07 + admin Check now | Connections; Alerts (error / warning); badge | Bell on change to error and on recovery; `connection_alert` email to `admin_alert_email` (not when SMTP is the broken one) | Current row per service, `last_ok_at`, `last_error_at` |
| `job_runs` | `scheduler`, `poll-mailbox`, `send-emails` | per run (the scheduler writes a row only when a job did work or failed) | Automation → Job runs; Alerts (status error) | Badge | Alerts window 30 days |
| `email_outbox` status `failed` | `send-emails` / `processOutbox()` | every 2 min | Automation → Emails; Alerts | Bell "Email failed after N attempts" | Alerts window 30 days |
| `document_jobs` status `failed` | `process-document`, `review-document` | per upload | Upload Review; Alerts | Badge | Alerts window 30 days |
| `processed_emails` result `error` | `poll-mailbox` | every 5 min | Automation → Mailbox log; Alerts | Badge | Alerts window 30 days |
| `needs_attention` unresolved | cheque matching, scheduler (Ryder email could not be prepared), legacy ingest | on event | Alerts; Master nav badge (live unresolved count) | Bell where the function also inserts a notification | until resolved |
| `notifications` (audience admin / customer) | edge functions | on event | NotificationBell (polls every 20 s) | Bell | table |
| `cron_status()` | pg_cron `cron.job_run_details` | read by the hourly check | Connections cron card | via `connection_status` | platform |
| `audit_logs`, `invoice_timeline` | triggers + edge functions | every state change | Audit Logs (`v_audit_logs`), invoice timeline | none (forensic) | append-only |
| Dashboard metrics | `dashboard_metrics()`, `dashboard_volume()`, `dashboard_profit_trend()`, `fn_factoring_rate()` | on page load, date-range filtered | Dashboard tiles and Volume chart; Overdue aging computed client-side | none | live |
| Audit To-Dos | triggers `trg_cheque_todo`, `assign_advance_number()`; live "Ryder — no confirmation" rule | on event / live | Dashboard → Audit To-Dos | none | until ticked |
| Platform logs | Supabase (edge function and Postgres logs), Vercel (build and runtime logs) | platform | provider dashboards | provider emails (not configured in repo) | provider retention |
| Code quality | ESLint, `npm run build`, CR-001 `npm run quality` | per change (manual today) | developer terminal | none | not stored |

### Metrics and thresholds

| Metric | Source | Healthy | Act when | Owner |
| --- | --- | --- | --- | --- |
| Connections ok | `connection_status` | 8 of 8 ok | any error; any warning for more than 1 day; `checked_at` older than 2 h | Developer |
| Failed emails per day | `email_outbox` | 0 | 1 or more | Developer |
| Oldest pending email age | `email_outbox` pending `created_at` | under 10 min | over 30 min (cron or SMTP problem) | Developer |
| Job errors per day | `job_runs` status error | 0 | 1 or more | Developer |
| Mailbox errors per day | `processed_emails` error | 0 | 1 or more | Brian |
| Upload Review backlog | `document_jobs` awaiting review / failed | 0 at end of day | items older than 1 business day | Brian |
| Open `needs_attention` | `needs_attention` unresolved | 0 older than 2 days | any older than 2 days | Brian |
| Ryder unconfirmed invoices | Audit To-Dos third column (3+ attempts or 7+ days) | 0 | 1 or more | Brian |
| Overdue aging over 60 days | Dashboard overdue buckets | 0 | 1 or more | Brian |
| Unverified cheque / advance to-dos | `v_audit_todos` | 0 older than 1 week | older than 1 week | Brian |
| Lint errors | `npx eslint .` | 0 (target) | above the 84 baseline of 2026-12-14 | Developer |
| CR-001 quality gate | `npm run quality` | green | any failure | Developer |

### Coverage analysis (requirements to signals)

| Requirement / NFR | Monitored by | Coverage |
| --- | --- | --- |
| REQ-004, REQ-005, REQ-006 (upload, extraction, duplicates) | `document_jobs`, Upload Review, Alerts | covered |
| REQ-009, REQ-024 (payment-request email, outbox) | `email_outbox`, Alerts, bell | covered (no backlog-age alert) |
| REQ-010, REQ-025 (RZR reply, Docufree confirmation) | `processed_emails`, `job_runs`, composio_gmail and doc_downloader checks | covered |
| REQ-020 (cheque matching) | `needs_attention`, Audit To-Dos | covered |
| REQ-023 (timings 12 h / 7 days / 48 h) | `job_runs` (only on work or error), Audit To-Dos no-confirmation | partial — no signal if a job is left `off` by mistake |
| REQ-026 (job switches) | Automation tab (visual only) | partial — switch changes are not alerted |
| REQ-027, REQ-028, REQ-029 (alerts, connections, notifications) | self | covered, except the health check cannot report its own stop |
| REQ-030 (audit log) | `audit_logs` | covered (forensic, no alerting) |
| REQ-018, REQ-019 (dashboard, audit to-dos) | Dashboard, `v_audit_todos` | covered |
| REQ-033 (legacy ingest, hybrid period) | n8n execution log only | not covered in portal |
| NFR-001 RLS isolation | none at runtime; CR-001 guard tests | not monitored at runtime |
| NFR-004 DEV / PROD separation | none at runtime | not monitored (DEV-only settings on PROD would not alert) |
| NFR-006 polling budgets | none | not monitored |
| Portal availability (frontend + API) | none | not monitored |

### Not monitored (explicit gaps)

- No external uptime / synthetic check of the Vercel URL or the Supabase API and functions.
- No APM, tracing or performance metrics; no frontend error tracking (browser errors only reach the user).
- If pg_cron stops entirely, the hourly health check stops too; the Connections page then shows stale results until someone presses Check now.
- No alert on a growing pending-email backlog, on a job switch being changed, or on DEV-only settings / secrets appearing on PROD.
- No quota or cost tracking for Gemini beyond the 429 warning; no Supabase plan-limit tracking (database size, function invocations, Storage).
- No backup monitoring (backups are manual dumps).
- No monitoring of double processing while n8n and the portal overlap (portal dedupe keys only cover the portal side).
- Code-quality signals (lint, CR-001 gate) are not run in CI; there is no `.github` workflow in the repo.

## Overlay Obligations

| Overlay | Obligation | Evidence | Status |
| --- | --- | --- | --- |
| Quality | Quality metrics (CR-001 gate result, lint count, build) tracked per release with a baseline | ESLint baseline 84 errors (2026-12-14); `stages/build/build-quality-gate.md`, `stages/test/test-exit-report.md` | baseline recorded; gate evidence recorded in `stages/build/build-quality-gate.md` (G7 red on DEF-004 under EXC-01; refreshed 2026-12-14) |
| Automation | Health checks, alerts and notifications are produced automatically (pg_cron + edge functions) | cron migrations; `check-connections` | met in portal; no external automation |
| Security | Monitoring data is admin-only (RLS on `connection_status`, `job_runs`, audit tables); `cron_status()` callable only with the service role; customers see only their own notifications | migrations; NotificationBell role filter | met |
| Risk | Gaps listed above, each tracked in the continuous improvement log | `stages/monitor/continuous-improvement-log.md` | open |
| Compliance | Append-only audit trail and invoice timeline for every state change; email history kept | `audit_logs`, `invoice_timeline`, `email_outbox` | met |

## Open Items

| Item | Owner | Due | Resolution |
| --- | --- | --- | --- |
| Agree the thresholds in the metrics table with Brian | Brian + Developer | during runbook step 8 watch period | pending |
| Decide on an external uptime monitor (CI-003) | Brian + Developer | before n8n shutdown | pending |
| Add staleness and backlog-age signals (CI-004, CI-015) | Developer | next change cycle | proposed |
| Run CR-001 gate and lint in CI so the quality metrics are recorded per change (CI-001) | Developer | next change cycle | proposed |
