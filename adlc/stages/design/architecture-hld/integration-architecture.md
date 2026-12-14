# Integration Architecture

Use this file as the canonical project-level integration architecture artifact.

## Source Context

- Source artifacts: `docs/levisa-adlc-run-backbone.md` (REQ-004, REQ-005, REQ-009, REQ-010, REQ-020, REQ-023 to REQ-028, REQ-033; FLOW-002 to FLOW-006, FLOW-010, FLOW-011); `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md`; `levisa-GO_LIVE-2026-12-14.md`; repo code `supabase/functions/_shared/mailer.ts`, `outbox.ts`, `emailHooks.ts`, `mailParse.ts`, `composio.ts`, `gemini.ts`, `files.ts`, `documents.ts`, `extract.ts`, `auth.ts`; `supabase/migrations/20261124000001_email_outbox.sql`, `20261124000002_cron_send_emails.sql`, `20261124000006_cron_scheduler_mailbox.sql`, `20261125000001_connections.sql`; `supabase/functions/.env.example` (secret names only).
- Governing architecture: `stages/design/architecture-hld/high-level-design.md` (ARCH-DEC-007, ARCH-DEC-008, ARCH-DEC-011).
- Governing guidelines: `shared/adlc-tech-stack-decision-contract.md`; `engineering-guidelines/core-engineering-guidelines.md`.
- Last updated: 2026-12-14T14:39:46+05:30
- Maintained by: `agents/integration-architect.md`

## Purpose

Document the approved integration architecture for the current project, including integration scope, architecture style, interface contracts, mapping rules, resiliency, security, monitoring, and reconciliation behavior.

## Suggested Coverage

1. integration context and source set
2. integration scope
3. integration architecture style
4. interface contracts and compatibility rules
5. data mapping, transformation, and validation rules
6. orchestration or choreography model
7. resiliency and failure-handling model
8. security architecture
9. performance and scalability expectations
10. monitoring and operational support model
11. consistency, ordering, and reconciliation expectations
12. downstream testing implications
13. risks, constraints, assumptions, and `TBD` gaps

### 1. Integration Context And Source Set

The portal replaced nine n8n workflows and two Google Drive intake folders with in-portal automation (decision of 2026-11-24). Every external call originates from a Supabase Edge Function through a shared adapter in `supabase/functions/_shared/`. Inbound business events from outside parties (RZR approval replies, Ryder/Docufree confirmations) arrive as Gmail messages that the portal polls; there are no inbound webhooks from third parties after cutover. Legacy n8n still calls the service-role `ingest-*` endpoints until go-live step 8.

Source trace: charter section "Portal automation"; GO_LIVE progress 2026-12-02.

### 2. Integration Scope

| Integration ID | Counterparty | Direction | Adapter / Entry point | Purpose | REQ / FLOW |
|---|---|---|---|---|---|
| INT-01 | Gmail SMTP (smtp.gmail.com, App Password) | outbound | `_shared/mailer.ts`, `send-emails` | All outgoing mail: RZR payment request, RZR advance-paid mail, Ryder invoice submission and 48h resends, connection alerts | REQ-009, REQ-023, REQ-024; FLOW-003 to FLOW-005 |
| INT-02 | Composio Gmail (`GMAIL_FETCH_EMAILS`, `GMAIL_ADD_LABEL_TO_EMAIL`) | inbound (poll) | `_shared/composio.ts`, `poll-mailbox`, `_shared/mailParse.ts` | Read unread mail: RZR "Approved/Accepted" replies, Docufree confirmations; mark handled mail read | REQ-010, REQ-025; FLOW-004, FLOW-005 |
| INT-03 | Composio Google Drive (`GOOGLEDRIVE_DOWNLOAD_FILE`) | inbound (pull) | `_shared/composio.ts`, `import-drive-files`, `process-document` | One-time Drive to Storage copy; download of Google Sheet links | REQ-004 |
| INT-04 | Composio Google Sheets account | inbound (pull) | `_shared/composio.ts` | Read Google Sheet links submitted as invoices | REQ-004, REQ-005 |
| INT-05 | Google Gemini API (`generativelanguage.googleapis.com`, model gemini-2.5-flash, fallback gemini-2.5-pro) | outbound request/response | `_shared/gemini.ts`, `_shared/extract.ts` | Extract invoice and cheque fields from PDF/photo | REQ-005, REQ-020; FLOW-002, FLOW-006 |
| INT-06 | Docufree PDF downloader (client service, `DOC_DOWNLOADER_URL`, plain HTTP) | outbound | `_shared/files.ts` (120 s timeout) | Fetch the confirmed invoice PDF behind a Docufree "View Invoice" link to read the invoice number | REQ-025; FLOW-005 |
| INT-07 | Document converter (client service, `DOC_CONVERT_URL`, plain HTTP) | outbound | `_shared/files.ts` (90 s timeout) | Convert Excel/Office uploads to PDF for Ryder submission | REQ-004, REQ-023 |
| INT-08 | pg_cron and pg_net inside Postgres | internal scheduler to functions | `public.invoke_edge_function()` with Vault secrets `project_url`, `internal_secret` | Timers: send-emails 2 min, poll-mailbox 5 min, scheduler 10 min, check-connections hourly at :07 | REQ-023 to REQ-028; FLOW-004, FLOW-005, FLOW-010 |
| INT-09 | Legacy n8n (until cutover) | inbound service-role HTTP | `ingest-invoice`, `ingest-check`, `ingest-confirmation` | Drive-folder intake and email confirmations from the old workflows | REQ-033; FLOW-011 |
| INT-10 | Vercel SPA to Supabase | client to platform | `src/lib/supabase.js` `callFunction()`, PostgREST, Storage signed URLs | All user commands and reads | all |

