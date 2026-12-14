# Implementation Prompt — S08 Lifecycle automation engine

Governed prompt for regenerating or extending slice `S08-lifecycle-automation` (feature F08, tranche P4). The as-built code at HEAD `8f2818b` is the reference implementation; this prompt describes it precisely enough to rebuild it or to change it safely.

## Role And Mode

- Implementer: `full-stack-feature-implementer` (React + Vite frontend, Supabase Edge Functions on Deno TypeScript, Supabase Postgres).
- Mode: brownfield. The portal is LIVE. Any real change needs client approval and goes DEV (`develop`, project `zwvjkhtehkpdjjrfyhhv`) first, then PROD (`main`, `fhmdtbvpjqftwsbdihcu`). In this ADLC run no portal file may change.

## Governing Inputs

- Slice LLD: `slices/S08-lifecycle-automation/low-level-design.md` (narrowest authoritative contract)
- Backbone: `docs/levisa-adlc-run-backbone.md` sections 3-8, 12-14
- Requirements REQ-023, REQ-024, REQ-025, REQ-026, REQ-010 (mailbox half); flows FLOW-003 (after-send hook), FLOW-004, FLOW-005, FLOW-003C, FLOW-004A, FLOW-004B, FLOW-004C, FLOW-004D, FLOW-005A, FLOW-005B, FLOW-005C, FLOW-010 (Automation screen step 5); ACs AC-023-1, AC-023-2, AC-023-3, AC-023-4, AC-024-1, AC-024-2, AC-024-3, AC-025-1, AC-025-2, AC-025-3, AC-026-1, AC-026-2, AC-026-3
- Screen mocks: SM-007 `stages/design/ui-design/screen-mocks/SM-007-automation.html` (close reference)
- Project charter rules (`CLAUDE.md`): design tokens from `src/tokens.js` only, inline styles, no Tailwind, no TypeScript in `src/`, `callFunction` is the only way the frontend calls edge functions, mutations only through edge functions, Lucide icons, `usePersistentState` for any user-set filter / search / tab.

## Outcome To Deliver

The portal runs the invoice lifecycle by itself (replacing the n8n workflows): every email goes through a deduplicated outbox, status changes that depend on an email happen only after it is sent, time rules (12 h / 7 days / 48 h) are applied by a scheduler, inbound RZR replies and Docufree confirmations are read from the mailbox, and each job can be switched off / dry_run / live from the Automation screen.

## Write Scope

