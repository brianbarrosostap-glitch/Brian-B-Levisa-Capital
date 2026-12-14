# Implementation Evidence

Slice name: Lifecycle automation engine
Delivery surface: full-stack
Owner: full-stack-feature-implementer
Tranche: P4 (Automation and monitoring)

## Slice Context

- Slice ID: `S08` (key `S08-lifecycle-automation`, feature F08)
- Prompt: `slices/S08-lifecycle-automation/prompt.md`
- Implementer: `full-stack-feature-implementer`
- Agent run record: `slices/S08-lifecycle-automation/agent-run-record/2026-12-14T16-12-30+05-30/` (batch record `stages/develop/implement-slice/agent-run-record/2026-12-14T16-12-30+05-30/`)
- Status: `implemented` (brownfield: existing code at HEAD `8f2818b`; not reconciled to verified — several capability rows are blocked)

## Change Summary

- Brownfield reconciliation only: no portal file was created or modified (`git status --short` shows only `?? adlc/`).
- Wrote the as-built LLD, governed prompt and this evidence from the real code at HEAD `8f2818b`.
- Re-ran the CR-001 harness suites (read-only) and a read-only ESLint pass on the slice files to collect slice-level evidence.

## Delivered Slice Outcome

- Approved prompt outcome: The portal runs the invoice lifecycle by itself (replacing the n8n workflows): every email goes through a deduplicated outbox, status changes that depend on an email happen only after it is sent, time rules (12 h / 7 days / 48 h) are applied by a scheduler, inbound RZR replies and Docufree confirmations are read from the mailbox, and each job can be switched off / dry_run / live from the Automation screen.
- Delivered behavior: as described in `slices/S08-lifecycle-automation/low-level-design.md` Design Detail (implemented in the files below).
- Scope boundaries honored: yes — writes only under `adlc/`.
- Deviations: none
- Unresolved source gaps: none for planning — the implementation plan (`stages/develop/implementation-plan/implementation-plan.md`) and prompt index (`stages/develop/prompt-library/prompt-index.md`) exist (earlier note that they were absent refreshed 2026-12-14); UI contract sidecar for SM-007 exists at `stages/design/ui-design/screen-mocks/SM-007-automation.ui-contract.md` (an earlier note said it was missing; corrected 2026-12-14)

## Requirement And Flow Trace

