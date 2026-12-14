# Slice Prompt — S05 Dashboard and audit to-dos

Governed implementation prompt for `S05-dashboard-audit-todos`. It regenerates or extends this slice exactly as built at HEAD `8f2818b`. Owner: `full-stack-feature-implementer` (prompt author role `full-stack-feature-prompt-author`). Tranche: P3.

## Execution Package

- Low-level design (primary contract): `slices/S05-dashboard-audit-todos/low-level-design.md`
- Plan row: `stages/develop/implementation-plan/implementation-plan.md` slice `S05`
- Backlog row: `stages/develop/prompt-library/prompt-index.md` slice `S05`
- Requirements: REQ-018, REQ-019. Flows: FLOW-009. Acceptance: AC-018-1, AC-018-2, AC-018-3, AC-019-1, AC-019-2, AC-019-3.
- Screen mocks: SM-002 `stages/design/ui-design/screen-mocks/SM-002-admin-dashboard.html` with UI contract `stages/design/ui-design/screen-mocks/SM-002-admin-dashboard.ui-contract.md` (close reference)

## Prompt

```text
You are the full-stack-feature-implementer for the Levisa Capital invoice factoring portal (React 19 + Vite 8, plain JSX, inline styles from src/tokens.js, lucide-react; Supabase Postgres + Auth + Storage; Deno TypeScript edge functions).

Target slice: S05 S05-dashboard-audit-todos — Dashboard and audit to-dos.
Outcome: Date-filtered dashboard with party-labelled tiles and volume chart, plus audit to-dos for cheques, advances and unconfirmed Ryder submissions.

HARD CONSTRAINT: the portal is LIVE. Do not modify any portal file, config, dependency or database unless the client (Brian) has approved the change in writing. Without that approval, produce evidence only (tests in adlc/qa-harness/, notes in slices/S05-dashboard-audit-todos/).

Scope (files owned by this slice):
- src/pages/admin/Dashboard.jsx — useDateRange(all); rpc dashboard_metrics and dashboard_volume; needs_attention panel; invoices for overdue aging; party-labelled tiles; tile click presets Master; AuditTodos at top
- src/pages/admin/DashboardCharts.jsx — recharts VolumeChart and overdue aging chart
- src/pages/admin/AuditTodos.jsx — to-do columns (cheque vs deposit, advance vs transfer, Ryder no confirmation; UNCONF_MIN_ATTEMPTS 3, UNCONF_MIN_DAYS 7), view persisted admin.todos.view, client grouping by check_number, select then Submit (parallel toggle-audit-todo), send to Ryder, FixChequeModal
- src/hooks/useDateRange.js — presets month, quarter, last6, year, all + custom; persisted admin.dashboard.preset and admin.dashboard.custom; grain week or month
- supabase/functions/toggle-audit-todo/index.ts — admin only; `{ todo_id or invoice_id, done, note? }`; update or upsert kind unconfirmed by invoice_id; audit row
- supabase/functions/fix-cheque-lines/index.ts — admin; add or remove a cheque-invoice link (shared with S06)
- supabase/migrations/20260619000001_dashboard_metrics.sql — fn_factoring_rate (0.03), dashboard_metrics, dashboard_volume, dashboard_profit_trend
- supabase/migrations/20261013000002, 20261014000001..3 — audit_todos, v_audit_todos (security_invoker), cheque and advance to-do triggers, re-open and re-point fixes

Contracts to preserve:
- Entry: Admin page key `dashboard` (default page).
- State boundaries: One `{ start, end }` range drives every query (REQ-018); AuditTodos is not date-filtered; selection is client state until Submit.
- Endpoints: RPC `dashboard_metrics(p_start, p_end)`, `dashboard_volume(p_start, p_end, p_grain)`; functions `toggle-audit-todo`, `send-to-ryder`, `fix-cheque-lines`.
- Request body: toggle-audit-todo `{ todo_id, done, note? }` or `{ invoice_id, done }`.
- Validation: toggle-audit-todo: 400 unless (todo_id or invoice_id) and boolean done; 401/403 non-admin.
- Response: dashboard_metrics JSON of tiles plus factoring_rate; volume series; toggle returns the to-do row.
- Semantics: Total Profit = Paid invoice face value in range times fn_factoring_rate(); cheque to-do amount = max of repeated rows, never a sum; unconfirmed column is computed live and auto-clears when Ryder confirms.
- Persistence: audit_todos, v_audit_todos, invoices, cheques, cheque_invoices, needs_attention, audit_logs.
- States: sticky DateRangeBar; loading per tile; Submit bar shows N selected, failures stay selected.
- Security: audit_todos admin-only RLS; admin-only function guard; dashboard RPCs granted to authenticated (and fn_factoring_rate to anon).

Project rules: colours only from src/tokens.js (no hex, no Tailwind); every privileged write through an edge function using the service-role client, reads through the anon client under RLS; callFunction is the only frontend gateway; user-set filters use usePersistentState; background refresh only through useRefreshOnReturn; keep new tables inside overflow-x auto; new outside service = check-connections check + Connections META; any flow, email, timing or screen change also updates HowItWorks.jsx; do not rename the invoice_status enum.

Mock-to-flow placement to keep:
- SM-002: route screen at admin page key `dashboard` (`Dashboard.jsx`, `DashboardCharts.jsx`, `AuditTodos.jsx`); preserve S04 Master drill-down target

Required project tool capabilities (Validation Capability Independence Rule: evidence from one validation capability must not be used to satisfy another capability):
- unit-validation: required; tool Vitest 3 + jsdom (frontend); deno test (backend); family mixed (React + Deno TypeScript); checks `tests/unit/useDateRange.test.js`, `tests/unit/masterFilters.test.js` (presetMasterFilters drill-down); status ready
- component-validation: required; tool Vitest + @testing-library/react; family React; checks render test of the slice screens (not authored in CR-001); status blocked
- api-contract-validation: required; tool deno test (guard level); family Node (Deno TypeScript variant, deno test); checks request-contract test of the slice edge functions; status blocked
- browser-e2e-validation: required; tool playwright-core + local Chromium; family browser; checks authenticated journey (manual UAT on DEV); status blocked
- accessibility-validation: required; tool axe-core via playwright-core; family browser; checks axe on authenticated screen (not automatable this cycle); status blocked
- visual-parity-validation: required; tool playwright-core screenshots + human review; family browser; checks screenshot vs SM-002; status ready
- security-static-analysis: recommended; tool TBD (selection-pending); family selection-pending; checks SAST and secrets scanning; status selection-pending
- security-validation: recommended; tool deno guard tests + npm audit + manual DEV RLS probes; family security; checks role guards, ownership checks, RLS probe, dependency audit; status ready
- test-data-management: required; tool harness fixtures + `scripts/clone-prod-to-dev.ps1`; family PostgreSQL; checks fixtures are synthetic; no PROD data in git; status ready
- data-quality-validation: recommended; tool pgTAP (selection-pending) or DEV SQL check; family PostgreSQL; checks SQL metric and to-do totals; status blocked
- performance-validation: not-applicable; tool not-applicable; family performance; checks none; status waived

Commands (run in adlc/qa-harness): npm test, npm run test:deno, npm run test:e2e, npm run quality; root: npm run build, npm run lint (baseline 84 errors).

Known accepted risks (do not fix without client approval): DEF-002.

Stop and record a blocker when: a change would touch a portal file without client approval; a mapped mock or UI contract conflicts with the as-built screen; a required capability has no selected tool; a requirement conflicts with code (see LLD Risks And TBDs).

Output: update slices/S05-dashboard-audit-todos/implementation-evidence.md (files, commands, per-capability result lines, failed-test disposition, mock parity, review evidence) and a run triplet under slices/S05-dashboard-audit-todos/agent-run-record/RUN-ID/.
```

## Acceptance And Regression Obligations

- AC-018-1: One date range drives every tile and chart (automated test)
- AC-018-2: Total Profit = Paid face value times 0.03 (manual verification)
- AC-018-3: Every tile carries a party label (design review)
- AC-019-1: One to-do per cheque number, amount = max (manual verification)
- AC-019-2: Listed at 3 resends or 7 days, clears on confirm (manual verification)
- AC-019-3: Tick selects; Submit toggles; failures stay selected (UAT scenario)
- REG-0051: Date presets and persistence — `tests/unit/useDateRange.test.js`
- REG-0052: Dashboard SQL totals — DEV SQL check

## Open Items Carried Into The Prompt

- Dashboard SQL has no automated check (pgTAP selection-pending).
- Brand spelling Levisa vs Lavisa in labels (INTAKE-GAP-013).
