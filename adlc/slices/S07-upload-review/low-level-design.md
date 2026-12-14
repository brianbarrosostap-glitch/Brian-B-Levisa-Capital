# Low-Level Design

## Slice Context

- Slice ID: `S07`
- Slice name: `Upload Review` (key `S07-upload-review`, feature F07, tranche P3)
- Governing plan: backbone section 5 (`docs/levisa-adlc-run-backbone.md`); `stages/develop/implementation-plan/implementation-plan.md` and `stages/develop/prompt-library/prompt-index.md` exist (an earlier note that they were not present was refreshed 2026-12-14)
- Source architecture: `stages/design/solution/solution.md`, `stages/design/solution/feature-end-to-end-architecture.md` section for F07, `stages/design/architecture-hld/qa-strategy.md`
- Status: `approved` (as-built reconciliation of HEAD `8f2818b`; brownfield, slice already implemented)

## Outcome

- User or business outcome: An admin resolves every upload the extraction pipeline could not save automatically (invoice that failed a check, unreadable cheque, failed job): preview the file in-window, correct the fields and save, re-read, or reject with a reason the customer sees.
- Delivery surface: `full-stack`
- Requirements: REQ-022; NFRs: NFR-001, NFR-002, NFR-003, NFR-007
- Flows: FLOW-007, FLOW-007A, FLOW-002B, FLOW-002C, FLOW-006 (unreadable cheque branch)

## As-Built Code Inventory

| File (repo-relative) | Responsibility |
|---|---|
| `src/pages/admin/UploadReview.jsx` | Upload Review screen: tabs "Needs review" / "All uploads", filters, ReviewPanel (form, checks, actions), job modal |
| `src/components/FileLink.jsx` | In-window "View file" / "Open link" button for the job file |
| `src/components/FilePreview.jsx` | In-window PDF iframe, image, Excel/CSV table (SheetJS lazy chunk) |
| `src/lib/documentJobs.js` | `REVIEW_JOB_STATUSES` (needs_review, failed), `adminJobStatus`, `jobDisplayStatus`, `customerJobStatus` ("Not accepted" + review note), formatters |
| `src/lib/files.js` | `jobFileRef` / `getFileUrl` signed Storage URL with Drive or sheet-link fallback |
| `src/pages/admin/AdminApp.jsx` | Nav item `review` ("Upload Review"), live badge (`REVIEW_POLL_MS` = 30000, head count of review statuses), `onChanged` refresh |
| `supabase/functions/review-document/index.ts` | Admin API: approve / retry / reject a `document_jobs` row |
| `supabase/functions/_shared/documents.ts` | `processJob` used by retry (same pipeline as process-document) |
| `supabase/functions/_shared/ingest.ts` | `createInvoice` / `ingestCheque` used by approve (same writes as the automatic path) |
| `supabase/functions/_shared/extract.ts` | Normalisers `normalizeInvoiceNumber`, `normalizePo`, `parseDate`, `toNumber` applied to admin-typed fields |
| `supabase/functions/_shared/auth.ts` | `requireRole(req, admin, [admin])` guard |
| `supabase/migrations/20261124000004_documents_storage.sql` | `document_jobs` table and RLS (admin all, customer read own client) |
| `supabase/config.toml` | `[functions.review-document] verify_jwt = true` |

## Design Detail

