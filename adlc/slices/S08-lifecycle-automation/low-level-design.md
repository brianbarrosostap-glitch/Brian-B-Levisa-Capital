# Low-Level Design

## Slice Context

- Slice ID: `S08`
- Slice name: `Lifecycle automation engine` (key `S08-lifecycle-automation`, feature F08, tranche P4)
- Governing plan: backbone section 5 (`docs/levisa-adlc-run-backbone.md`); `stages/develop/implementation-plan/implementation-plan.md` and `stages/develop/prompt-library/prompt-index.md` exist (an earlier note that they were not present was refreshed 2026-12-14)
- Source architecture: `stages/design/solution/solution.md`, `stages/design/solution/feature-end-to-end-architecture.md` section for F08, `stages/design/architecture-hld/qa-strategy.md`
- Status: `approved` (as-built reconciliation of HEAD `8f2818b`; brownfield, slice already implemented)

## Outcome

- User or business outcome: The portal runs the invoice lifecycle by itself (replacing the n8n workflows): every email goes through a deduplicated outbox, status changes that depend on an email happen only after it is sent, time rules (12 h / 7 days / 48 h) are applied by a scheduler, inbound RZR replies and Docufree confirmations are read from the mailbox, and each job can be switched off / dry_run / live from the Automation screen.
- Delivery surface: `full-stack`
- Requirements: REQ-023, REQ-024, REQ-025, REQ-026, REQ-010 (mailbox half); NFRs: NFR-004, NFR-007, NFR-008, NFR-001
- Flows: FLOW-003 (after-send hook), FLOW-004, FLOW-005, FLOW-003C, FLOW-004A, FLOW-004B, FLOW-004C, FLOW-004D, FLOW-005A, FLOW-005B, FLOW-005C, FLOW-010 (Automation screen step 5)

## As-Built Code Inventory

| File (repo-relative) | Responsibility |
|---|---|
| `supabase/functions/send-emails/index.ts` | Outbox sender (cron every 2 min or admin; admin-only `test_to` test email); honours `automation.send_emails` |
| `supabase/functions/scheduler/index.ts` | Jobs `auto_advance_paid`, `submit_to_ryder`, `ryder_resubmit` (cron every 10 min or admin `{ job? }`) |
| `supabase/functions/poll-mailbox/index.ts` | Inbound mail: RZR replies and Docufree "Invoice Confirmation from Ryder" (cron every 5 min or admin) |
| `supabase/functions/_shared/outbox.ts` | `queueEmail` (unique `dedupe_key`, 23505 = duplicate), `processOutbox` (claim RPC, SMTP, backoff 1/5/15/60 min, final failure notification), `kickOutbox` |
| `supabase/functions/_shared/emailHooks.ts` | After-send hooks: `payment_request` → Advance Confirmed + batch Approved; `ryder_submit` → Submitted to Ryder; `ryder_resubmit` → resubmit_count + 1 |
| `supabase/functions/_shared/mailer.ts` | SMTP send (port 465), `applyRedirect` DEV safety (EMAIL_REDIRECT_TO / EMAIL_ALLOWED_DOMAINS), `verifySmtp` |
| `supabase/functions/_shared/templates.ts` | Email subjects and bodies (payment request, advance paid, Ryder submission, not approved) |
| `supabase/functions/_shared/ryder.ts` | `queueAdvancePaidEmail`, `queueRyderSubmission` (PDF attachment, dedupe per attempt) |
| `supabase/functions/_shared/mailParse.ts` | `newReplyText`, `isApproval`, `invoiceNumbersFromSubject`, `viewerLink`, `invoiceNumberFromPdfText`, `htmlToText`, `decodeEntities` |
| `supabase/functions/_shared/composio.ts` | Gmail fetch and mark-read via Composio |
| `supabase/functions/_shared/invoicePdf.ts` | Ensures an invoice PDF exists for the Ryder attachment |
| `supabase/functions/_shared/settings.ts` | `getSettings`, `jobMode` (unknown or missing → off), `logJobRun`, `startJobRun` |
| `supabase/functions/_shared/ingest.ts` | `markAdvanceAgreed`, `applyRyderConfirmation` |
| `supabase/functions/_shared/files.ts` | `downloadViewerPdf` (Docufree downloader), `pdfText` |
| `supabase/functions/_shared/auth.ts` | `isInternalCall` (x-internal-secret, timing-safe, minimum 16 chars) or `requireRole` admin |
| `src/pages/admin/Automation.jsx` | Automation screen: Settings card, collapsed "Advanced — automation switches", Emails, Scheduled job runs, Mailbox cards |
| `supabase/migrations/20261124000001_email_outbox.sql` | `app_settings` (admin-only RLS, defaults), `email_outbox` (unique dedupe_key, max_attempts 5), `claim_email_outbox()` (service_role), `job_runs` |
| `supabase/migrations/20261124000002_cron_send_emails.sql` | `invoke_edge_function()` (Vault `project_url` + `internal_secret`), cron `send-emails` every 2 min |
| `supabase/migrations/20261124000004_documents_storage.sql` | `processed_emails`, `stamp_advance_agreed_at` trigger |
| `supabase/migrations/20261124000006_cron_scheduler_mailbox.sql` | cron `scheduler` every 10 min, `poll-mailbox` every 5 min |
| `supabase/config.toml` | `verify_jwt = false` for send-emails, scheduler, poll-mailbox (own guard: internal secret or admin JWT) |

