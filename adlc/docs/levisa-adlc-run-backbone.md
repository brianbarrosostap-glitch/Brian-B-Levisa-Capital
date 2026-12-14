# Levisa Capital — ADLC 2.1.0 Run Backbone (binding for every activity in this run)

This file fixes the shared identifiers, decisions, and writing rules for the ADLC run on the Levisa Capital invoice factoring portal. Every activity artifact MUST use these IDs exactly. Do not invent new REQ/FLOW/F/slice/SM/TS IDs; if something is missing, record it as a gap in your artifact.

## 1. Run Framing

- Project: Levisa Capital invoice factoring portal (client: Brian Barroso / Levisa Capital; customer: RZR Inc; debtor: Ryder System via Docufree).
- Delivery mode: **brownfield as-built baseline + governed change**. The product already exists and runs (PROD `fhmdtbvpjqftwsbdihcu` on `main`, DEV `zwvjkhtehkpdjjrfyhhv` on `develop`). ADLC is applied retroactively to document, verify, and govern it, and a real change request (CR-001) is delivered through the change-control path.
- Run date: 2026-12-14. Timezone +05:30.
- Workbench root: `adlc/` inside the repo. Repo-relative code paths (for example `src/App.jsx`) refer to the repository root, one level above `adlc/`. Intake sources live in `stages/00-project-intake/` (paths relative to `adlc/`).
- Primary sources: `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` (the authoritative project charter), `levisa-GO_LIVE-2026-12-14.md`, `levisa-README-2026-12-14.md`, `levisa-SUPABASE_SETUP-2026-12-14.md`, `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt`, and `stages/00-project-intake/codebase/README.md` (codebase manifest). Read the real code in the repo as needed.

## 2. Actors

| Actor ID | Actor | Channel |
|---|---|---|
| ACT-ADMIN | Levisa admin (Brian) | Admin portal |
| ACT-CUSTOMER | RZR Inc customer user | Customer portal |
| ACT-RZR-MAILBOX | RZR approver replying by email | Gmail (read by poll-mailbox via Composio) |
| ACT-RYDER | Ryder System (debtor) via Docufree | Email in/out only, never logs in |
| ACT-SYSTEM | pg_cron + edge functions (scheduler, send-emails, poll-mailbox, check-connections) | Server |
| ACT-N8N | Legacy n8n automation (until cutover) | Service-role calls to ingest-* functions |

## 3. Requirement IDs (functional)

