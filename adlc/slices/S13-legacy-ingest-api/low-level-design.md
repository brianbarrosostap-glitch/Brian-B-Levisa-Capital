# Low-Level Design

## Slice Context

- Slice ID: `S13`
- Slice name: `Legacy ingest API` (key `S13-legacy-ingest-api`, feature F13, tranche P5)
- Governing plan: backbone section 5 (`docs/levisa-adlc-run-backbone.md`); `stages/develop/implementation-plan/implementation-plan.md` and `stages/develop/prompt-library/prompt-index.md` exist (an earlier note that they were not present was refreshed 2026-12-14)
- Source architecture: `stages/design/solution/solution.md`, `stages/design/solution/feature-end-to-end-architecture.md` section for F13, `stages/design/architecture-hld/qa-strategy.md`
- Status: `approved` (as-built reconciliation of HEAD `8f2818b`; brownfield, slice already implemented)

## Outcome

- User or business outcome: Until the n8n cutover completes, the legacy n8n workflows can still record invoices, cheques and confirmations through service-role machine endpoints with the same persisted outcome as the portal path; admin legacy helpers (match-confirmation, approve-batch) and the one-time Drive → Storage import stay available.
- Delivery surface: `backend`
- Requirements: REQ-033; NFRs: NFR-008, NFR-007, NFR-001
- Flows: FLOW-011, FLOW-011A

## As-Built Code Inventory

| File (repo-relative) | Responsibility |
|---|---|
| `supabase/functions/ingest-invoice/index.ts` | Service-role upsert of an invoice by `invoice_number` with Drive handle, PO, client resolution; needs_attention / audit rows |
| `supabase/functions/ingest-check/index.ts` | Service-role cheque insert, match by invoice number, `cheque_invoices`, non-terminal matched invoices → Paid, unmatched / unreadable → cheque-only needs_attention |
| `supabase/functions/ingest-confirmation/index.ts` | Service-role customer / Ryder confirmation by invoice number |
| `supabase/functions/match-confirmation/index.ts` | Admin: link conf # or cheque # to an invoice from a needs_attention row, advance status, resolve the row |
| `supabase/functions/approve-batch/index.ts` | Admin: approve / exclude invoices of a batch (keeps Advance Confirmed), customer notification; still called by Master.jsx legacy batch modal |
| `supabase/functions/import-drive-files/index.ts` | Internal or admin: one-time Drive → Storage copy in batches, returns `{ imported, failed, remaining }` |
| `supabase/functions/*/deno.json + deno.lock` | Per-function import map (`@supabase/supabase-js` → `npm:@supabase/supabase-js@2`) so each bundles on deploy |
| `supabase/config.toml` | `verify_jwt = false` for ingest-invoice, ingest-check, ingest-confirmation, import-drive-files; `true` for match-confirmation, approve-batch |

## Design Detail