| Requirement | Flow | Acceptance Criteria | Implemented In | Evidence |
|---|---|---|---|---|
| REQ-023 | FLOW-003 (after-send hook), FLOW-004, FLOW-005, FLOW-003C, FLOW-004A, FLOW-004B, FLOW-004C, FLOW-004D, FLOW-005A, FLOW-005B, FLOW-005C, FLOW-010 (Automation screen step 5) | AC-023-1, AC-023-2, AC-023-3, AC-023-4, AC-024-1, AC-024-2, AC-024-3, AC-025-1, AC-025-2, AC-025-3, AC-026-1, AC-026-2, AC-026-3 | `supabase/functions/send-emails/index.ts`, `supabase/functions/scheduler/index.ts`, `supabase/functions/poll-mailbox/index.ts` | LLD + capability evidence below |
| REQ-024 | FLOW-003 (after-send hook), FLOW-004, FLOW-005, FLOW-003C, FLOW-004A, FLOW-004B, FLOW-004C, FLOW-004D, FLOW-005A, FLOW-005B, FLOW-005C, FLOW-010 (Automation screen step 5) | AC-023-1, AC-023-2, AC-023-3, AC-023-4, AC-024-1, AC-024-2, AC-024-3, AC-025-1, AC-025-2, AC-025-3, AC-026-1, AC-026-2, AC-026-3 | `supabase/functions/send-emails/index.ts`, `supabase/functions/scheduler/index.ts`, `supabase/functions/poll-mailbox/index.ts` | LLD + capability evidence below |
| REQ-025 | FLOW-003 (after-send hook), FLOW-004, FLOW-005, FLOW-003C, FLOW-004A, FLOW-004B, FLOW-004C, FLOW-004D, FLOW-005A, FLOW-005B, FLOW-005C, FLOW-010 (Automation screen step 5) | AC-023-1, AC-023-2, AC-023-3, AC-023-4, AC-024-1, AC-024-2, AC-024-3, AC-025-1, AC-025-2, AC-025-3, AC-026-1, AC-026-2, AC-026-3 | `supabase/functions/send-emails/index.ts`, `supabase/functions/scheduler/index.ts`, `supabase/functions/poll-mailbox/index.ts` | LLD + capability evidence below |
| REQ-026 | FLOW-003 (after-send hook), FLOW-004, FLOW-005, FLOW-003C, FLOW-004A, FLOW-004B, FLOW-004C, FLOW-004D, FLOW-005A, FLOW-005B, FLOW-005C, FLOW-010 (Automation screen step 5) | AC-023-1, AC-023-2, AC-023-3, AC-023-4, AC-024-1, AC-024-2, AC-024-3, AC-025-1, AC-025-2, AC-025-3, AC-026-1, AC-026-2, AC-026-3 | `supabase/functions/send-emails/index.ts`, `supabase/functions/scheduler/index.ts`, `supabase/functions/poll-mailbox/index.ts` | LLD + capability evidence below |
| REQ-010 (mailbox half) | FLOW-003 (after-send hook), FLOW-004, FLOW-005, FLOW-003C, FLOW-004A, FLOW-004B, FLOW-004C, FLOW-004D, FLOW-005A, FLOW-005B, FLOW-005C, FLOW-010 (Automation screen step 5) | AC-023-1, AC-023-2, AC-023-3, AC-023-4, AC-024-1, AC-024-2, AC-024-3, AC-025-1, AC-025-2, AC-025-3, AC-026-1, AC-026-2, AC-026-3 | `supabase/functions/send-emails/index.ts`, `supabase/functions/scheduler/index.ts`, `supabase/functions/poll-mailbox/index.ts` | LLD + capability evidence below |

NFR trace: NFR-004, NFR-007, NFR-008, NFR-001.

## Delta Implementation Evidence

| Delta ID | Target Change Status | Current Behavior Preservation Status | Evidence | Deviations Or Notes |
|---|---|---|---|---|
| DELTA-S08-00 (baseline) | not-applicable | preserved | `git status --short` = `?? adlc/`; HEAD `8f2818b` | Baseline as-built; no target change approved. Preserve n8n-parity behaviour (wording of emails, unread-only mailbox, 48 h counted from the last send) and the fail-safe default `off`. |

Delta summary:

- Approved deltas implemented: none (no approved change for this slice)
- Approved deltas deferred: none
- Approved deltas blocked: none
- Preservation rules honored: yes — portal byte-identical to HEAD
- Current-state evidence that differed from actual code: none
- Unauthorized or accidental behavior changes found: none

## Files Changed

No portal file changed in this run. Implementation = existing code at HEAD `8f2818b`:

| File | Purpose |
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

ADLC artifacts written in this run: `slices/S08-lifecycle-automation/low-level-design.md`, `prompt.md`, `implementation-evidence.md`, `latest-run.md`, `agent-run-record/2026-12-14T16-12-30+05-30/` triplet.

## Verification Performed

| Command Or Check | Result | Evidence |
|---|---|---|
| `npx vitest run` in `adlc/qa-harness` (2026-12-14T14:56+05:30) | pass — Test Files 10 passed; Tests 145 passed, 2 expected fail (DEF-001, DEF-002) | run worklog `agent-run-record/2026-12-14T16-12-30+05-30/full-stack-feature-implementer-worklog.md` |
| `npm run test:deno` in `adlc/qa-harness` (same session) | pass — 53 passed, 0 failed, 2 ignored (DEF-003, DEF-005) | run worklog |
| `npx eslint` on slice files (read-only) | fail (baseline debt) — Automation.jsx 3 errors (no-unused-vars 1, react-hooks/set-state-in-effect 2) | run worklog |
| root `npm run build` | pass (orchestrator run, backbone section 13; not re-run here to avoid writing `dist/`) | backbone section 13 |
| `git status --short` | pass — only `?? adlc/` | run worklog |
| Code review of slice files against LLD | pass — behaviour documented as built | this file + LLD |

