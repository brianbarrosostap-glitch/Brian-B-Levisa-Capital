# Low-Level Design

## Slice Context

- Slice ID: `S09`
- Slice name: `Alerts, connections, notifications` (key `S09-alerts-connections-notifications`, feature F09, tranche P4)
- Governing plan: backbone section 5 (`docs/levisa-adlc-run-backbone.md`); `stages/develop/implementation-plan/implementation-plan.md` and `stages/develop/prompt-library/prompt-index.md` exist (an earlier note that they were not present was refreshed 2026-12-14)
- Source architecture: `stages/design/solution/solution.md`, `stages/design/solution/feature-end-to-end-architecture.md` section for F09, `stages/design/architecture-hld/qa-strategy.md`
- Status: `approved` (as-built reconciliation of HEAD `8f2818b`; brownfield, slice already implemented)

## Outcome

- User or business outcome: The admin sees every problem in one plain-language feed with a fix and a link to the screen that fixes it, a live sidebar badge, an hourly health check of every outside service, and role-targeted bell notifications in both portals.
- Delivery surface: `full-stack`
- Requirements: REQ-027, REQ-028, REQ-029, REQ-026 (FLOW-010 grouping); NFRs: NFR-006, NFR-001, NFR-003, NFR-008
- Flows: FLOW-010, FLOW-010A, FLOW-010B, FLOW-002C (failed jobs surface here)

## As-Built Code Inventory

| File (repo-relative) | Responsibility |
|---|---|
| `src/pages/admin/Alerts.jsx` | Alerts feed screen: source / severity / search filters, page size, "Technical details", links to the fixing page |
| `src/lib/alerts.js` | `loadAlerts` (six sources, 30 days, plain-language rewrite, merge repeats, failed-source report), `countRecentAlerts` (badge) |
| `src/pages/admin/Connections.jsx` | Connections cards from `connection_status` + `META` ("How to fix" per service), "Check now" |
| `src/components/NotificationBell.jsx` | Role-targeted bell in both Topbars, polling, "Mark all read" |
| `src/pages/admin/AdminApp.jsx` | Alerts nav badge (`ALERTS_POLL_MS` = 120000, visible tab only), `onChanged` refresh |
| `src/pages/customer/CustomerApp.jsx` | `NotificationBell role="customer"` |
| `supabase/functions/check-connections/index.ts` | Read-only health checks, `connection_status` upsert, break / recovery notifications, `connection_alert` email |
| `supabase/functions/_shared/mailer.ts` | `verifySmtp` (login only, nothing sent) |
| `supabase/functions/_shared/gemini.ts` | `fallbackModel` for the Gemini check |
| `supabase/functions/_shared/outbox.ts` | Queues the `connection_alert` email |
| `supabase/migrations/20261125000001_connections.sql` | `connection_status`, `cron_status()` (service_role only), cron `check-connections` at minute 7 hourly |
| `supabase/migrations/20260618000001_notifications.sql` | `notifications` table |
| `supabase/migrations/20260618000003_notifications_role_based.sql` | `audience` column, customer RLS (audience customer or all, own client), blanket status trigger dropped |

## Design Detail