## Design Detail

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

## Dependencies

- Upstream artifacts: `docs/levisa-adlc-run-backbone.md`, `stages/plan/requirements/requirements.md`, `stages/design/flow/flow.md`, `stages/design/solution/solution.md`, `stages/design/solution/feature-end-to-end-architecture.md`, `stages/design/architecture-hld/qa-strategy.md`, `qa-harness/README.md`
- Shared platform prerequisites: S00 (cron migration, Vault, invoke_edge_function); S03 (batches, payment-request email queued by submit-advance-request); S04 (mark-invoice-status / send-to-ryder reuse outbox + hooks); S09 (alerting surfaces, connection checks)
- External systems: SMTP (Gmail App Password, port 465), Composio Gmail (read + mark read), Docufree PDF downloader, Supabase Storage (attachments).
- Test data: DEV with test recipients in `app_settings`, DEV subject phrase, `ryder_only_invoices` list, shortened `auto_paid_hours` allowed on DEV; synthetic email bodies for pure parser tests.

## Authoritative Screen Mocks

| Mock ID | Mock Path | UI Contract Path | Authority | Parity Readiness | Required Parity Scope | Design-System Dependencies | Implementation Obligation | Notes |
|---|---|---|---|---|---|---|---|---|
| SM-007 | `stages/design/ui-design/screen-mocks/SM-007-automation.html` | `stages/design/ui-design/screen-mocks/SM-007-automation.ui-contract.md` (exists, produced by 02.08) | close reference | generated | labels, fields, actions, states, shell placement (Automation settings / outbox / job runs) | `src/tokens.js` C tokens, `src/components/ui.jsx` Shell / Card / Btn / Tabs / Modal / SearchBar / FilterChip / Pager / DataList | reference (close reference, as-built is authoritative) | sidecar exists; continuity assessed against the sidecar plus tokens + ui.jsx |

Screen mock notes:

- UI-bearing slice mock coverage: SM-007 (backbone section 6)
- Missing or blocked mocks: none — the SM-007 UI contract sidecar exists at `stages/design/ui-design/screen-mocks/SM-007-automation.ui-contract.md` (earlier statement that it was missing corrected 2026-12-14); authenticated screenshot review is still outstanding
- Approved deviations: none recorded; mocks are close-reference reconstructions of the as-built UI, so the code is authoritative

## Mock-To-Flow Implementation Map

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Flow Step / User Intent | Owning Component / Files | Design-System Mapping | Parity Obligation | Prior Slice Parity To Preserve | Notes |
|---|---|---|---|---|---|---|---|---|---|
| SM-007 | `stages/design/ui-design/screen-mocks/SM-007-automation.ui-contract.md` (exists, produced by 02.08) | route screen | admin page `automation` | FLOW-003 (after-send hook) | `src/pages/admin/Automation.jsx` | tokens C, Shell regions, ui.jsx primitives | close reference | S00 Shell / sidebar badge placement; S04 Master links | modal / inline panel states live inside the route screen (see Design Detail) |

Mock-to-flow notes:

