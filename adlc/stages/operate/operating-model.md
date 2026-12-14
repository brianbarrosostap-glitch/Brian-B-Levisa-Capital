# Operating Model

## Purpose

Describe the operating model for the ADLC 2.1.0 Operate phase.

This operating model describes how the Levisa Capital invoice factoring portal is run day to day once the portal automation replaces n8n: who operates it, what is verified after each deployment, the daily and weekly operating rhythm, patching and maintenance, backup and recovery, and the service timings (the de facto SLA). The failure-mode runbook is in `stages/operate/support-readiness.md`; monitoring signals are in `stages/monitor/monitoring-model.md`.

Operating context on 2026-12-14: PROD is in a hybrid state (runbook steps 1 to 3 done on 2026-12-02; n8n still owns Drive intake, the mailbox and timed Ryder jobs until steps 4 to 6). The model below covers both the hybrid period and the target state.

## Source Inputs

| Source | Relevance | Decision |
| --- | --- | --- |
| `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` | Environments, edge functions, operational notes, known data fixes, UI screens | Adopted |
| `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md` | Cutover state, rollback, step 8 watch period | Adopted |
| `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt` | Plain-language admin guide (in-app How It Works screen) | Adopted as admin-facing operating guide |
| `supabase/functions/scheduler/index.ts`, `send-emails`, `_shared/outbox.ts`, `poll-mailbox` | Job timings, retry/backoff, mailbox lookback | Adopted |
| `supabase/functions/check-connections/index.ts`, `src/pages/admin/Connections.jsx` | 8 health checks and per-service fix text | Adopted |
| `src/lib/alerts.js` | Alerts feed sources and plain-language fixes | Adopted |
| `deploy-functions.ps1`, `scripts/clone-prod-to-dev.ps1` | Patching and DEV refresh mechanisms | Adopted |
| `stages/deploy/release-readiness.md`, `stages/deploy/deployment-record.md` | Upstream deploy state and rollback | Adopted |

## Phase Decisions

| Decision | Rationale | Owner | Status |
| --- | --- | --- | --- |
| OPS-D01: Two support tiers — Tier 1 is the Levisa admin (Brian) working from Alerts, Connections "How to fix" cards, Upload Review and Master; Tier 2 is the developer for secrets, SQL, deploys and outside servers | The in-portal fix text is written for a non-technical admin; anything needing secrets or SQL must stay with the developer (NFR-008) | Brian; Developer | adopted |
| OPS-D02: The service timings in the timing table are the operating targets (de facto SLA); no contractual SLA exists | No SLA document in the sources | Brian to confirm | proposed |
| OPS-D03: Every change goes DEV first (Supabase DEV + Vercel Preview), then PROD in a quiet window with the affected job switched `off` | Charter environment rule; runbook rule against overlap | Developer | adopted |
| OPS-D04: Backups are manual `pg_dump` of PROD into the git-ignored `.dbclone/` before every PROD schema change and at least weekly during the cutover period | Supabase PROD is not on Pro (no point-in-time recovery); only manual dumps are evidenced | Developer | proposed (weekly cadence is new) |
| OPS-D05: Production verification after each deployment follows the checklist below and is recorded as a dated entry in the deployment record | Gives Monitor a reliable baseline | Developer | adopted |
| OPS-D06: During the hybrid period, any portal job is either `off` or its n8n twin is deactivated — never both active | Prevents double emails and double status moves | Developer + Brian | adopted |

### Roles and responsibilities

