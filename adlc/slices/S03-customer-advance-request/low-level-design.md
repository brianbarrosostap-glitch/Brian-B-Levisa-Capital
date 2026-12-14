# Low-Level Design

Use this template for slice-local design under `slices/S03-customer-advance-request/low-level-design.md`.

## Slice Context

- Slice ID: `S03`
- Slice name: `Customer advance request`
- Governing plan: `stages/develop/implementation-plan/implementation-plan.md` (run `2026-12-14T14-58-00+05-30`); backlog `stages/develop/prompt-library/prompt-index.md`
- Source architecture: `stages/design/solution/feature-end-to-end-architecture.md` (section 6, feature F03); `stages/design/solution/solution.md`; `stages/design/architecture-hld/high-level-design.md`
- Status: `approved` (as-built design reconciled to code at HEAD `8f2818b`)
- Tranche: P2 (P2 Customer intake and advance)

## Outcome

- User or business outcome: Customer selects Uploaded/Eligible invoices and submits an advance request; RZR is emailed; customer sees only friendly statuses.
- Delivery surface: `full-stack`

## Design Detail

- Route or entry point: Customer page keys `invoices` (Invoices to Advance) and `advanced` (Advanced Invoices).
- Route, resolver, guard, component, and state boundaries: InvoicesToAdvance state: invoices, selected Set, submit and remove modals, clientId, upload modal. AdvancedInvoices state: invoices plus persisted filters `customer.advanced.search/status/period/pageSize`.
- Backend endpoint or endpoints: `POST /functions/v1/submit-advance-request`; `POST /functions/v1/delete-invoice`.
- Request params: none
- Request body: submit: `{ invoice_ids: [uuid] }`; delete: `{ invoice_id }`.
- Validation expectations: submit: 401 no user, 403 not customer, 400 empty ids, 404 no client, 422 when any invoice is not own or not Uploaded/Eligible. delete: 403/404 ownership, 409 status not deletable.
- Response DTO shape: submit `{ success, batch, email_queued }`; delete success JSON; errors `{ error }`.
- Response field semantics: email_queued false means the batch exists but the RZR email failed to queue; admin gets a notification instead. After the email is sent the S08 after-send hook moves invoices to Advance Confirmed and the batch to Approved.
- Contract files or shared types to create or update: CUSTOMER_STATUS_LABEL; APPROVED list in AdvancedInvoices; email kind payment_request. (none created in this run; portal is live)
- Collection, query, read source, write target, and field-selection choices: batches (request_number, client_id, status), invoices (status, batch_id, submitted_at), email_outbox, deleted_invoices, notifications, audit_logs.
- Mapping from persistence shape to API DTO: Customer columns only: invoice #, PO, amount, submitted, friendly status, file link, 97% advance after approval.
- Loading, empty, degraded, unauthorized, and error states: loading, empty, error banners in modals; 97% advance shows a dash until status is in APPROVED.
- Security: Ryder-free customer UI (REQ-011); ownership checked server-side; DEF-006 means `v_invoices` is readable with the anon key even though the customer pages query the `invoices` table under RLS.
- Observability: audit_logs rows with customer actor; admin notifications; console.error on queue failure.

As-built component and file inventory:

| File | Role in this slice |
|---|---|
| `src/pages/customer/InvoicesToAdvance.jsx` | lists own Uploaded/Eligible invoices, multi-select, submit modal (submit-advance-request), remove modal (delete-invoice), upload entry |
| `src/pages/customer/AdvancedInvoices.jsx` | own invoices with submitted_at, customerStatus badges, APPROVED list gates the 97% advance, persisted search/status/period/pageSize, mobile cards |
| `supabase/functions/submit-advance-request/index.ts` | customer only; ownership + Uploaded/Eligible check (422); REQ-YYYY-NNN; batch Pending; invoices Payment Requested; audit; admin notification; queues payment_request email (dedupe payment_request:BATCH) and kicks the outbox |
| `supabase/functions/delete-invoice/index.ts` | customer only; own invoice; Uploaded/Eligible only (409); snapshot to deleted_invoices then delete; undo archive on failure; admin notification |
| `supabase/functions/_shared/templates.ts` | paymentRequestEmail, paymentRequestSubject |
| `src/tokens.js` | CUSTOMER_STATUS_LABEL and customerStatus() (shared with S00) |