- Route or entry point: admin page keys `alerts` (group Overview) and `connections` (group System); NotificationBell in the admin and customer Topbars.
- Route, resolver, guard, component, and state boundaries: `Alerts` owns `alerts`, `failed` sources, `loading` and persisted `admin.alerts.source`, `admin.alerts.severity`, `admin.alerts.search`, `admin.alerts.pageSize`; it calls `onNavigate(page)` for "Open Connections / Automation / Upload Review / Cheques" and `onChanged` to refresh the badge. `Connections` owns the `connection_status` rows and a `checking` flag. `NotificationBell({ role })` owns `open` and `items` (latest 30).
- Backend endpoint or endpoints: `POST /functions/v1/check-connections {}` (cron with internal secret, or admin JWT via "Check now"); RPC `cron_status()` called by the function with the service role. The feed and badge are client-side reads (no API).
- Request params: none.
- Request body: `{}`.
- Validation expectations: each check has a 15 s timeout; Gemini 429 → warning; reachable services answering HTTP 500 or above → warning; missing secrets → error with the secret name; Composio 401/403/404 → specific error text; cron recency per timer (send-emails 2, poll-mailbox 5, scheduler 10 minutes) and last run status.
- Response DTO shape: check-connections returns the list of checks `{ key, label, status ok|warning|error, message, details? }`; `connection_status` row adds `checked_at`, `last_ok_at`, `last_error_at`.
- Response field semantics: "broke" = now error and previous not error → admin notification + `connection_alert` email to `admin_alert_email` unless the SMTP check itself is in error; "fixed" = now ok and previous error → recovery notification.
- Contract files or shared types to create or update: none. Connection keys `smtp`, `gemini`, `composio_gmail`, `composio_drive`, `composio_sheets`, `doc_downloader`, `doc_converter`, `cron` must match `META` in Connections.jsx (SOL-DEC-012: a new outside service adds a check AND a META entry).
- Collection, query, read source, write target, and field-selection choices: `loadAlerts` reads `connection_status` (error, warning), `job_runs` (error, 30 days), `email_outbox` (failed, 30 days), `document_jobs` (failed, 30 days), `processed_emails` (result error, 30 days), `needs_attention` (unresolved); `countRecentAlerts` uses head counts: current connection problems + last 24 h of the other sources (mailbox job runs that failed only because of one email are skipped). Bell: `notifications select id, title, body, new_status, read, created_at, audience in (admin, all)` for admin or `(customer)` for customer, newest 30; "Mark all read" updates `read = true` for the unread ids.
- Mapping from persistence shape to API DTO: every alert is rewritten to `{ title, detail, fix, tech, page, source, severity, recent, count }`; repeated alerts are merged with a count.
- Loading, empty, degraded, unauthorized, and error states: Alerts shows a spinner, an empty state for the window, and a banner listing sources that failed to load (partial feed rather than blank); Connections shows "Not checked yet — press Check now." per card when no row exists; bell logs fetch errors and keeps the previous list; customers never reach admin pages.
- Security: notifications RLS — admin all; customer only `audience` customer or all AND own client; status/connection tables admin read only; check-connections is read-only against outside services and never sends mail except the `connection_alert` to the admin.
- Observability: `connection_status` history per key, admin notifications on break / recovery, Alerts feed as the operational console.
- Timings: check-connections hourly at minute 7; Alerts badge polled every 2 min (visible tab); bell polled every 15 s as built (see gap GAP-S09-01).

## Dependencies

- Upstream artifacts: `docs/levisa-adlc-run-backbone.md`, `stages/plan/requirements/requirements.md`, `stages/design/flow/flow.md`, `stages/design/solution/solution.md`, `stages/design/solution/feature-end-to-end-architecture.md`, `stages/design/architecture-hld/qa-strategy.md`, `qa-harness/README.md`
- Shared platform prerequisites: S08 (outbox, job_runs, processed_emails); S02 / S07 (document_jobs); S06 (needs_attention); S00 / S01 (Shell, role routing)
- External systems: SMTP, Gemini API, Composio (Gmail, Drive, Sheets), Docufree downloader, PDF converter, pg_cron.
- Test data: DEV with forced failures (bad Gemini key, failed email, failed job) per FLOW-010 QA touchpoint; mocked Supabase query builder for the pure loader tests.

## Authoritative Screen Mocks

| Mock ID | Mock Path | UI Contract Path | Authority | Parity Readiness | Required Parity Scope | Design-System Dependencies | Implementation Obligation | Notes |
|---|---|---|---|---|---|---|---|---|
| SM-008 | `stages/design/ui-design/screen-mocks/SM-008-alerts-connections.html` | `stages/design/ui-design/screen-mocks/SM-008-alerts-connections.ui-contract.md` (exists, produced by 02.08) | close reference | generated | labels, fields, actions, states, shell placement (Alerts feed + Connections health) | `src/tokens.js` C tokens, `src/components/ui.jsx` Shell / Card / Btn / Tabs / Modal / SearchBar / FilterChip / Pager / DataList | reference (close reference, as-built is authoritative) | sidecar exists; continuity assessed against the sidecar plus tokens + ui.jsx |

Screen mock notes:

- UI-bearing slice mock coverage: SM-008 (backbone section 6)
- Missing or blocked mocks: none — the SM-008 UI contract sidecar exists at `stages/design/ui-design/screen-mocks/SM-008-alerts-connections.ui-contract.md` (earlier statement that it was missing corrected 2026-12-14); authenticated screenshot review is still outstanding
- Approved deviations: none recorded; mocks are close-reference reconstructions of the as-built UI, so the code is authoritative