| Activity | Brian (Levisa admin) | Developer | RZR customer user | Outside party |
| --- | --- | --- | --- | --- |
| Daily Alerts / Upload Review / Automation check | Responsible | Consulted | — | — |
| Cheque and advance reconciliation (Audit To-Dos) | Responsible | — | — | Bank statements |
| Manual status actions in Master (Acknowledged, Paid, resubmit) | Responsible | Consulted | — | — |
| Restore an accidentally deleted invoice | Responsible (Deleted Invoices) | Consulted | Reports the problem | — |
| Secrets (SMTP App Password, Gemini key, Composio key / account ids) | Creates new App Password / key when asked | Responsible (updates secrets) | — | Google, Composio |
| Composio Gmail / Drive / Sheets reconnect | Signs in with the Levisa Gmail account | Responsible | — | Composio |
| Docufree downloader and PDF converter servers | Informed | Accountable (contacts server admin) | — | Server admin |
| Migrations, function deploys, cron, Vault | Informed | Responsible | — | Supabase |
| Frontend deploys | Informed | Responsible | — | Vercel |
| Customer access (profiles, `clients.owner_id`) | Requests | Responsible | Reports blank screen | — |

### Production verification checklist (after every PROD deployment or switch change)

| Check | How | Expected |
| --- | --- | --- |
| Site loads, sign-in works for admin and customer | Open the Vercel Production URL; sign in as each role | Admin sees grouped sidebar (Overview, Invoices, Payments, System, Help); customer sees Invoices to Advance, Advanced Invoices, My Uploads |
| Connections | Connections → Check now | 8 cards ok (smtp, gemini, composio_gmail, composio_drive, composio_sheets, doc_downloader, doc_converter, cron) |
| Timers | Connections cron card details | `send-emails`, `poll-mailbox`, `scheduler` ran within 3 intervals + 2 min |
| Switch state | Automation → Advanced — automation switches | Matches the runbook step just completed |
| Email path | Automation → Emails; optional test email to an internal address | No new `failed` rows; test email received |
| Alerts | Alerts page and sidebar badge | No new errors attributable to the change |
| Customer isolation (NFR-001) | Customer sees only RZR invoices; no Ryder data, no internal statuses | Friendly labels only (`customerStatus()`) |
| Record | Append a dated row to `stages/deploy/deployment-record.md` | Done |

### Operating rhythm

| Cadence | Activity | Screen / tool | Owner |
| --- | --- | --- | --- |
| Continuous | Bell notifications (polled every 20 s), alerts badge (every 2 min) | Topbar bell, sidebar | Brian |
| Daily | Alerts feed review (last 30 days, new in last 24 h) | Alerts | Brian |
| Daily | Upload Review queue (failed or uncertain extractions) | Upload Review | Brian |
| Daily (during the 1 to 2 week watch period, runbook step 8) | Emails sent / failed, job runs, mailbox log | Automation | Developer + Brian |
| Weekly | Audit To-Dos: cheque vs bank deposit, advance vs bank transfer, Ryder no-confirmation | Dashboard → Audit To-Dos | Brian |
| Weekly | Overdue aging and dashboard metrics review | Dashboard | Brian |
| Weekly (cutover period) | PROD `pg_dump` into `.dbclone/` | `supabase db dump` / `pg_dump` | Developer |
| Monthly | Dependency and security review (`npm audit`, Supabase CLI version, Deno std imports), DEV refresh from PROD if needed | `scripts/clone-prod-to-dev.ps1 -Reset` | Developer |
| Quarterly | Key review: SMTP App Password, Gemini key, Composio API key; rotate on any exposure | Supabase secrets | Developer |

### Service timings (operating targets)

| Behaviour | Timing | Source |
| --- | --- | --- |
| Queued email sent | within about 2 min (cron) or immediately (kick after queue) | `send-emails` cron `*/2`; `kickOutbox()` |
| Email retry | backoff 1, 5, 15, 60 min; failed after 5 attempts (about 81 min) with admin notification | `_shared/outbox.ts` `BACKOFF_MINUTES`, `max_attempts` default 5 |
| Mailbox read (RZR replies, Docufree confirmations) | every 5 min; unread mail of the last 7 days | `poll-mailbox` cron `*/5`; `newer_than` 7 days |
| Advance Agreed to Advance Paid | 12 h (`auto_paid_hours`) | `scheduler` every 10 min |
| Advance Paid to Submitted to Ryder | 7 days (`ryder_wait_days`) | `scheduler` |
| Ryder resend until acknowledged | every 48 h from the last send (`resubmit_hours`), unlimited | `scheduler` |
| Connection health check | hourly at :07, plus admin Check now | `check-connections` cron `7 * * * *` |
| Ryder no-confirmation to-do | 3 or more attempts, or 7 days since submission | `AuditTodos.jsx` constants |
| Admin response to a connection alert | same business day (proposed) | OPS-D02 |
| Upload Review backlog | cleared daily (proposed) | OPS-D02 |