## Dependencies

- Upstream artifacts: REQ-008, REQ-009, REQ-011, REQ-012, FLOW-003, FLOW-004, SM-009, SM-010
- Shared platform prerequisites: S00, S01, S02, S08 (outbox, emailHooks)
- External systems: SMTP via outbox (S08)
- Test data: DEV customer account and test RZR recipient

## Authoritative Screen Mocks

Use this section for UI-bearing slices. Copy the slice-to-mock mapping from `stages/develop/implementation-plan/implementation-plan.md` and `stages/develop/prompt-library/prompt-index.md`; do not rediscover or reinterpret it from broad upstream sources unless a blocker or conflict is recorded.

| Mock ID | Mock Path | UI Contract Path | Authority | Parity Readiness | Required Parity Scope | Design-System Dependencies | Implementation Obligation | Notes |
|---|---|---|---|---|---|---|---|---|
| `SM-009` | `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.html` | `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.ui-contract.md` | close reference | generated | labels, fields, actions, key states, shell treatment | tokens `src/tokens.js`, `ui.jsx` primitives, Shell regions | reference (as-built code is the baseline) | UI contract sidecar produced by 02.08 at this path |
| `SM-010` | `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.html` | `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.ui-contract.md` | close reference | generated | labels, fields, actions, key states, shell treatment | tokens `src/tokens.js`, `ui.jsx` primitives, Shell regions | reference (as-built code is the baseline) | UI contract sidecar produced by 02.08 at this path |

Screen mock notes:

- UI-bearing slice mock coverage: SM-009, SM-010 (close reference reconstructions of the as-built UI)
- Missing or blocked mocks: none — the UI contract sidecars exist under `stages/design/ui-design/screen-mocks/` (produced by 02.08; earlier statement that they were still being produced refreshed 2026-12-14); authenticated screenshot review is still outstanding; ui-contract-approval is a prerequisite for any future UI change
- Approved deviations: none (mocks were reconstructed from this code)

## Mock-To-Flow Implementation Map

Use this section for UI-bearing slices before prompt authoring and implementation. The feature implementer owns this reasoning. Do not require the planner or prompt librarian to prescribe route/state placement, but do not implement until every mapped mock has a placement decision.

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Flow Step / User Intent | Owning Component / Files | Design-System Mapping | Parity Obligation | Prior Slice Parity To Preserve | Notes |
|---|---|---|---|---|---|---|---|---|---|
| `SM-009` | `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.ui-contract.md` | route screen + modal/dialog | customer page key `invoices`; submit and remove are modals | FLOW-003 select and submit | `InvoicesToAdvance.jsx` | Card, Btn, Modal, Badge, tokens | close reference | S02 upload entry | as-built placement; no deviation recorded |
| `SM-010` | `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.ui-contract.md` | route screen | customer page key `advanced` | FLOW-003 / FLOW-004 track status | `AdvancedInvoices.jsx` | Card, SearchBar, FilterChip, Badge, Pager, tokens | close reference | S00 shell | as-built placement; no deviation recorded |

Mock-to-flow notes:

- Route screens: SM-009, SM-010
- Modal/dialog/state mocks: SM-009
- Inline/reference-only mocks: none
- Prior slice parity preservation obligations: S02 upload entry; S00 shell
- Blocked placement decisions: none

## Delta Alignment

Use this section for brownfield, modernization, support, or maintenance slices. Cite applicable target-state delta IDs, current-state evidence, preservation rules, and regression-risk entries.

| Delta ID | Current-State Evidence | Target-State Obligation | Preservation Rule | Regression-Risk Link | Status |
|---|---|---|---|---|---|
| `DELTA-001` | no tests | label + template tests in harness | portal unchanged | TS-01, TS-03 | in-scope |
| `DELTA-002` | `agree-advance` listed in config.toml, function folder removed | remove stale block | no change in this run | GAP-FLOW-02 | deferred |

Delta notes:

- Current behavior to preserve: no admin approval step (email sent = Advance Confirmed); customer never sees internal statuses or Ryder data
- Approved behavior changes: none in this run (portal is live)
- Defective current behavior: DEF-001 (Ready for Payment leaks as a raw status to the customer), DEF-003 (empty quoted reply can auto-approve, FLOW-004 via S08), DEF-006 (v_invoices exposed to anon)
- Non-goals: fixing DEF items (client accepted the risk on 2026-12-14; REM items waived); renaming the status enum
- Blocked or missing delta inputs: none