## Mock-To-Flow Implementation Map

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Flow Step / User Intent | Owning Component / Files | Design-System Mapping | Parity Obligation | Prior Slice Parity To Preserve | Notes |
|---|---|---|---|---|---|---|---|---|---|
| SM-008 | `stages/design/ui-design/screen-mocks/SM-008-alerts-connections.ui-contract.md` (exists, produced by 02.08) | route screen | admin pages `alerts`, `connections`; bell in both Topbars | FLOW-010 | `src/pages/admin/Alerts.jsx`, `src/lib/alerts.js`, `src/pages/admin/Connections.jsx`, `src/components/NotificationBell.jsx`, `src/pages/admin/AdminApp.jsx`, `src/pages/customer/CustomerApp.jsx` | tokens C, Shell regions, ui.jsx primitives | close reference | S00 Shell / sidebar badge placement; S04 Master links | modal / inline panel states live inside the route screen (see Design Detail) |

Mock-to-flow notes:

- Route screens: admin pages `alerts`, `connections`; bell in both Topbars
- Modal/dialog/state mocks: Technical details toggle, failed-source banner, bell dropdown
- Inline/reference-only mocks: none
- Prior slice parity preservation obligations: S00 Shell (sidebar groups, badges, hamburger drawer under 760 px), S01 role routing
- Blocked placement decisions: none

## Delta Alignment

| Delta ID | Current-State Evidence | Target-State Obligation | Preservation Rule | Regression-Risk Link | Status |
|---|---|---|---|---|---|
| DELTA-S09-00 (baseline) | code at HEAD `8f2818b` (files above) | none — no target change approved for this slice in this run | Baseline as-built; no target change approved. Preserve one notification per break and per recovery, no blanket DB notification trigger, and role-filtered bell reads. | REG-S09-01, REG-S09-02, REG-S09-03 | not-applicable |

Delta notes:

- Current behavior to preserve: Baseline as-built; no target change approved. Preserve one notification per break and per recovery, no blanket DB notification trigger, and role-filtered bell reads.
- Approved behavior changes: none (CR-001 adds tests only, outside the portal)
- Defective current behavior: GAP-S09-01 (as-built deviation); GAP-S09-02 (observation)
- Non-goals: no portal code, config or database change (portal is live)
- Blocked or missing delta inputs: none — implementation plan and prompt index exist under `stages/develop/` (refreshed 2026-12-14)

## Acceptance And Verification Notes

- Acceptance signals: AC-027-1, AC-027-2, AC-028-1, AC-028-2, AC-028-3, AC-029-1, AC-029-2
- Required tests: harness tests listed under Project Tool Capability Obligations; DEV UAT for authenticated or time-based behaviour
- Manual checks: AC-027-1, AC-027-2, AC-028-1, AC-028-2, AC-028-3, AC-029-1
- Evidence expected: harness command output (recorded in the run worklog), DEV UAT notes, screenshots for parity
- Quality and verification targets: no regression in the harness suites; lint count for slice files not above the baseline recorded in implementation evidence

## Acceptance Criteria And UAT Planning

| AC ID | User Outcome Or Business Rule | Acceptance Criterion | Validation Method | UAT Scenario | Signoff Required | Evidence Expected |
|---|---|---|---|---|---|---|
| AC-027-1 | REQ-027 | Alerts lists items from the six source types for the last 30 days, newest first, each linking to where it is fixed | automated test (pure loader) + manual verification | n/a | no | DEV UAT notes / harness log |
| AC-027-2 | REQ-027 | Sidebar badge counts current connection problems plus alerts from the last 24 hours and refreshes every 2 minutes | automated test (countRecentAlerts) + manual verification | n/a | no | DEV UAT notes / harness log |
| AC-028-1 | REQ-027 | A check run updates connection_status for every service without sending anything | UAT scenario on DEV ("Check now") | FLOW-010 on DEV | yes | DEV UAT notes / harness log |
| AC-028-2 | REQ-027 | A service changing to broken produces one admin notification and one connection_alert email (email skipped when SMTP is broken) | UAT scenario on DEV (forced failure) | FLOW-010 on DEV | yes | DEV UAT notes / harness log |
| AC-028-3 | REQ-027 | A broken service returning to healthy produces a recovery notification | UAT scenario on DEV | FLOW-010 on DEV | yes | DEV UAT notes / harness log |
| AC-029-1 | REQ-027 | Admin bell shows only admin-audience notifications; customer bell only customer-audience notifications for its client | manual verification on DEV (two roles) | n/a | no | DEV UAT notes / harness log |
| AC-029-2 | REQ-027 | A status change by itself does not create a notification unless an edge function inserts one | design review (trigger dropped in migration 20260618000003) | n/a | no | DEV UAT notes / harness log |

Acceptance/UAT planning notes:

- Acceptance criteria: as listed (from `stages/plan/requirements/requirements.md`)
- UAT scenarios: FLOW-010 QA touchpoint in `stages/design/flow/flow.md`
- Stakeholder or signoff owner: client (Brian, Levisa Capital) for UAT; qa-architect for test evidence
- Deferred or blocked criteria and reason: authenticated UAT not executed in this activity (credentials, live side effects)
- Not-applicable rationale: none

## Test Case Planning

Catalog IDs (TC-0NN) are assigned by 05.02 Test planning; slice-local planning references are used here.

| Test Case ID | Category | Scenario Type | Description | Expected Automation | Required | Evidence Expected |
|---|---|---|---|---|---|---|
| S09-TCP-01 | functional | happy-path | Alerts lists items from the six source types for the last 30 days, newest first, each linking to where it is fixed | unit | yes | AC-027-1 evidence |
| S09-TCP-02 | functional | happy-path | Sidebar badge counts current connection problems plus alerts from the last 24 hours and refreshes every 2 minutes | unit | yes | AC-027-2 evidence |
| S09-TCP-03 | functional | error-handling | A check run updates connection_status for every service without sending anything | manual | yes | AC-028-1 evidence |
| S09-TCP-04 | functional | state-transition | A service changing to broken produces one admin notification and one connection_alert email (email skipped when SMTP is broken) | manual | yes | AC-028-2 evidence |
| S09-TCP-05 | functional | state-transition | A broken service returning to healthy produces a recovery notification | manual | yes | AC-028-3 evidence |
| S09-TCP-06 | functional | happy-path | Admin bell shows only admin-audience notifications; customer bell only customer-audience notifications for its client | manual | yes | AC-029-1 evidence |
| S09-TCP-07 | functional | state-transition | A status change by itself does not create a notification unless an edge function inserts one | manual | yes | AC-029-2 evidence |

Test case planning notes:

- Functional cases: one per acceptance criterion
- Integration cases: covered by DEV UAT (outside services)
- Performance cases: waived (QA strategy)
- Deferred or blocked cases and reason: manual DEV cases blocked in this activity (credentials)

## Regression Impact Planning

| Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Required Check | Evidence Expected | Notes |
|---|---|---|---|---|---|---|
| UI shell | Alerts badge = current connection problems + last 24 h; refreshes every 2 min and after actions | frontend | targeted | tests/unit/alerts.test.js + manual | REG-S09-01 result | portal unchanged in this run |
| auth | Customer bell never shows admin-audience notifications | full-stack | targeted | manual DEV check with both roles | REG-S09-02 result | portal unchanged in this run |
| integration | Break → one notification + one alert email; recovery → one notification | backend | targeted | manual DEV forced failure | REG-S09-03 result | portal unchanged in this run |

Regression planning notes:

- Existing behavior at risk: none changed in this run (portal byte-identical to HEAD `8f2818b`)
- Regression checks required: harness suites on every future change touching this slice
- Regression checks deferred or blocked: manual DEV checks
- Not-applicable rationale: n/a

## Test Environment And Tooling Needs

| Test Category | Required Tool | Selected Stack / Tool Family | Command | Execution Environment | Runtime Or Service | Data Setup | Credentials Or Secrets | Dependency Strategy | Readiness Risk |
|---|---|---|---|---|---|---|---|---|---|
| unit | Vitest 5.1.2 + jsdom; deno test 2.9.7 | React (frontend) | npm test / npm run test:deno | local | app | fixture | not-required | mock | none |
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
- Data setup needs: DEV with forced failures (bad Gemini key, failed email, failed job) per FLOW-010 QA touchpoint; mocked Supabase query builder for the pure loader tests.
- Credential or secret needs: DEV admin login for UAT (never PROD); secrets never copied into artifacts
- Dependency mock/stub/real-service choices: pure modules tested with fixtures / mocked query builders; outside services only on DEV
- Blocked or unavailable items: authenticated browser automation; database test tool

## Project Tool Capability Obligations