| ID | Feature | Requirement (short) |
|---|---|---|
| REQ-001 | F01 | Email + password sign-in via Supabase Auth only |
| REQ-002 | F01 | Role-based routing from `profiles.role` (admin vs customer portal) |
| REQ-003 | F01 | Session continuity: no portal reload on token refresh/tab focus; active tab and filters persist (localStorage) |
| REQ-004 | F02 | Customer uploads invoices (PDF, photo, Excel/CSV, Google Sheet link) into Storage |
| REQ-005 | F02 | Automatic extraction (Gemini / SheetJS) with arithmetic validation; auto-save only when every check passes, else admin Upload Review |
| REQ-006 | F02 | Duplicate-file detection (sha256) that ignores files whose invoice/cheque was deleted |
| REQ-007 | F02 | Customer My Uploads list with customer-friendly status labels and in-window file preview |
| REQ-008 | F03 | Customer selects Uploaded/Eligible invoices and submits an advance request (batch REQ-YYYY-NNN) |
| REQ-009 | F03 | Payment-request email to RZR queued; once sent, invoices become Advance Confirmed and batch Approved |
| REQ-010 | F03 | RZR approval reply ("Approved/Accepted" in new text, allow-listed sender) moves invoices to Advance Agreed |
| REQ-011 | F03 | Customer portal is Ryder-free: friendly status labels, no internal statuses, 97% advance shown only after approval |
| REQ-012 | F03 | Customer "remove" is UI-only, persisted in localStorage |
| REQ-013 | F04 | Admin Master invoice table: search by invoice/PO/ADV/cheque #, status groups, persistent filters, ADV summary bar |
| REQ-014 | F04 | Invoice detail modal with timeline, confirmations, PO, file links |
| REQ-015 | F04 | Manual admin status actions (mark advance paid, resubmit, send to Ryder, void, mark paid override) |
| REQ-016 | F04 | Admin bulk delete with archive-first to `deleted_invoices` and restore |
| REQ-017 | F04 | Advance numbers ADV-NNNN assigned once by DB trigger per batch |
| REQ-018 | F05 | Date-filtered, data-driven admin dashboard (RZR / Ryder / Lavisa labels, `fn_factoring_rate()` 3%) with volume chart |
| REQ-019 | F05 | Audit to-dos: cheque vs bank deposit, advance vs bank transfer, Ryder no-confirmation; batch submit |
| REQ-020 | F06 | Cheque upload + extraction, amount-based line-to-invoice matching, matched invoices to Paid, warnings as alerts |
| REQ-021 | F06 | Cheques list with invoice references and file links |
| REQ-022 | F07 | Admin Upload Review queue for failed/uncertain extractions, with preview and retry |
| REQ-023 | F08 | Scheduler timings: Advance Agreed to Advance Paid after 12h; Ryder submission 7 days after Advance Paid; resend every 48h until acknowledged |
| REQ-024 | F08 | Email outbox: all mail queued with unique dedupe key, SMTP send, after-send hooks perform status changes |
| REQ-025 | F08 | Mailbox polling: unread-only, marks handled mail read; RZR replies and Docufree Ryder confirmations to Acknowledged |
| REQ-026 | F08 | Per-job automation switch off / dry_run / live in `app_settings`; Automation screen (settings, outbox, job runs, mailbox log) |
| REQ-027 | F09 | Alerts feed (last 30 days) and sidebar badge |
| REQ-028 | F09 | Hourly connection health checks (SMTP, Gemini, Composio, Docufree, converter, pg_cron) with alert on break/recovery |
| REQ-029 | F09 | Role-targeted notifications bell (audience admin / customer, RLS-scoped) |
| REQ-030 | F10 | Comprehensive audit log (trigger + function rows) and invoice timeline; Audit Logs screen |
| REQ-031 | F11 | Past Invoices and Deleted Invoices (restore) screens |
| REQ-032 | F12 | How It Works plain-language admin guide reading live settings |
| REQ-033 | F13 | Legacy service-role ingest API (ingest-invoice, ingest-check, ingest-confirmation, match-confirmation, approve-batch) until n8n cutover |

Non-functional: NFR-001 RLS role isolation (admin all, customer own client only); NFR-002 responsive layout (hamburger drawer under 760px, tables scroll horizontally); NFR-003 design tokens only (`src/tokens.js`, inline styles, no Tailwind); NFR-004 DEV/PROD separation and email safety (DEV-only redirect/allow-list secrets never on PROD); NFR-005 installable PWA; NFR-006 polling budgets (bell 20s, alerts badge 2 min, refresh-on-return after 2 min away); NFR-007 auditability of every state change; NFR-008 secrets only in function secrets/Vault, anon key only in frontend.

Acceptance criteria IDs: `AC-<REQ number>-<n>` (for example AC-008-1).

## 4. Flow IDs

| ID | Flow | REQs |
|---|---|---|
| FLOW-001 | Sign in and route by role | REQ-001..003 |
| FLOW-002 | Customer invoice upload and extraction (auto-save or Upload Review) | REQ-004..007 |
| FLOW-003 | Advance request, RZR payment-request email, Advance Confirmed | REQ-008, REQ-009, REQ-011 |
| FLOW-004 | RZR approval reply, Advance Agreed, 12h to Advance Paid, RZR paid email | REQ-010, REQ-023, REQ-024 |
| FLOW-005 | Ryder submission at 7 days, 48h resends, Docufree confirmation to Acknowledged | REQ-023..025 |
| FLOW-006 | Cheque upload, line matching, Paid or alert | REQ-020, REQ-021 |
| FLOW-007 | Admin Upload Review resolution | REQ-022 |
| FLOW-008 | Admin manual status actions, bulk delete, restore | REQ-013..017, REQ-031 |
| FLOW-009 | Dashboard review and audit to-do verification | REQ-018, REQ-019 |
| FLOW-010 | Alerts, connection health, notifications | REQ-026..029 |
| FLOW-011 | Legacy n8n ingest (service role) | REQ-033 |

