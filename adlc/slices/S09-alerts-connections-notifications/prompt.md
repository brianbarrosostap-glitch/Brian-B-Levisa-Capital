# Implementation Prompt — S09 Alerts, connections, notifications

Governed prompt for regenerating or extending slice `S09-alerts-connections-notifications` (feature F09, tranche P4). The as-built code at HEAD `8f2818b` is the reference implementation; this prompt describes it precisely enough to rebuild it or to change it safely.

## Role And Mode

- Implementer: `full-stack-feature-implementer` (React + Vite frontend, Supabase Edge Functions on Deno TypeScript, Supabase Postgres).
- Mode: brownfield. The portal is LIVE. Any real change needs client approval and goes DEV (`develop`, project `zwvjkhtehkpdjjrfyhhv`) first, then PROD (`main`, `fhmdtbvpjqftwsbdihcu`). In this ADLC run no portal file may change.

## Governing Inputs

- Slice LLD: `slices/S09-alerts-connections-notifications/low-level-design.md` (narrowest authoritative contract)
- Backbone: `docs/levisa-adlc-run-backbone.md` sections 3-8, 12-14
- Requirements REQ-027, REQ-028, REQ-029, REQ-026 (FLOW-010 grouping); flows FLOW-010, FLOW-010A, FLOW-010B, FLOW-002C (failed jobs surface here); ACs AC-027-1, AC-027-2, AC-028-1, AC-028-2, AC-028-3, AC-029-1, AC-029-2
- Screen mocks: SM-008 `stages/design/ui-design/screen-mocks/SM-008-alerts-connections.html` (close reference)
- Project charter rules (`CLAUDE.md`): design tokens from `src/tokens.js` only, inline styles, no Tailwind, no TypeScript in `src/`, `callFunction` is the only way the frontend calls edge functions, mutations only through edge functions, Lucide icons, `usePersistentState` for any user-set filter / search / tab.

## Outcome To Deliver

The admin sees every problem in one plain-language feed with a fix and a link to the screen that fixes it, a live sidebar badge, an hourly health check of every outside service, and role-targeted bell notifications in both portals.

## Write Scope

- `src/pages/admin/Alerts.jsx` — Alerts feed screen: source / severity / search filters, page size, "Technical details", links to the fixing page
- `src/lib/alerts.js` — `loadAlerts` (six sources, 30 days, plain-language rewrite, merge repeats, failed-source report), `countRecentAlerts` (badge)
- `src/pages/admin/Connections.jsx` — Connections cards from `connection_status` + `META` ("How to fix" per service), "Check now"
- `src/components/NotificationBell.jsx` — Role-targeted bell in both Topbars, polling, "Mark all read"
- `src/pages/admin/AdminApp.jsx` — Alerts nav badge (`ALERTS_POLL_MS` = 120000, visible tab only), `onChanged` refresh
- `src/pages/customer/CustomerApp.jsx` — `NotificationBell role="customer"`
- `supabase/functions/check-connections/index.ts` — Read-only health checks, `connection_status` upsert, break / recovery notifications, `connection_alert` email
- `supabase/functions/_shared/mailer.ts` — `verifySmtp` (login only, nothing sent)
- `supabase/functions/_shared/gemini.ts` — `fallbackModel` for the Gemini check
- `supabase/functions/_shared/outbox.ts` — Queues the `connection_alert` email
- `supabase/migrations/20261125000001_connections.sql` — `connection_status`, `cron_status()` (service_role only), cron `check-connections` at minute 7 hourly
- `supabase/migrations/20260618000001_notifications.sql` — `notifications` table
- `supabase/migrations/20260618000003_notifications_role_based.sql` — `audience` column, customer RLS (audience customer or all, own client), blanket status trigger dropped
- Tests: `adlc/qa-harness/tests/unit/`, `tests/component/`, `tests/deno/` (harness only; never inside the portal tree in this run)

## Implementation Contract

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

## Slice-Specific Rules

- New alert sources go into `loadAlerts` AND `countRecentAlerts` with a plain-language title / detail / fix and a target page.
- A new outside service adds a check in check-connections AND a `META` entry in Connections.jsx.
- Notifications are inserted only by edge functions with explicit `audience` and `client_id`; never add a blanket DB trigger.
- Keep polling budgets: Alerts badge 2 min (visible tab), bell interval (as built 15 s; 20 s per NFR-006 needs an owner decision before change).

## Preservation Rules

- Baseline as-built; no target change approved. Preserve one notification per break and per recovery, no blanket DB notification trigger, and role-filtered bell reads.
- Do not rename the invoice status enum; do not migrate it without explicit instruction.
- Keep the S00 Shell contract: grouped sidebar (`NAV_GROUPS`), badges, Sign Out at the bottom, hamburger drawer under 760 px, tables wrapped in `overflow-x: auto`.
- Keep `App.jsx` profile fetch keyed on `session.user.id` (no remount on token refresh).
- Update `src/pages/admin/HowItWorks.jsx` whenever a flow, email, timing rule or screen changes (REQ-032).