| Capability | Applicability | Selected Tool | Selected Stack / Tool Family | Required Tests / Checks | Required Test Data | Evidence Expected | Status | Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| unit-validation | required | Vitest 5.1.2 + jsdom / deno test 2.9.7 | React (frontend) | npm test; npm run test:deno (in adlc/qa-harness) | synthetic fixtures in the test files | adlc/qa-harness/tests/unit/alerts.test.js | ready | coverage gap for handlers needing a database |
| component-validation | required | Vitest + @testing-library/react 16.3.3 | React (frontend) | npm test (in adlc/qa-harness) once a page render test exists | props fixtures + mocked Supabase client (not built) | page-level render test (not authored); shared ui.jsx / StatusPill tests credited to S00 only | blocked | blocker: page components need a mocked Supabase client (owner qa-automation-engineer) |
| api-contract-validation | required | deno test (guard level) | Deno TypeScript (backend) | npm run test:deno | env stubs | adlc/qa-harness/tests/deno/auth_test.ts | ready | live contract manual on DEV |
| browser-e2e-validation | blocked | playwright-core 1.62.1 (smoke covers login only) | browser | npm run test:e2e (login smoke); authenticated journey = manual UAT on DEV | DEV clone (manual) | adlc/qa-harness/tests/e2e/artifacts/ (login only) | blocked | blocker: authenticated admin journey needs DEV credentials and has live email side effects; manual UAT not executed in this run (owner client + qa-architect) |
| accessibility-validation | blocked | axe-core 4.14.1 via playwright-core | browser | npm run test:e2e (login only) | n/a | adlc/qa-harness/tests/e2e/artifacts/axe-report.json (login only) | blocked | blocker: axe smoke cannot reach authenticated admin screens without credentials |
| visual-parity-validation | blocked | screenshot + human review | browser | manual comparison vs SM-008 | n/a | stages/design/ui-design/screen-mocks/SM-008-alerts-connections.html | blocked | blocker: no authenticated screenshot available in this run |
| security-validation | required | code review + guard tests + npm audit | security | review of role guards; npm audit --omit=dev (orchestrator run) | n/a | backbone section 13/14 | ready | DEF-008 dependency finding (accepted risk) applies to the frontend bundle |
| security-static-analysis | blocked | not selected this cycle | security | n/a | n/a | n/a | blocked | tool not selected (QA strategy; owner qa-architect; trigger: hosted CI adoption) |
| data-quality-validation | not-applicable | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | slice has no extraction / validator logic |
| performance-validation | waived | not-applicable | performance | n/a | n/a | n/a | waived | waived by QA strategy: one customer, low volume |
| build/static gate | required | vite build + eslint | React (frontend) | root npm run build (orchestrator, backbone section 13); npx eslint on slice files (this run, read-only) | n/a | worklog of this run | ready | Alerts.jsx 1 (no-unused-vars); Connections.jsx 1 (no-unused-vars); NotificationBell.jsx 3 (no-unused-vars 1, set-state-in-effect 2); alerts.js 0 |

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
- Waivers or accepted risks: performance waived; no slice defect

## Security Assurance Planning

| Security Area | Applicability | Required Check | Tool Or Review | Evidence Expected | Notes |
|---|---|---|---|---|---|
| SAST | deferred | src files of this slice | tool not selected this cycle | n/a | owner qa-architect; trigger: hosted CI adoption |
| Secrets scanning | deferred | slice files | manual review only | no secret literals in slice code observed | gitleaks not selected |
| Dependency/SCA scanning | required | root package.json | npm audit --omit=dev | DEF-008 (accepted risk) | applies to the shared frontend bundle |
| Security code review | required | auth | code review of guards and RLS | no new finding | see Design Detail Security bullet |

Security planning notes:

- Security-sensitive surfaces: notifications RLS — admin all; customer only `audience` customer or all AND own client; status/connection tables admin read only; check-connections is read-only against outside services and never sends mail except the `connection_alert` to the admin.
- Sensitive data or secrets: function secrets and Vault only; email addresses live in `app_settings` (not copied into artifacts)
- Dependency or package changes: none
- Auth/authz impact: none in this run (no code change)
- Integration or external trust boundary impact: SMTP, Gemini API, Composio (Gmail, Drive, Sheets), Docufree downloader, PDF converter, pg_cron.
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

- GAP-S09-01 (as-built deviation): NotificationBell polls every 15 s (code comment "the 15 s poll"); the charter and NFR-006 say 20 s. Recorded for 05 Test / 09 Govern triage; no code change in this run.
- GAP-S09-02 (observation): Connections.jsx defines status-chip colours as literal hex values instead of `src/tokens.js` tokens (NFR-003 drift). No change in this run.
- Admin bell also shows `audience = all` rows; customer query asks only for `customer` although RLS would also allow `all` — as-built behaviour, consistent with REQ-029.
- Implementation plan / prompt index and the SM-008 UI contract sidecar were not read during the original slice run (all three now exist: `stages/develop/implementation-plan/implementation-plan.md`, `stages/develop/prompt-library/prompt-index.md` and `stages/design/ui-design/screen-mocks/SM-008-alerts-connections.ui-contract.md`; refreshed 2026-12-14); mapping taken from backbone section 6.