- Route screens: admin page `automation`
- Modal/dialog/state mocks: collapsed Advanced card, test-email input, LoadState per card
- Inline/reference-only mocks: none
- Prior slice parity preservation obligations: S00 Shell (sidebar groups, badges, hamburger drawer under 760 px), S01 role routing
- Blocked placement decisions: none

## Delta Alignment

| Delta ID | Current-State Evidence | Target-State Obligation | Preservation Rule | Regression-Risk Link | Status |
|---|---|---|---|---|---|
| DELTA-S08-00 (baseline) | code at HEAD `8f2818b` (files above) | none — no target change approved for this slice in this run | Baseline as-built; no target change approved. Preserve n8n-parity behaviour (wording of emails, unread-only mailbox, 48 h counted from the last send) and the fail-safe default `off`. | REG-S08-01, REG-S08-02, REG-S08-03, REG-S08-04, REG-S08-05 | not-applicable |

Delta notes:

- Current behavior to preserve: Baseline as-built; no target change approved. Preserve n8n-parity behaviour (wording of emails, unread-only mailbox, 48 h counted from the last send) and the fail-safe default `off`.
- Approved behavior changes: none (CR-001 adds tests only, outside the portal)
- Defective current behavior: DEF-003 (medium) `newReplyText` ignores a quote marker at index 0 — an empty reply that starts with the quoted request can count as approval. Open — accepted risk (client decision 2026-12-14).; DEF-005 (low) `decodeEntities` decodes `&amp;` first (double decoding). Open — accepted risk (client decision 2026-12-14).
- Non-goals: no portal code, config or database change (portal is live)
- Blocked or missing delta inputs: none — implementation plan and prompt index exist under `stages/develop/` (refreshed 2026-12-14)

## Acceptance And Verification Notes

- Acceptance signals: AC-023-1, AC-023-2, AC-023-3, AC-023-4, AC-024-1, AC-024-2, AC-024-3, AC-025-1, AC-025-2, AC-025-3, AC-026-1, AC-026-2, AC-026-3
- Required tests: harness tests listed under Project Tool Capability Obligations; DEV UAT for authenticated or time-based behaviour
- Manual checks: AC-023-1, AC-023-2, AC-023-3, AC-023-4, AC-024-1, AC-024-2, AC-024-3, AC-025-1, AC-025-2, AC-025-3, AC-026-1, AC-026-2, AC-026-3
- Evidence expected: harness command output (recorded in the run worklog), DEV UAT notes, screenshots for parity
- Quality and verification targets: no regression in the harness suites; lint count for slice files not above the baseline recorded in implementation evidence

## Acceptance Criteria And UAT Planning

| AC ID | User Outcome Or Business Rule | Acceptance Criterion | Validation Method | UAT Scenario | Signoff Required | Evidence Expected |
|---|---|---|---|---|---|---|
| AC-023-1 | REQ-023 | auto_advance_paid live: Advance Agreed for at least auto_paid_hours becomes Advance Paid within one scheduler cycle and the RZR "paid" email is queued | UAT scenario on DEV (shortened hours) | FLOW-003 (after-send hook) on DEV | yes | DEV UAT notes / harness log |
| AC-023-2 | REQ-023 | submit_to_ryder live: Advance Paid for at least ryder_wait_days is emailed to Ryder AP with its PDF and becomes Submitted to Ryder | UAT scenario on DEV | FLOW-003 (after-send hook) on DEV | yes | DEV UAT notes / harness log |
| AC-023-3 | REQ-023 | ryder_resubmit live: unacknowledged invoice resent every resubmit_hours from the last send, no maximum, resend count increments | UAT scenario on DEV | FLOW-003 (after-send hook) on DEV | yes | DEV UAT notes / harness log |
| AC-023-4 | REQ-023 | ryder_only_invoices (DEV only) limits scheduled Ryder jobs to the listed invoices | manual verification on DEV | n/a | no | DEV UAT notes / harness log |
| AC-024-1 | REQ-023 | A second queue attempt with an existing dedupe key creates no second row | manual verification (DB unique constraint) | n/a | no | DEV UAT notes / harness log |
| AC-024-2 | REQ-023 | A failed send is retried up to 5 attempts and then shown as failed in Automation Emails | UAT scenario on DEV | FLOW-003 (after-send hook) on DEV | yes | DEV UAT notes / harness log |
| AC-024-3 | REQ-023 | Status changes that depend on an email happen only after that email is sent | UAT scenario on DEV | FLOW-003 (after-send hook) on DEV | yes | DEV UAT notes / harness log |
| AC-025-1 | REQ-023 | Only unread messages processed; each recorded once in processed_emails and marked read; errors stay unread | UAT scenario on DEV | FLOW-003 (after-send hook) on DEV | yes | DEV UAT notes / harness log |
| AC-025-2 | REQ-023 | Docufree confirmation for a Submitted to Ryder invoice sets Acknowledged, conf number and due date +60 days | UAT scenario on DEV | FLOW-003 (after-send hook) on DEV | yes | DEV UAT notes / harness log |
| AC-025-3 | REQ-023 | Confirmation for an already Acknowledged invoice changes nothing | manual verification on DEV | n/a | no | DEV UAT notes / harness log |
| AC-026-1 | REQ-023 | A job set to off does nothing on its scheduled run | UAT scenario on DEV | FLOW-003 (after-send hook) on DEV | yes | DEV UAT notes / harness log |
| AC-026-2 | REQ-023 | dry_run records what it would do without sending email or changing status | UAT scenario on DEV | FLOW-003 (after-send hook) on DEV | yes | DEV UAT notes / harness log |
| AC-026-3 | REQ-023 | Automation screen shows settings, email outbox, job runs and mailbox log, job switches inside the collapsed Advanced card | manual verification on DEV | n/a | no | DEV UAT notes / harness log |