- `supabase/functions/send-emails/index.ts` — Outbox sender (cron every 2 min or admin; admin-only `test_to` test email); honours `automation.send_emails`
- `supabase/functions/scheduler/index.ts` — Jobs `auto_advance_paid`, `submit_to_ryder`, `ryder_resubmit` (cron every 10 min or admin `{ job? }`)
- `supabase/functions/poll-mailbox/index.ts` — Inbound mail: RZR replies and Docufree "Invoice Confirmation from Ryder" (cron every 5 min or admin)
- `supabase/functions/_shared/outbox.ts` — `queueEmail` (unique `dedupe_key`, 23505 = duplicate), `processOutbox` (claim RPC, SMTP, backoff 1/5/15/60 min, final failure notification), `kickOutbox`
- `supabase/functions/_shared/emailHooks.ts` — After-send hooks: `payment_request` → Advance Confirmed + batch Approved; `ryder_submit` → Submitted to Ryder; `ryder_resubmit` → resubmit_count + 1
- `supabase/functions/_shared/mailer.ts` — SMTP send (port 465), `applyRedirect` DEV safety (EMAIL_REDIRECT_TO / EMAIL_ALLOWED_DOMAINS), `verifySmtp`
- `supabase/functions/_shared/templates.ts` — Email subjects and bodies (payment request, advance paid, Ryder submission, not approved)
- `supabase/functions/_shared/ryder.ts` — `queueAdvancePaidEmail`, `queueRyderSubmission` (PDF attachment, dedupe per attempt)
- `supabase/functions/_shared/mailParse.ts` — `newReplyText`, `isApproval`, `invoiceNumbersFromSubject`, `viewerLink`, `invoiceNumberFromPdfText`, `htmlToText`, `decodeEntities`
- `supabase/functions/_shared/composio.ts` — Gmail fetch and mark-read via Composio
- `supabase/functions/_shared/invoicePdf.ts` — Ensures an invoice PDF exists for the Ryder attachment
- `supabase/functions/_shared/settings.ts` — `getSettings`, `jobMode` (unknown or missing → off), `logJobRun`, `startJobRun`
- `supabase/functions/_shared/ingest.ts` — `markAdvanceAgreed`, `applyRyderConfirmation`
- `supabase/functions/_shared/files.ts` — `downloadViewerPdf` (Docufree downloader), `pdfText`
- `supabase/functions/_shared/auth.ts` — `isInternalCall` (x-internal-secret, timing-safe, minimum 16 chars) or `requireRole` admin
- `src/pages/admin/Automation.jsx` — Automation screen: Settings card, collapsed "Advanced — automation switches", Emails, Scheduled job runs, Mailbox cards
- `supabase/migrations/20261124000001_email_outbox.sql` — `app_settings` (admin-only RLS, defaults), `email_outbox` (unique dedupe_key, max_attempts 5), `claim_email_outbox()` (service_role), `job_runs`
- `supabase/migrations/20261124000002_cron_send_emails.sql` — `invoke_edge_function()` (Vault `project_url` + `internal_secret`), cron `send-emails` every 2 min
- `supabase/migrations/20261124000004_documents_storage.sql` — `processed_emails`, `stamp_advance_agreed_at` trigger
- `supabase/migrations/20261124000006_cron_scheduler_mailbox.sql` — cron `scheduler` every 10 min, `poll-mailbox` every 5 min
- `supabase/config.toml` — `verify_jwt = false` for send-emails, scheduler, poll-mailbox (own guard: internal secret or admin JWT)
- Tests: `adlc/qa-harness/tests/unit/`, `tests/component/`, `tests/deno/` (harness only; never inside the portal tree in this run)

## Implementation Contract

