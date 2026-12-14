# Low-Level Design

Use this template for slice-local design under `slices/S04-admin-master-invoices/low-level-design.md`.

## Slice Context

- Slice ID: `S04`
- Slice name: `Admin Master invoice management`
- Governing plan: `stages/develop/implementation-plan/implementation-plan.md` (run `2026-12-14T14-58-00+05-30`); backlog `stages/develop/prompt-library/prompt-index.md`
- Source architecture: `stages/design/solution/feature-end-to-end-architecture.md` (section 6, feature F04); `stages/design/solution/solution.md`; `stages/design/architecture-hld/high-level-design.md`
- Status: `approved` (as-built design reconciled to code at HEAD `8f2818b`)
- Tranche: P3 (P3 Admin operations)

## Outcome

- User or business outcome: Admin finds any invoice (invoice, PO, ADV, cheque number), opens its detail and timeline, changes status, sends to Ryder and bulk-deletes with archive.
- Delivery surface: `full-stack`

## Design Detail

- Route or entry point: Admin page key `master`; detail opens as a modal over Master (also from Dashboard drill-down via presetMasterFilters).
- Route, resolver, guard, component, and state boundaries: Master owns query state, selection, modals, toasts; InvoiceDetailModal owns its own reads and one action at a time.
- Backend endpoint or endpoints: `mark-invoice-status`, `send-to-ryder` (also used by S05), `admin-delete-invoices`, legacy `approve-batch` (S13).
- Request params: none
- Request body: mark-invoice-status `{ invoice_id, action, status?, note?, conf_number? }`; send-to-ryder `{ invoice_ids }`; admin-delete-invoices `{ invoice_ids, reason? }`.
- Validation expectations: mark-invoice-status: action in VALID_ACTIONS, status in VALID_STATUSES for set_status, cannot void a Paid invoice (409). send-to-ryder: 1..25 ids, ryder_ap_email configured. admin-delete: 1..200 valid UUIDs.
- Response DTO shape: mark-invoice-status updated row plus optional email warning; send-to-ryder `{ queued, skipped }`; admin-delete `{ deleted, failed }`.
- Response field semantics: Mark Advance Paid sets Advance Paid only (never Paid); Resubmitted queues an immediate Ryder email; ADV numbers come only from the DB trigger and never change.
- Contract files or shared types to create or update: action names, ADMIN_STATUS_LABEL, ADV-0001 display format, STATUS_GROUPS shared with Dashboard. (none created in this run; portal is live)
- Collection, query, read source, write target, and field-selection choices: invoices, batches, invoice_timeline (trigger), audit_logs, deleted_invoices, email_outbox, cheques, cheque_invoices.
- Mapping from persistence shape to API DTO: INVOICE_COLS select with client name; cheque numbers merged from two queries; ADV totals summed from invoice_amount and advance_amount.
- Loading, empty, degraded, unauthorized, and error states: loading, empty, filtered counts, BusyPill spinner per row action, toast on success or failure, delete confirm requires a tick for in-progress statuses.
- Security: All three functions admin-only (requireRole or profile check); every action writes an audit row with the human actor.
- Observability: audit_logs, notifications on email-queue failure, console.error.

As-built component and file inventory:

| File | Role in this slice |
|---|---|
| `src/pages/admin/Master.jsx` | invoice table: persisted tab/search/status/pageSize (admin.master.*), ADV search (ADV-N or bare number), cheque-number search via cheques + cheque_invoices, STATUS_GROUPS, ADV summary bar, server paging and counts, StatusActionModal, DeleteInvoicesModal, legacy BatchModal (approve-batch), row quick actions with BusyPill and ToastStack, admin upload |
| `src/pages/admin/InvoiceDetailModal.jsx` | reads invoices, invoice_timeline, cheque_invoices, audit_logs; timeline steps; PO, ADV, confirmations; FileLink invoice and cheque; status action via mark-invoice-status |
| `src/lib/masterFilters.js` | STATUS_GROUPS (seven groups incl. Overdue with Ryder), presetMasterFilters |
| `supabase/functions/mark-invoice-status/index.ts` | admin only; actions set_status, mark_advance_paid, mark_ryder_paid, mark_paid_override, resubmit, set_void; timestamps; Acknowledged sets due date +60 days; optional timeline note; audit row; queues RZR paid email or Ryder resubmission |
| `supabase/functions/send-to-ryder/index.ts` | admin only; at most 25; SENDABLE Advance Paid, Submitted to Ryder, Resubmitted; one queued email per invoice; returns queued and skipped |
| `supabase/functions/admin-delete-invoices/index.ts` | admin only; at most 200 UUIDs; archive to deleted_invoices then delete, undo archive on failure; audit rows; returns deleted and failed |
| `supabase/functions/_shared/ryder.ts` | queueRyderSubmission, queueAdvancePaidEmail |
| `supabase/migrations/20261013000001_advance_number.sql` | advance_number_seq, batches/invoices.advance_number, trigger assign_advance_number |

