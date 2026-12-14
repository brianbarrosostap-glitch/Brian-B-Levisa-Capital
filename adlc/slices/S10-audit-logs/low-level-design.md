# Low-Level Design

## Slice Context

- Slice ID: `S10`
- Slice name: `Audit logs` (key `S10-audit-logs`, feature F10, tranche P4)
- Governing plan: backbone section 5 (`docs/levisa-adlc-run-backbone.md`); `stages/develop/implementation-plan/implementation-plan.md` and `stages/develop/prompt-library/prompt-index.md` exist (an earlier note that they were not present was refreshed 2026-12-14)
- Source architecture: `stages/design/solution/solution.md`, `stages/design/solution/feature-end-to-end-architecture.md` section for F10, `stages/design/architecture-hld/qa-strategy.md`
- Status: `approved` (as-built reconciliation of HEAD `8f2818b`; brownfield, slice already implemented)

## Outcome

- User or business outcome: Every state change is traceable: a generic trigger records before/after JSON for core tables, edge functions add a row with the real human actor and a note, every status change appends to the invoice timeline, and the admin reads it all newest-first with a persistent search.
- Delivery surface: `full-stack`
- Requirements: REQ-030; NFRs: NFR-007, NFR-001
- Flows: FLOW-008 (timeline + audit rows for every action), FLOW-010

## As-Built Code Inventory

| File (repo-relative) | Responsibility |
|---|---|
| `src/pages/admin/AuditLogs.jsx` | Audit Logs screen: server-side paging, debounced search across summary / invoice # / actor / table / source / action, mobile card layout |
| `supabase/migrations/20260616000001_initial_schema.sql` | `audit_logs` table, `audit_action` enum, `record_audit_log()` + triggers `trg_audit_invoices`, `trg_audit_batches`, `trg_audit_needs_attention`, `trg_audit_clients`, `trg_audit_checks`; `log_invoice_status_change()` + `trg_invoice_status_log` → `invoice_timeline`; view `v_audit_logs`; policy "audit: admin read" |
| `supabase/migrations/20260617000004_rename_checks_to_cheques.sql` | Table rename checks → cheques (audit trigger follows the table) |
| `supabase/functions/*/index.ts and _shared/ingest.ts` | Function-side `audit_logs` inserts with `actor_id`, `actor_email`, `summary`, `source` = function name |
| `src/hooks/usePersistentState.js` | Persists `admin.auditlogs.search` and `admin.auditlogs.pageSize` |

## Design Detail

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

## Dependencies

- Upstream artifacts: `docs/levisa-adlc-run-backbone.md`, `stages/plan/requirements/requirements.md`, `stages/design/flow/flow.md`, `stages/design/solution/solution.md`, `stages/design/solution/feature-end-to-end-architecture.md`, `stages/design/architecture-hld/qa-strategy.md`, `qa-harness/README.md`
- Shared platform prerequisites: S00 (initial schema migration); every writing slice (function-side rows)
- External systems: none
- Test data: DEV audit rows produced by UAT actions; jsdom localStorage for the persistence hook.

## Authoritative Screen Mocks

| Mock ID | Mock Path | UI Contract Path | Authority | Parity Readiness | Required Parity Scope | Design-System Dependencies | Implementation Obligation | Notes |
|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | n/a | not-applicable | not-applicable | n/a | `src/tokens.js` and `src/components/ui.jsx` still apply | not-applicable | no screen mock mapped to F10 (backbone section 6) |

Screen mock notes:

- UI-bearing slice mock coverage: UI-bearing, but no mock is mapped to F10
- Missing or blocked mocks: none mapped
- Approved deviations: none recorded; mocks are close-reference reconstructions of the as-built UI, so the code is authoritative

