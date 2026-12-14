# Implementation Prompt — S10 Audit logs

Governed prompt for regenerating or extending slice `S10-audit-logs` (feature F10, tranche P4). The as-built code at HEAD `8f2818b` is the reference implementation; this prompt describes it precisely enough to rebuild it or to change it safely.

## Role And Mode

- Implementer: `full-stack-feature-implementer` (React + Vite frontend, Supabase Edge Functions on Deno TypeScript, Supabase Postgres).
- Mode: brownfield. The portal is LIVE. Any real change needs client approval and goes DEV (`develop`, project `zwvjkhtehkpdjjrfyhhv`) first, then PROD (`main`, `fhmdtbvpjqftwsbdihcu`). In this ADLC run no portal file may change.

## Governing Inputs

- Slice LLD: `slices/S10-audit-logs/low-level-design.md` (narrowest authoritative contract)
- Backbone: `docs/levisa-adlc-run-backbone.md` sections 3-8, 12-14
- Requirements REQ-030; flows FLOW-008 (timeline + audit rows for every action), FLOW-010; ACs AC-030-1, AC-030-2, AC-030-3
- Screen mocks: none mapped
- Project charter rules (`CLAUDE.md`): design tokens from `src/tokens.js` only, inline styles, no Tailwind, no TypeScript in `src/`, `callFunction` is the only way the frontend calls edge functions, mutations only through edge functions, Lucide icons, `usePersistentState` for any user-set filter / search / tab.

## Outcome To Deliver

Every state change is traceable: a generic trigger records before/after JSON for core tables, edge functions add a row with the real human actor and a note, every status change appends to the invoice timeline, and the admin reads it all newest-first with a persistent search.

## Write Scope

- `src/pages/admin/AuditLogs.jsx` — Audit Logs screen: server-side paging, debounced search across summary / invoice # / actor / table / source / action, mobile card layout
- `supabase/migrations/20260616000001_initial_schema.sql` — `audit_logs` table, `audit_action` enum, `record_audit_log()` + triggers `trg_audit_invoices`, `trg_audit_batches`, `trg_audit_needs_attention`, `trg_audit_clients`, `trg_audit_checks`; `log_invoice_status_change()` + `trg_invoice_status_log` → `invoice_timeline`; view `v_audit_logs`; policy "audit: admin read"
- `supabase/migrations/20260617000004_rename_checks_to_cheques.sql` — Table rename checks → cheques (audit trigger follows the table)
- `supabase/functions/*/index.ts and _shared/ingest.ts` — Function-side `audit_logs` inserts with `actor_id`, `actor_email`, `summary`, `source` = function name
- `src/hooks/usePersistentState.js` — Persists `admin.auditlogs.search` and `admin.auditlogs.pageSize`
- Tests: `adlc/qa-harness/tests/unit/`, `tests/component/`, `tests/deno/` (harness only; never inside the portal tree in this run)

## Implementation Contract

- Route or entry point: admin page key `audit` (group System, label "Audit Logs").
- Route, resolver, guard, component, and state boundaries: `AuditLogs` owns `logs`, `total`, `page` (reset to 1 when search or page size changes), persisted `search` and `pageSize`, debounced search (300 ms); mobile (`useIsMobile`) renders cards, desktop a table (min width 980 px) inside an overflow wrapper.
- Backend endpoint or endpoints: none (read of view `v_audit_logs` with the anon key + user JWT; writes happen in triggers and functions).
- Request params: PostgREST `select * count exact`, `order created_at desc, id desc`, `range(from, from + pageSize - 1)`, optional `or(...)` filter.
- Request body: not-applicable.
- Validation expectations: search text is stripped of `, ( ) " ' \ * %` before building the `or` filter; `action` (enum) is matched by name list (for example "status" → `status_change`) instead of ilike.
- Response DTO shape: `v_audit_logs` columns `id, created_at, table_name, action, summary, invoice_number, old_status, new_status, actor_email, actor_name, source, record_id` (the view does not expose `old_data` / `new_data`).
- Response field semantics: `actor_name` = profile full name, else actor email, else "System" (trigger rows from service-role writes have no actor); `source` = "trigger" or the edge function name.
- Contract files or shared types to create or update: none.
- Collection, query, read source, write target, and field-selection choices: trigger rows — `record_audit_log()` AFTER insert/update/delete on invoices, batches, needs_attention, clients, cheques with full before/after JSON; status changes on invoices also append `invoice_timeline` (`log_invoice_status_change`). Function rows — explicit inserts in every write function (for example `restore-invoice`, `review-document` via ingest helpers, `scheduler`, `send-emails` hooks, `toggle-audit-todo`).
- Mapping from persistence shape to API DTO: the view joins `profiles` for `actor_name` and is ordered newest first.
- Loading, empty, degraded, unauthorized, and error states: "No audit entries yet." / "No audit entries match …"; total count shown; Pager for pages; errors logged and shown as empty list.
- Security: base table RLS "audit: admin read". The view is NOT `security_invoker`, so it runs with the owner's rights and bypasses RLS: DEF-006 (critical) confirmed on PROD 2026-12-14 (anon key could count 5631 `v_audit_logs` rows). Open — accepted risk (client decision 2026-12-14).
- Observability: this slice IS the observability surface for NFR-007.
- Timings: none (on-demand reads); trigger writes are synchronous with the audited statement.

