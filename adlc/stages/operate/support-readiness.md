# Support Readiness

## Purpose

Describe the support readiness for the ADLC 2.1.0 Operate phase.

This artifact states how ready the Levisa Capital portal is to be supported in PROD: the support runbook for each known failure mode (detection, impact, immediate action, recovery, owner), the recovery tools built into the portal (Deleted Invoices restore, email outbox retry, Upload Review), the escalation path to outside parties, and the known data fixes inherited from the charter. It complements `stages/operate/operating-model.md` (roles, rhythm, timings) and `stages/monitor/monitoring-model.md` (signals).

Support readiness position on 2026-12-14: the portal has in-app detection (Connections, Alerts, bell, Automation logs) and plain-language fix text for every outside service; recovery for most failures needs no redeploy. Gaps: no in-portal requeue for `failed` emails, no external uptime monitoring, no agreed SLA, and single-person coverage on both tiers.

## Source Inputs

| Source | Relevance | Decision |
| --- | --- | --- |
| `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` | Operational notes: PGRST116 empty profiles, blank customer UI, 42P01 wrong project, ingest 403, migration gotchas | Adopted as known-issue source |
| `supabase/functions/check-connections/index.ts` | Error messages per service and when admins get notified / emailed | Adopted |
| `src/pages/admin/Connections.jsx` (`META` fix text) | Admin-facing "How to fix" steps per service | Adopted (Tier 1 steps) |
| `src/lib/alerts.js` | Alert sources and plain-language fixes | Adopted |
| `supabase/functions/_shared/outbox.ts` | Retry backoff 1, 5, 15, 60 min; 5 attempts; admin notification on final failure | Adopted |
| `supabase/functions/poll-mailbox/index.ts` | Unread-only, 7-day lookback, error messages retried up to 3 polls | Adopted |
| `supabase/functions/scheduler/index.ts` | One `needs_attention` per invoice when a Ryder email cannot be prepared | Adopted |
| `supabase/migrations/20261124000002_cron_send_emails.sql`, `20261125000001_connections.sql` | `invoke_edge_function()` warns and does nothing when Vault secrets are missing; `cron_status()` | Adopted |
| `src/pages/admin/UploadReview.jsx`, `src/pages/admin/DeletedInvoices.jsx` | Retry reading; restore | Adopted |
| `stages/deploy/release-readiness.md` | Rollback per job and per function | Adopted |

## Phase Decisions

| Decision | Rationale | Owner | Status |
| --- | --- | --- | --- |
| SUP-D01: Tier 1 (Brian) acts from the Connections card fix text and the Alerts "fix" line; anything needing a secret, SQL or a server restart goes to Tier 2 (developer) | Fix text is already written for the admin; secrets must stay server-side | Brian; Developer | adopted |
| SUP-D02: First response to any automation misbehaviour is to switch the affected job `off` (Automation → Advanced) before investigating | Stops further emails / status moves; no redeploy needed | Developer | adopted |
| SUP-D03: Requeue of `failed` email rows is a Tier 2 SQL action after checking the invoice status, until an in-portal "Retry failed" exists | `send-emails` only processes `pending` rows; Connections fix text "nothing is lost" holds only inside the ~81 min retry window | Developer | adopted (improvement CI-007 proposed) |
| SUP-D04: Known data fixes (profiles backfill, `clients.owner_id`) are run only by the developer on the confirmed project after a `to_regclass` check | Avoids the 42P01 wrong-project trap | Developer | adopted |

### Support runbook per failure mode