### 3. Integration Architecture Style

- Transactional outbox for email: functions insert rows into `email_outbox` (unique `dedupe_key`), `send-emails` claims rows with `claim_email_outbox()` (`for update skip locked`), sends over SMTP, then runs after-send hooks in `_shared/emailHooks.ts` that perform the dependent status change (for example batch Approved and invoices Advance Confirmed only after the RZR payment-request email is really sent).
- Polling consumer for inbound email with an idempotency ledger (`processed_emails`): each Gmail message id is processed once; handled messages are marked read, failed ones stay unread for retry.
- Synchronous request/response for AI extraction and document services, wrapped by deterministic validators (`validateInvoice`, `validateCheque`) that decide auto-save versus Upload Review.
- Time-driven orchestration by pg_cron plus `scheduler` rules (12h Advance Agreed to Advance Paid; 7 days Advance Paid to Ryder submission; resend every 48h from the last send until acknowledged).
- Per-job kill switch in `app_settings.automation`: off, dry_run, live.

### 4. Interface Contracts And Compatibility Rules

| Contract | Shape | Compatibility rule |
|---|---|---|
| Function invocation from SPA | `callFunction(name, body)` JSON POST with user JWT; JSON response or `HttpError` status 400/401/403/404/409/500 | Body fields are additive only; existing field names must not change without updating both portals |
| Cron invocation | POST with header `x-internal-secret`, body `{}` or job options | Secret length at least 16 or the call is refused |
| ingest-invoice | service-role bearer; fields include invoice_number, amount, po_number, drive_file_id, drive_file_url | Frozen until removal; no new callers |
| ingest-check | service-role bearer; check_number, amount, invoice_number, invoice_numbers array, drive fields | Frozen until removal |
| ingest-confirmation | `{ kind: customer or ryder, invoice_number, conf_number, conf_email, confirmed_at }` | Frozen until removal |
| Email templates | `_shared/templates.ts`; RZR subject phrase "Payment Request for" on PROD and "DEV Advance Approval for" on DEV | Subject phrases are an external contract with live n8n and RZR replies; change only with a go-live note |
| RZR reply parsing | allow-listed sender plus "Approved" or "Accepted" in the new (unquoted) text | Quoted text is stripped before matching |
| Docufree confirmation | sender in `ryder_confirmation_senders` (default workflow@docufree.com); View Invoice link or portal invoice numbers in text | No-op when already Acknowledged |

### 5. Data Mapping, Transformation And Validation Rules

- PO numbers: letter "O" normalised to digit 0 on new uploads (migration 20261124000007 fixed 249 PROD rows).
- RZR sheet Date cell is `=TODAY()`: read at upload time, never from later PDF exports.
- Invoice auto-save only when every arithmetic check passes (charges plus parts equals total before taxes; plus tax equals grand total); otherwise Upload Review (REQ-005).
- Cheque lines matched to invoices by amount (`matchLinesToInvoices`): as read, exact amount among named and near-number open invoices, one-digit amount misread, else genuine short-pay; unmatched lines are never marked Paid (REQ-020).
- Duplicate detection by sha256 counts only uploads whose invoice or cheque still exists (REQ-006).

### 6. Orchestration Or Choreography Model

Orchestration is central: pg_cron schedules, edge functions execute, Postgres triggers enforce invariants (timeline, audit, advance number, audit to-dos). There is no message broker. Status transitions caused by external parties are applied only by `poll-mailbox` and `emailHooks.ts`; manual admin overrides go through `mark-invoice-status` and `send-to-ryder`.