Invoice lifecycle (enum kept as-is, do not rename): Uploaded, Eligible, Payment Requested, Ready for Payment, Advance Confirmed, Advance Agreed, Advance Paid, Submitted to Ryder, Acknowledged, Resubmitted, Paid, Void, Cancelled.

## 5. Features and Implementation Slices

| Feature | Name | Slice ID | Slice key (folder under `slices/`) | Main code |
|---|---|---|---|---|
| F01 | Authentication and role routing | S01 | `S01-auth-role-routing` | `src/App.jsx`, `src/pages/Login.jsx`, profiles trigger |
| F02 | Document upload and extraction | S02 | `S02-document-upload-extraction` | `UploadDocumentModal.jsx`, `MyUploads.jsx`, `process-document`, `_shared/documents.ts`, `_shared/extract.ts`, `_shared/gemini.ts` |
| F03 | Customer advance request | S03 | `S03-customer-advance-request` | `InvoicesToAdvance.jsx`, `AdvancedInvoices.jsx`, `submit-advance-request`, `delete-invoice` |
| F04 | Admin Master invoice management | S04 | `S04-admin-master-invoices` | `Master.jsx`, `InvoiceDetailModal.jsx`, `mark-invoice-status`, `send-to-ryder`, `admin-delete-invoices` |
| F05 | Dashboard and audit to-dos | S05 | `S05-dashboard-audit-todos` | `Dashboard.jsx`, `DashboardCharts.jsx`, `AuditTodos.jsx`, `toggle-audit-todo`, dashboard SQL functions |
| F06 | Cheques and payment matching | S06 | `S06-cheques-payment-matching` | `Checks.jsx`, cheque path in `_shared/documents.ts`, `_shared/ingest.ts`, `fix-cheque-lines` |
| F07 | Upload Review | S07 | `S07-upload-review` | `UploadReview.jsx`, `review-document`, `FilePreview.jsx` |
| F08 | Lifecycle automation engine | S08 | `S08-lifecycle-automation` | `send-emails`, `scheduler`, `poll-mailbox`, `_shared/outbox.ts`, `_shared/emailHooks.ts`, `_shared/mailParse.ts`, `_shared/mailer.ts`, `Automation.jsx` |
| F09 | Alerts, connections, notifications | S09 | `S09-alerts-connections-notifications` | `Alerts.jsx`, `src/lib/alerts.js`, `Connections.jsx`, `check-connections`, `NotificationBell.jsx` |
| F10 | Audit logs | S10 | `S10-audit-logs` | `AuditLogs.jsx`, audit triggers, `v_audit_logs` |
| F11 | Past and deleted invoices | S11 | `S11-past-deleted-invoices` | `PastInvoices.jsx`, `DeletedInvoices.jsx`, `restore-invoice` |
| F12 | How It Works guide | S12 | `S12-how-it-works-guide` | `HowItWorks.jsx` |
| F13 | Legacy ingest API | S13 | `S13-legacy-ingest-api` | `ingest-invoice`, `ingest-check`, `ingest-confirmation`, `match-confirmation`, `approve-batch`, `import-drive-files` |

Slice S00 (`S00-platform-foundation`) is the shared foundation (tokens, `ui.jsx` Shell, Supabase client, migrations baseline, deploy scripts). Delivery phases: P1 Foundation (S00, S01), P2 Customer intake and advance (S02, S03), P3 Admin operations (S04, S05, S06, S07, S11), P4 Automation and monitoring (S08, S09, S10), P5 Guide and legacy (S12, S13). All slices are brownfield `implemented`; Develop records reconcile LLD and evidence to the as-built code.

## 6. Screen Mocks (02.07 / 02.08)

Mock path: `stages/design/ui-design/screen-mocks/SM-0NN-name.html`; UI contract: `stages/design/ui-design/screen-mocks/SM-0NN-name.ui-contract.md`. Authority Level for all: `close reference` (mocks are reconstructed from the as-built UI). Parity Readiness after generation: `generated`.

