# Low-Level Design

## Slice Context

- Slice ID: `S11`
- Slice name: `Past and deleted invoices` (key `S11-past-deleted-invoices`, feature F11, tranche P3)
- Governing plan: backbone section 5 (`docs/levisa-adlc-run-backbone.md`); `stages/develop/implementation-plan/implementation-plan.md` and `stages/develop/prompt-library/prompt-index.md` exist (an earlier note that they were not present was refreshed 2026-12-14)
- Source architecture: `stages/design/solution/solution.md`, `stages/design/solution/feature-end-to-end-architecture.md` section for F11, `stages/design/architecture-hld/qa-strategy.md`
- Status: `approved` (as-built reconciliation of HEAD `8f2818b`; brownfield, slice already implemented)

## Outcome

- User or business outcome: The admin can browse finished invoices (Paid, Void, Cancelled) separately from the live Master list, see whether each came from a portal upload or from the pre-portal Drive folder, and restore an invoice that a customer or admin deleted.
- Delivery surface: `full-stack`
- Requirements: REQ-031, REQ-016 (archive feed); NFRs: NFR-001, NFR-002, NFR-007
- Flows: FLOW-008 (steps 5-6), FLOW-008B, FLOW-003D

## As-Built Code Inventory

| File (repo-relative) | Responsibility |
|---|---|
| `src/pages/admin/PastInvoices.jsx` | Past Invoices: `PAST_STATUSES` = Paid, Void, Cancelled; tabs all / paid / void; Source filter "Before portal uploads" / "Portal uploads"; search; local paging; file links |
| `src/pages/admin/DeletedInvoices.jsx` | Deleted Invoices: archive list, search, restore confirmation modal |
| `supabase/functions/restore-invoice/index.ts` | Admin API `{ deleted_id }` → RPC `restore_deleted_invoice` → audit row + customer notification |
| `supabase/migrations/20261124000003_deleted_invoices.sql` | `deleted_invoices` (snapshot, `status_at_delete`, `restored_at`, `restored_by`), admin-only RLS, backfill from `audit_logs` |
| `supabase/migrations/20261124000005_restore_invoice.sql` | `restore_deleted_invoice(uuid, uuid)` security definer, executable by service_role only |
| `src/components/FileLink.jsx / src/lib/files.js` | `invoiceFileRef` signed URL with Drive fallback |

## Design Detail

- Route or entry point: admin page keys `past` ("Past Invoices") and `deleted` ("Deleted Invoices") in group Invoices.
- Route, resolver, guard, component, and state boundaries: `PastInvoices` owns `invoices` and a local `page` (reset when tab / source / search change); persisted `admin.past.tab` (all | paid | void, void includes Cancelled), `admin.past.source.v2`, `admin.past.search`. `DeletedInvoices` owns `rows`, persisted `admin.deleted.search`, and the restore confirmation modal state (`busy`, `error`).
- Backend endpoint or endpoints: `POST /functions/v1/restore-invoice` (admin JWT, `verify_jwt = true`, `requireRole` admin).
- Request params: none.
- Request body: `{ deleted_id }` (400 "deleted_id is required" when missing).
- Validation expectations: the RPC raises "Deleted invoice not found", "Invoice N was already restored on DATE", "Invoice N already exists", "Another invoice with number N exists now — delete or rename it first"; the function maps any RPC error to 409 with that message.
- Response DTO shape: `{ invoice }` (the restored `invoices` row) or `{ error }`.
- Response field semantics: the invoice comes back with its `status_at_delete` snapshot via `jsonb_populate_record`; `deleted_invoices.restored_at` / `restored_by` are stamped so a second restore is refused.
- Contract files or shared types to create or update: none.
- Collection, query, read source, write target, and field-selection choices: Past = `invoices select id, invoice_number, po_number, unit_number, advance_number, invoice_amount, invoice_date, status, paid_at, storage_path, pdf_path, drive_file_... in status (Paid, Void, Cancelled) order invoice_date desc`; Source = "Portal uploads" when `storage_path` is set, else "Before portal uploads". Deleted = `deleted_invoices select id, invoice_id, invoice_number, invoice_amount, status_at_delete, client_id, drive_file_url, storage_path, deleted_by_email, deleted_at, ... order deleted_at desc`. Writes: RPC (service role) inserts into `invoices` and stamps `deleted_invoices`; function inserts `audit_logs` (action insert, source restore-invoice) and a customer `notifications` row "Invoice N restored".
- Mapping from persistence shape to API DTO: the UI shows `adminStatus(status)` badges; Deleted list shows "Status When Deleted".
- Loading, empty, degraded, unauthorized, and error states: loading text, empty states for no rows / no match, restore error shown inside the modal (red box) and the modal stays open; only admins reach these pages.
- Security: `deleted_invoices` admin-only RLS; RPC executable by service_role only, so restore is possible only through the admin-guarded function.
- Observability: restore audit row with the admin as actor; customer notification; the original delete rows are written by S03 `delete-invoice` / S04 `admin-delete-invoices`.
- Timings: none (on demand).