### 7. Resiliency And Failure-Handling Model

- Email: up to `max_attempts` 5 with backoff 1, 5, 15, 60 minutes; final failure raises an admin notification and appears in Alerts (REQ-027).
- Mailbox: errors leave the message unread and record an error in `processed_emails`; next poll retries.
- Gemini: main model with fallback model; failure sends the document to Upload Review rather than losing it (`document_jobs` failed state).
- Document services: explicit timeouts (90 s converter, 120 s downloader); failures logged to `job_runs` and surfaced in Alerts.
- Rollback: set the job switch to off and re-activate the matching n8n workflow (GO_LIVE Rollback).

### 8. Security Architecture

Credentials live only in Supabase function secrets (SMTP_USER, SMTP_PASS, COMPOSIO_API_KEY and account ids, GEMINI_API_KEY, INTERNAL_SECRET) and Vault (`project_url`, `internal_secret`); values are never copied into artifacts. DEV-only safety secrets `EMAIL_ALLOWED_DOMAINS`, `EMAIL_REDIRECT_TO`, `DISABLE_N8N_WEBHOOKS` must never be set on PROD. Open integration security risks: INT-06 and INT-07 are unauthenticated plain HTTP on raw IPs (RISK-04); INT-09 accepts unsigned role claims (RISK-01). See `security-strategy.md`.

### 9. Performance And Scalability Expectations

Low volume (one customer, hundreds of invoices per month). Cron cadence bounds latency: email within about 2 minutes of queueing, mailbox reaction within about 5 minutes, scheduler rules within about 10 minutes. Outbox claims 10 rows per run by default. No load testing in this cycle (performance-validation waived in 02.03).

### 10. Monitoring And Operational Support Model

`check-connections` (hourly and on demand) verifies SMTP login, Gemini model visibility, Composio Gmail/Drive/Sheets account status, downloader and converter reachability, and pg_cron recency through `cron_status()`; results upsert `connection_status` and alert on break and recovery. Operational screens: Automation (settings, outbox, job runs, mailbox log), Connections, Alerts. Adding a new outside service requires a check in `check-connections` and a `META` entry in `Connections.jsx`.

### 11. Consistency, Ordering And Reconciliation Expectations

- Exactly-once intent through `email_outbox.dedupe_key` and `processed_emails` message ids; at-least-once delivery at the SMTP layer.
- Status changes that depend on an email happen after the send succeeds.
- Audit to-dos reconcile cheques against bank deposits and advances against bank transfers (REQ-019); cheque to-do is one per `check_number` using `max(amount)` because n8n repeats the full cheque amount on each row.
- Cutover ordering is governed by `GO_LIVE.md`: deactivate each n8n workflow before switching the matching job to live, to avoid double sends.

### 12. Downstream Testing Implications

- `deno test` unit tests in the isolated harness `adlc/qa-harness/tests/deno/*_test.ts` (portal modules imported read-only; the portal is live and is not modified) for adapters with mocked fetch: mailer safety net (allowed domains, redirect), `mailParse.ts` reply detection and quote stripping, `documents.ts` line matching, `extract.ts` validators, `auth.ts` guards (api-contract-validation at guard level).
- Live endpoint contracts (Composio, Gemini, SMTP, Docufree) are verified manually on DEV via Connections "Check now" and DEV recipients; no automated calls to live providers from tests.
- Regression focus: subject phrases, dedupe keys, after-send hooks, mark-read behaviour.

### 13. Risks, Constraints, Assumptions And Gaps

- RISK-01: ingest-* accept an unsigned `service_role` claim; retire at go-live step 8 or fix signature verification (owner security-agent).
- RISK-04: plain HTTP document services (owner integration-architect with the client).
- RISK-05: dual-running n8n and portal during cutover (owner release-readiness-agent).
- Constraint: Supabase blocks SMTP ports 25 and 587; port 465 only.
- Constraint: the Docufree service at 172.16.2.1 is only reachable inside the n8n server; the portal uses the public downloader.
- Assumption: Composio connected accounts stay ACTIVE; expiry is detected by check-connections.
- Gap: no formal schema (OpenAPI or JSON Schema) for function bodies; contracts are documented here and enforced in code. Owner integration-architect; resolution trigger: next client-approved CR touching a function contract (no portal change in this run).

## Source Trace Notes

- Source trace: sections 2 to 11 derive from the charter "Portal automation" table and from `supabase/functions/_shared/*.ts` and the automation migrations read on 2026-12-14.
- Source trace: RISK-01 from `supabase/functions/ingest-invoice/index.ts` `isServiceRole` and `supabase/config.toml` (`verify_jwt = false`).