| Mock ID | File stem | Screen | Feature | REQs | FLOWs |
|---|---|---|---|---|---|
| SM-001 | SM-001-login | Sign-in | F01 | REQ-001, REQ-002 | FLOW-001 |
| SM-002 | SM-002-admin-dashboard | Admin Dashboard with Audit To-Dos | F05 | REQ-018, REQ-019 | FLOW-009 |
| SM-003 | SM-003-admin-master | Master invoice table | F04 | REQ-013, REQ-015, REQ-016, REQ-017 | FLOW-008 |
| SM-004 | SM-004-invoice-detail | Invoice detail modal | F04 | REQ-014, REQ-015 | FLOW-008 |
| SM-005 | SM-005-cheques | Cheques list + upload | F06 | REQ-020, REQ-021 | FLOW-006 |
| SM-006 | SM-006-upload-review | Upload Review queue | F07 | REQ-022 | FLOW-007 |
| SM-007 | SM-007-automation | Automation settings / outbox / job runs | F08 | REQ-023..026 | FLOW-004, FLOW-005 |
| SM-008 | SM-008-alerts-connections | Alerts feed + Connections health | F09 | REQ-027, REQ-028, REQ-029 | FLOW-010 |
| SM-009 | SM-009-customer-invoices-to-advance | Customer Invoices to Advance | F03 | REQ-008, REQ-011 | FLOW-003 |
| SM-010 | SM-010-customer-advanced-invoices | Customer Advanced Invoices | F03 | REQ-011, REQ-012 | FLOW-003, FLOW-004 |
| SM-011 | SM-011-customer-my-uploads | Customer My Uploads + upload window | F02 | REQ-004..007 | FLOW-002 |

## 7. Stack Decisions (as-built, `selected`)

| Layer | Decision | Tech Stack Decision Contract key mapping |
|---|---|---|
| Frontend / user experience surface | React 19 + Vite 8, plain JS/JSX, inline styles with `src/tokens.js`, lucide-react, recharts, PWA | frontend-react: selected |
| Backend / service layer | Supabase Edge Functions on Deno (TypeScript) + Postgres functions/triggers + pg_cron | backend-node-typescript: selected (Deno TypeScript runtime variant); backend-python / backend-dotnet / backend-java: not-applicable |
| Datastore / persistence | Supabase Postgres (+ Storage buckets `invoices`, `cheques`; Vault) | datastore-postgres: selected; datastore-mongodb / datastore-mssql: not-applicable |
| Identity and access management | Supabase Auth email+password, `profiles.role`, RLS, service-role for functions, internal secret for cron | selected |
| Hosting / runtime deployment | Vercel (frontend; Preview for `develop`), Supabase Cloud (DEV + PROD projects) | selected |
| Integrations | SMTP (Gmail App Password, port 465), Composio (Gmail read, Drive/Sheets), Gemini API, Docufree downloader, PDF converter service, legacy n8n | selected |

The contract requires a file named `mongodb-data-architecture.md`; in this run it documents the **PostgreSQL** data architecture and states that MongoDB is not-applicable.

## 8. QA Tooling (CR-001 — the real change delivered in this run)

**Constraint (user, 2026-12-14): the portal is LIVE — no change to portal code or config.** The whole harness lives in the isolated project `adlc/qa-harness/` (own package.json; imports portal modules read-only). Portal files stay byte-identical to HEAD `8f2818b`. Defects found are reported (DEF-0NN), fix designs documented, and accepted as known risks by the client (section 14).

| Capability | Tool | Location / command | Disposition target |
|---|---|---|---|
| unit-validation (frontend) | Vitest 3 + jsdom | `adlc/qa-harness/tests/unit/`; `npm test` in `adlc/qa-harness` | automated |
| component-validation | Vitest + @testing-library/react | `adlc/qa-harness/tests/component/`; `npm test` in `adlc/qa-harness` | automated |
| unit-validation (backend) | `deno test` | `adlc/qa-harness/tests/deno/*_test.ts` (imports `supabase/functions/_shared/` read-only); `npm run test:deno` in `adlc/qa-harness` | automated |
| api-contract-validation | `deno test` on auth guards / request contracts | `adlc/qa-harness/tests/deno/` | automated (guard level); live endpoint contract = manual on DEV |
| browser-e2e-validation | playwright-core driving the locally installed Chromium against `vite preview` (unauthenticated smoke: login screen) | `adlc/qa-harness/tests/e2e/`; `npm run test:e2e` in `adlc/qa-harness` | automated smoke; authenticated journeys = manual UAT on DEV (credentials + live email side effects) |
| accessibility-validation | axe-core injected via playwright-core on the login screen | `npm run test:e2e` | automated smoke |
| visual-parity-validation | screenshot capture vs SM mocks, human review | `adlc/qa-harness/tests/e2e/artifacts/` screenshots | manual |
| security-validation | RLS/role guard unit tests + `npm audit` review | | partial |
| test-data-management | DEV project cloned from PROD (`scripts/clone-prod-to-dev.ps1`), test recipients | | ready (manual) |
| data-quality-validation | extraction validators (`validateInvoice`, `validateCheque`) unit tests | | automated |
| performance-validation | not in scope this cycle | | waived (rationale: 1 customer, low volume) |
| build/static gate | `npm run build`, `npm run lint`, `deno check` | | build passes; lint has 84 pre-existing react-hooks errors (baseline debt) |