## Dependencies

- Upstream artifacts: REQ-013..REQ-017, FLOW-008, SM-003, SM-004
- Shared platform prerequisites: S00, S01
- External systems: SMTP via outbox (S08)
- Test data: DEV clone invoices across statuses

## Authoritative Screen Mocks

Use this section for UI-bearing slices. Copy the slice-to-mock mapping from `stages/develop/implementation-plan/implementation-plan.md` and `stages/develop/prompt-library/prompt-index.md`; do not rediscover or reinterpret it from broad upstream sources unless a blocker or conflict is recorded.

| Mock ID | Mock Path | UI Contract Path | Authority | Parity Readiness | Required Parity Scope | Design-System Dependencies | Implementation Obligation | Notes |
|---|---|---|---|---|---|---|---|---|
| `SM-003` | `stages/design/ui-design/screen-mocks/SM-003-admin-master.html` | `stages/design/ui-design/screen-mocks/SM-003-admin-master.ui-contract.md` | close reference | generated | labels, fields, actions, key states, shell treatment | tokens `src/tokens.js`, `ui.jsx` primitives, Shell regions | reference (as-built code is the baseline) | UI contract sidecar produced by 02.08 at this path |
| `SM-004` | `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.html` | `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.ui-contract.md` | close reference | generated | labels, fields, actions, key states, shell treatment | tokens `src/tokens.js`, `ui.jsx` primitives, Shell regions | reference (as-built code is the baseline) | UI contract sidecar produced by 02.08 at this path |

Screen mock notes:

- UI-bearing slice mock coverage: SM-003, SM-004 (close reference reconstructions of the as-built UI)
- Missing or blocked mocks: none — the UI contract sidecars exist under `stages/design/ui-design/screen-mocks/` (produced by 02.08; earlier statement that they were still being produced refreshed 2026-12-14); authenticated screenshot review is still outstanding; ui-contract-approval is a prerequisite for any future UI change
- Approved deviations: none (mocks were reconstructed from this code)

## Mock-To-Flow Implementation Map

Use this section for UI-bearing slices before prompt authoring and implementation. The feature implementer owns this reasoning. Do not require the planner or prompt librarian to prescribe route/state placement, but do not implement until every mapped mock has a placement decision.

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Flow Step / User Intent | Owning Component / Files | Design-System Mapping | Parity Obligation | Prior Slice Parity To Preserve | Notes |
|---|---|---|---|---|---|---|---|---|---|
| `SM-003` | `stages/design/ui-design/screen-mocks/SM-003-admin-master.ui-contract.md` | route screen | admin page key `master` | FLOW-008 search, act, delete | `Master.jsx` | Card, SearchBar, FilterChip, Tabs, KebabMenu, Pager, Badge, BusyPill, ToastStack | close reference | S00 shell | as-built placement; no deviation recorded |
| `SM-004` | `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.ui-contract.md` | modal/dialog | row click on Master (or Dashboard drill-down) | FLOW-008 inspect and act | `InvoiceDetailModal.jsx` | Modal, TimelineStep, Field, Badge, FileLink | close reference | SM-003 table behind it | as-built placement; no deviation recorded |

Mock-to-flow notes:

- Route screens: SM-003
- Modal/dialog/state mocks: SM-004
- Inline/reference-only mocks: none
- Prior slice parity preservation obligations: S00 shell; SM-003 table behind it
- Blocked placement decisions: none

## Delta Alignment

Use this section for brownfield, modernization, support, or maintenance slices. Cite applicable target-state delta IDs, current-state evidence, preservation rules, and regression-risk entries.

| Delta ID | Current-State Evidence | Target-State Obligation | Preservation Rule | Regression-Risk Link | Status |
|---|---|---|---|---|---|
| `DELTA-001` | no tests | masterFilters + template tests in harness | portal unchanged | TS-01, TS-03 | in-scope |
| `DELTA-003` | `ryder_submissions` only in PROD schema | capture in a repo migration | no change in this run | GAP-FLOW-03 | deferred |