- Route or entry point: admin page key `automation` (group System, label "Automation"). Server entry points: pg_cron → `invoke_edge_function(name)` → `send-emails` (*/2), `poll-mailbox` (*/5), `scheduler` (*/10); admin buttons call the same functions with the admin JWT.
- Route, resolver, guard, component, and state boundaries: `Automation` = `SettingsCards` wrapping `EmailsCard`, `JobRunsCard`, `MailboxCard`. Settings card holds a draft of `rzr_email`, `rzr_reply_senders`, `admin_alert_email`, `ryder_ap_email`, `ryder_confirmation_senders`, `auto_paid_hours`, `ryder_wait_days`, `resubmit_hours`; Save upserts each key (admin RLS). "Advanced — automation switches" (collapsed) upserts key `automation` with a mode per job (`send_emails`, `auto_advance_paid`, `submit_to_ryder`, `ryder_resubmit`, `poll_mailbox`). Each table card persists its search (`admin.automation.emails.search`, `admin.automation.jobs.search`, `admin.automation.mailbox.search`) and page size.
- Backend endpoint or endpoints: `POST send-emails { limit?, test_to? }` · `POST scheduler { job? }` · `POST poll-mailbox {}`. Guard: `isInternalCall(req)` else `requireRole(admin)`; `test_to` only for an admin caller (400 otherwise, 400 when not an email).
- Request params: none.
- Request body: send-emails `limit` clamped to 1..50 (default 20); scheduler `job` must be one of the three job names (400 otherwise; omitted = all three); poll-mailbox ignores the body.
- Validation expectations: `jobMode` returns `off` for anything not exactly `live` or `dry_run` (fail safe). Every status update is guarded by the expected current status (`eq(status, ...)` / `in(status, ...)`) so a run never moves an invoice that already progressed.
- Response DTO shape: send-emails `{ mode, skipped: true, due, test_id }` when not live, else `{ mode, claimed, sent, retrying, failed, errors[], test_id }`; scheduler `{ results: { job: { mode, ...summary } } }`; poll-mailbox `{ mode, skipped }` when off, else `{ mode, ...summary }` (handled messages, results, mark-read counts and errors).
- Response field semantics: in dry_run the scheduler returns only `due` lists and poll-mailbox records nothing (no `processed_emails` row, nothing marked read), so switching to live processes the same items for real.
- Contract files or shared types to create or update: none (as-built). `JobName` / `JobMode` in `_shared/settings.ts`; outbox `kind` values include `payment_request`, `advance_paid`, `ryder_submit`, `ryder_resubmit`, `not_approved_alert`, `connection_alert`, `test`.
- Collection, query, read source, write target, and field-selection choices: scheduler — `auto_advance_paid` reads Advance Agreed with `advance_agreed_at` older than `auto_paid_hours` (default 12, limit 50) and updates to Advance Paid + `advance_paid_at`; `submit_to_ryder` reads Advance Paid with `advance_paid_at` older than `ryder_wait_days` x 24 h (default 7, batch 10) and queues the Ryder email (attempt 0); `ryder_resubmit` reads Submitted to Ryder / Resubmitted with `ryder_confirmed_at` null (200 candidates), keeps those whose last send (`last_resubmitted_at` else `ryder_submitted_at`) is older than `resubmit_hours` (default 48), batch 10, attempt `resubmit_count + 1`, unlimited. DEV-only `ryder_only_invoices` filters both Ryder jobs. poll-mailbox — Composio queries for unread Docufree confirmations (senders from `ryder_confirmation_senders`, subject "Invoice Confirmation from Ryder", lookback `mailbox_lookback_days` default 7, max 100) and unread RZR replies (subject `payment_request_subject`, not from me, max 50); `processed_emails` dedupes, errored messages retried up to 3 attempts; at most 4 Ryder confirmations (PDF download) and 30 mark-read calls per run.
- Mapping from persistence shape to API DTO: `job_runs` row = `{ job, mode, status ok|error, summary json, error, started_at, finished_at }`, written only when a run did something or failed; Automation renders `email_outbox` (last 100), `job_runs` (last 50), `processed_emails` (last 100) directly.
- Loading, empty, degraded, unauthorized, and error states: each card uses a LoadState with loading / empty / error text; outbox rows show status pill, attempts "n / max", last error in red; job switches default to off when the `automation` key is missing; non-admin callers get 401/403; cron calls without a valid secret fall through to the JWT check and fail.
- Security: internal secret compared timing-safe and ignored when unset or shorter than 16 characters; Vault holds `project_url` and `internal_secret`; SMTP / Composio / Gemini / downloader secrets live only in function secrets; DEV-only `EMAIL_ALLOWED_DOMAINS`, `EMAIL_REDIRECT_TO`, `DISABLE_N8N_WEBHOOKS` and `mailbox_never_mark_read_from` / `ryder_only_invoices` must never be set on PROD (NFR-004); `app_settings` admin-only RLS; `email_outbox` / `job_runs` admin read.
- Observability: `job_runs` per meaningful run; `email_outbox.last_error` (incl. "after-send: ..."); admin notifications for final email failure and after-send hook failure; one open `needs_attention` "Ryder email could not be prepared" per invoice (no repeat every 10 min); `processed_emails` result per message; `audit_logs` rows with `source` scheduler / send-emails / poll-mailbox; all of it feeds the Alerts feed (S09).
- Error handling: outbox send failure → backoff 1, 5, 15, 60 minutes, final after attempt 5 (`failed` + admin notification); after-send hook failure → email stays `sent` (never re-sent) + `last_error` + admin notification (FLOW-003C); RZR reply without approval → `not_approved_alert` email to `admin_alert_email` + notification (FLOW-004A); unknown sender or no invoice numbers → recorded as skipped/ignored (FLOW-004B); unreadable confirmation → `processed_emails` error, mail stays unread (FLOW-005C).
- Timings: send-emails every 2 min (or immediately via `kickOutbox` after queueing); poll-mailbox every 5 min; scheduler every 10 min; defaults `auto_paid_hours` 12, `ryder_wait_days` 7, `resubmit_hours` 48 counted from the last send; due date on acknowledgement = confirmation + 60 days.