- Route or entry point: admin page key `review` in `NAV_GROUPS` (group Invoices, label "Upload Review", icon FileSearch); active page persisted in localStorage `admin.page`. Also reached from Alerts ("Open Upload Review") for failed document jobs.
- Route, resolver, guard, component, and state boundaries: `AdminApp` renders `UploadReview onChanged={fetchReviewCount}` only for role admin (App.jsx role routing). `UploadReview` owns `jobs`, `names` (profile id to full name), `loading`, `error`, `notice`, `openJob` and persisted filters `admin.review.tab` (review | all), `admin.review.search`, `admin.review.kind`, `admin.review.status` (All uploads tab only). `ReviewPanel` owns `form` (initForm from `job.extracted`), `busy` (approve | retry | reject), `error`, `rejecting`, `note`; the form is editable only while `job.status` is in `REVIEW_JOB_STATUSES`.
- Backend endpoint or endpoints: `POST /functions/v1/review-document` (admin JWT, `verify_jwt = true`, `requireRole` admin). Frontend calls it only through `callFunction(review-document, ...)`.
- Request params: none (JSON body only).
- Request body: `{ job_id, action: approve, fields, note? }` · `{ job_id, action: retry }` · `{ job_id, action: reject, note? }`. Invoice `fields` = `invoice_number, po_number, unit_number, invoice_date, invoice_amount`; cheque `fields` = `check_number, check_date, batch_number?, amount, lines: [{ invoice_number, amount_paid }]`.
- Validation expectations: client side `buildFields` checks required values before calling; Reject requires a note in the UI ("the customer sees it as the reason"). Server side: 400 when `job_id` missing or action unknown; invoice approve needs invoice number, amount greater than 0, a parseable date and a job `client_id`; cheque approve needs cheque number and amount greater than 0; empty cheque lines are dropped; 404 "Upload not found"; 409 "This upload was already saved" when status is `added`.
- Response DTO shape: `{ job }` = the updated `document_jobs` row (`status`, `status_reason`, `invoice_id` / `cheque_id`, `extracted` merged with `reviewed: true`, `reviewed_by`, `reviewed_at`, `review_note`); errors `{ error }` with HTTP status.
- Response field semantics: approve sets `status` to the ingest outcome (`added` or `duplicate`); `status_reason` explains ("Saved by admin review", "Invoice N already exists (status S)", "matched N invoice(s); not in portal: ..."); retry returns the final job from `processJob` (`added`, `needs_review`, `failed`, `duplicate`); reject sets `rejected` with "Rejected: note" or "Rejected by admin".
- Contract files or shared types to create or update: none (as-built). Shared types `InvoiceFields` / `ChequeFields` in `_shared/extract.ts`; display contract in `src/lib/documentJobs.js`.
- Collection, query, read source, write target, and field-selection choices: list = `document_jobs select *, client:clients(name) order created_at desc limit 500`; names = `profiles select id, full_name in (created_by, reviewed_by)` in a separate query so a profile error never blanks the list; badge = `document_jobs select id count exact head in status (needs_review, failed)`. Writes only in the edge function with the service-role client: `document_jobs`, `invoices` (via createInvoice), `cheques` + `cheque_invoices` + invoice status (via ingestCheque), `notifications` (customer "Upload not accepted"), `audit_logs` (inside ingest helpers).
- Mapping from persistence shape to API DTO: the function returns the raw updated row; the UI maps `status` to label/tone through `adminJobStatus(jobDisplayStatus(job))` and shows `job.checks` as passed/failed counts.
- Loading, empty, degraded, unauthorized, and error states: "Loading uploads…"; empty review tab "Nothing to review — every upload was read cleanly." or "No uploads match your filters."; table error 42P01/PGRST205 shows "Uploads table not set up yet — run migration 20261124000004_documents_storage.sql."; other load errors "Could not load uploads."; action errors shown inline in the panel via `errorMessage`; notice banner "{what} → {label} — reason" after each action; a non-admin never reaches the page (role routing) and the API returns 401/403.
- Security: admin-only API (requireRole), admin-only RLS write on `document_jobs`, customer can read only its own client rows; service-role key only inside the function; file access through signed Storage URLs.
- Observability: `console.error(review-document error)` on 500; ingest helpers write `audit_logs` rows with `source = review-document` and the admin as actor; failed document jobs also surface in Alerts (S09).
- Timings: badge polled every 30 s while the tab is visible and refreshed on every page change and after each action.

## Dependencies

- Upstream artifacts: `docs/levisa-adlc-run-backbone.md`, `stages/plan/requirements/requirements.md`, `stages/design/flow/flow.md`, `stages/design/solution/solution.md`, `stages/design/solution/feature-end-to-end-architecture.md`, `stages/design/architecture-hld/qa-strategy.md`, `qa-harness/README.md`
- Shared platform prerequisites: S02 (process-document pipeline, processJob); S06 (cheque ingest + matching); S00 (Shell, ui.jsx, callFunction, tokens); S01 (admin role routing)
- External systems: Gemini (retry re-reads the file), PDF converter for spreadsheets (retry), Supabase Storage.
- Test data: DEV project cloned from PROD; at least one `needs_review` invoice job and one unreadable cheque job (FLOW-007 QA touchpoint).