Acceptance/UAT planning notes:

- Acceptance criteria: as listed (from `stages/plan/requirements/requirements.md`)
- UAT scenarios: FLOW-003 (after-send hook) QA touchpoint in `stages/design/flow/flow.md`
- Stakeholder or signoff owner: client (Brian, Levisa Capital) for UAT; qa-architect for test evidence
- Deferred or blocked criteria and reason: authenticated UAT not executed in this activity (credentials, live side effects)
- Not-applicable rationale: none

## Test Case Planning

Catalog IDs (TC-0NN) are assigned by 05.02 Test planning; slice-local planning references are used here.

| Test Case ID | Category | Scenario Type | Description | Expected Automation | Required | Evidence Expected |
|---|---|---|---|---|---|---|
| S08-TCP-01 | functional | state-transition | auto_advance_paid live: Advance Agreed for at least auto_paid_hours becomes Advance Paid within one scheduler cycle and the RZR "paid" email is queued | manual | yes | AC-023-1 evidence |
| S08-TCP-02 | functional | state-transition | submit_to_ryder live: Advance Paid for at least ryder_wait_days is emailed to Ryder AP with its PDF and becomes Submitted to Ryder | manual | yes | AC-023-2 evidence |
| S08-TCP-03 | functional | state-transition | ryder_resubmit live: unacknowledged invoice resent every resubmit_hours from the last send, no maximum, resend count increments | manual | yes | AC-023-3 evidence |
| S08-TCP-04 | functional | state-transition | ryder_only_invoices (DEV only) limits scheduled Ryder jobs to the listed invoices | manual | yes | AC-023-4 evidence |
| S08-TCP-05 | functional | state-transition | A second queue attempt with an existing dedupe key creates no second row | manual | yes | AC-024-1 evidence |
| S08-TCP-06 | functional | error-handling | A failed send is retried up to 5 attempts and then shown as failed in Automation Emails | manual | yes | AC-024-2 evidence |
| S08-TCP-07 | functional | state-transition | Status changes that depend on an email happen only after that email is sent | manual | yes | AC-024-3 evidence |
| S08-TCP-08 | functional | error-handling | Only unread messages processed; each recorded once in processed_emails and marked read; errors stay unread | manual | yes | AC-025-1 evidence |
| S08-TCP-09 | functional | state-transition | Docufree confirmation for a Submitted to Ryder invoice sets Acknowledged, conf number and due date +60 days | manual | yes | AC-025-2 evidence |
| S08-TCP-10 | functional | state-transition | Confirmation for an already Acknowledged invoice changes nothing | manual | yes | AC-025-3 evidence |
| S08-TCP-11 | functional | state-transition | A job set to off does nothing on its scheduled run | manual | yes | AC-026-1 evidence |
| S08-TCP-12 | functional | error-handling | dry_run records what it would do without sending email or changing status | manual | yes | AC-026-2 evidence |
| S08-TCP-13 | functional | happy-path | Automation screen shows settings, email outbox, job runs and mailbox log, job switches inside the collapsed Advanced card | manual | yes | AC-026-3 evidence |