## Dependencies

- Upstream artifacts: `docs/levisa-adlc-run-backbone.md`, `stages/plan/requirements/requirements.md`, `stages/design/flow/flow.md`, `stages/design/solution/solution.md`, `stages/design/solution/feature-end-to-end-architecture.md`, `stages/design/architecture-hld/qa-strategy.md`, `qa-harness/README.md`
- Shared platform prerequisites: S03 (customer delete-invoice archives first); S04 (admin-delete-invoices archives first); S00 / S01
- External systems: none
- Test data: DEV: invoices in Paid / Void / Cancelled; one archived invoice in `deleted_invoices` (FLOW-008 QA touchpoint).

## Authoritative Screen Mocks

| Mock ID | Mock Path | UI Contract Path | Authority | Parity Readiness | Required Parity Scope | Design-System Dependencies | Implementation Obligation | Notes |
|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | n/a | not-applicable | not-applicable | n/a | `src/tokens.js` and `src/components/ui.jsx` still apply | not-applicable | no screen mock mapped to F11 (backbone section 6) |

Screen mock notes:

- UI-bearing slice mock coverage: UI-bearing, but no mock is mapped to F11
- Missing or blocked mocks: none mapped
- Approved deviations: none recorded; mocks are close-reference reconstructions of the as-built UI, so the code is authoritative

## Mock-To-Flow Implementation Map

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Flow Step / User Intent | Owning Component / Files | Design-System Mapping | Parity Obligation | Prior Slice Parity To Preserve | Notes |
|---|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | route screen (no mock) | admin pages `past`, `deleted` | FLOW-008 (steps 5-6) | `src/pages/admin/PastInvoices.jsx`, `src/pages/admin/DeletedInvoices.jsx`, `src/components/FileLink.jsx / src/lib/files.js` | tokens C, ui.jsx primitives | not-applicable | S00 Shell | no mock mapped |

Mock-to-flow notes:

- Route screens: admin pages `past`, `deleted`
- Modal/dialog/state mocks: restore confirmation modal with inline error
- Inline/reference-only mocks: none
- Prior slice parity preservation obligations: S00 Shell (sidebar groups, badges, hamburger drawer under 760 px), S01 role routing
- Blocked placement decisions: none

## Delta Alignment

| Delta ID | Current-State Evidence | Target-State Obligation | Preservation Rule | Regression-Risk Link | Status |
|---|---|---|---|---|---|
| DELTA-S11-00 (baseline) | code at HEAD `8f2818b` (files above) | none — no target change approved for this slice in this run | Baseline as-built; no target change approved. Preserve archive-first semantics and the documented limitation that cascaded history (timeline, cheque_invoices, Ryder history, needs_attention) is not restored. | REG-S11-01, REG-S11-02 | not-applicable |

Delta notes:

- Current behavior to preserve: Baseline as-built; no target change approved. Preserve archive-first semantics and the documented limitation that cascaded history (timeline, cheque_invoices, Ryder history, needs_attention) is not restored.
- Approved behavior changes: none (CR-001 adds tests only, outside the portal)
- Defective current behavior: none known
- Non-goals: no portal code, config or database change (portal is live)
- Blocked or missing delta inputs: none — implementation plan and prompt index exist under `stages/develop/` (refreshed 2026-12-14)

## Acceptance And Verification Notes

- Acceptance signals: AC-031-1, AC-031-2
- Required tests: harness tests listed under Project Tool Capability Obligations; DEV UAT for authenticated or time-based behaviour
- Manual checks: AC-031-1, AC-031-2
- Evidence expected: harness command output (recorded in the run worklog), DEV UAT notes, screenshots for parity
- Quality and verification targets: no regression in the harness suites; lint count for slice files not above the baseline recorded in implementation evidence

## Acceptance Criteria And UAT Planning

| AC ID | User Outcome Or Business Rule | Acceptance Criterion | Validation Method | UAT Scenario | Signoff Required | Evidence Expected |
|---|---|---|---|---|---|---|
| AC-031-1 | REQ-031 | Past Invoices lists only Paid, Void and Cancelled invoices | design review of query + manual verification | n/a | no | DEV UAT notes / harness log |
| AC-031-2 | REQ-031 | Restoring a deleted invoice recreates it in Master; timeline, cheque links and Ryder history are not restored | UAT scenario on DEV | FLOW-008 (steps 5-6) on DEV | yes | DEV UAT notes / harness log |

Acceptance/UAT planning notes:

- Acceptance criteria: as listed (from `stages/plan/requirements/requirements.md`)
- UAT scenarios: FLOW-008 (steps 5-6) QA touchpoint in `stages/design/flow/flow.md`
- Stakeholder or signoff owner: client (Brian, Levisa Capital) for UAT; qa-architect for test evidence
- Deferred or blocked criteria and reason: authenticated UAT not executed in this activity (credentials, live side effects)
- Not-applicable rationale: none

## Test Case Planning

Catalog IDs (TC-0NN) are assigned by 05.02 Test planning; slice-local planning references are used here.

| Test Case ID | Category | Scenario Type | Description | Expected Automation | Required | Evidence Expected |
|---|---|---|---|---|---|---|
| S11-TCP-01 | functional | happy-path | Past Invoices lists only Paid, Void and Cancelled invoices | manual | yes | AC-031-1 evidence |
| S11-TCP-02 | functional | state-transition | Restoring a deleted invoice recreates it in Master; timeline, cheque links and Ryder history are not restored | manual | yes | AC-031-2 evidence |

Test case planning notes:

- Functional cases: one per acceptance criterion
- Integration cases: covered by DEV UAT (outside services)
- Performance cases: waived (QA strategy)
- Deferred or blocked cases and reason: manual DEV cases blocked in this activity (credentials)

## Regression Impact Planning

| Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Required Check | Evidence Expected | Notes |
|---|---|---|---|---|---|---|
| data path | Restore brings the invoice back in Master with its status at deletion; second restore refused | full-stack | targeted | manual DEV UAT | REG-S11-01 result | portal unchanged in this run |
| feature | Past Invoices excludes every non-terminal status | frontend | smoke | manual DEV check | REG-S11-02 result | portal unchanged in this run |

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
- Data setup needs: DEV: invoices in Paid / Void / Cancelled; one archived invoice in `deleted_invoices` (FLOW-008 QA touchpoint).
- Credential or secret needs: DEV admin login for UAT (never PROD); secrets never copied into artifacts
- Dependency mock/stub/real-service choices: pure modules tested with fixtures / mocked query builders; outside services only on DEV
- Blocked or unavailable items: authenticated browser automation; database test tool

## Project Tool Capability Obligations