## Authoritative Screen Mocks

| Mock ID | Mock Path | UI Contract Path | Authority | Parity Readiness | Required Parity Scope | Design-System Dependencies | Implementation Obligation | Notes |
|---|---|---|---|---|---|---|---|---|
| SM-006 | `stages/design/ui-design/screen-mocks/SM-006-upload-review.html` | `stages/design/ui-design/screen-mocks/SM-006-upload-review.ui-contract.md` (exists, produced by 02.08) | close reference | generated | labels, fields, actions, states, shell placement (Upload Review queue) | `src/tokens.js` C tokens, `src/components/ui.jsx` Shell / Card / Btn / Tabs / Modal / SearchBar / FilterChip / Pager / DataList | reference (close reference, as-built is authoritative) | sidecar exists; continuity assessed against the sidecar plus tokens + ui.jsx |

Screen mock notes:

- UI-bearing slice mock coverage: SM-006 (backbone section 6)
- Missing or blocked mocks: none — the SM-006 UI contract sidecar exists at `stages/design/ui-design/screen-mocks/SM-006-upload-review.ui-contract.md` (earlier statement that it was missing corrected 2026-12-14); authenticated screenshot review is still outstanding
- Approved deviations: none recorded; mocks are close-reference reconstructions of the as-built UI, so the code is authoritative

## Mock-To-Flow Implementation Map

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Flow Step / User Intent | Owning Component / Files | Design-System Mapping | Parity Obligation | Prior Slice Parity To Preserve | Notes |
|---|---|---|---|---|---|---|---|---|---|
| SM-006 | `stages/design/ui-design/screen-mocks/SM-006-upload-review.ui-contract.md` (exists, produced by 02.08) | route screen | admin page `review` | FLOW-007 | `src/pages/admin/UploadReview.jsx`, `src/components/FileLink.jsx`, `src/components/FilePreview.jsx`, `src/lib/documentJobs.js`, `src/lib/files.js`, `src/pages/admin/AdminApp.jsx` | tokens C, Shell regions, ui.jsx primitives | close reference | S00 Shell / sidebar badge placement; S04 Master links | modal / inline panel states live inside the route screen (see Design Detail) |

Mock-to-flow notes:

- Route screens: admin page `review`
- Modal/dialog/state mocks: job modal (All uploads row click), reject note state, notice banner, empty and error states
- Inline/reference-only mocks: none
- Prior slice parity preservation obligations: S00 Shell (sidebar groups, badges, hamburger drawer under 760 px), S01 role routing
- Blocked placement decisions: none

## Delta Alignment

| Delta ID | Current-State Evidence | Target-State Obligation | Preservation Rule | Regression-Risk Link | Status |
|---|---|---|---|---|---|
| DELTA-S07-00 (baseline) | code at HEAD `8f2818b` (files above) | none — no target change approved for this slice in this run | Baseline as-built; no target change approved. Preserve approve/retry/reject semantics, the 409 guard on saved jobs and the customer "Not accepted" wording. | REG-S07-01, REG-S07-02, REG-S07-03 | not-applicable |

Delta notes:

- Current behavior to preserve: Baseline as-built; no target change approved. Preserve approve/retry/reject semantics, the 409 guard on saved jobs and the customer "Not accepted" wording.
- Approved behavior changes: none (CR-001 adds tests only, outside the portal)
- Defective current behavior: GAP-S07-01 (informational)
- Non-goals: no portal code, config or database change (portal is live)
- Blocked or missing delta inputs: none — implementation plan and prompt index exist under `stages/develop/` (refreshed 2026-12-14)

## Acceptance And Verification Notes