Test case planning notes:

- Functional cases: one per acceptance criterion
- Integration cases: covered by DEV UAT (outside services)
- Performance cases: waived (QA strategy)
- Deferred or blocked cases and reason: manual DEV cases blocked in this activity (credentials)

## Regression Impact Planning

| Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Required Check | Evidence Expected | Notes |
|---|---|---|---|---|---|---|
| integration | Same dedupe key never queues a second email (never email Ryder twice for one attempt) | backend | targeted | manual DEV check on email_outbox | REG-S08-01 result | portal unchanged in this run |
| flow | Payment request email sent → Advance Confirmed + batch Approved only after send | backend | targeted | manual DEV UAT FLOW-003 | REG-S08-02 result | portal unchanged in this run |
| flow | Approval parsing: positive / negative / quoted replies | backend | targeted | tests/deno/mailParse_test.ts | REG-S08-03 result | portal unchanged in this run |
| contract | Subject round-trip: payment-request subject → invoiceNumbersFromSubject | backend | targeted | tests/deno/templates_test.ts | REG-S08-04 result | portal unchanged in this run |
| auth | DEV redirect / allow-list never leaks mail outside allowed domains | backend | targeted | tests/deno/mailer_test.ts | REG-S08-05 result | portal unchanged in this run |

Regression planning notes:

- Existing behavior at risk: none changed in this run (portal byte-identical to HEAD `8f2818b`)
- Regression checks required: harness suites on every future change touching this slice
- Regression checks deferred or blocked: manual DEV checks
- Not-applicable rationale: n/a

## Test Environment And Tooling Needs

| Test Category | Required Tool | Selected Stack / Tool Family | Command | Execution Environment | Runtime Or Service | Data Setup | Credentials Or Secrets | Dependency Strategy | Readiness Risk |
|---|---|---|---|---|---|---|---|---|---|
| unit | Vitest 5.1.2 + jsdom; deno test 2.9.7 | Deno TypeScript (backend) | npm test / npm run test:deno | local | app | fixture | not-required | mock | none |
| functional | manual UAT | browser | n/a | shared-env (DEV) | app + backend + database | existing (DEV clone) | required | real-service (DEV) | credentials, live email side effects |
| integration | manual UAT | mixed | n/a | shared-env (DEV) | external-service | existing | required | sandbox (DEV recipients) | external services |
| static-analysis | eslint / vite build | React (frontend) | npx eslint FILES; npm run build | local | app | n/a | not-required | local | lint baseline debt |
| accessibility | axe-core | browser | npm run test:e2e | local | browser | n/a | required for authenticated screens | local | login only |
| visual-parity | screenshot + review | browser | manual | manual | browser | n/a | required | n/a | needs authenticated screenshot |
| security | code review; npm audit | security | npm audit --omit=dev | local | n/a | n/a | not-required | n/a | SAST tool not selected |

Environment and tooling notes:

- Local-only needs: Node 22+, Deno 2.x, harness `npm install` in `adlc/qa-harness`
- CI needs: none (no CI this cycle)
- Shared or sandbox environment needs: DEV project `zwvjkhtehkpdjjrfyhhv` with test recipients
- Data setup needs: DEV with test recipients in `app_settings`, DEV subject phrase, `ryder_only_invoices` list, shortened `auto_paid_hours` allowed on DEV; synthetic email bodies for pure parser tests.
- Credential or secret needs: DEV admin login for UAT (never PROD); secrets never copied into artifacts
- Dependency mock/stub/real-service choices: pure modules tested with fixtures / mocked query builders; outside services only on DEV
- Blocked or unavailable items: authenticated browser automation; database test tool

## Project Tool Capability Obligations