### Patching and maintenance

| Item | Process |
| --- | --- |
| Frontend code | Branch from `develop`; CR-001 quality gate (`npm run quality`) and `npm run build`; Vercel Preview test; merge to `main` |
| Edge functions | `deploy-functions.ps1 FN` to DEV, test; then `-Target prod` (or CLI 3.x equivalent) in a quiet window with the affected job `off` |
| Migrations | Apply on DEV, then PROD by hand; respect enum-first and view drop/recreate rules; backup first (OPS-D04) |
| Settings | Change through Automation → Settings; keep DEV-only keys off PROD |
| Outside services | Gmail App Password, Gemini key, Composio connections, Docufree downloader and converter servers — maintained per `stages/operate/support-readiness.md` |
| Maintenance window | Quiet time with no advance request in flight; jobs switched `off` for the duration; switch back and run the verification checklist |

### Backup and recovery

| Need | Mechanism | Recovery point |
| --- | --- | --- |
| Accidental invoice delete (customer or admin) | Archive-first to `deleted_invoices`; Deleted Invoices → Restore (`restore_deleted_invoice()`) | Exact row; cascades (timeline, cheque links, Ryder submissions, needs_attention) are not restored |
| Wrong status | Master row actions; `audit_logs` / `invoice_timeline` show the previous state | Manual |
| Failed extraction | Upload Review → Retry reading or enter by hand | Original file kept in Storage |
| Failed email | Pending rows retry automatically; `failed` rows need a developer requeue (see support readiness) | Outbox row kept |
| Database loss or bad migration | Manual `pg_dump` in `.dbclone/` | Time of last dump |
| Files | Storage buckets `invoices`, `cheques`; legacy Drive links still resolve through `FileLink` | Not separately backed up (open item) |

## Overlay Obligations

| Overlay | Obligation | Evidence | Status |
| --- | --- | --- | --- |
| Quality | Verification checklist after each PROD change; CR-001 gate on every patch | this artifact; `stages/build/build-quality-gate.md`, `stages/test/test-exit-report.md` | adopted; CR-001 evidence recorded (test exit `conditional-pass`; refreshed 2026-12-14) |
| Automation | Jobs run by pg_cron with per-job switches; recovery mostly by switch and retry rather than redeploy | cron migrations; `app_settings.automation` | met |
| Security | Secrets handled only by the developer; customer isolation verified after each release; key rotation cadence | OPS-D01; NFR-001; NFR-008 | partially met — pending key rotation from runbook |
| Risk | Single-person operation on both sides (one admin, one developer); outside servers without SLA; no PITR | OPS-D04; support readiness escalation table | open |
| Compliance | Audit trail for every state change (`audit_logs`, `invoice_timeline`), email history in `email_outbox`, delete archive | DB triggers; edge functions | met at design level |

## Open Items

| Item | Owner | Due | Resolution |
| --- | --- | --- | --- |
| Confirm or replace the proposed operating targets (OPS-D02) with an agreed SLA, including support hours | Brian | before end of runbook step 8 | pending |
| Start the weekly PROD backup cadence (OPS-D04) and do one restore drill into DEV | Developer | during the watch period | pending |
| Storage bucket files have no separate backup | Developer | after step 7 | pending |
| Name a backup person for Tier 1 and Tier 2 | Brian | before n8n shutdown | pending |
| Hybrid period ends only when runbook steps 4 to 8 are complete | Developer + Brian | per `stages/deploy/release-readiness.md` | pending |