| ID | Failure mode | Detection | Impact | Immediate action | Recovery | Owner |
| --- | --- | --- | --- | --- | --- | --- |
| FM-01 | SMTP down (Gmail App Password revoked, Google password changed, port blocked) | Connections `smtp` error ("Login rejected..."); bell notification; no alert email (SMTP itself is down); Alerts "Email not sent" rows; Automation → Emails pending / failed | No email out: RZR payment requests, paid emails, Ryder submissions, alerts. Status changes that depend on after-send hooks (payment request to Advance Confirmed) wait | Tier 1: Google Account → Security → 2-Step Verification → App passwords → new password, give to developer | Tier 2: update `SMTP_PASS` secret; Connections → Check now; Automation → Emails → Send queued now. Rows already `failed` (after 5 attempts): check each invoice status, then set the row back to `pending` with `attempts` 0 and `next_attempt_at` now by SQL on the confirmed PROD project | Brian, Developer |
| FM-02 | Gemini quota exhausted or key invalid / expired | Connections `gemini` warning (HTTP 429 quota) or error (expired, not valid, model not available); Alerts "upload failed" with Gemini reason; `document_jobs` failed | New PDF / photo invoice and cheque uploads cannot be read; files are kept | Quota: wait or enable billing; key: aistudio.google.com → new key | Tier 2: update `GEMINI_API_KEY` (and `GEMINI_MODEL` if the model is retired); then Upload Review → Retry reading for each failed upload. Excel / Sheet invoices are unaffected (SheetJS parser) | Brian, Developer |
| FM-03 | Composio disconnected (Gmail / Drive / Sheets connection not ACTIVE, account deleted, API key rejected) | Connections `composio_gmail` / `composio_drive` / `composio_sheets` error; `poll_mailbox` job_runs error; admin alert email | Gmail: RZR replies and Docufree confirmations not read (invoices stay at Advance Confirmed / Submitted to Ryder). Drive / Sheets: Google Sheet link uploads fail | Composio dashboard → Connected accounts → Reconnect, signing in as the Levisa Gmail account; ask RZR to upload PDF / Excel instead of Sheet links meanwhile | If the reconnect creates a new account id, Tier 2 updates `COMPOSIO_*_ACCOUNT_ID`; if the key was rejected, new `COMPOSIO_API_KEY`. Unread mail of the last 7 days is picked up automatically; older mail must be handled by hand in Master (Acknowledged with confirmation #, or Advance Agreed) | Brian, Developer |
| FM-04 | Docufree PDF downloader unreachable | Connections `doc_downloader` error; Alerts mailbox rows "couldn't open Ryder's View Invoice page" | Ryder confirmations cannot be matched to invoices automatically; retried up to 3 polls, then left | Tell the server admin to restart the downloader | After restart: open the email's View Invoice link by hand and set the invoice to Acknowledged by Ryder in Master; the Ryder no-confirmation to-do flags any left behind | Developer, server admin, Brian |
| FM-05 | PDF converter unreachable | Connections `doc_converter` error; scheduler raises `needs_attention` "Ryder email could not be prepared" (one per invoice) | Excel / Sheet invoices have no PDF for the Ryder email; invoices are still saved | Restart the converter server | The next scheduler run (10 min) retries; resolve the `needs_attention` row once sent | Developer, server admin |
| FM-06 | pg_cron stopped (jobs unscheduled, inactive, failing, or Vault `project_url` / `internal_secret` missing or not matching `INTERNAL_SECRET`) | Connections `cron` error ("not scheduled", "switched off", "has not run for N min", "last run failed"); if every timer is down, the hourly check itself stops and the Connections `checked_at` goes stale — only visible on Check now | Nothing automatic happens: no emails, no mailbox, no timed jobs, no health checks | Tell the developer | Tier 2: Supabase → Database → Cron Jobs and `cron.job_run_details`; re-run the cron migrations (idempotent); check Vault names and that `internal_secret` equals the function secret; Check now | Developer |
| FM-07 | Login `PGRST116` / blank admin UI (empty `profiles`) | User reports; login error PGRST116; admin sees zero rows | Admin or customer cannot use the portal (RLS `current_user_role()` returns null) | Tell the developer | Run `supabase/migrations/BACKFILL_PROFILES.sql` on the confirmed project | Developer |
| FM-08 | Blank customer UI (`clients?owner_id=eq...` returns 0 rows) | Customer reports nothing visible | Customer sees no invoices | Tell the developer | `update public.clients set owner_id = (select id from auth.users where email = 'CUSTOMER-EMAIL') where id in (select distinct client_id from public.invoices);` | Developer |
| FM-09 | SQL error 42P01 "relation public.invoices does not exist" during manual SQL | Developer sees the error in the SQL editor | Migration or fix not applied | Stop; do not rewrite the SQL | Open a fresh SQL editor tab on the right project; `select to_regclass('public.invoices');`; check no earlier failed statement aborted the transaction | Developer |
| FM-10 | Ingest functions return 403 "service role required" (hybrid period, n8n) | n8n execution errors | Drive intake from n8n stops | Check n8n uses the service_role key (not anon) | Update n8n credential or redeploy the `ingest-*` function (stale key); after key rotation, update n8n | Developer |
| FM-11 | Email permanently failed for a bad address (550 / 553) | Alerts "address doesn't accept email"; bell notification | One recipient not reached | Correct the address in Automation → Settings | Requeue as in FM-01 or redo the action that sends it | Brian, Developer |
| FM-12 | Upload extraction uncertain or failed (arithmetic check, unreadable cheque, unsupported file) | Upload Review queue; Alerts upload rows | Invoice / cheque not saved automatically | Upload Review → Retry reading, or enter the details by hand | Approve in Upload Review; unsupported files re-uploaded as PDF / photo / Excel / Sheet link | Brian |
| FM-13 | Cheque line not matched to any invoice | `needs_attention` (cheque-only alert), Alerts, bell | Unmatched line is never marked Paid | Open Cheques, compare lines to invoices | Set the right invoice to Paid in Master; tick the cheque to-do after checking the bank deposit | Brian |
| FM-14 | Invoice deleted by mistake (customer or admin) | Customer / admin report; Deleted Invoices list | Invoice missing from Master | Deleted Invoices → Restore | Restored row is exact; timeline, cheque links, Ryder submissions and needs_attention rows are not restored and are re-created by hand if needed | Brian |
| FM-15 | RZR reply not recognised (wrong sender, "Approved" only in quoted text) | Mailbox log; invoices stay Advance Confirmed | Advance not agreed automatically | Check the reply in Gmail | Ask RZR to reply again from the allow-listed address, or move the invoices in Master; update `rzr_reply_senders` if RZR changed address | Brian |
| FM-16 | Wrong or unexpected automated emails / status moves | Brian or RZR / Ryder report; Automation → Emails, Job runs | Business confusion; possible double send while n8n overlaps | Switch the job `off` (SUP-D02); re-activate its n8n twin if in hybrid period | Investigate with `audit_logs` and `email_outbox`; cancel pending rows; fix and re-enable via dry_run first | Developer |
| FM-17 | Edge function deploy fails to bundle | Deploy script prints FAILED for the function | Old version stays live | none (no outage) | Add / fix the function's `deno.json` import map and redeploy | Developer |
| FM-18 | Frontend broken after a `main` deployment | Site does not load; users report | Portal unusable; automation continues server-side | Promote the previous Vercel deployment | Fix on `develop`, CR-001 gate, Preview, merge | Developer |

### Escalation contacts (roles, no personal data)

| Party | Used for | Contact route | SLA known |
| --- | --- | --- | --- |
| Developer (GrowwStacks) | Tier 2 for all FM rows | existing project channel | no |
| Google (Gmail, Gemini) | App Password, API key, quota | self-service consoles | no |
| Composio | Connected accounts, API key | Composio dashboard / support | no |
| Server admin for Docufree downloader and PDF converter | Restart / reachability | owner of the two servers | no |
| Supabase | Platform outage, cron, Vault, Storage | status page / support (free-tier support level for DEV; PROD plan level to confirm) | no |
| Vercel | Frontend hosting | Vercel dashboard / status page | no |

### Recovery tools built into the portal

| Tool | Screen | What it recovers | Limits |
| --- | --- | --- | --- |
| Deleted Invoices restore | Deleted Invoices | Any deleted invoice (customer or admin, single or bulk up to 200) | Cascaded rows not restored |
| Email outbox | Automation → Emails (Send queued now; test email) | Pending emails after an outage | `failed` rows need SQL requeue (SUP-D03) |
| Upload Review | Upload Review | Failed / uncertain extractions (retry or manual entry) | Needs the outside service (Gemini, Composio) to work for retry |
| Job switches | Automation → Advanced | Stop / dry-run / resume any job | Per job, not per invoice |
| Manual status actions | Master row menu / Invoice detail | Any status (Advance Paid, Resubmitted, send to Ryder, Void, Paid override) | Each action writes `audit_logs` |
| Connections Check now | Connections | Confirms a fix immediately | Read-only |

## Overlay Obligations

| Overlay | Obligation | Evidence | Status |
| --- | --- | --- | --- |
| Quality | Each failure mode has a detection signal and a tested recovery path; recovery paths covered by CR-001 tests where unit-testable (validators, auth guards) | FM table; `stages/test/test-exit-report.md` | partially met — CR-001 evidence recorded (test exit `conditional-pass`; refreshed 2026-12-14); recovery drills not yet run |
| Automation | Automatic retries: email backoff (5 attempts), mailbox errors (3 polls), scheduler retries every 10 min, hourly health checks | `_shared/outbox.ts`, `poll-mailbox`, `scheduler`, `check-connections` | met |
| Security | Secrets updated only by the developer; SQL fixes on the confirmed project only; no secret values in fix text or artifacts | SUP-D01, SUP-D04 | met |
| Risk | Single person per tier; outside servers without SLA; failed emails need SQL; stale health check if pg_cron fully stops | Escalation table; FM-01, FM-06 | open |
| Compliance | Every recovery action leaves an audit row (edge functions write `audit_logs`; triggers write before / after JSON) | audit triggers | met |

## Open Items

| Item | Owner | Due | Resolution |
| --- | --- | --- | --- |
| Add an in-portal "Retry failed" action for `email_outbox` (replace the SQL requeue in FM-01 / FM-11) | Developer | next change cycle | proposed (CI-007) |
| Make stale Connections results visible (for example, warn when `checked_at` is older than 2 hours) so a full pg_cron stop is noticed without Check now | Developer | next change cycle | proposed (CI-004) |
| Run one recovery drill each for FM-01 (requeue), FM-06 (cron) and FM-14 (restore) on DEV | Developer | during runbook step 8 watch period | pending |
| Confirm the Supabase PROD plan and the support level it includes | Developer | next working day | pending |
| Agree support hours and response targets (see operating model OPS-D02) | Brian | before n8n shutdown | pending |