## Slice-Specific Rules

- Every new write path writes its own `audit_logs` row (real actor, `source` = function name, human summary) in addition to the trigger row.
- Never update or delete `audit_logs` rows; never weaken the "audit: admin read" policy.
- Any view rebuild must be `security_invoker = true` and must not grant `anon` (DEF-006 fix design; needs client approval before any DB change on the live portal).
- Rebuilding a view that selects `i.*` requires `drop view ... cascade; create view ...` (42P16 gotcha).

## Preservation Rules

- Baseline as-built; no target change approved. Preserve append-only audit rows, trigger + function double-write, and newest-first ordering.
- Do not rename the invoice status enum; do not migrate it without explicit instruction.
- Keep the S00 Shell contract: grouped sidebar (`NAV_GROUPS`), badges, Sign Out at the bottom, hamburger drawer under 760 px, tables wrapped in `overflow-x: auto`.
- Keep `App.jsx` profile fetch keyed on `session.user.id` (no remount on token refresh).
- Update `src/pages/admin/HowItWorks.jsx` whenever a flow, email, timing rule or screen changes (REQ-032).

## Quality Gates And Commands

- Unit: `cd adlc/qa-harness && npm test` (Vitest) and `npm run test:deno` (Deno); keep the expected-failure markers (`it.fails` / `ignore: true` with DEF IDs) until the defect is fixed, then flip them.
- Component: `npm test` (Testing Library) for any new or changed component.
- Browser smoke + accessibility: `npm run test:e2e` (login only); authenticated journeys are manual UAT on DEV.
- Static: root `npm run build` must pass; `npx eslint` on changed files must not add problems above the baseline recorded in `slices/S10-audit-logs/implementation-evidence.md`.
- Security: role guard review; `npm audit --omit=dev`; no secret in code or artifacts.

## Project Tool Capability Obligations

- unit-validation: pass — `adlc/qa-harness/tests/unit/usePersistentState.test.js` (6 passed: initial value, JSON write, survives remount, functional update, corrupt JSON fallback, blocked storage) covers the persistent search / page-size state of AuditLogs under Vitest 5.1.2; trigger and view SQL have no automated test (database tool not selected) — recorded as blocked for the SQL part
- component-validation: blocked — no page-level render test; page components need a mocked Supabase client; shared primitive coverage credited to S00 only
- api-contract-validation: not-applicable — the slice has no edge-function API; reads go to view `v_audit_logs` (RLS exposure tracked as DEF-006 under security-validation)
- browser-e2e-validation: blocked — the automated smoke covers only the unauthenticated login screen; this slice's admin journey is manual UAT on DEV and was not executed in this run (needs credentials; live email side effects)
- accessibility-validation: blocked — axe-core smoke reaches only the login screen; authenticated screens of this slice were not scanned
- visual-parity-validation: not-applicable — no screen mock is mapped to this feature in backbone section 6
- security-validation: fail — DEF-006 (critical) v_audit_logs bypasses RLS for anon; open — accepted risk (client decision 2026-12-14)
- performance-validation: waived — QA strategy waiver (one customer, low volume)

## Acceptance

- AC-030-1: Any insert, update or delete on invoices, batches, clients or needs_attention writes an audit_logs row with before/after JSON (design review of trigger code; DB test blocked (pgTAP not selected))
- AC-030-2: Edge-function actions write a second row naming the human actor and the function as source (manual verification on DEV)
- AC-030-3: Audit Logs shows newest-first entries with readable actor names and a persistent search (automated test (persistence hook) + manual verification)

## Known Defects And Gaps To Respect

- DEF-006 (critical, security): `v_audit_logs` (and `v_invoices`, `v_cheques`, `v_kpi`) not `security_invoker`; RLS bypassed for anon. Open — accepted risk (client decision 2026-12-14); REM-006 waived, fix design kept.
- Trigger and view behaviour cannot be unit tested without a database; pgTAP is not selected this cycle (QA strategy). Recorded as blocked.
- No screen mock is mapped to F10 (backbone section 6); visual parity is not-applicable.

## Stop Conditions

- Stop if a change would touch the live portal without client approval.
- Stop if a required behaviour is not described here or in the LLD (do not invent API, persistence or UI states).
- Stop if a change would weaken RLS, a role guard, the outbox dedupe, or the archive-first delete rule.
- Stop if a capability gate listed above cannot be evidenced or explicitly dispositioned.

## Evidence To Produce

- Update `slices/S10-audit-logs/implementation-evidence.md` (files changed, commands run with counts, capability dispositions, failed-test classification).
- Write a new run triplet under `slices/S10-audit-logs/agent-run-record/RUN-ID/` and update `slices/S10-audit-logs/latest-run.md`.