Delta notes:

- Current behavior to preserve: ADV search ignores the Status filter; Mark Advance Paid never jumps to Paid; archive before delete
- Approved behavior changes: none in this run (portal is live)
- Defective current behavior: DEF-006 (views readable by anon, including v_invoices which carries Master data)
- Non-goals: fixing DEF items (client accepted the risk on 2026-12-14; REM items waived); renaming the status enum
- Blocked or missing delta inputs: none

## Acceptance And Verification Notes

- Acceptance signals: AC-013-1, AC-013-3, AC-014-1, AC-015-1, AC-015-3, AC-015-4, AC-016-2, AC-017-1
- Required tests: harness files listed under Project Tool Capability Obligations
- Manual checks: authenticated UAT on DEV with test recipients; visual review against mapped mocks
- Evidence expected: `slices/S04-admin-master-invoices/implementation-evidence.md` plus harness logs
- Quality and verification targets: every capability row evidenced or dispositioned; no portal file changed

## Acceptance Criteria And UAT Planning

Identify acceptance criteria and UAT scenarios expected for this slice. These planned acceptance/UAT items should be carried into the feature prompt and reconciled into `stages/test/acceptance-uat-matrix.md`.

| AC ID | User Outcome Or Business Rule | Acceptance Criterion | Validation Method | UAT Scenario | Signoff Required | Evidence Expected |
|---|---|---|---|---|---|---|
| `AC-013-1` | ADV search | ADV-12 lists exactly that advance with totals | UAT scenario | DEV UAT with test recipients | yes | manual UAT on DEV |
| `AC-013-3` | status groups | Overdue with Ryder lists Acknowledged past due | automated test | n/a | no | `tests/unit/masterFilters.test.js` |
| `AC-014-1` | timeline | One timeline entry per status change | UAT scenario | DEV UAT with test recipients | yes | manual UAT on DEV |
| `AC-015-1` | advance paid manual | Advance Paid only, RZR paid email queued | UAT scenario | DEV UAT with test recipients | yes | code + `tests/deno/templates_test.ts` advancePaidEmail |
| `AC-015-3` | send to Ryder | Max 25, SENDABLE statuses, one email each | manual verification | n/a | no | code: MAX and SENDABLE |
| `AC-015-4` | admin only | Non-admin callers rejected | manual verification | n/a | no | code review; live probe on DEV |
| `AC-016-2` | limits | More than 200 ids rejected | manual verification | n/a | no | code: MAX_PER_CALL |
| `AC-017-1` | shared number | Batch invoices share one ADV number | UAT scenario | DEV UAT with test recipients | yes | DB trigger; manual on DEV |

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
| `TS-01` | functional | validation | unit-validation via `tests/unit/masterFilters.test.js`, `tests/unit/tokens.test.js` (adminStatus), `tests/deno/templates_test.ts` | unit | yes | `tests/unit/masterFilters.test.js`, `tests/unit/tokens.test.js` (adminStatus), `tests/deno/templates_test.ts` |
| `TS-05 (manual UAT)` | integration | frontend-backend | authenticated journey for FLOW-008 | manual | deferred | UAT notes on DEV |

Test case planning notes:

- Functional cases: harness tests listed above (IDs are the owning test slice; TC-0NN numbering is assigned in 05.02)
- Integration cases: authenticated journey on DEV (manual)
- Performance cases: none (performance-validation waived, QA-DEC-013)
- Deferred or blocked cases and reason: page-level render tests and DB-bound logic need portal changes or a client mock

## Regression Impact Planning

Identify existing behavior that could be affected by this slice. These planned regression checks should be carried into the feature prompt and reconciled into `stages/test/regression-test-suite.md`.

| Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Required Check | Evidence Expected | Notes |
|---|---|---|---|---|---|---|
| contract | Status group filters | frontend | targeted | `tests/unit/masterFilters.test.js` | backbone section 13 | REG-0041 |
| contract | Ryder and RZR email wording | backend | targeted | `tests/deno/templates_test.ts` | backbone section 13 | REG-0042 |
| flow | Manual status actions and bulk delete | full-stack | release-regression | manual UAT on DEV | live data side effects | REG-0043 |

Regression planning notes:

- Existing behavior at risk: ADV search ignores the Status filter; Mark Advance Paid never jumps to Paid; archive before delete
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
| `unit-validation` | required | Vitest 3 + jsdom (frontend); deno test (backend) | mixed (React + Deno TypeScript) | `tests/unit/masterFilters.test.js`, `tests/unit/tokens.test.js` (adminStatus), `tests/deno/templates_test.ts` (ryderSubmissionEmail, advancePaidEmail) | synthetic fixtures inside the test files | `npm test` and `npm run test:deno` logs (TS-01, TS-03) | ready | harness-only, imports portal read-only |
| `component-validation` | required | Vitest + @testing-library/react | React | render test of the slice screens (not authored in CR-001) | props fixtures; supabase client mock needed for pages | `npm test` log (TS-02) | blocked | screens import the Supabase client; mock not built; does not gate brownfield implemented status (owner qa-automation-engineer) |
| `api-contract-validation` | required | deno test (guard level) | Node (Deno TypeScript variant, deno test) | request-contract test of the slice edge functions | synthetic Request objects | `npm run test:deno` log (TS-04); live contract notes on DEV | blocked | handlers are inline in Deno.serve and not importable; live contract manual on DEV |
| `browser-e2e-validation` | required | playwright-core + local Chromium | browser | authenticated journey (manual UAT on DEV) | DEV clone + test recipients | `npm run test:e2e` log (TS-05); UAT notes | blocked | needs credentials and live email side effects; authenticated automation deferred (owner qa-architect) |
| `accessibility-validation` | required | axe-core via playwright-core | browser | axe on authenticated screen (not automatable this cycle) | n/a | `tests/e2e/artifacts/axe-report.json` (TS-06) | blocked | authenticated screens only; manual keyboard review on DEV |
| `visual-parity-validation` | required | playwright-core screenshots + human review | browser | screenshot vs SM-003, SM-004 | DEV clone | `tests/e2e/artifacts/` screenshots + TS-07 review notes | ready | close reference; UI contract sidecar from 02.08 |
| `security-static-analysis` | recommended | TBD (selection-pending) | selection-pending | SAST and secrets scanning | n/a | n/a until selected | selection-pending | owner qa-architect; resolution trigger: hosted CI adoption (ARCH-DEC-013) |
| `security-validation` | required | deno guard tests + npm audit + manual DEV RLS probes | security | role guards, ownership checks, RLS probe, dependency audit | DEV accounts (admin, customer) | guard test log; audit output; probe notes | ready | DEF-006 |
| `test-data-management` | required | harness fixtures + `scripts/clone-prod-to-dev.ps1` | PostgreSQL | fixtures are synthetic; no PROD data in git | synthetic invoices, cheques, emails; DEV clone | fixture paths; DEV clone date in UAT notes | ready | DEV recipients only (NFR-004) |
| `data-quality-validation` | not-applicable | not-applicable | not-applicable | none | n/a | n/a | not-applicable | no data transformation owned |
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
- Waivers or accepted risks: performance-validation waived (QA-DEC-013); DEF-006 accepted risk

## Security Assurance Planning

Identify security-sensitive surfaces and required security checks for this slice. These checks should be carried into the feature prompt and reconciled by `security-agent` into `stages/design/architecture-hld/security-assurance-summary.md`.

| Security Area | Applicability | Required Check | Tool Or Review | Evidence Expected | Notes |
|---|---|---|---|---|---|
| SAST | deferred | n/a | selection-pending | n/a | selection-pending |
| Secrets scanning | not applicable | n/a | review / npm audit | n/a | n/a |
| Dependency/SCA scanning | not applicable | covered under S00 | review / npm audit | n/a | n/a |
| Security code review support | required | authorization: admin-only functions, audit trail | review / npm audit | backbone section 14 | DEF-006 open — accepted risk (client decision 2026-12-14) |

Security planning notes:

- Security-sensitive surfaces: All three functions admin-only (requireRole or profile check); every action writes an audit row with the human actor.
- Sensitive data or secrets: invoice amounts and customer data; no secrets in slice code
- Dependency or package changes: none
- Auth/authz impact: consumes S01 guards
- Integration or external trust boundary impact: SMTP via outbox (S08)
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

- `set_status` lets an admin move to any status (manual override by design).
- DELTA-003: delete cascades into `ryder_submissions`, which has no repo migration.
- DEF-006 (critical, security) views v_invoices, v_cheques, v_audit_logs, v_kpi not security_invoker; anon can read (confirmed on PROD) — open — accepted risk (client decision 2026-12-14)