## Project Tool Capability Evidence

Selected Stack / Tool Family: frontend React 19 + Vite 8 (tests: Vitest 5.1.2 + jsdom 31.3.0, @testing-library/react 16.3.3); backend Supabase Edge Functions on Deno TypeScript (tests: deno test 2.9.7 with jsr:@std/assert@1); datastore PostgreSQL (no database test tool selected this cycle); browser playwright-core 1.62.1 + axe-core 4.14.1 (login smoke only). This slice: full-stack.

Capability dispositions (one line each):

- unit-validation: pass — `adlc/qa-harness/tests/deno/mailParse_test.ts` (10 passed, 2 ignored as DEF-003 / DEF-005 expected failures), `tests/deno/templates_test.ts` (8 passed), `tests/deno/mailer_test.ts` (6 passed, applyRedirect DEV safety) under deno test 2.9.7; scheduler / outbox / emailHooks / poll-mailbox handlers have no unit test (need a live database) — coverage gap recorded
- component-validation: blocked — no page-level render test; page components need a mocked Supabase client; shared primitive coverage credited to S00 only
- api-contract-validation: pass (guard level) — `tests/deno/auth_test.ts` isInternalCall accepts only the exact cron secret, rejects wrong / partial / padded / missing secrets and never trusts an unset or short secret; requireRole 401 for anonymous; live function contracts are manual on DEV and blocked in this run
- browser-e2e-validation: blocked — the automated smoke covers only the unauthenticated login screen; this slice's admin journey is manual UAT on DEV and was not executed in this run (needs credentials; live email side effects)
- accessibility-validation: blocked — axe-core smoke reaches only the login screen; authenticated screens of this slice were not scanned
- visual-parity-validation: blocked — manual comparison against SM-007 needs an authenticated screenshot, none captured in this run
- security-validation: pass (guard review) — admin role guard / RLS reviewed in code; SAST blocked (tool not selected)
- performance-validation: waived — QA strategy waiver (one customer, low volume)