- Route or entry point: none (machine API). Callers: n8n (service-role bearer) for `ingest-*`; admin portal for `match-confirmation` and `approve-batch` (Master.jsx); cutover operator / admin for `import-drive-files`.
- Route, resolver, guard, component, and state boundaries: each `ingest-*` function defines its own CORS headers, `createClient` with the service-role key, and an inline `isServiceRole(token)`: accepts the exact injected `SUPABASE_SERVICE_ROLE_KEY`, else base64url-decodes the JWT payload and accepts `role = service_role` WITHOUT verifying the signature (DEF-007); otherwise 403 "Forbidden — service role required". `match-confirmation` / `approve-batch` verify the user JWT and require `profiles.role = admin` (401 / 403). `import-drive-files` uses `isInternalCall` or `requireRole` admin from `_shared/auth.ts`.
- Backend endpoint or endpoints: `POST ingest-invoice`, `POST ingest-check`, `POST ingest-confirmation`, `POST match-confirmation`, `POST approve-batch`, `POST import-drive-files`.
- Request params: none.
- Request body: ingest-invoice `{ invoice_number, client_name? or client_id?, unit_number?, invoice_date?, due_date?, invoice_amount, advance_rate?, drive_file_id, drive_file_url, po_number? }` (body frozen); ingest-check `{ check_number?, amount, invoice_number? (primary), invoice_numbers[]?, ryder_conf_number?, drive_file_id, drive_file_url, ... }`; ingest-confirmation `{ kind: customer | ryder, invoice_number, conf_number?, conf_email?, confirmed_at? }`; match-confirmation `{ attention_id, invoice_id, conf_number }` or `{ attention_id, invoice_id, check_number }`; approve-batch `{ batch_id, approved_ids, excluded_ids }`; import-drive-files `{ kind?: invoices | cheques, limit? }`.
- Validation expectations: required fields per body (400 otherwise); unknown invoice number → 404 in ingest-confirmation; terminal statuses (Paid, Void, Cancelled) are never reopened by ingest-check or ingest-confirmation.
- Response DTO shape: JSON result per function (created / updated row ids, matched invoices, or `{ imported, failed, remaining }`); errors `{ error }` with 400 / 401 / 403 / 404 / 500.
- Response field semantics: ingest-confirmation `kind = ryder` sets `ryder_confirmed_at`, `ryder_conf_number` and, for any non-terminal status, `status = Acknowledged`, `ryder_submitted_at = confirmation time` only when it is empty (DEF-009 fix in the working tree, REM-009 `fixed-pending-retest`, not deployed; the deployed build still overwrites it) and `due_date = +60 days` (see GAP-S13-01); `kind = customer` stamps `customer_confirmed_at` / `customer_conf_email` only.
- Contract files or shared types to create or update: none — ingest bodies are frozen until cutover (SOL-OPEN-002).
- Collection, query, read source, write target, and field-selection choices: ingest-invoice upserts `invoices` on `invoice_number` (never writes generated `advance_amount` / `factoring_fee`); ingest-check inserts `cheques`, `cheque_invoices`, updates matched `invoices` (Paid, `paid_at`, `ryder_paid_at`, `due_date` null) or inserts `needs_attention` (`check_unmatched` / `check_unreadable` anchored to `cheque_id`); all write `audit_logs` with `source` = function name.
- Mapping from persistence shape to API DTO: rows returned as stored.
- Loading, empty, degraded, unauthorized, and error states: 403 "service role required" for anon / user tokens or a stale deployed key (redeploy fixes it); 401 / 403 for non-admin on admin helpers; 500 logged.
- Security: service-role key never in the frontend (NFR-008); DEF-007 (high) — a forged unsigned JWT with `role = service_role` passes the fallback branch because the signature is not verified. Open — accepted risk (client decision 2026-12-14); REM-007 waived, fix design kept (accept only the exact injected key or verify the signature).
- Observability: `audit_logs` rows per call (actor null, `source` = function); `needs_attention` alerts for unmatched cheques visible in Alerts (S09).
- Timings: none; called on demand by n8n; import runs in batches until `remaining = 0`.

## Dependencies

- Upstream artifacts: `docs/levisa-adlc-run-backbone.md`, `stages/plan/requirements/requirements.md`, `stages/design/flow/flow.md`, `stages/design/solution/solution.md`, `stages/design/solution/feature-end-to-end-architecture.md`, `stages/design/architecture-hld/qa-strategy.md`, `qa-harness/README.md`
- Shared platform prerequisites: S00 (schema, audit triggers); S02 / S06 domain behaviour parity; n8n workflows until cutover; docs/GO_LIVE.md steps 7-8
- External systems: n8n (caller), Google Drive via Composio (import-drive-files), PDF converter (import of spreadsheets).
- Test data: DEV only: synthetic ingest bodies with the service-role key held by the operator; never PROD.

## Authoritative Screen Mocks