| Capability | Applicability | Selected Tool | Selected Stack / Tool Family | Required Tests / Checks | Required Test Data | Evidence Expected | Status | Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| unit-validation | required | Vitest 5.1.2 + jsdom / deno test 2.9.7 | React (frontend) | npm test; npm run test:deno (in adlc/qa-harness) | synthetic fixtures in the test files | adlc/qa-harness/tests/unit/files.test.js | ready | coverage gap for handlers needing a database |
| component-validation | required | Vitest + @testing-library/react 16.3.3 | React (frontend) | npm test (in adlc/qa-harness) once a page render test exists | props fixtures + mocked Supabase client (not built) | page-level render test (not authored); shared ui.jsx / StatusPill tests credited to S00 only | blocked | blocker: page components need a mocked Supabase client (owner qa-automation-engineer) |
| api-contract-validation | required | deno test (guard level) | Deno TypeScript (backend) | npm run test:deno | env stubs | adlc/qa-harness/tests/deno/auth_test.ts | ready | live contract manual on DEV |
| browser-e2e-validation | blocked | playwright-core 1.62.1 (smoke covers login only) | browser | npm run test:e2e (login smoke); authenticated journey = manual UAT on DEV | DEV clone (manual) | adlc/qa-harness/tests/e2e/artifacts/ (login only) | blocked | blocker: authenticated admin journey needs DEV credentials and has live email side effects; manual UAT not executed in this run (owner client + qa-architect) |
| accessibility-validation | blocked | axe-core 4.14.1 via playwright-core | browser | npm run test:e2e (login only) | n/a | adlc/qa-harness/tests/e2e/artifacts/axe-report.json (login only) | blocked | blocker: axe smoke cannot reach authenticated admin screens without credentials |
| visual-parity-validation | not-applicable | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | no screen mock mapped to this feature (backbone section 6) |
| security-validation | required | code review + guard tests + npm audit | security | review of role guards; npm audit --omit=dev (orchestrator run) | n/a | backbone section 13/14 | ready | DEF-008 dependency finding (accepted risk) applies to the frontend bundle |
| security-static-analysis | blocked | not selected this cycle | security | n/a | n/a | n/a | blocked | tool not selected (QA strategy; owner qa-architect; trigger: hosted CI adoption) |
| data-quality-validation | not-applicable | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | slice has no extraction / validator logic |
| performance-validation | waived | not-applicable | performance | n/a | n/a | n/a | waived | waived by QA strategy: one customer, low volume |
| build/static gate | required | vite build + eslint | React (frontend) | root npm run build (orchestrator, backbone section 13); npx eslint on slice files (this run, read-only) | n/a | worklog of this run | ready | PastInvoices.jsx 3 errors (no-unused-vars 1, set-state-in-effect 2); DeletedInvoices.jsx 2 (no-unused-vars 1, set-state-in-effect 1) |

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

- Security-sensitive surfaces: `deleted_invoices` admin-only RLS; RPC executable by service_role only, so restore is possible only through the admin-guarded function.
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
| API or contract tests | required | npm run test:deno (auth_test.ts) | harness output | guard level only |
| Lint | required | npx eslint on slice files | per-file counts | baseline debt, not a blocker (QA-DEC-015) |
| Typecheck or compile | required | npm run build | build log | build evidence from backbone section 13 |
| Build | required | npm run build | build log | orchestrator run |
| Accessibility | blocked | axe on authenticated screens | axe report | credentials needed |
| Visual or mock parity | not applicable | manual comparison | screenshots | no mock mapped |
| Data setup or migration validation | not applicable | n/a | n/a | no migration in this run |
| Security or authorization check | required | code review of guards + RLS | review notes | no new finding |
| Project tool capability checks | required | capability rows above | implementation evidence | dispositions recorded |

Quality gate notes:

- Required gates: unit (where importable), lint baseline, build, security review
- Deferred gates and owner: integration / UAT on DEV — client + qa-architect
- Blocked gates and blocker: authenticated accessibility / visual parity / browser journeys — credentials and live side effects
- Gates intentionally not applicable: data migration (no change)

## Risks And TBDs

- The function header comment says it restores an invoice "the customer deleted"; as built it restores any archived invoice, including admin bulk deletes (S04). Documentation drift only.
- No screen mock is mapped to F11 (backbone section 6); visual parity is not-applicable.