## Mock-To-Flow Implementation Map

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Flow Step / User Intent | Owning Component / Files | Design-System Mapping | Parity Obligation | Prior Slice Parity To Preserve | Notes |
|---|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | route screen (no mock) | admin page `audit` | FLOW-008 (timeline + audit rows for every action) | `src/pages/admin/AuditLogs.jsx`, `src/hooks/usePersistentState.js` | tokens C, ui.jsx primitives | not-applicable | S00 Shell | no mock mapped |

Mock-to-flow notes:

- Route screens: admin page `audit`
- Modal/dialog/state mocks: mobile card layout vs desktop table
- Inline/reference-only mocks: none
- Prior slice parity preservation obligations: S00 Shell (sidebar groups, badges, hamburger drawer under 760 px), S01 role routing
- Blocked placement decisions: none

## Delta Alignment

| Delta ID | Current-State Evidence | Target-State Obligation | Preservation Rule | Regression-Risk Link | Status |
|---|---|---|---|---|---|
| DELTA-S10-00 (baseline) | code at HEAD `8f2818b` (files above) | none — no target change approved for this slice in this run | Baseline as-built; no target change approved. Preserve append-only audit rows, trigger + function double-write, and newest-first ordering. | REG-S10-01, REG-S10-02 | not-applicable |

Delta notes:

- Current behavior to preserve: Baseline as-built; no target change approved. Preserve append-only audit rows, trigger + function double-write, and newest-first ordering.
- Approved behavior changes: none (CR-001 adds tests only, outside the portal)
- Defective current behavior: DEF-006 (critical, security)
- Non-goals: no portal code, config or database change (portal is live)
- Blocked or missing delta inputs: none — implementation plan and prompt index exist under `stages/develop/` (refreshed 2026-12-14)

## Acceptance And Verification Notes

- Acceptance signals: AC-030-1, AC-030-2, AC-030-3
- Required tests: harness tests listed under Project Tool Capability Obligations; DEV UAT for authenticated or time-based behaviour
- Manual checks: AC-030-2, AC-030-3
- Evidence expected: harness command output (recorded in the run worklog), DEV UAT notes, screenshots for parity
- Quality and verification targets: no regression in the harness suites; lint count for slice files not above the baseline recorded in implementation evidence

## Acceptance Criteria And UAT Planning

| AC ID | User Outcome Or Business Rule | Acceptance Criterion | Validation Method | UAT Scenario | Signoff Required | Evidence Expected |
|---|---|---|---|---|---|---|
| AC-030-1 | REQ-030 | Any insert, update or delete on invoices, batches, clients or needs_attention writes an audit_logs row with before/after JSON | design review of trigger code; DB test blocked (pgTAP not selected) | n/a | no | DEV UAT notes / harness log |
| AC-030-2 | REQ-030 | Edge-function actions write a second row naming the human actor and the function as source | manual verification on DEV | n/a | no | DEV UAT notes / harness log |
| AC-030-3 | REQ-030 | Audit Logs shows newest-first entries with readable actor names and a persistent search | automated test (persistence hook) + manual verification | n/a | no | DEV UAT notes / harness log |

Acceptance/UAT planning notes:

- Acceptance criteria: as listed (from `stages/plan/requirements/requirements.md`)
- UAT scenarios: FLOW-008 (timeline + audit rows for every action) QA touchpoint in `stages/design/flow/flow.md`
- Stakeholder or signoff owner: client (Brian, Levisa Capital) for UAT; qa-architect for test evidence
- Deferred or blocked criteria and reason: authenticated UAT not executed in this activity (credentials, live side effects)
- Not-applicable rationale: none

## Test Case Planning

Catalog IDs (TC-0NN) are assigned by 05.02 Test planning; slice-local planning references are used here.

| Test Case ID | Category | Scenario Type | Description | Expected Automation | Required | Evidence Expected |
|---|---|---|---|---|---|---|
| S10-TCP-01 | functional | state-transition | Any insert, update or delete on invoices, batches, clients or needs_attention writes an audit_logs row with before/after JSON | manual | yes | AC-030-1 evidence |
| S10-TCP-02 | functional | state-transition | Edge-function actions write a second row naming the human actor and the function as source | manual | yes | AC-030-2 evidence |
| S10-TCP-03 | functional | happy-path | Audit Logs shows newest-first entries with readable actor names and a persistent search | unit | yes | AC-030-3 evidence |