| Mock ID | Mock Path | UI Contract Path | Authority | Parity Readiness | Required Parity Scope | Design-System Dependencies | Implementation Obligation | Notes |
|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | n/a | not-applicable | not-applicable | n/a | `src/tokens.js` and `src/components/ui.jsx` still apply | not-applicable | no UI surface |

Screen mock notes:

- UI-bearing slice mock coverage: not UI-bearing
- Missing or blocked mocks: none mapped
- Approved deviations: none recorded; mocks are close-reference reconstructions of the as-built UI, so the code is authoritative

## Mock-To-Flow Implementation Map

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Flow Step / User Intent | Owning Component / Files | Design-System Mapping | Parity Obligation | Prior Slice Parity To Preserve | Notes |
|---|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | reference-only | n/a | FLOW-011 | none | tokens C, ui.jsx primitives | not-applicable | S00 Shell | no mock mapped |

Mock-to-flow notes:

- Route screens: n/a
- Modal/dialog/state mocks: none
- Inline/reference-only mocks: none
- Prior slice parity preservation obligations: S00 Shell (sidebar groups, badges, hamburger drawer under 760 px), S01 role routing
- Blocked placement decisions: none

## Delta Alignment

| Delta ID | Current-State Evidence | Target-State Obligation | Preservation Rule | Regression-Risk Link | Status |
|---|---|---|---|---|---|
| DELTA-S13-00 (baseline) | code at HEAD `8f2818b` (files above) | none — no target change approved for this slice in this run | Baseline as-built; legacy surface frozen and scheduled for retirement after cutover (SOL-OPEN-002, TBD-08). No target change approved. | REG-S13-01, REG-S13-02 | not-applicable |

Delta notes:

- Current behavior to preserve: Baseline as-built; legacy surface frozen and scheduled for retirement after cutover (SOL-OPEN-002, TBD-08). No target change approved.
- Approved behavior changes: none (CR-001 adds tests only, outside the portal)
- Defective current behavior: DEF-007 (high, security); GAP-S13-01 (as-built vs AC-033-2); DEF-009 (medium, was GAP-S13-02; fixed-pending-retest via REM-009 / CR-004, not deployed)
- Non-goals: no portal code, config or database change (portal is live)
- Blocked or missing delta inputs: none — implementation plan and prompt index exist under `stages/develop/` (refreshed 2026-12-14)

## Acceptance And Verification Notes

- Acceptance signals: AC-033-1, AC-033-2, AC-033-3
- Required tests: harness tests listed under Project Tool Capability Obligations; DEV UAT for authenticated or time-based behaviour
- Manual checks: AC-033-1, AC-033-2, AC-033-3
- Evidence expected: harness command output (recorded in the run worklog), DEV UAT notes, screenshots for parity
- Quality and verification targets: no regression in the harness suites; lint count for slice files not above the baseline recorded in implementation evidence

## Acceptance Criteria And UAT Planning

| AC ID | User Outcome Or Business Rule | Acceptance Criterion | Validation Method | UAT Scenario | Signoff Required | Evidence Expected |
|---|---|---|---|---|---|---|
| AC-033-1 | REQ-033 | An ingest-* call with the anon key or a user JWT returns 403; the service_role key or a service_role JWT succeeds | code review (guard not importable); live probe manual on DEV | n/a | no | DEV UAT notes / harness log |
| AC-033-2 | REQ-033 | ingest-confirmation kind ryder stamps ryder_confirmed_at and conf number and advances Submitted to Ryder to Acknowledged, matching by invoice number only | code review + manual on DEV | n/a | no | DEV UAT notes / harness log |
| AC-033-3 | REQ-033 | import-drive-files reports a remaining count that reaches 0 when all files are copied | manual on DEV / PROD cutover step 7 | n/a | no | DEV UAT notes / harness log |

Acceptance/UAT planning notes:

- Acceptance criteria: as listed (from `stages/plan/requirements/requirements.md`)
- UAT scenarios: FLOW-011 QA touchpoint in `stages/design/flow/flow.md`
- Stakeholder or signoff owner: client (Brian, Levisa Capital) for UAT; qa-architect for test evidence
- Deferred or blocked criteria and reason: authenticated UAT not executed in this activity (credentials, live side effects)
- Not-applicable rationale: none

## Test Case Planning

Catalog IDs (TC-0NN) are assigned by 05.02 Test planning; slice-local planning references are used here.

| Test Case ID | Category | Scenario Type | Description | Expected Automation | Required | Evidence Expected |
|---|---|---|---|---|---|---|
| S13-TCP-01 | functional | state-transition | An ingest-* call with the anon key or a user JWT returns 403; the service_role key or a service_role JWT succeeds | manual | yes | AC-033-1 evidence |
| S13-TCP-02 | functional | state-transition | ingest-confirmation kind ryder stamps ryder_confirmed_at and conf number and advances Submitted to Ryder to Acknowledged, matching by invoice number only | manual | yes | AC-033-2 evidence |
| S13-TCP-03 | functional | state-transition | import-drive-files reports a remaining count that reaches 0 when all files are copied | manual | yes | AC-033-3 evidence |

Test case planning notes:

- Functional cases: one per acceptance criterion
- Integration cases: covered by DEV UAT (outside services)
- Performance cases: waived (QA strategy)
- Deferred or blocked cases and reason: manual DEV cases blocked in this activity (credentials)

## Regression Impact Planning

| Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Required Check | Evidence Expected | Notes |
|---|---|---|---|---|---|---|
| API | Anon key → 403 "service role required"; service-role key → success | backend | targeted | manual DEV probe (operator) | REG-S13-01 result | portal unchanged in this run |
| contract | Ingest bodies unchanged so n8n keeps working until cutover | integration | release-regression | n8n run on PROD until cutover | REG-S13-02 result | portal unchanged in this run |

Regression planning notes:

- Existing behavior at risk: none changed in this run (portal byte-identical to HEAD `8f2818b`)
- Regression checks required: harness suites on every future change touching this slice
- Regression checks deferred or blocked: manual DEV checks
- Not-applicable rationale: n/a

## Test Environment And Tooling Needs

| Test Category | Required Tool | Selected Stack / Tool Family | Command | Execution Environment | Runtime Or Service | Data Setup | Credentials Or Secrets | Dependency Strategy | Readiness Risk |
|---|---|---|---|---|---|---|---|---|---|
| unit | deno test | Deno TypeScript (backend) | npm test / npm run test:deno | local | backend | fixture | not-required | mock | guard not importable |
| functional | manual UAT | browser | n/a | shared-env (DEV) | app + backend + database | existing (DEV clone) | required | real-service (DEV) | credentials, live email side effects |
| integration | manual UAT | mixed | n/a | shared-env (DEV) | external-service | existing | required | sandbox (DEV recipients) | external services |
| static-analysis | eslint / vite build | not-applicable | npx eslint FILES; npm run build | local | app | n/a | not-required | local | lint baseline debt |
| accessibility | axe-core | browser | npm run test:e2e | local | browser | n/a | not-required | local | login only |
| visual-parity | screenshot + review | browser | manual | manual | browser | n/a | required | n/a | not-applicable |
| security | code review; npm audit | security | npm audit --omit=dev | local | n/a | n/a | not-required | n/a | SAST tool not selected |

Environment and tooling notes:

- Local-only needs: Node 22+, Deno 2.x, harness `npm install` in `adlc/qa-harness`
- CI needs: none (no CI this cycle)
- Shared or sandbox environment needs: DEV project `zwvjkhtehkpdjjrfyhhv` with test recipients
- Data setup needs: DEV only: synthetic ingest bodies with the service-role key held by the operator; never PROD.
- Credential or secret needs: DEV admin login for UAT (never PROD); secrets never copied into artifacts
- Dependency mock/stub/real-service choices: pure modules tested with fixtures / mocked query builders; outside services only on DEV
- Blocked or unavailable items: authenticated browser automation; database test tool

