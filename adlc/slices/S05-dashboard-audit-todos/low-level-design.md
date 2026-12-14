# Low-Level Design

Use this template for slice-local design under `slices/S05-dashboard-audit-todos/low-level-design.md`.

## Slice Context

- Slice ID: `S05`
- Slice name: `Dashboard and audit to-dos`
- Governing plan: `stages/develop/implementation-plan/implementation-plan.md` (run `2026-12-14T14-58-00+05-30`); backlog `stages/develop/prompt-library/prompt-index.md`
- Source architecture: `stages/design/solution/feature-end-to-end-architecture.md` (section 6, feature F05); `stages/design/solution/solution.md`; `stages/design/architecture-hld/high-level-design.md`
- Status: `approved` (as-built design reconciled to code at HEAD `8f2818b`)
- Tranche: P3 (P3 Admin operations)

## Outcome

- User or business outcome: Date-filtered dashboard with party-labelled tiles and volume chart, plus audit to-dos for cheques, advances and unconfirmed Ryder submissions.
- Delivery surface: `full-stack`

## Design Detail

- Route or entry point: Admin page key `dashboard` (default page).
- Route, resolver, guard, component, and state boundaries: One `{ start, end }` range drives every query (REQ-018); AuditTodos is not date-filtered; selection is client state until Submit.
- Backend endpoint or endpoints: RPC `dashboard_metrics(p_start, p_end)`, `dashboard_volume(p_start, p_end, p_grain)`; functions `toggle-audit-todo`, `send-to-ryder`, `fix-cheque-lines`.
- Request params: p_start, p_end ISO dates; p_grain week or month.
- Request body: toggle-audit-todo `{ todo_id, done, note? }` or `{ invoice_id, done }`.
- Validation expectations: toggle-audit-todo: 400 unless (todo_id or invoice_id) and boolean done; 401/403 non-admin.
- Response DTO shape: dashboard_metrics JSON of tiles plus factoring_rate; volume series; toggle returns the to-do row.
- Response field semantics: Total Profit = Paid invoice face value in range times fn_factoring_rate(); cheque to-do amount = max of repeated rows, never a sum; unconfirmed column is computed live and auto-clears when Ryder confirms.
- Contract files or shared types to create or update: party labels RZR, Ryder, Lavisa (PartyTag); to-do kinds advance, cheque, unconfirmed. (none created in this run; portal is live)
- Collection, query, read source, write target, and field-selection choices: audit_todos, v_audit_todos, invoices, cheques, cheque_invoices, needs_attention, audit_logs.
- Mapping from persistence shape to API DTO: RPC JSON keys map one-to-one to tiles; overdue buckets computed client-side.
- Loading, empty, degraded, unauthorized, and error states: sticky DateRangeBar; loading per tile; Submit bar shows N selected, failures stay selected.
- Security: audit_todos admin-only RLS; admin-only function guard; dashboard RPCs granted to authenticated (and fn_factoring_rate to anon).
- Observability: audit_logs Verified / Re-opened / Investigated rows.

As-built component and file inventory:

| File | Role in this slice |
|---|---|
| `src/pages/admin/Dashboard.jsx` | useDateRange(all); rpc dashboard_metrics and dashboard_volume; needs_attention panel; invoices for overdue aging; party-labelled tiles; tile click presets Master; AuditTodos at top |
| `src/pages/admin/DashboardCharts.jsx` | recharts VolumeChart and overdue aging chart |
| `src/pages/admin/AuditTodos.jsx` | to-do columns (cheque vs deposit, advance vs transfer, Ryder no confirmation; UNCONF_MIN_ATTEMPTS 3, UNCONF_MIN_DAYS 7), view persisted admin.todos.view, client grouping by check_number, select then Submit (parallel toggle-audit-todo), send to Ryder, FixChequeModal |
| `src/hooks/useDateRange.js` | presets month, quarter, last6, year, all + custom; persisted admin.dashboard.preset and admin.dashboard.custom; grain week or month |
| `supabase/functions/toggle-audit-todo/index.ts` | admin only; `{ todo_id or invoice_id, done, note? }`; update or upsert kind unconfirmed by invoice_id; audit row |
| `supabase/functions/fix-cheque-lines/index.ts` | admin; add or remove a cheque-invoice link (shared with S06) |
| `supabase/migrations/20260619000001_dashboard_metrics.sql` | fn_factoring_rate (0.03), dashboard_metrics, dashboard_volume, dashboard_profit_trend |
| `supabase/migrations/20261013000002, 20261014000001..3` | audit_todos, v_audit_todos (security_invoker), cheque and advance to-do triggers, re-open and re-point fixes |