| Capability | Tool Used | Selected Stack / Tool Family | Command / Check | Test Data Used | Evidence Path | Result | Requirement / Flow / Mock Trace | Failure / Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| unit-validation | Vitest 5.1.2 + jsdom / deno test 2.9.7 | Deno TypeScript (backend) | npm test; npm run test:deno (in adlc/qa-harness) | synthetic fixtures in the test files | adlc/qa-harness/tests/deno/mailParse_test.ts | pass | REQ-023, REQ-024, REQ-025, REQ-026, REQ-010 (mailbox half); FLOW-003 (after-send hook); SM-007 | coverage gap for handlers needing a database |
| component-validation | Vitest + @testing-library/react 16.3.3 | React (frontend) | none (no page-level render test authored) | n/a | none (shared ui.jsx / StatusPill tests are credited to S00 only) | blocked | REQ-023, REQ-024, REQ-025, REQ-026, REQ-010 (mailbox half); FLOW-003 (after-send hook); SM-007 | blocker: page components need a mocked Supabase client (owner qa-automation-engineer; retest path TS-02) |
| api-contract-validation | deno test (guard level) | Deno TypeScript (backend) | npm run test:deno | env stubs | adlc/qa-harness/tests/deno/auth_test.ts | pass (guard level) | REQ-023, REQ-024, REQ-025, REQ-026, REQ-010 (mailbox half); FLOW-003 (after-send hook); SM-007 | live contract manual on DEV |
| browser-e2e-validation | playwright-core 1.62.1 (smoke covers login only) | browser | npm run test:e2e (login smoke); authenticated journey = manual UAT on DEV | DEV clone (manual) | adlc/qa-harness/tests/e2e/artifacts/ (login only) | blocked | REQ-023, REQ-024, REQ-025, REQ-026, REQ-010 (mailbox half); FLOW-003 (after-send hook); SM-007 | blocker: authenticated admin journey needs DEV credentials and has live email side effects; manual UAT not executed in this run (owner client + qa-architect) |
| accessibility-validation | axe-core 4.14.1 via playwright-core | browser | npm run test:e2e (login only) | n/a | adlc/qa-harness/tests/e2e/artifacts/axe-report.json (login only) | blocked | REQ-023, REQ-024, REQ-025, REQ-026, REQ-010 (mailbox half); FLOW-003 (after-send hook); SM-007 | blocker: axe smoke cannot reach authenticated admin screens without credentials |
| visual-parity-validation | screenshot + human review | browser | manual comparison vs SM-007 | n/a | stages/design/ui-design/screen-mocks/SM-007-automation.html | blocked | REQ-023, REQ-024, REQ-025, REQ-026, REQ-010 (mailbox half); FLOW-003 (after-send hook); SM-007 | blocker: no authenticated screenshot available in this run |
| security-validation | code review + guard tests + npm audit | security | review of role guards; npm audit --omit=dev (orchestrator run) | n/a | backbone section 13/14 | pass (guard review); SAST blocked | REQ-023, REQ-024, REQ-025, REQ-026, REQ-010 (mailbox half); FLOW-003 (after-send hook); SM-007 | DEF-008 dependency finding (accepted risk) applies to the frontend bundle |
| security-static-analysis | not selected this cycle | security | n/a | n/a | n/a | blocked | REQ-023, REQ-024, REQ-025, REQ-026, REQ-010 (mailbox half); FLOW-003 (after-send hook); SM-007 | tool not selected (QA strategy; owner qa-architect; trigger: hosted CI adoption) |
| data-quality-validation | deno test | Deno TypeScript (backend) | npm run test:deno | synthetic subjects, PDF text, reply bodies | adlc/qa-harness/tests/deno/mailParse_test.ts; templates_test.ts | pass | REQ-010, REQ-025 | DEF-003 / DEF-005 expected failures (ignored tests) |
| performance-validation | not-applicable | performance | n/a | n/a | n/a | waived | REQ-023, REQ-024, REQ-025, REQ-026, REQ-010 (mailbox half); FLOW-003 (after-send hook); SM-007 | waived by QA strategy: one customer, low volume |
| build/static gate | vite build + eslint | React (frontend) | root npm run build (orchestrator, backbone section 13); npx eslint on slice files (this run, read-only) | n/a | worklog of this run | pass (build); lint baseline debt | REQ-023, REQ-024, REQ-025, REQ-026, REQ-010 (mailbox half); FLOW-003 (after-send hook); SM-007 | Automation.jsx 3 errors (no-unused-vars 1, react-hooks/set-state-in-effect 2) |

## Failed Test Disposition

| Failure ID | Command / Check | Failed Result | Classification | Defect ID | Blocker | Owner | Required Retest | Disposition |
|---|---|---|---|---|---|---|---|---|
| FAIL-S08-01 | npm run test:deno (mailParse_test.ts "DEF-003: an empty reply that starts with the quoted request is not an approval") | Kept as ignored test: fails on current code | product defect | DEF-003 | n/a | client (Brian) / developer, if reopened | flip the expected-failure marker and re-run the suite | open — accepted risk (client decision 2026-12-14) |
| FAIL-S08-02 | npm run test:deno (mailParse_test.ts "DEF-005: decodeEntities decodes only once") | Kept as ignored test: fails on current code | product defect | DEF-005 | n/a | client (Brian) / developer, if reopened | flip the expected-failure marker and re-run the suite | open — accepted risk (client decision 2026-12-14) |
| FAIL-S08-LINT | npx eslint on slice files | Automation.jsx 3 errors (no-unused-vars 1, react-hooks/set-state-in-effect 2) | accepted risk | n/a | n/a | developer | lint count must not grow | accepted-risk (pre-existing baseline debt, QA-DEC-015) |

Related accepted risks (client decision 2026-12-14, all open — accepted risk): DEF-003, DEF-005; DEF-008 (dependency audit, shared frontend bundle).

## Screen Mock Parity Evidence

| Mock ID | Mock Path | UI Contract Path | Authority | Used In Implementation | UI Contract Used | Parity Status | Deviations | Evidence |
|---|---|---|---|---|---|---|---|---|
| SM-007 | `stages/design/ui-design/screen-mocks/SM-007-automation.html` | `stages/design/ui-design/screen-mocks/SM-007-automation.ui-contract.md` (exists, produced by 02.08) | close reference | yes (as-built code is the source the mock was reconstructed from) | not consumed in the brownfield run (sidecar exists; as-built code is authoritative) | partial | none approved | code review of `src/pages/admin/Automation.jsx`; no authenticated screenshot |