Test case planning notes:

- Functional cases: one per acceptance criterion
- Integration cases: covered by DEV UAT (outside services)
- Performance cases: waived (QA strategy)
- Deferred or blocked cases and reason: manual DEV cases blocked in this activity (credentials)

## Regression Impact Planning

| Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Required Check | Evidence Expected | Notes |
|---|---|---|---|---|---|---|
| data path | Manual status action writes a trigger row and a function row with the admin as actor | data | targeted | manual DEV check | REG-S10-01 result | portal unchanged in this run |
| UI shell | Search and page size survive screen switch and refresh | frontend | targeted | tests/unit/usePersistentState.test.js | REG-S10-02 result | portal unchanged in this run |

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
| visual-parity | screenshot + review | browser | manual | manual | browser | n/a | required | n/a | not-applicable |
| security | code review; npm audit | security | npm audit --omit=dev | local | n/a | n/a | not-required | n/a | SAST tool not selected |

Environment and tooling notes:

- Local-only needs: Node 22+, Deno 2.x, harness `npm install` in `adlc/qa-harness`
- CI needs: none (no CI this cycle)
- Shared or sandbox environment needs: DEV project `zwvjkhtehkpdjjrfyhhv` with test recipients
- Data setup needs: DEV audit rows produced by UAT actions; jsdom localStorage for the persistence hook.
- Credential or secret needs: DEV admin login for UAT (never PROD); secrets never copied into artifacts
- Dependency mock/stub/real-service choices: pure modules tested with fixtures / mocked query builders; outside services only on DEV
- Blocked or unavailable items: authenticated browser automation; database test tool

## Project Tool Capability Obligations

| Capability | Applicability | Selected Tool | Selected Stack / Tool Family | Required Tests / Checks | Required Test Data | Evidence Expected | Status | Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| unit-validation | required | Vitest 5.1.2 + jsdom / deno test 2.9.7 | React (frontend) | npm test; npm run test:deno (in adlc/qa-harness) | synthetic fixtures in the test files | adlc/qa-harness/tests/unit/usePersistentState.test.js | ready | coverage gap for handlers needing a database |
| component-validation | required | Vitest + @testing-library/react 16.3.3 | React (frontend) | npm test (in adlc/qa-harness) once a page render test exists | props fixtures + mocked Supabase client (not built) | page-level render test (not authored); shared ui.jsx / StatusPill tests credited to S00 only | blocked | blocker: page components need a mocked Supabase client (owner qa-automation-engineer) |
| api-contract-validation | not-applicable | not-applicable | not-applicable | n/a | env stubs | n/a | not-applicable | live contract manual on DEV |
| browser-e2e-validation | blocked | playwright-core 1.62.1 (smoke covers login only) | browser | npm run test:e2e (login smoke); authenticated journey = manual UAT on DEV | DEV clone (manual) | adlc/qa-harness/tests/e2e/artifacts/ (login only) | blocked | blocker: authenticated admin journey needs DEV credentials and has live email side effects; manual UAT not executed in this run (owner client + qa-architect) |
| accessibility-validation | blocked | axe-core 4.14.1 via playwright-core | browser | npm run test:e2e (login only) | n/a | adlc/qa-harness/tests/e2e/artifacts/axe-report.json (login only) | blocked | blocker: axe smoke cannot reach authenticated admin screens without credentials |
| visual-parity-validation | not-applicable | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | no screen mock mapped to this feature (backbone section 6) |
| security-validation | required | code review + guard tests + npm audit | security | review of role guards; npm audit --omit=dev (orchestrator run) | n/a | backbone section 13/14 | ready | DEF-008 dependency finding (accepted risk) applies to the frontend bundle |
| security-static-analysis | blocked | not selected this cycle | security | n/a | n/a | n/a | blocked | tool not selected (QA strategy; owner qa-architect; trigger: hosted CI adoption) |
| data-quality-validation | not-applicable | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | slice has no extraction / validator logic |
| performance-validation | waived | not-applicable | performance | n/a | n/a | n/a | waived | waived by QA strategy: one customer, low volume |
| build/static gate | required | vite build + eslint | React (frontend) | root npm run build (orchestrator, backbone section 13); npx eslint on slice files (this run, read-only) | n/a | worklog of this run | ready | AuditLogs.jsx 1 error (no-unused-vars) |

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
- Waivers or accepted risks: performance waived; DEF-006 accepted risk (client decision 2026-12-14)