## Dependencies

- Upstream artifacts: REQ-018, REQ-019, FLOW-009, SM-002
- Shared platform prerequisites: S00, S01, S04, S06, S08
- External systems: none
- Test data: DEV clone with cheques and advances

## Authoritative Screen Mocks

Use this section for UI-bearing slices. Copy the slice-to-mock mapping from `stages/develop/implementation-plan/implementation-plan.md` and `stages/develop/prompt-library/prompt-index.md`; do not rediscover or reinterpret it from broad upstream sources unless a blocker or conflict is recorded.

| Mock ID | Mock Path | UI Contract Path | Authority | Parity Readiness | Required Parity Scope | Design-System Dependencies | Implementation Obligation | Notes |
|---|---|---|---|---|---|---|---|---|
| `SM-002` | `stages/design/ui-design/screen-mocks/SM-002-admin-dashboard.html` | `stages/design/ui-design/screen-mocks/SM-002-admin-dashboard.ui-contract.md` | close reference | generated | labels, fields, actions, key states, shell treatment | tokens `src/tokens.js`, `ui.jsx` primitives, Shell regions | reference (as-built code is the baseline) | UI contract sidecar produced by 02.08 at this path |

Screen mock notes:

- UI-bearing slice mock coverage: SM-002 (close reference reconstructions of the as-built UI)
- Missing or blocked mocks: none — the UI contract sidecars exist under `stages/design/ui-design/screen-mocks/` (produced by 02.08; earlier statement that they were still being produced refreshed 2026-12-14); authenticated screenshot review is still outstanding; ui-contract-approval is a prerequisite for any future UI change
- Approved deviations: none (mocks were reconstructed from this code)

## Mock-To-Flow Implementation Map

Use this section for UI-bearing slices before prompt authoring and implementation. The feature implementer owns this reasoning. Do not require the planner or prompt librarian to prescribe route/state placement, but do not implement until every mapped mock has a placement decision.

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Flow Step / User Intent | Owning Component / Files | Design-System Mapping | Parity Obligation | Prior Slice Parity To Preserve | Notes |
|---|---|---|---|---|---|---|---|---|---|
| `SM-002` | `stages/design/ui-design/screen-mocks/SM-002-admin-dashboard.ui-contract.md` | route screen | admin page key `dashboard` | FLOW-009 review and verify | `Dashboard.jsx`, `DashboardCharts.jsx`, `AuditTodos.jsx` | Card, Grid, PartyTag, tokens, recharts | close reference | S04 Master drill-down target | as-built placement; no deviation recorded |

Mock-to-flow notes:

- Route screens: SM-002
- Modal/dialog/state mocks: none
- Inline/reference-only mocks: none
- Prior slice parity preservation obligations: S04 Master drill-down target
- Blocked placement decisions: none

## Delta Alignment

Use this section for brownfield, modernization, support, or maintenance slices. Cite applicable target-state delta IDs, current-state evidence, preservation rules, and regression-risk entries.

| Delta ID | Current-State Evidence | Target-State Obligation | Preservation Rule | Regression-Risk Link | Status |
|---|---|---|---|---|---|
| `DELTA-001` | no tests | date-range + filter tests in harness | portal unchanged | TS-01 | in-scope |

Delta notes:

- Current behavior to preserve: one shared range; Pipeline Breakdown chart stays removed; to-dos created only by DB triggers
- Approved behavior changes: none in this run (portal is live)
- Defective current behavior: DEF-002 (presets shift one day early east of UTC)
- Non-goals: fixing DEF items (client accepted the risk on 2026-12-14; REM items waived); renaming the status enum
- Blocked or missing delta inputs: none

## Acceptance And Verification Notes

- Acceptance signals: AC-018-1, AC-018-2, AC-018-3, AC-019-1, AC-019-2, AC-019-3
- Required tests: harness files listed under Project Tool Capability Obligations
- Manual checks: authenticated UAT on DEV with test recipients; visual review against mapped mocks
- Evidence expected: `slices/S05-dashboard-audit-todos/implementation-evidence.md` plus harness logs
- Quality and verification targets: every capability row evidenced or dispositioned; no portal file changed

## Acceptance Criteria And UAT Planning