## Quality Gates And Commands

- Unit: `cd adlc/qa-harness && npm test` (Vitest) and `npm run test:deno` (Deno); keep the expected-failure markers (`it.fails` / `ignore: true` with DEF IDs) until the defect is fixed, then flip them.
- Component: `npm test` (Testing Library) for any new or changed component.
- Browser smoke + accessibility: `npm run test:e2e` (login only); authenticated journeys are manual UAT on DEV.
- Static: root `npm run build` must pass; `npx eslint` on changed files must not add problems above the baseline recorded in `slices/S09-alerts-connections-notifications/implementation-evidence.md`.
- Security: role guard review; `npm audit --omit=dev`; no secret in code or artifacts.

## Project Tool Capability Obligations

- unit-validation: pass — `adlc/qa-harness/tests/unit/alerts.test.js` (6 passed: loadAlerts queries every source with the 30-day window, rewrites each source with a fix, merges repeats, skips one-email mailbox job failures, reports failed sources; countRecentAlerts sums head counts) under Vitest 5.1.2; check-connections and NotificationBell have no unit test (network / Supabase) — coverage gap recorded
- component-validation: blocked — no page-level render test; page components need a mocked Supabase client; shared primitive coverage credited to S00 only
- api-contract-validation: pass (guard level) — `tests/deno/auth_test.ts` covers isInternalCall and requireRole used by check-connections; live check-connections contract is manual on DEV and blocked in this run
- browser-e2e-validation: blocked — the automated smoke covers only the unauthenticated login screen; this slice's admin journey is manual UAT on DEV and was not executed in this run (needs credentials; live email side effects)
- accessibility-validation: blocked — axe-core smoke reaches only the login screen; authenticated screens of this slice were not scanned
- visual-parity-validation: blocked — manual comparison against SM-008 needs an authenticated screenshot, none captured in this run
- security-validation: pass (guard review) — admin role guard / RLS reviewed in code; SAST blocked (tool not selected)
- performance-validation: waived — QA strategy waiver (one customer, low volume)

## Acceptance

- AC-027-1: Alerts lists items from the six source types for the last 30 days, newest first, each linking to where it is fixed (automated test (pure loader) + manual verification)
- AC-027-2: Sidebar badge counts current connection problems plus alerts from the last 24 hours and refreshes every 2 minutes (automated test (countRecentAlerts) + manual verification)
- AC-028-1: A check run updates connection_status for every service without sending anything (UAT scenario on DEV ("Check now"))
- AC-028-2: A service changing to broken produces one admin notification and one connection_alert email (email skipped when SMTP is broken) (UAT scenario on DEV (forced failure))
- AC-028-3: A broken service returning to healthy produces a recovery notification (UAT scenario on DEV)
- AC-029-1: Admin bell shows only admin-audience notifications; customer bell only customer-audience notifications for its client (manual verification on DEV (two roles))
- AC-029-2: A status change by itself does not create a notification unless an edge function inserts one (design review (trigger dropped in migration 20260618000003))

## Known Defects And Gaps To Respect

- GAP-S09-01 (as-built deviation): NotificationBell polls every 15 s (code comment "the 15 s poll"); the charter and NFR-006 say 20 s. Recorded for 05 Test / 09 Govern triage; no code change in this run.
- GAP-S09-02 (observation): Connections.jsx defines status-chip colours as literal hex values instead of `src/tokens.js` tokens (NFR-003 drift). No change in this run.
- Admin bell also shows `audience = all` rows; customer query asks only for `customer` although RLS would also allow `all` — as-built behaviour, consistent with REQ-029.
- Implementation plan / prompt index and the SM-008 UI contract sidecar were not read during the original slice run (all three now exist: `stages/develop/implementation-plan/implementation-plan.md`, `stages/develop/prompt-library/prompt-index.md` and `stages/design/ui-design/screen-mocks/SM-008-alerts-connections.ui-contract.md`; refreshed 2026-12-14); mapping taken from backbone section 6.

## Stop Conditions

- Stop if a change would touch the live portal without client approval.
- Stop if a required behaviour is not described here or in the LLD (do not invent API, persistence or UI states).
- Stop if a change would weaken RLS, a role guard, the outbox dedupe, or the archive-first delete rule.
- Stop if a capability gate listed above cannot be evidenced or explicitly dispositioned.

## Evidence To Produce

- Update `slices/S09-alerts-connections-notifications/implementation-evidence.md` (files changed, commands run with counts, capability dispositions, failed-test classification).
- Write a new run triplet under `slices/S09-alerts-connections-notifications/agent-run-record/RUN-ID/` and update `slices/S09-alerts-connections-notifications/latest-run.md`.