Screen mock parity summary:

- Required-parity mocks used: none are required-parity (all mocks are close reference)
- Required-parity gaps: none
- Approved deviations: none
- Visual parity review needed: yes — capture an authenticated DEV screenshot and compare with SM-007

## Mock-To-Flow Implementation Evidence

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Implemented Files | Design-System Mapping Evidence | Field / Label / Action / State Parity | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|---|
| SM-007 | `stages/design/ui-design/screen-mocks/SM-007-automation.ui-contract.md` | route screen | see LLD Mock-To-Flow map | `src/pages/admin/Automation.jsx` | `C` tokens from `src/tokens.js`; Card, Btn, StatusPill, SearchBar, Pager / DataList from `src/components/ui.jsx` | partial (code review: labels, fields, actions and states listed in LLD Design Detail are present) | code review this run | partial | no authenticated screenshot; visual parity blocked |

Mock-to-flow evidence summary:

- Route-level mocks proven: placement proven by code review (route key and nav entry in `src/pages/admin/AdminApp.jsx`); visual proof blocked
- State/modal mocks proven: by code review only
- Required fields/actions/states missing: none found in code review
- Prior slice parity preserved: yes (no code change)
- Prior slice parity conflicts: none

## UI Contract Continuity Evidence

| UI Contract Path | Shell Regions Preserved | Tokens / Classes / Primitives Used | Component Patterns Mapped | Responsive Rules Preserved | Accessibility Rules Preserved | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|
| SM-007-automation.ui-contract.md (exists) | yes | `C` tokens; ui.jsx primitives | Card, Btn, Badge / StatusPill, SearchBar, FilterChip, Pager, DataList, Modal | yes (useIsMobile / useViewportWidth, overflow wrappers) | partial (not scanned by axe) | code review | partial | none |

UI contract continuity summary:

- Design-system dependencies honored: yes, with noted exceptions
- Global shell dependencies honored: yes (Shell, NAV_GROUPS, badges)
- Local CSS introduced: none in this run
- Local CSS rationale: n/a
- Visual/system drift risks: none observed

## Review And Verification Evidence

| Review Area | Owner | Required | Status | Evidence | Findings Or Notes |
|---|---|---|---|---|---|
| Architecture and standards review | implementer | yes | passed | LLD vs code review this run | as-built matches solution / feature E2E architecture; gaps listed |
| Quality gate verification | qa-architect | yes | deferred | harness reruns recorded here; TS-01..TS-08 owned by 05 Test | unit evidence present; browser / a11y / visual blocked |
| Security assurance reconciliation | security-agent | yes | deferred | backbone section 14 | no new finding; DEF-008 shared |
| Prompt-library status reconciliation | application-prompt-librarian | yes | ready-for-reconciliation | this file | prompt index present at `stages/develop/prompt-library/prompt-index.md` (refreshed 2026-12-14) |

Review and verification summary:

- Verification evidence produced: harness reruns (Vitest, Deno), read-only lint, code review
- QA findings: none new
- Security findings: none new
- Defects opened or updated: none opened by this activity
- Slice status recommendation: `implemented` (not `verified`)
- Evidence supporting status recommendation: code at HEAD `8f2818b` + capability dispositions above
- Central test gate update needed: `stages/test/test-gate-summary.md`
- Central defect register update needed: `stages/test/defect-register.md`

## Reference Parity Rubric Result