| Capability | Applicability | Selected Tool | Selected Stack / Tool Family | Required Tests / Checks | Required Test Data | Evidence Expected | Status | Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| unit-validation | required | Vitest 5.1.2 + jsdom / deno test 2.9.7 | Deno TypeScript (backend) | npm test; npm run test:deno (in adlc/qa-harness) | synthetic fixtures in the test files | adlc/qa-harness/tests/deno/mailParse_test.ts | ready | coverage gap for handlers needing a database |
| component-validation | required | Vitest + @testing-library/react 16.3.3 | React (frontend) | npm test (in adlc/qa-harness) once a page render test exists | props fixtures + mocked Supabase client (not built) | page-level render test (not authored); shared ui.jsx / StatusPill tests credited to S00 only | blocked | blocker: page components need a mocked Supabase client (owner qa-automation-engineer) |
| api-contract-validation | required | deno test (guard level) | Deno TypeScript (backend) | npm run test:deno | env stubs | adlc/qa-harness/tests/deno/auth_test.ts | ready | live contract manual on DEV |
| browser-e2e-validation | blocked | playwright-core 1.62.1 (smoke covers login only) | browser | npm run test:e2e (login smoke); authenticated journey = manual UAT on DEV | DEV clone (manual) | adlc/qa-harness/tests/e2e/artifacts/ (login only) | blocked | blocker: authenticated admin journey needs DEV credentials and has live email side effects; manual UAT not executed in this run (owner client + qa-architect) |
| accessibility-validation | blocked | axe-core 4.14.1 via playwright-core | browser | npm run test:e2e (login only) | n/a | adlc/qa-harness/tests/e2e/artifacts/axe-report.json (login only) | blocked | blocker: axe smoke cannot reach authenticated admin screens without credentials |
| visual-parity-validation | blocked | screenshot + human review | browser | manual comparison vs SM-007 | n/a | stages/design/ui-design/screen-mocks/SM-007-automation.html | blocked | blocker: no authenticated screenshot available in this run |
| security-validation | required | code review + guard tests + npm audit | security | review of role guards; npm audit --omit=dev (orchestrator run) | n/a | backbone section 13/14 | ready | DEF-008 dependency finding (accepted risk) applies to the frontend bundle |
| security-static-analysis | blocked | not selected this cycle | security | n/a | n/a | n/a | blocked | tool not selected (QA strategy; owner qa-architect; trigger: hosted CI adoption) |
| data-quality-validation | required | deno test | Deno TypeScript (backend) | npm run test:deno | synthetic subjects, PDF text, reply bodies | adlc/qa-harness/tests/deno/mailParse_test.ts; templates_test.ts | ready | DEF-003 / DEF-005 expected failures (ignored tests) |
| performance-validation | waived | not-applicable | performance | n/a | n/a | n/a | waived | waived by QA strategy: one customer, low volume |
| build/static gate | required | vite build + eslint | React (frontend) | root npm run build (orchestrator, backbone section 13); npx eslint on slice files (this run, read-only) | n/a | worklog of this run | ready | Automation.jsx 3 errors (no-unused-vars 1, react-hooks/set-state-in-effect 2) |

Project tool capability notes:

- Validation Capability Independence Rule: each capability must have capability-specific evidence or an explicit `not-applicable`, `waived`, `blocked`, or `pending` disposition. Evidence from one capability must not be used to satisfy another capability.
- `unit-validation` and `component-validation` must remain separate rows when applicable. Browser E2E, API, visual parity, or manual evidence must not close either obligation.
- Preserve explicit rows for every QA Strategy capability selected, required, selection-pending, deferred, or marked not-applicable by the plan. Do not omit a capability row because it appears irrelevant.
- Preserve the selected stack/tool-family for every capability row. Capability evidence must use the selected family or record an approved substitution, blocker, waiver, or not-applicable disposition.
- This slice cannot be marked `verified` unless every required capability row has capability-specific evidence or an explicit `waived`, `blocked`, `pending`, or `not-applicable` disposition with rationale, owner, and downstream impact.
- Required executable tests to create or update: none in this activity (CR-001 harness already holds the slice-relevant tests; no new test files written by 03.03)
- Slice-local fixtures, seeds, or data helpers: none
- Cross-slice or central test data needs: DEV clone (`scripts/clone-prod-to-dev.ps1`)
- Capability blockers: authenticated browser / accessibility / visual checks; handler code needing a live database
- Waivers or accepted risks: performance waived; DEF-003, DEF-005 accepted risk (client decision 2026-12-14)