Test slices (05.02+): `TS-01-frontend-unit`, `TS-02-frontend-component`, `TS-03-backend-unit`, `TS-04-api-contract`, `TS-05-browser-e2e-smoke`, `TS-06-accessibility`, `TS-07-visual-parity`, `TS-08-build-static-gate`. Test case IDs `TC-0NN`.

## 9. Change Control

- CR-001 — Introduce an automated quality gate (Vitest unit + component tests, Deno backend tests, Playwright smoke + axe accessibility, `npm run quality`) as an isolated harness in `adlc/qa-harness/` with zero portal code changes. Change slice `CS-001-automated-quality-gate`. Defect fixes found by testing are NOT implemented (portal is live): they are logged as DEF-0NN, planned as REM-0NN, and — by client decision — accepted as known risks (REM status `waived`; CR-002 / CR-003 registered with disposition `rejected — accepted risk`).
- Defects found in testing: `DEF-0NN`; remediations `REM-0NN` under `remediations/REM-0NN/`.

## 10. Agent Owners (from `agents.md`)

Plan `business-analyst`; Design `enterprise-architect` / `solution-architect` / `integration-architect` / `data-architect` (`postgres-data-architect` specialist) / `frontend-ui-designer`; QA `qa-architect`; Develop `full-stack-feature-implementer`; Build `full-stack-feature-implementer`; Deploy `release-readiness-agent`; Operate `operations-support-agent`; Monitor `monitoring-improvement-agent`; Govern `governance-agent`; Security `security-agent`; Risk/Compliance `risk-compliance-analyst`; Automation `automation-architect`.

## 11. Run-Record Rules

- Each activity: primary artifact(s) + `latest-run.md` + `agent-run-record/RUN-ID/OWNER-worklog.md`, `OWNER-traceability.md`, `OWNER-handoff.md` following `templates/agent-run-record/` templates and `templates/agent-run-record/agent-run-record-contract.md`.
- RUN-ID format: `2026-12-14T15-00-00+05-30` (use the real current local time when you write; folder name = Run id in the triplet).
- `latest-run.md` format exactly as in the run-record contract (Run id, Run folder, Worklog, Traceability, Handoff).

## 12. Writing Rules (the validator enforces these — violating them fails closure)

1. **No angle-bracket tokens in markdown/JSON artifacts.** The validator rejects any `<` followed later on the same line by `>` (regex `<[^>\n]+>`). That means: no HTML tags in .md, no `<br>`, no generics like `Promise<T>`, no `<placeholder>`, and do not write `a < b ... c > d` on one line. Avoid the `<` character in .md files entirely; write "under", "less than", "Array of X" instead. (HTML files are exempt.)
2. In `high-level-design.md` and `solution.md` the word `TBD` may appear only on a line that also contains one of: `externally blocked`, `explicitly deferred`, `owner`, `resolution trigger`, `not applicable`. Prefer not to use TBD at all.
3. In `screen-mock-inventory.md` never write a slice ID pattern like `S01`/`S1` (regex `\bS\d+\b`); refer to features (`F04`) instead.
4. Never write the phrase `unit-and-component-validation`. Never claim `all tests passed`, `test execution complete`, `qa execution complete`, `release certified`, `production ready`, `go-live approved`, `defect closed`, `fix implemented`, `all defects fixed`, `retest passed`, `all evidence complete`, `all defects closed` in the artifacts where contracts forbid them (safest: never use these phrases anywhere).
5. Preserve template headings exactly (from `templates/stage-artifacts/...`). Contract-required headings are listed in the matching `activity-contracts/*.contract.json`.
6. Truthfulness: this is a brownfield retro-application. Only claim evidence that really exists (files, commands actually run, outputs observed). Use `pending` / `blocked` / `waived` / `not-applicable` / `deferred` with rationale and owner otherwise.
7. Never copy secret values (keys, passwords, tokens) into any artifact. Project refs and public URLs are fine.
8. Validate each activity with `node adlc/scripts/validate-activity-contract.mjs --activity XX.YY` (run from the repo root) and iterate until it prints `contract-passed`.