- Acceptance signals: AC-022-1, AC-022-2, AC-022-3
- Required tests: harness tests listed under Project Tool Capability Obligations; DEV UAT for authenticated or time-based behaviour
- Manual checks: AC-022-1, AC-022-2, AC-022-3
- Evidence expected: harness command output (recorded in the run worklog), DEV UAT notes, screenshots for parity
- Quality and verification targets: no regression in the harness suites; lint count for slice files not above the baseline recorded in implementation evidence

## Acceptance Criteria And UAT Planning

| AC ID | User Outcome Or Business Rule | Acceptance Criterion | Validation Method | UAT Scenario | Signoff Required | Evidence Expected |
|---|---|---|---|---|---|---|
| AC-022-1 | REQ-022 | Approve and save on a corrected invoice job creates the invoice and removes the job from the queue | UAT scenario on DEV | FLOW-007 on DEV | yes | DEV UAT notes / harness log |
| AC-022-2 | REQ-022 | Retry reading re-runs extraction; Reject creates nothing | UAT scenario on DEV | FLOW-007 on DEV | yes | DEV UAT notes / harness log |
| AC-022-3 | REQ-022 | Upload Review nav badge shows the count of jobs waiting for review | manual verification on DEV | n/a | no | DEV UAT notes / harness log |

Acceptance/UAT planning notes:

- Acceptance criteria: as listed (from `stages/plan/requirements/requirements.md`)
- UAT scenarios: FLOW-007 QA touchpoint in `stages/design/flow/flow.md`
- Stakeholder or signoff owner: client (Brian, Levisa Capital) for UAT; qa-architect for test evidence
- Deferred or blocked criteria and reason: authenticated UAT not executed in this activity (credentials, live side effects)
- Not-applicable rationale: none

## Test Case Planning

Catalog IDs (TC-0NN) are assigned by 05.02 Test planning; slice-local planning references are used here.

| Test Case ID | Category | Scenario Type | Description | Expected Automation | Required | Evidence Expected |
|---|---|---|---|---|---|---|
| S07-TCP-01 | functional | state-transition | Approve and save on a corrected invoice job creates the invoice and removes the job from the queue | manual | yes | AC-022-1 evidence |
| S07-TCP-02 | functional | error-handling | Retry reading re-runs extraction; Reject creates nothing | manual | yes | AC-022-2 evidence |
| S07-TCP-03 | functional | happy-path | Upload Review nav badge shows the count of jobs waiting for review | manual | yes | AC-022-3 evidence |

Test case planning notes:

- Functional cases: one per acceptance criterion
- Integration cases: covered by DEV UAT (outside services)
- Performance cases: waived (QA strategy)
- Deferred or blocked cases and reason: manual DEV cases blocked in this activity (credentials)

## Regression Impact Planning

| Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Required Check | Evidence Expected | Notes |
|---|---|---|---|---|---|---|
| flow | Approve saves exactly one invoice; a second approve returns 409 | full-stack | targeted | manual DEV UAT FLOW-007 | REG-S07-01 result | portal unchanged in this run |
| UI shell | Upload Review badge counts needs_review + failed and clears after resolution | frontend | smoke | manual DEV check | REG-S07-02 result | portal unchanged in this run |
| contract | Customer sees "Under review" while pending and "Not accepted" + note after reject | frontend | targeted | tests/unit/documentJobs.test.js | REG-S07-03 result | portal unchanged in this run |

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
- Data setup needs: DEV project cloned from PROD; at least one `needs_review` invoice job and one unreadable cheque job (FLOW-007 QA touchpoint).
- Credential or secret needs: DEV admin login for UAT (never PROD); secrets never copied into artifacts
- Dependency mock/stub/real-service choices: pure modules tested with fixtures / mocked query builders; outside services only on DEV
- Blocked or unavailable items: authenticated browser automation; database test tool

## Project Tool Capability Obligations