## Security Assurance Planning

| Security Area | Applicability | Required Check | Tool Or Review | Evidence Expected | Notes |
|---|---|---|---|---|---|
| SAST | deferred | src files of this slice | tool not selected this cycle | n/a | owner qa-architect; trigger: hosted CI adoption |
| Secrets scanning | deferred | slice files | manual review only | no secret literals in slice code observed | gitleaks not selected |
| Dependency/SCA scanning | required | root package.json | npm audit --omit=dev | DEF-008 (accepted risk) | applies to the shared frontend bundle |
| Security code review | required | auth | code review of guards and RLS | no new finding | see Design Detail Security bullet |

Security planning notes:

- Security-sensitive surfaces: internal secret compared timing-safe and ignored when unset or shorter than 16 characters; Vault holds `project_url` and `internal_secret`; SMTP / Composio / Gemini / downloader secrets live only in function secrets; DEV-only `EMAIL_ALLOWED_DOMAINS`, `EMAIL_REDIRECT_TO`, `DISABLE_N8N_WEBHOOKS` and `mailbox_never_mark_read_from` / `ryder_only_invoices` must never be set on PROD (NFR-004); `app_settings` admin-only RLS; `email_outbox` / `job_runs` admin read.
- Sensitive data or secrets: function secrets and Vault only; email addresses live in `app_settings` (not copied into artifacts)
- Dependency or package changes: none
- Auth/authz impact: none in this run (no code change)
- Integration or external trust boundary impact: SMTP (Gmail App Password, port 465), Composio Gmail (read + mark read), Docufree PDF downloader, Supabase Storage (attachments).
- Deferred or blocked security checks: SAST, secrets scanning tools

## Quality Gate Checklist

| Gate | Applicability | Expected Command Or Check | Evidence Required | Notes |
|---|---|---|---|---|
| Unit tests | required | npm test; npm run test:deno | harness output | slice-relevant tests listed in evidence |
| Integration tests | deferred | DEV UAT | UAT notes | owner client + qa-architect |
| API or contract tests | required | npm run test:deno (auth_test.ts) | harness output | guard level only |
| Lint | required | npx eslint on slice files | per-file counts | baseline debt, not a blocker (QA-DEC-015) |
| Typecheck or compile | required | npm run build | build log | build evidence from backbone section 13 |
| Build | required | npm run build | build log | orchestrator run |
| Accessibility | blocked | axe on authenticated screens | axe report | credentials needed |
| Visual or mock parity | blocked | manual comparison | screenshots | authenticated screenshot needed |
| Data setup or migration validation | not applicable | n/a | n/a | no migration in this run |
| Security or authorization check | required | code review of guards + RLS | review notes | no new finding |
| Project tool capability checks | required | capability rows above | implementation evidence | dispositions recorded |

Quality gate notes:

- Required gates: unit (where importable), lint baseline, build, security review
- Deferred gates and owner: integration / UAT on DEV — client + qa-architect
- Blocked gates and blocker: authenticated accessibility / visual parity / browser journeys — credentials and live side effects
- Gates intentionally not applicable: data migration (no change)

## Risks And TBDs

- DEF-003 (medium) `newReplyText` ignores a quote marker at index 0 — an empty reply that starts with the quoted request can count as approval. Open — accepted risk (client decision 2026-12-14).
- DEF-005 (low) `decodeEntities` decodes `&amp;` first (double decoding). Open — accepted risk (client decision 2026-12-14).
- SOL-OPEN-005: the mailbox is shared with PROD n8n until cutover (mitigated on DEV by `mailbox_never_mark_read_from`).
- The Automation screen is one page of cards (Settings, Emails, Job runs, Mailbox), not tabs; SM-007 is a close reference, so this is recorded as the as-built placement.
- Implementation plan / prompt index and the SM-007 UI contract sidecar were not read during the original slice run (all three now exist: `stages/develop/implementation-plan/implementation-plan.md`, `stages/develop/prompt-library/prompt-index.md` and `stages/design/ui-design/screen-mocks/SM-007-automation.ui-contract.md`; refreshed 2026-12-14); mapping taken from backbone section 6.