## 13. Actual Evidence From CR-001 Harness (run 2026-12-14, verified by orchestrator)

Harness: `adlc/qa-harness/` (README explains the read-only contract). Portal byte-identical to HEAD `8f2818b` (`git status --short` shows only `?? adlc/`). Pinned tools: vitest 5.1.2, jsdom 31.3.0, @testing-library/react 16.3.3, @testing-library/jest-dom 8.0.0, playwright-core 1.62.1 (Chromium revision 1234), axe-core 4.14.1, Deno 2.9.7 with `jsr:@std/assert@1`.

| Command (in `adlc/qa-harness`) | Result | Covers |
|---|---|---|
| `npm test` (Vitest) | Test Files 10 passed; Tests 145 passed, 2 expected fail (DEF-001, DEF-002) | unit: tokens, documentJobs, files, masterFilters, errors, alerts, usePersistentState, useDateRange (`tests/unit/`); component: StatusPill, ui.jsx Badge/Btn/Tabs/Modal/SearchBar/Field/FilterChip/Pager (`tests/component/`) |
| `npm run test:deno` | 53 passed, 0 failed, 2 ignored (DEF-003, DEF-005 — confirmed failing on current code) | backend unit: extract, mailParse, templates, files, mailer.applyRedirect; api-contract guard level: auth.isInternalCall, http helpers (`tests/deno/`) |
| `npm run test:e2e` (playwright-core + axe-core, login screen, unauthenticated, no credentials, Supabase auth/function/non-GET requests aborted) | Smoke 10 passed, 1 failed (exit 1) — the failure is the critical axe violation DEF-004 | browser-e2e smoke + accessibility; screenshots `adlc/qa-harness/tests/e2e/artifacts/login-desktop.png`, `login-mobile.png`; `axe-report.json` |
| root `npm run build` | passes | build gate |
| root `npm run lint` | 86 problems (84 errors, 2 warnings) — unchanged baseline debt (react-hooks rules) | static gate |
| root `npm audit --omit=dev` | 2 vulnerabilities (1 moderate, 1 high) via react-router / react-router-dom | dependency security |

Not covered (needs portal change or live DB): private `matchLinesToInvoices` / `findDuplicateFile` in `_shared/documents.ts`; authenticated browser journeys (manual UAT on DEV); live edge-function contracts; RLS policy tests (pgTAP selection-pending).