## Slice-Specific Rules

- Every outbound email goes through `queueEmail` with a deterministic `dedupeKey`; never call SMTP directly from a feature function.
- Status changes that depend on an email belong in `_shared/emailHooks.ts` and run only after a successful send.
- Every job obeys `jobMode` (off | dry_run | live); dry_run must not write, send or mark mail read.
- Guard every invoice update with the expected current status.
- Keep cron entry points behind `isInternalCall` or admin `requireRole`; never relax `verify_jwt = false` functions to unauthenticated.
- Any change to a flow, email, timing rule or screen updates `HowItWorks.jsx` in the same change (REQ-032, S12).

## Preservation Rules

- Baseline as-built; no target change approved. Preserve n8n-parity behaviour (wording of emails, unread-only mailbox, 48 h counted from the last send) and the fail-safe default `off`.
- Do not rename the invoice status enum; do not migrate it without explicit instruction.
- Keep the S00 Shell contract: grouped sidebar (`NAV_GROUPS`), badges, Sign Out at the bottom, hamburger drawer under 760 px, tables wrapped in `overflow-x: auto`.
- Keep `App.jsx` profile fetch keyed on `session.user.id` (no remount on token refresh).
- Update `src/pages/admin/HowItWorks.jsx` whenever a flow, email, timing rule or screen changes (REQ-032).

## Quality Gates And Commands

- Unit: `cd adlc/qa-harness && npm test` (Vitest) and `npm run test:deno` (Deno); keep the expected-failure markers (`it.fails` / `ignore: true` with DEF IDs) until the defect is fixed, then flip them.
- Component: `npm test` (Testing Library) for any new or changed component.
- Browser smoke + accessibility: `npm run test:e2e` (login only); authenticated journeys are manual UAT on DEV.
- Static: root `npm run build` must pass; `npx eslint` on changed files must not add problems above the baseline recorded in `slices/S08-lifecycle-automation/implementation-evidence.md`.
- Security: role guard review; `npm audit --omit=dev`; no secret in code or artifacts.

## Project Tool Capability Obligations

- unit-validation: pass — `adlc/qa-harness/tests/deno/mailParse_test.ts` (10 passed, 2 ignored as DEF-003 / DEF-005 expected failures), `tests/deno/templates_test.ts` (8 passed), `tests/deno/mailer_test.ts` (6 passed, applyRedirect DEV safety) under deno test 2.9.7; scheduler / outbox / emailHooks / poll-mailbox handlers have no unit test (need a live database) — coverage gap recorded
- component-validation: blocked — no page-level render test; page components need a mocked Supabase client; shared primitive coverage credited to S00 only
- api-contract-validation: pass (guard level) — `tests/deno/auth_test.ts` isInternalCall accepts only the exact cron secret, rejects wrong / partial / padded / missing secrets and never trusts an unset or short secret; requireRole 401 for anonymous; live function contracts are manual on DEV and blocked in this run
- browser-e2e-validation: blocked — the automated smoke covers only the unauthenticated login screen; this slice's admin journey is manual UAT on DEV and was not executed in this run (needs credentials; live email side effects)
- accessibility-validation: blocked — axe-core smoke reaches only the login screen; authenticated screens of this slice were not scanned
- visual-parity-validation: blocked — manual comparison against SM-007 needs an authenticated screenshot, none captured in this run
- security-validation: pass (guard review) — admin role guard / RLS reviewed in code; SAST blocked (tool not selected)
- performance-validation: waived — QA strategy waiver (one customer, low volume)