Identify acceptance criteria and UAT scenarios expected for this slice. These planned acceptance/UAT items should be carried into the feature prompt and reconciled into `stages/test/acceptance-uat-matrix.md`.

| AC ID | User Outcome Or Business Rule | Acceptance Criterion | Validation Method | UAT Scenario | Signoff Required | Evidence Expected |
|---|---|---|---|---|---|---|
| `AC-018-1` | one range | One date range drives every tile and chart | automated test | n/a | no | `tests/unit/useDateRange.test.js` DEF-002 expected fail in Asia/Kolkata |
| `AC-018-2` | margin | Total Profit = Paid face value times 0.03 | manual verification | n/a | no | SQL on DEV (pgTAP selection-pending) |
| `AC-018-3` | labels | Every tile carries a party label | design review | n/a | no | SM-002 review |
| `AC-019-1` | cheque to-do | One to-do per cheque number, amount = max | manual verification | n/a | no | SQL on DEV |
| `AC-019-2` | Ryder no-confirmation | Listed at 3 resends or 7 days, clears on confirm | manual verification | n/a | no | code: UNCONF constants |
| `AC-019-3` | batch submit | Tick selects; Submit toggles; failures stay selected | UAT scenario | DEV UAT with test recipients | yes | manual UAT on DEV |

Acceptance/UAT planning notes:

- Acceptance criteria: as listed (IDs from `stages/plan/requirements/requirements.md`)
- UAT scenarios: DEV project cloned from PROD, test recipients only
- Stakeholder or signoff owner: Brian (Levisa admin) for UAT scenarios
- Deferred or blocked criteria and reason: authenticated UAT not executed in this run (credentials and live side effects)
- Not-applicable rationale: none

## Test Case Planning

Identify functional, integration, and performance test cases expected for this slice. These planned cases should be carried into the feature prompt and reconciled into `stages/test/test-case-catalog.md`.

| Test Case ID | Category | Scenario Type | Description | Expected Automation | Required | Evidence Expected |
|---|---|---|---|---|---|---|
| `TS-01` | functional | validation | unit-validation via `tests/unit/useDateRange.test.js`, `tests/unit/masterFilters.test.js` | unit | yes | `tests/unit/useDateRange.test.js`, `tests/unit/masterFilters.test.js` |
| `TS-05 (manual UAT)` | integration | frontend-backend | authenticated journey for FLOW-009 | manual | deferred | UAT notes on DEV |

Test case planning notes:

- Functional cases: harness tests listed above (IDs are the owning test slice; TC-0NN numbering is assigned in 05.02)
- Integration cases: authenticated journey on DEV (manual)
- Performance cases: none (performance-validation waived, QA-DEC-013)
- Deferred or blocked cases and reason: page-level render tests and DB-bound logic need portal changes or a client mock

## Regression Impact Planning

Identify existing behavior that could be affected by this slice. These planned regression checks should be carried into the feature prompt and reconciled into `stages/test/regression-test-suite.md`.

| Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Required Check | Evidence Expected | Notes |
|---|---|---|---|---|---|---|
| contract | Date presets and persistence | frontend | targeted | `tests/unit/useDateRange.test.js` | DEF-002 open — accepted risk (client decision 2026-12-14) | REG-0051 |
| data path | Dashboard SQL totals | data | release-regression | DEV SQL check | pgTAP selection-pending | REG-0052 |

Regression planning notes:

- Existing behavior at risk: one shared range; Pipeline Breakdown chart stays removed; to-dos created only by DB triggers
- Regression checks required: `npm run quality` in `adlc/qa-harness` plus root build
- Regression checks deferred or blocked: authenticated journeys (manual UAT)
- Not-applicable rationale: none

## Test Environment And Tooling Needs

Identify tools, commands, runtimes, data, credentials, dependency strategy, and execution environments needed for planned tests. These needs should be carried into the feature prompt and reconciled into `stages/test/test-environment-tooling-matrix.md`.

| Test Category | Required Tool | Selected Stack / Tool Family | Command | Execution Environment | Runtime Or Service | Data Setup | Credentials Or Secrets | Dependency Strategy | Readiness Risk |
|---|---|---|---|---|---|---|---|---|---|
| unit | Vitest 3 + jsdom | React | `npm test` | local | app | fixture | not-required | mock | ready |
| unit | deno test | Node (Deno TypeScript variant) | `npm run test:deno` | local | backend | fixture | not-required | stub | ready |
| functional | playwright-core + Chromium 1234 | browser | `npm run test:e2e` | local | browser | n/a | not-required | local | missing-credentials |
| accessibility | axe-core 4.14.1 | browser | `npm run test:e2e` | local | browser | n/a | not-required | local | missing-credentials |
| visual-parity | screenshots + review | browser | manual | manual | browser | existing | required | real-service | missing-env |
| security | npm audit; code review | security | `npm audit --omit=dev` | local | n/a | n/a | not-required | n/a | ready |