- Result: `parity-gap`
- Source grounding: LLD built from the real code at HEAD `8f2818b` plus backbone, requirements, flows, solution
- Slice design depth: routes, state, API bodies, validation, persistence, states, security, timings documented
- Executable prompt quality: prompt carries write scope, contract, rules, gates, stop conditions
- Implementation discipline: no portal change (live); evidence only
- Test and verification evidence: unit evidence reproduced in this run; other capabilities blocked / not-applicable with rationale
- QA and security reconciliation: deferred to 05 Test / security-agent; accepted risks referenced
- Run-record integrity: triplet + latest-run written
- Planning reconciliation: implementation plan and prompt index present under `stages/develop/` (refreshed 2026-12-14); slice status reconciled there
- Better-than-reference evidence: as-built gaps surfaced (none)
- Parity gaps or blockers: authenticated browser / accessibility / visual evidence (planning artifacts now present under `stages/develop/`; refreshed 2026-12-14)

## Test Environment And Tooling Used

| Test Category | Tool | Selected Stack / Tool Family | Command | Execution Environment | Runtime Or Service | Data Setup | Credentials Or Secrets | Dependency Strategy | Readiness | Evidence |
|---|---|---|---|---|---|---|---|---|---|---|
| unit | Vitest 5.1.2 + jsdom 31.3.0 | React (frontend) | npx vitest run | local | app | fixture | not-required | mock | ready | worklog |
| unit | deno test 2.9.7 | Deno TypeScript (backend) | npm run test:deno | local | backend | fixture | not-required | stub (env) | ready | worklog |
| static-analysis | eslint (portal config) | React (frontend) | npx eslint -f json FILES | local | app | n/a | not-required | local | ready | worklog |
| functional | manual UAT | browser | n/a | shared-env | app | existing | required | real-service | missing-credentials | n/a |
| accessibility | axe-core 4.14.1 | browser | npm run test:e2e | local | browser | n/a | required | local | missing-credentials | n/a |
| visual-parity | screenshot review | browser | manual | manual | browser | n/a | required | n/a | missing-credentials | n/a |

Environment and tooling notes:

- Missing tools: database test tool (pgTAP not selected), SAST, secrets scanner
- Missing runtime or services: none locally
- Missing data: none for pure tests
- Missing credentials or secrets: DEV admin login for authenticated checks (not requested; portal live)
- External dependencies: SMTP (Gmail App Password, port 465), Composio Gmail (read + mark read), Docufree PDF downloader, Supabase Storage (attachments).
- Central matrix update needed: `stages/test/test-environment-tooling-matrix.md`
- Stack/tool-family substitutions or blockers: none (selected families used)

## Unit Test Metrics

- Unit test generation status: `reused-existing`
- Unit tests generated count: 0
- Unit tests updated count: 0
- Unit tests deleted count: 0
- Unit test files added:
  - none
- Unit test files modified:
  - none
- Unit test scope: `slice` (slice-relevant files of the CR-001 harness)
- First run command: `npx vitest run` and `npm run test:deno` in `adlc/qa-harness`
- First run timestamp: 2026-12-14T14:56:20+05:30
- First run passed count: Vitest 145 (+2 expected fail); Deno 53
- First run failed count: 0 unexpected
- First run skipped count: Deno 2 ignored (DEF-003, DEF-005)
- First run failure summary: none unexpected
- Fix iterations after first run: 0
- Final run command: same
- Final run timestamp: 2026-12-14T14:56:20+05:30
- Final run passed count: same as first run
- Final run failed count: 0 unexpected
- Final run skipped count: 2 (Deno)
- Unit test duration seconds: Deno about 0.5; Vitest about 10
- Coverage available: `no`
- Statement coverage percent: n/a
- Branch coverage percent: n/a
- Function coverage percent: n/a
- Line coverage percent: n/a
- Coverage delta percent: n/a
- Unit test gap reason: handler / page code needs a live Supabase client or database
- Unit test risk notes: slice-relevant subset is listed in Project Tool Capability Evidence
- Central rollup update needed: `stages/test/unit-test-metrics.md`

## Functional, Integration, And Performance Test Cases