## Acceptance

- AC-023-1: auto_advance_paid live: Advance Agreed for at least auto_paid_hours becomes Advance Paid within one scheduler cycle and the RZR "paid" email is queued (UAT scenario on DEV (shortened hours))
- AC-023-2: submit_to_ryder live: Advance Paid for at least ryder_wait_days is emailed to Ryder AP with its PDF and becomes Submitted to Ryder (UAT scenario on DEV)
- AC-023-3: ryder_resubmit live: unacknowledged invoice resent every resubmit_hours from the last send, no maximum, resend count increments (UAT scenario on DEV)
- AC-023-4: ryder_only_invoices (DEV only) limits scheduled Ryder jobs to the listed invoices (manual verification on DEV)
- AC-024-1: A second queue attempt with an existing dedupe key creates no second row (manual verification (DB unique constraint))
- AC-024-2: A failed send is retried up to 5 attempts and then shown as failed in Automation Emails (UAT scenario on DEV)
- AC-024-3: Status changes that depend on an email happen only after that email is sent (UAT scenario on DEV)
- AC-025-1: Only unread messages processed; each recorded once in processed_emails and marked read; errors stay unread (UAT scenario on DEV)
- AC-025-2: Docufree confirmation for a Submitted to Ryder invoice sets Acknowledged, conf number and due date +60 days (UAT scenario on DEV)
- AC-025-3: Confirmation for an already Acknowledged invoice changes nothing (manual verification on DEV)
- AC-026-1: A job set to off does nothing on its scheduled run (UAT scenario on DEV)
- AC-026-2: dry_run records what it would do without sending email or changing status (UAT scenario on DEV)
- AC-026-3: Automation screen shows settings, email outbox, job runs and mailbox log, job switches inside the collapsed Advanced card (manual verification on DEV)

## Known Defects And Gaps To Respect

- DEF-003 (medium) `newReplyText` ignores a quote marker at index 0 — an empty reply that starts with the quoted request can count as approval. Open — accepted risk (client decision 2026-12-14).
- DEF-005 (low) `decodeEntities` decodes `&amp;` first (double decoding). Open — accepted risk (client decision 2026-12-14).
- SOL-OPEN-005: the mailbox is shared with PROD n8n until cutover (mitigated on DEV by `mailbox_never_mark_read_from`).
- The Automation screen is one page of cards (Settings, Emails, Job runs, Mailbox), not tabs; SM-007 is a close reference, so this is recorded as the as-built placement.
- Implementation plan / prompt index and the SM-007 UI contract sidecar were not read during the original slice run (all three now exist: `stages/develop/implementation-plan/implementation-plan.md`, `stages/develop/prompt-library/prompt-index.md` and `stages/design/ui-design/screen-mocks/SM-007-automation.ui-contract.md`; refreshed 2026-12-14); mapping taken from backbone section 6.

## Stop Conditions

- Stop if a change would touch the live portal without client approval.
- Stop if a required behaviour is not described here or in the LLD (do not invent API, persistence or UI states).
- Stop if a change would weaken RLS, a role guard, the outbox dedupe, or the archive-first delete rule.
- Stop if a capability gate listed above cannot be evidenced or explicitly dispositioned.

## Evidence To Produce

- Update `slices/S08-lifecycle-automation/implementation-evidence.md` (files changed, commands run with counts, capability dispositions, failed-test classification).
- Write a new run triplet under `slices/S08-lifecycle-automation/agent-run-record/RUN-ID/` and update `slices/S08-lifecycle-automation/latest-run.md`.