## Project Tool Capability Obligations

| Capability | Applicability | Selected Tool | Selected Stack / Tool Family | Required Tests / Checks | Required Test Data | Evidence Expected | Status | Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| unit-validation | blocked | deno test (not applicable to the guard without a code change) | Deno TypeScript (backend) | npm test; npm run test:deno (in adlc/qa-harness) | synthetic fixtures in the test files | adlc/qa-harness/tests/deno/auth_test.ts | blocked | blocker: guard not importable without a portal change |
| component-validation | not-applicable | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | no UI |
| api-contract-validation | blocked | deno test (guard level) | Deno TypeScript (backend) | npm run test:deno | env stubs | adlc/qa-harness/tests/deno/auth_test.ts | blocked | DEF-007 (accepted risk); guard not importable |
| browser-e2e-validation | not-applicable | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | machine API, no browser surface |
| accessibility-validation | not-applicable | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | no UI |
| visual-parity-validation | not-applicable | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | no screen mock mapped to this feature (backbone section 6) |
| security-validation | required | code review + guard tests + npm audit | security | review of role guards; npm audit --omit=dev (orchestrator run) | n/a | backbone section 13/14 | ready | none beyond the finding |
| security-static-analysis | blocked | not selected this cycle | security | n/a | n/a | n/a | blocked | tool not selected (QA strategy; owner qa-architect; trigger: hosted CI adoption) |
| data-quality-validation | not-applicable | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | slice has no extraction / validator logic |
| performance-validation | waived | not-applicable | performance | n/a | n/a | n/a | waived | waived by QA strategy: one customer, low volume |
| build/static gate | not-applicable | vite build + eslint | Deno TypeScript (backend) | root npm run build (orchestrator, backbone section 13); npx eslint on slice files (this run, read-only) | n/a | worklog of this run | not-applicable | not-applicable (Deno functions are outside the portal ESLint scope) |

Project tool capability notes:

- Validation Capability Independence Rule: each capability must have capability-specific evidence or an explicit `not-applicable`, `waived`, `blocked`, or `pending` disposition. Evidence from one capability must not be used to satisfy another capability.
- `unit-validation` and `component-validation` must remain separate rows when applicable. Browser E2E, API, visual parity, or manual evidence must not close either obligation.
- Preserve explicit rows for every QA Strategy capability selected, required, selection-pending, deferred, or marked not-applicable by the plan. Do not omit a capability row because it appears irrelevant.
- Preserve the selected stack/tool-family for every capability row. Capability evidence must use the selected family or record an approved substitution, blocker, waiver, or not-applicable disposition.
- This slice cannot be marked `verified` unless every required capability row has capability-specific evidence or an explicit `waived`, `blocked`, `pending`, or `not-applicable` disposition with rationale, owner, and downstream impact.
- Required executable tests to create or update: none in this activity (CR-001 harness already holds the slice-relevant tests; no new test files written by 03.03)
- Slice-local fixtures, seeds, or data helpers: none
- Cross-slice or central test data needs: DEV clone (`scripts/clone-prod-to-dev.ps1`)
- Capability blockers: authenticated browser / accessibility / visual checks; guard not importable for unit / api-contract tests
- Waivers or accepted risks: performance waived; DEF-007 accepted risk (client decision 2026-12-14)

## Security Assurance Planning

| Security Area | Applicability | Required Check | Tool Or Review | Evidence Expected | Notes |
|---|---|---|---|---|---|
| SAST | deferred | supabase/functions of this slice | tool not selected this cycle | n/a | owner qa-architect; trigger: hosted CI adoption |
| Secrets scanning | deferred | slice files | manual review only | no secret literals in slice code observed | gitleaks not selected |
| Dependency/SCA scanning | required | root package.json | npm audit --omit=dev | DEF-008 (accepted risk) | applies to the shared frontend bundle |
| Security code review | required | auth | code review of guards and RLS | DEF-007 | see Design Detail Security bullet |