## Acceptance And Verification Notes

- Acceptance signals: AC-008-1, AC-008-2, AC-008-3, AC-009-1, AC-009-2, AC-011-2, AC-011-3, AC-012-1, AC-012-2
- Required tests: harness files listed under Project Tool Capability Obligations
- Manual checks: authenticated UAT on DEV with test recipients; visual review against mapped mocks
- Evidence expected: `slices/S03-customer-advance-request/implementation-evidence.md` plus harness logs
- Quality and verification targets: every capability row evidenced or dispositioned; no portal file changed

## Acceptance Criteria And UAT Planning

Identify acceptance criteria and UAT scenarios expected for this slice. These planned acceptance/UAT items should be carried into the feature prompt and reconciled into `stages/test/acceptance-uat-matrix.md`.

| AC ID | User Outcome Or Business Rule | Acceptance Criterion | Validation Method | UAT Scenario | Signoff Required | Evidence Expected |
|---|---|---|---|---|---|---|
| `AC-008-1` | selectable invoices | Only Uploaded/Eligible can be selected | manual verification | n/a | no | code: query filter + 422 guard |
| `AC-008-2` | batch number | One REQ-YYYY-NNN batch per submit | UAT scenario | DEV UAT with test recipients | yes | manual UAT on DEV |
| `AC-008-3` | status change | Payment Requested shown as Submitted | automated test | n/a | no | `tests/unit/tokens.test.js` customerStatus |
| `AC-009-1` | email queued | Payment-request email with invoice, PO, amount, 97% table | automated test | n/a | no | `tests/deno/templates_test.ts` paymentRequestEmail |
| `AC-009-2` | no admin approval | Sent email moves invoices to Advance Confirmed, batch Approved | UAT scenario | DEV UAT with test recipients | yes | manual UAT on DEV (S08 hook) |
| `AC-011-2` | friendly labels | Every customer status uses CUSTOMER_STATUS_LABEL | automated test | n/a | no | `tests/unit/tokens.test.js` DEF-001 expected fail |
| `AC-011-3` | advance visibility | 97% shows a dash before approval | manual verification | n/a | no | code: APPROVED list |
| `AC-012-1` | remove allowed | Remove only for Uploaded/Eligible | manual verification | n/a | no | code: DELETABLE_STATUSES + 409 |
| `AC-012-2` | archive first | Removed invoice snapshotted to deleted_invoices | UAT scenario | DEV UAT with test recipients | yes | manual UAT on DEV |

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
| `TS-01` | functional | validation | unit-validation via `tests/unit/tokens.test.js`, `tests/deno/templates_test.ts` | unit | yes | `tests/unit/tokens.test.js`, `tests/deno/templates_test.ts` |
| `TS-06` | functional | validation | test-data-management via `tests/deno/templates_test.ts` | unit | yes | `tests/deno/templates_test.ts` |
| `TS-05 (manual UAT)` | integration | frontend-backend | authenticated journey for FLOW-003, FLOW-004 | manual | deferred | UAT notes on DEV |

Test case planning notes:

- Functional cases: harness tests listed above (IDs are the owning test slice; TC-0NN numbering is assigned in 05.02)
- Integration cases: authenticated journey on DEV (manual)
- Performance cases: none (performance-validation waived, QA-DEC-013)
- Deferred or blocked cases and reason: page-level render tests and DB-bound logic need portal changes or a client mock

## Regression Impact Planning

Identify existing behavior that could be affected by this slice. These planned regression checks should be carried into the feature prompt and reconciled into `stages/test/regression-test-suite.md`.

| Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Required Check | Evidence Expected | Notes |
|---|---|---|---|---|---|---|
| contract | Customer status wording | frontend | targeted | `tests/unit/tokens.test.js` | DEF-001 open — accepted risk (client decision 2026-12-14) | REG-0031 |
| contract | Payment-request subject round-trips for RZR reply matching | backend | targeted | `tests/deno/templates_test.ts` | backbone section 13 | REG-0032 |
| flow | Submit to Advance Confirmed via email send | full-stack | release-regression | manual UAT on DEV | needs live SMTP to test recipient | REG-0033 |

Regression planning notes:

- Existing behavior at risk: no admin approval step (email sent = Advance Confirmed); customer never sees internal statuses or Ryder data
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
| `unit-validation` | required | Vitest 3 + jsdom (frontend); deno test (backend) | mixed (React + Deno TypeScript) | `tests/unit/tokens.test.js` (customerStatus), `tests/deno/templates_test.ts` (paymentRequestEmail, paymentRequestSubject) | synthetic fixtures inside the test files | `npm test` and `npm run test:deno` logs (TS-01, TS-03) | ready | harness-only, imports portal read-only |
| `component-validation` | required | Vitest + @testing-library/react | React | render test of the slice screens (not authored in CR-001) | props fixtures; supabase client mock needed for pages | `npm test` log (TS-02) | blocked | screens import the Supabase client; mock not built; does not gate brownfield implemented status (owner qa-automation-engineer) |
| `api-contract-validation` | required | deno test (guard level) | Node (Deno TypeScript variant, deno test) | request-contract test of the slice edge functions | synthetic Request objects | `npm run test:deno` log (TS-04); live contract notes on DEV | blocked | handlers are inline in Deno.serve and not importable; live contract manual on DEV |
| `browser-e2e-validation` | required | playwright-core + local Chromium | browser | authenticated journey (manual UAT on DEV) | DEV clone + test recipients | `npm run test:e2e` log (TS-05); UAT notes | blocked | needs credentials and live email side effects; authenticated automation deferred (owner qa-architect) |
| `accessibility-validation` | required | axe-core via playwright-core | browser | axe on authenticated screen (not automatable this cycle) | n/a | `tests/e2e/artifacts/axe-report.json` (TS-06) | blocked | authenticated screens only; manual keyboard review on DEV |
| `visual-parity-validation` | required | playwright-core screenshots + human review | browser | screenshot vs SM-009, SM-010 | DEV clone | `tests/e2e/artifacts/` screenshots + TS-07 review notes | ready | close reference; UI contract sidecar from 02.08 |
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
- Waivers or accepted risks: performance-validation waived (QA-DEC-013); DEF-001, DEF-003, DEF-006 accepted risk

## Security Assurance Planning

Identify security-sensitive surfaces and required security checks for this slice. These checks should be carried into the feature prompt and reconciled by `security-agent` into `stages/design/architecture-hld/security-assurance-summary.md`.

| Security Area | Applicability | Required Check | Tool Or Review | Evidence Expected | Notes |
|---|---|---|---|---|---|
| SAST | deferred | n/a | selection-pending | n/a | selection-pending |
| Secrets scanning | not applicable | n/a | review / npm audit | n/a | n/a |
| Dependency/SCA scanning | not applicable | covered under S00 | review / npm audit | n/a | n/a |
| Security code review support | required | authorization: customer ownership + status guards | review / npm audit | backbone section 14 | DEF-006 open — accepted risk (client decision 2026-12-14) |

Security planning notes:

- Security-sensitive surfaces: Ryder-free customer UI (REQ-011); ownership checked server-side; DEF-006 means `v_invoices` is readable with the anon key even though the customer pages query the `invoices` table under RLS.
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

- Source conflict: charter says customer remove is UI-only in localStorage `customer.hiddenInvoices`; as-built code has no such key and calls `delete-invoice` (archive-first DB delete). REQ-012 wording vs AC-012-1/2 to be reconciled by business-analyst.
- GAP-FLOW-01: guide says delete only at Uploaded; code allows Uploaded and Eligible.
- GAP-FLOW-02 / DELTA-002: no `agree-advance` function or Agree button; agreement only by RZR email reply (S08).
- REQ number = count of batches this year + 1; a deleted batch could reuse a number (observation, not a registered defect).
- DEF-001 (low) `src/tokens.js` CUSTOMER_STATUS_LABEL has no Ready for Payment label — open — accepted risk (client decision 2026-12-14)
- DEF-003 (medium) `_shared/mailParse.ts` quote at index 0 not stripped; empty reply can auto-approve (owned by S08, impacts FLOW-004 of this slice) — open — accepted risk (client decision 2026-12-14)
- DEF-006 (critical, security) views v_invoices, v_cheques, v_audit_logs, v_kpi not security_invoker; anon can read (confirmed on PROD) — open — accepted risk (client decision 2026-12-14)