Environment and tooling notes:

- Local-only needs: Node 22+, Deno 2.9.7, Chromium revision 1234 for playwright-core 1.62.1
- CI needs: none (no hosted CI; ARCH-DEC-013)
- Shared or sandbox environment needs: DEV project `zwvjkhtehkpdjjrfyhhv` for UAT
- Data setup needs: `scripts/clone-prod-to-dev.ps1`; synthetic fixtures in harness
- Credential or secret needs: DEV test accounts for UAT only; never stored in artifacts
- Dependency mock/stub/real-service choices: Supabase aborted in the smoke; pure modules imported directly
- Blocked or unavailable items: authenticated automation; Supabase client mock for page render tests

## Project Tool Capability Obligations

Copy this mapping from the Develop Slice Execution Plan and Slice Execution Records. Use it to decide which executable tests, fixtures, seed data, evidence, and blockers are in scope for this slice.

| Capability | Applicability | Selected Tool | Selected Stack / Tool Family | Required Tests / Checks | Required Test Data | Evidence Expected | Status | Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| `unit-validation` | required | Vitest 3 + jsdom (frontend); deno test (backend) | mixed (React + Deno TypeScript) | `tests/unit/useDateRange.test.js`, `tests/unit/masterFilters.test.js` (presetMasterFilters drill-down) | synthetic fixtures inside the test files | `npm test` and `npm run test:deno` logs (TS-01, TS-03) | ready | harness-only, imports portal read-only |
| `component-validation` | required | Vitest + @testing-library/react | React | render test of the slice screens (not authored in CR-001) | props fixtures; supabase client mock needed for pages | `npm test` log (TS-02) | blocked | screens import the Supabase client; mock not built; does not gate brownfield implemented status (owner qa-automation-engineer) |
| `api-contract-validation` | required | deno test (guard level) | Node (Deno TypeScript variant, deno test) | request-contract test of the slice edge functions | synthetic Request objects | `npm run test:deno` log (TS-04); live contract notes on DEV | blocked | handlers are inline in Deno.serve and not importable; live contract manual on DEV |
| `browser-e2e-validation` | required | playwright-core + local Chromium | browser | authenticated journey (manual UAT on DEV) | DEV clone + test recipients | `npm run test:e2e` log (TS-05); UAT notes | blocked | needs credentials and live email side effects; authenticated automation deferred (owner qa-architect) |
| `accessibility-validation` | required | axe-core via playwright-core | browser | axe on authenticated screen (not automatable this cycle) | n/a | `tests/e2e/artifacts/axe-report.json` (TS-06) | blocked | authenticated screens only; manual keyboard review on DEV |
| `visual-parity-validation` | required | playwright-core screenshots + human review | browser | screenshot vs SM-002 | DEV clone | `tests/e2e/artifacts/` screenshots + TS-07 review notes | ready | close reference; UI contract sidecar from 02.08 |
| `security-static-analysis` | recommended | TBD (selection-pending) | selection-pending | SAST and secrets scanning | n/a | n/a until selected | selection-pending | owner qa-architect; resolution trigger: hosted CI adoption (ARCH-DEC-013) |
| `security-validation` | recommended | deno guard tests + npm audit + manual DEV RLS probes | security | role guards, ownership checks, RLS probe, dependency audit | DEV accounts (admin, customer) | guard test log; audit output; probe notes | ready | none open |
| `test-data-management` | required | harness fixtures + `scripts/clone-prod-to-dev.ps1` | PostgreSQL | fixtures are synthetic; no PROD data in git | synthetic invoices, cheques, emails; DEV clone | fixture paths; DEV clone date in UAT notes | ready | DEV recipients only (NFR-004) |
| `data-quality-validation` | recommended | pgTAP (selection-pending) or DEV SQL check | PostgreSQL | SQL metric and to-do totals | DEV clone | SQL check notes | blocked | pgTAP selection-pending (owner qa-architect) |
| `performance-validation` | not-applicable | not-applicable | performance | none | n/a | waiver QA-DEC-013 | waived | user-deferred: 1 customer, low volume |