| Capability | Applicability | Selected Tool | Selected Stack / Tool Family | Required Tests / Checks | Required Test Data | Evidence Expected | Status | Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| unit-validation | required | Vitest 5.1.2 + jsdom / deno test 2.9.7 | mixed (React + Deno) | npm test; npm run test:deno (in adlc/qa-harness) | synthetic fixtures in the test files | adlc/qa-harness/tests/unit/documentJobs.test.js | ready | coverage gap for handlers needing a database |
| component-validation | required | Vitest + @testing-library/react 16.3.3 | React (frontend) | npm test (in adlc/qa-harness) once a page render test exists | props fixtures + mocked Supabase client (not built) | page-level render test (not authored); shared ui.jsx / StatusPill tests credited to S00 only | blocked | blocker: page components need a mocked Supabase client (owner qa-automation-engineer) |
| api-contract-validation | required | deno test (guard level) | Deno TypeScript (backend) | npm run test:deno | env stubs | adlc/qa-harness/tests/deno/auth_test.ts | ready | live contract manual on DEV |
| browser-e2e-validation | blocked | playwright-core 1.62.1 (smoke covers login only) | browser | npm run test:e2e (login smoke); authenticated journey = manual UAT on DEV | DEV clone (manual) | adlc/qa-harness/tests/e2e/artifacts/ (login only) | blocked | blocker: authenticated admin journey needs DEV credentials and has live email side effects; manual UAT not executed in this run (owner client + qa-architect) |
| accessibility-validation | blocked | axe-core 4.14.1 via playwright-core | browser | npm run test:e2e (login only) | n/a | adlc/qa-harness/tests/e2e/artifacts/axe-report.json (login only) | blocked | blocker: axe smoke cannot reach authenticated admin screens without credentials |
| visual-parity-validation | blocked | screenshot + human review | browser | manual comparison vs SM-006 | n/a | stages/design/ui-design/screen-mocks/SM-006-upload-review.html | blocked | blocker: no authenticated screenshot available in this run |
| security-validation | required | code review + guard tests + npm audit | security | review of role guards; npm audit --omit=dev (orchestrator run) | n/a | backbone section 13/14 | ready | DEF-008 dependency finding (accepted risk) applies to the frontend bundle |
| security-static-analysis | blocked | not selected this cycle | security | n/a | n/a | n/a | blocked | tool not selected (QA strategy; owner qa-architect; trigger: hosted CI adoption) |
| data-quality-validation | required | deno test | Deno TypeScript (backend) | npm run test:deno | synthetic strings in extract_test.ts | adlc/qa-harness/tests/deno/extract_test.ts | ready | none — normalizePo / parseDate / toNumber behave as review-document expects |
| performance-validation | waived | not-applicable | performance | n/a | n/a | n/a | waived | waived by QA strategy: one customer, low volume |
| build/static gate | required | vite build + eslint | React (frontend) | root npm run build (orchestrator, backbone section 13); npx eslint on slice files (this run, read-only) | n/a | worklog of this run | ready | UploadReview.jsx 3 errors (react-hooks/set-state-in-effect x3) + 1 warning (exhaustive-deps); FileLink.jsx 1 (no-unused-vars); FilePreview.jsx 0; documentJobs.js 0 |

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

- Security-sensitive surfaces: admin-only API (requireRole), admin-only RLS write on `document_jobs`, customer can read only its own client rows; service-role key only inside the function; file access through signed Storage URLs.
- Sensitive data or secrets: function secrets and Vault only; email addresses live in `app_settings` (not copied into artifacts)
- Dependency or package changes: none
- Auth/authz impact: none in this run (no code change)
- Integration or external trust boundary impact: Gemini (retry re-reads the file), PDF converter for spreadsheets (retry), Supabase Storage.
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

- GAP-S07-01 (informational): the UI requires a reject note but the API accepts a reject without one (then "Rejected by admin"). As-built; no change proposed.
- Implementation plan and prompt index (03.01 / 03.02) were not read during the original slice run but now exist in `stages/develop/` (refreshed 2026-12-14); the slice-to-mock mapping was taken from backbone section 6, which the implementation plan uses too (SM-006, Authority close reference, Parity Readiness generated).
- Correction (2026-12-14): the `SM-006-upload-review.ui-contract.md` sidecar exists at `stages/design/ui-design/screen-mocks/SM-006-upload-review.ui-contract.md` (produced by 02.08); earlier text saying it was missing is superseded. UI contract continuity is assessed against that sidecar plus `src/tokens.js` and `src/components/ui.jsx`; parity review stays pending (no authenticated screenshot).