Security planning notes:

- Security-sensitive surfaces: service-role key never in the frontend (NFR-008); DEF-007 (high) — a forged unsigned JWT with `role = service_role` passes the fallback branch because the signature is not verified. Open — accepted risk (client decision 2026-12-14); REM-007 waived, fix design kept (accept only the exact injected key or verify the signature).
- Sensitive data or secrets: function secrets and Vault only; email addresses live in `app_settings` (not copied into artifacts)
- Dependency or package changes: none
- Auth/authz impact: none in this run (no code change)
- Integration or external trust boundary impact: n8n (caller), Google Drive via Composio (import-drive-files), PDF converter (import of spreadsheets).
- Deferred or blocked security checks: SAST, secrets scanning tools

## Quality Gate Checklist

| Gate | Applicability | Expected Command Or Check | Evidence Required | Notes |
|---|---|---|---|---|
| Unit tests | blocked | npm test; npm run test:deno | harness output | guard not importable without a portal change |
| Integration tests | deferred | DEV UAT | UAT notes | owner client + qa-architect |
| API or contract tests | blocked | npm run test:deno (auth_test.ts) | harness output | guard level only |
| Lint | required | npx eslint on slice files | per-file counts | baseline debt, not a blocker (QA-DEC-015) |
| Typecheck or compile | deferred | deno check (not run: could touch per-function lock files) | build log | build evidence from backbone section 13 |
| Build | not applicable | npm run build | build log | orchestrator run |
| Accessibility | not applicable | axe on authenticated screens | axe report | credentials needed |
| Visual or mock parity | not applicable | manual comparison | screenshots | no mock mapped |
| Data setup or migration validation | not applicable | n/a | n/a | no migration in this run |
| Security or authorization check | required | code review of guards + RLS | review notes | DEF-007 |
| Project tool capability checks | required | capability rows above | implementation evidence | dispositions recorded |

Quality gate notes:

- Required gates: unit (where importable), lint baseline, build, security review
- Deferred gates and owner: integration / UAT on DEV — client + qa-architect
- Blocked gates and blocker: authenticated accessibility / visual parity / browser journeys — credentials and live side effects
- Gates intentionally not applicable: data migration (no change)

## Risks And TBDs

- DEF-007 (high, security): signature not verified in `isServiceRole` fallback (ingest-invoice, ingest-check, ingest-confirmation). Open — accepted risk (client decision 2026-12-14).
- GAP-S13-01 (as-built vs AC-033-2): ingest-confirmation kind ryder moves ANY non-terminal status to Acknowledged, not only Submitted to Ryder.
- DEF-009 (medium; was GAP-S13-02): the code comment said `ryder_submitted_at` is stamped "if it wasn't set", but the code set `update.ryder_submitted_at = now` unconditionally, overwriting the real submission time used for days-out math. Registered as DEF-009; fix approved by the user 2026-12-14 (CR-004, change slice `CS-002-ingest-confirmation-submitted-at`, REM-009 `fix-existing-slice`). Change made in the working tree (`supabase/functions/ingest-confirmation/index.ts`: select adds `ryder_submitted_at`; `if (!inv.ryder_submitted_at) update.ryder_submitted_at = now`; 3 insertions, 2 deletions; `deno check --no-lock` passes). Status `fixed-pending-retest`: not committed, not deployed; retest TS-04-api-contract on DEV after deploy (05.05). No longer an open candidate.
- The isServiceRole guard is a module-private function inside a file that calls `Deno.serve` at load time, so it cannot be imported by `deno test` without a portal change; unit and api-contract tests for this guard are blocked (portal is live, no code change).