Project tool capability notes:

- Validation Capability Independence Rule: each capability must have capability-specific evidence or an explicit `not-applicable`, `waived`, `blocked`, or `pending` disposition. Evidence from one capability must not be used to satisfy another capability.
- `unit-validation` and `component-validation` must remain separate rows when applicable. Browser E2E, API, visual parity, or manual evidence must not close either obligation.
- Preserve explicit rows for every QA Strategy capability selected, required, selection-pending, deferred, or marked not-applicable by the plan. Do not omit a capability row because it appears irrelevant.
- Preserve the selected stack/tool-family for every capability row. Capability evidence must use the selected family or record an approved substitution, blocker, waiver, or not-applicable disposition.
- This slice cannot be marked `verified` unless every required capability row has capability-specific evidence or an explicit `waived`, `blocked`, `pending`, or `not-applicable` disposition with rationale, owner, and downstream impact.
- Required executable tests to create or update: none in this run (CR-001 harness already holds the tests listed above)
- Slice-local fixtures, seeds, or data helpers: none
- Cross-slice or central test data needs: DEV clone for UAT
- Capability blockers: page-level render tests need a Supabase client mock; authenticated browser checks need credentials on DEV
- Waivers or accepted risks: performance-validation waived (QA-DEC-013); DEF-002 accepted risk

## Security Assurance Planning

Identify security-sensitive surfaces and required security checks for this slice. These checks should be carried into the feature prompt and reconciled by `security-agent` into `stages/design/architecture-hld/security-assurance-summary.md`.

| Security Area | Applicability | Required Check | Tool Or Review | Evidence Expected | Notes |
|---|---|---|---|---|---|
| SAST | deferred | n/a | selection-pending | n/a | selection-pending |
| Secrets scanning | not applicable | n/a | review / npm audit | n/a | n/a |
| Dependency/SCA scanning | not applicable | covered under S00 | review / npm audit | n/a | n/a |
| Security code review support | required | authorization on to-do toggles | review / npm audit | `toggle-audit-todo/index.ts` | no new finding |

Security planning notes:

- Security-sensitive surfaces: audit_todos admin-only RLS; admin-only function guard; dashboard RPCs granted to authenticated (and fn_factoring_rate to anon).
- Sensitive data or secrets: invoice amounts and customer data; no secrets in slice code
- Dependency or package changes: none
- Auth/authz impact: consumes S01 guards
- Integration or external trust boundary impact: none
- Deferred or blocked security checks: SAST and secrets scanning selection-pending; DEV RLS probe manual

## Quality Gate Checklist

Use this checklist to define which gates apply before prompt authoring and implementation begin. Mark each gate as `required`, `not applicable`, `deferred`, or `blocked`, and record the reason for anything other than `required`.

| Gate | Applicability | Expected Command Or Check | Evidence Required | Notes |
|---|---|---|---|---|
| Unit tests | required | `npm test`; `npm run test:deno` | test logs | harness only |
| Integration tests | deferred | manual UAT on DEV | UAT notes | owner qa-architect |
| API or contract tests | blocked | `npm run test:deno` guard tests | test log | handlers inline |
| Lint | required | root `npm run lint` | problem count | baseline 84 errors (not a slice regression) |
| Typecheck or compile | required | `deno check` / root build | build log | no TypeScript in frontend |
| Build | required | root `npm run build` | build log | passes |
| Accessibility | blocked | axe via `npm run test:e2e` | axe report | authenticated screen |
| Visual or mock parity | deferred | screenshot review | review notes | owner frontend-ui-designer |
| Data setup or migration validation | not applicable | n/a | n/a | no migration in this run |
| Security or authorization check | required | guard tests + review | review notes | DEF items accepted risk |
| Project tool capability checks | required | per obligations table | implementation evidence | independence rule applies |

Quality gate notes:

- Required gates: unit, lint, build, security review, capability checks
- Deferred gates and owner: integration UAT and visual parity (qa-architect, frontend-ui-designer)
- Blocked gates and blocker: page-level component and authenticated accessibility (no client mock, no credentials in automation)
- Gates intentionally not applicable: migration validation (no data change)

## Risks And TBDs

- Dashboard SQL has no automated check (pgTAP selection-pending).
- Brand spelling Levisa vs Lavisa in labels (INTAKE-GAP-013).
- DEF-002 (medium) `src/hooks/useDateRange.js` presets one day early east of UTC — open — accepted risk (client decision 2026-12-14)