Axe on login: critical `button-name` (show-password button), serious `color-contrast` ("Need access? Contact" text #8fa3b0 on white), moderate `landmark-one-main`, `page-has-heading-one`, `region`.

## 14. Defect Register Seed (all OPEN; reported, not fixed — portal is live)

| ID | Severity | Location | Summary | Found by | Proposed remediation |
|---|---|---|---|---|---|
| DEF-001 | low | `src/tokens.js` CUSTOMER_STATUS_LABEL | `Ready for Payment` has no customer label, so the raw internal status leaks to the customer and customer status filters miss it | TS-01 unit | REM-001: add label mapping |
| DEF-002 | medium | `src/hooks/useDateRange.js:19` | `toISOString()` converts local-midnight dates to UTC, so every dashboard preset shifts one day early for users east of UTC (verified in Asia/Kolkata) | TS-01 unit | REM-002: format dates from local components |
| DEF-003 | medium | `supabase/functions/_shared/mailParse.ts:20,25` | `newReplyText` only strips quoted text when the marker index is above 0; a reply that starts with the quoted original keeps "reply with Approved" text, so `isApproval` returns true and poll-mailbox can mark invoices Advance Agreed (then Advance Paid after 12h) from an empty reply | TS-03 backend unit | REM-003: treat index 0 as a quote marker |
| DEF-004 | high (a11y critical) | `src/pages/Login.jsx` about line 138 | Show/hide-password button has no accessible name (axe critical `button-name`); labels not linked to inputs; low-contrast helper text | TS-06 accessibility | REM-004: aria-label + label htmlFor + contrast token |
| DEF-005 | low | `supabase/functions/_shared/mailParse.ts:4` | `decodeEntities` decodes `&amp;` first, causing double decoding | TS-03 backend unit | REM-005: decode `&amp;` last |
| DEF-006 | critical (security) | `supabase/migrations/20261124000004_documents_storage.sql:96-102` and earlier view migrations | Views `v_invoices`, `v_cheques`, `v_audit_logs` (and `v_kpi`) are not `security_invoker` and `v_invoices` is granted `all` to `anon`; RLS is bypassed. CONFIRMED on PROD 2026-12-14 with a read-only zero-row count request using only the public anon key: v_invoices 361 rows, v_cheques 211, v_audit_logs 5631 visible, while table `invoices` returns 0 (RLS works on the table). Write-through via the view was NOT tested. | 02.02 security review + orchestrator verification | REM-006: `security_invoker = true` on views + revoke anon grants (DB migration, DEV first) |
| DEF-007 | high (security) | `supabase/functions/ingest-invoice/index.ts:51-65` (same in ingest-check, ingest-confirmation; `verify_jwt = false`) | `isServiceRole` accepts any JWT whose decoded payload says role service_role without verifying the signature, so a forged unsigned token can create invoices / mark cheques Paid | 02.02 security review (code-confirmed; not exploited) | REM-007: accept only the exact injected key or verify the signature |
| DEF-008 | medium (security) | `package.json` dependencies | `npm audit --omit=dev`: 1 high, 1 moderate via react-router / react-router-dom (installed but unused by the app's page routing) | 07/08 ops review | REM-008: upgrade or remove the unused dependency |

Environment finding (not a code defect): the local `.env` targets PROD (`fhmdtbvpjqftwsbdihcu`), contrary to the charter's statement that local `.env` points at DEV. Record as risk RISK-ENV-01.

**Client decision (user, 2026-12-14): "ignore these known risks, we can avoid it".** All DEF-001..DEF-008 are dispositioned `accepted-risk` (triage decision) and every REM-001..REM-008 has status `waived` — reason: known risk accepted by the client; the portal is live and no code or database change is approved. Each REM keeps its documented fix design so it can be reopened later (resolution trigger: client reopens the risk). Retest is not scheduled (waived); the matching test slice remains the retest path if reopened. Defect status in the register: `accepted-risk` (not closed, not fixed). The Test exit recommendation is therefore `conditional-pass` with an accepted-risk rollup, and Release Readiness records them as accepted risks rather than release blockers.

## 15. DEF-009 — Approved Code Change (user: "okay you can fix this", 2026-12-14)

| ID | Severity | Location | Summary | Found by |
|---|---|---|---|---|
| DEF-009 | medium | `supabase/functions/ingest-confirmation/index.ts:90,119-121` (slice S13, FLOW-011 / REQ-033) | On a Ryder confirmation the function overwrote `ryder_submitted_at` with the confirmation time even when it was already set (the code comment said "if it wasn't set"), resetting Ryder days-out / overdue math to the confirmation date | S13 as-built LLD review (GAP-S13-02), verified by orchestrator |

- Change request: **CR-004** (approved by user 2026-12-14) — change slice `CS-002-ingest-confirmation-submitted-at`; remediation `REM-009`, decision `fix-existing-slice`.
- Code change (the ONLY portal change in this run): select `ryder_submitted_at` and set it only when empty — `if (!inv.ryder_submitted_at) update.ryder_submitted_at = now`. Diff: 1 file, 3 insertions, 2 deletions. `deno check --no-lock index.ts` passes. Not committed, not deployed.
- REM-009 status: `fixed-pending-retest` — retest path: TS-04-api-contract (manual DEV check: POST a ryder confirmation for an invoice with an existing `ryder_submitted_at` and confirm it is unchanged; then deploy via `deploy-functions.ps1` to DEV, and to PROD only with `-Target prod` after approval). Unit test not possible without refactoring (`Deno.serve` at import) — unit-validation for this change: not-applicable with that rationale.
- Deployment: pending developer action (deploy `ingest-confirmation` DEV first). Legacy endpoint used by n8n until cutover.