| Test Case ID | Category | Scenario Type | Generated Or Updated | Executed | Result | Command | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|
| S08-TCP-01 | functional | AC-023-1 | manual-only | no | not-run | n/a | n/a | UAT scenario on DEV (shortened hours) |
| S08-TCP-02 | functional | AC-023-2 | manual-only | no | not-run | n/a | n/a | UAT scenario on DEV |
| S08-TCP-03 | functional | AC-023-3 | manual-only | no | not-run | n/a | n/a | UAT scenario on DEV |
| S08-TCP-04 | functional | AC-023-4 | manual-only | no | not-run | n/a | n/a | manual verification on DEV |
| S08-TCP-05 | functional | AC-024-1 | manual-only | no | not-run | n/a | n/a | manual verification (DB unique constraint) |
| S08-TCP-06 | functional | AC-024-2 | manual-only | no | not-run | n/a | n/a | UAT scenario on DEV |
| S08-TCP-07 | functional | AC-024-3 | manual-only | no | not-run | n/a | n/a | UAT scenario on DEV |
| S08-TCP-08 | functional | AC-025-1 | manual-only | no | not-run | n/a | n/a | UAT scenario on DEV |
| S08-TCP-09 | functional | AC-025-2 | manual-only | no | not-run | n/a | n/a | UAT scenario on DEV |
| S08-TCP-10 | functional | AC-025-3 | manual-only | no | not-run | n/a | n/a | manual verification on DEV |
| S08-TCP-11 | functional | AC-026-1 | manual-only | no | not-run | n/a | n/a | UAT scenario on DEV |
| S08-TCP-12 | functional | AC-026-2 | manual-only | no | not-run | n/a | n/a | UAT scenario on DEV |
| S08-TCP-13 | functional | AC-026-3 | manual-only | no | not-run | n/a | n/a | manual verification on DEV |

Test case generation summary:

- Functional test cases generated: 0 (reused harness tests)
- Functional test cases updated: 0
- Integration test cases generated: 0
- Integration test cases updated: 0
- Performance test cases generated: 0 (waived)
- Performance test cases updated: 0
- Test cases deferred: manual DEV cases
- Test cases blocked: authenticated cases (credentials)
- Central catalog update needed: `stages/test/test-case-catalog.md`

## Acceptance Criteria And UAT Evidence

| AC ID | Acceptance Criterion | Validation Method | Executed Or Prepared | Result | Evidence | Signoff Status | Notes |
|---|---|---|---|---|---|---|---|
| AC-023-1 | auto_advance_paid live: Advance Agreed for at least auto_paid_hours becomes Advance Paid within one scheduler cycle and the RZR "paid" email is queued | UAT scenario on DEV (shortened hours) | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-023-2 | submit_to_ryder live: Advance Paid for at least ryder_wait_days is emailed to Ryder AP with its PDF and becomes Submitted to Ryder | UAT scenario on DEV | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-023-3 | ryder_resubmit live: unacknowledged invoice resent every resubmit_hours from the last send, no maximum, resend count increments | UAT scenario on DEV | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-023-4 | ryder_only_invoices (DEV only) limits scheduled Ryder jobs to the listed invoices | manual verification on DEV | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-024-1 | A second queue attempt with an existing dedupe key creates no second row | manual verification (DB unique constraint) | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-024-2 | A failed send is retried up to 5 attempts and then shown as failed in Automation Emails | UAT scenario on DEV | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-024-3 | Status changes that depend on an email happen only after that email is sent | UAT scenario on DEV | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-025-1 | Only unread messages processed; each recorded once in processed_emails and marked read; errors stay unread | UAT scenario on DEV | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-025-2 | Docufree confirmation for a Submitted to Ryder invoice sets Acknowledged, conf number and due date +60 days | UAT scenario on DEV | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-025-3 | Confirmation for an already Acknowledged invoice changes nothing | manual verification on DEV | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-026-1 | A job set to off does nothing on its scheduled run | UAT scenario on DEV | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-026-2 | dry_run records what it would do without sending email or changing status | UAT scenario on DEV | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |
| AC-026-3 | Automation screen shows settings, email outbox, job runs and mailbox log, job switches inside the collapsed Advanced card | manual verification on DEV | prepared | not-run | LLD acceptance plan | pending | manual DEV UAT |

Acceptance/UAT summary:

- Acceptance criteria evidenced: none automated
- Acceptance criteria passed: automated parts of the above
- Acceptance criteria failed: none
- Acceptance criteria deferred: manual DEV criteria
- Acceptance criteria blocked: authenticated criteria (credentials)
- UAT scenarios prepared: FLOW-003 (after-send hook) QA touchpoint
- UAT scenarios executed: none in this activity
- Stakeholder signoff status: pending (client)
- Central acceptance/UAT matrix update needed: `stages/test/acceptance-uat-matrix.md`

## Regression Impact And Checks

| Regression ID | Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Command Or Check | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|---|
| REG-S08-01 | integration | Same dedupe key never queues a second email (never email Ryder twice for one attempt) | backend | targeted | manual DEV check on email_outbox | no | not-run | n/a | portal unchanged |
| REG-S08-02 | flow | Payment request email sent → Advance Confirmed + batch Approved only after send | backend | targeted | manual DEV UAT FLOW-003 | no | not-run | n/a | portal unchanged |
| REG-S08-03 | flow | Approval parsing: positive / negative / quoted replies | backend | targeted | tests/deno/mailParse_test.ts | yes | pass | worklog | portal unchanged |
| REG-S08-04 | contract | Subject round-trip: payment-request subject → invoiceNumbersFromSubject | backend | targeted | tests/deno/templates_test.ts | yes | pass | worklog | portal unchanged |
| REG-S08-05 | auth | DEV redirect / allow-list never leaks mail outside allowed domains | backend | targeted | tests/deno/mailer_test.ts | yes | pass | worklog | portal unchanged |

Regression summary:

- Regression checks executed: harness-backed rows
- Regression checks passed: harness-backed rows
- Regression checks failed: none
- Regression checks deferred: manual DEV rows
- Regression checks blocked: none beyond credentials
- Existing behavior risk notes: none (no code change)
- Central regression suite update needed: `stages/test/regression-test-suite.md`

## Security Assurance Evidence

| Security Area | Applicability | Command Or Review | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|
| SAST | deferred | n/a | no | not-run | n/a | tool not selected (owner qa-architect) |
| Secrets scanning | deferred | manual read of slice files | yes | pass | code review this run | no secret literals seen; env names only |
| Dependency/SCA scanning | required | npm audit --omit=dev (orchestrator) | yes | fail | backbone section 13 | DEF-008, open — accepted risk (client decision 2026-12-14) |
| Security code review support | required | guards + RLS review | yes | ready | LLD Security bullet | no new finding |

Security summary:

- Security-sensitive surfaces changed: none
- Auth/authz impact: none (no change)
- Sensitive data impact: none
- Dependency changes: none
- Secrets/config changes: none
- Security checks executed: code review, dependency audit (orchestrator)
- Security checks blocked or deferred: SAST, secrets scanner, live probes
- Central security summary update needed: `stages/design/architecture-hld/security-assurance-summary.md`

## Open Issues

- DEF-003 (medium) `newReplyText` ignores a quote marker at index 0 — an empty reply that starts with the quoted request can count as approval. Open — accepted risk (client decision 2026-12-14).
- DEF-005 (low) `decodeEntities` decodes `&amp;` first (double decoding). Open — accepted risk (client decision 2026-12-14).
- SOL-OPEN-005: the mailbox is shared with PROD n8n until cutover (mitigated on DEV by `mailbox_never_mark_read_from`).
- The Automation screen is one page of cards (Settings, Emails, Job runs, Mailbox), not tabs; SM-007 is a close reference, so this is recorded as the as-built placement.
- Implementation plan / prompt index and the SM-007 UI contract sidecar were not read during the original slice run (all three now exist: `stages/develop/implementation-plan/implementation-plan.md`, `stages/develop/prompt-library/prompt-index.md` and `stages/design/ui-design/screen-mocks/SM-007-automation.ui-contract.md`; refreshed 2026-12-14); mapping taken from backbone section 6.

## Downstream Notes

- Planner reconciliation: add S08 to the implementation plan / prompt index with status `implemented` and the capability dispositions above.
- Prompt librarian reconciliation: register `slices/S08-lifecycle-automation/prompt.md` as the slice prompt.
- Verification guidance: 05 Test should run the FLOW-003 (after-send hook) UAT on DEV with an admin login, capture a screenshot for SM-007, and keep the expected-failure markers until any accepted risk is reopened.