## Security Assurance Planning

| Security Area | Applicability | Required Check | Tool Or Review | Evidence Expected | Notes |
|---|---|---|---|---|---|
| SAST | deferred | src files of this slice | tool not selected this cycle | n/a | owner qa-architect; trigger: hosted CI adoption |
| Secrets scanning | deferred | slice files | manual review only | no secret literals in slice code observed | gitleaks not selected |
| Dependency/SCA scanning | required | root package.json | npm audit --omit=dev | DEF-008 (accepted risk) | applies to the shared frontend bundle |
| Security code review | required | data | code review of guards and RLS | DEF-006 | see Design Detail Security bullet |

Security planning notes:

- Security-sensitive surfaces: base table RLS "audit: admin read". The view is NOT `security_invoker`, so it runs with the owner's rights and bypasses RLS: DEF-006 (critical) confirmed on PROD 2026-12-14 (anon key could count 5631 `v_audit_logs` rows). Open — accepted risk (client decision 2026-12-14).
- Sensitive data or secrets: function secrets and Vault only; email addresses live in `app_settings` (not copied into artifacts)
- Dependency or package changes: none
- Auth/authz impact: none in this run (no code change)
- Integration or external trust boundary impact: none
- Deferred or blocked security checks: SAST, secrets scanning tools

## Quality Gate Checklist

| Gate | Applicability | Expected Command Or Check | Evidence Required | Notes |
|---|---|---|---|---|
| Unit tests | required | npm test; npm run test:deno | harness output | slice-relevant tests listed in evidence |
| Integration tests | deferred | DEV UAT | UAT notes | owner client + qa-architect |
| API or contract tests | not applicable | npm run test:deno (auth_test.ts) | harness output | guard level only |
| Lint | required | npx eslint on slice files | per-file counts | baseline debt, not a blocker (QA-DEC-015) |
| Typecheck or compile | required | npm run build | build log | build evidence from backbone section 13 |
| Build | required | npm run build | build log | orchestrator run |
| Accessibility | blocked | axe on authenticated screens | axe report | credentials needed |
| Visual or mock parity | not applicable | manual comparison | screenshots | no mock mapped |
| Data setup or migration validation | not applicable | n/a | n/a | no migration in this run |
| Security or authorization check | required | code review of guards + RLS | review notes | DEF-006 |
| Project tool capability checks | required | capability rows above | implementation evidence | dispositions recorded |

Quality gate notes:

- Required gates: unit (where importable), lint baseline, build, security review
- Deferred gates and owner: integration / UAT on DEV — client + qa-architect
- Blocked gates and blocker: authenticated accessibility / visual parity / browser journeys — credentials and live side effects
- Gates intentionally not applicable: data migration (no change)

## Risks And TBDs

- DEF-006 (critical, security): `v_audit_logs` (and `v_invoices`, `v_cheques`, `v_kpi`) not `security_invoker`; RLS bypassed for anon. Open — accepted risk (client decision 2026-12-14); REM-006 waived, fix design kept.
- Trigger and view behaviour cannot be unit tested without a database; pgTAP is not selected this cycle (QA strategy). Recorded as blocked.
- No screen mock is mapped to F10 (backbone section 6); visual parity is not-applicable.
