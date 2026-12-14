# Low-Level Design

Use this template for slice-local design under `slices/S02-document-upload-extraction/low-level-design.md`.

## Slice Context

- Slice ID: `S02`
- Slice name: `Document upload and extraction`
- Governing plan: `stages/develop/implementation-plan/implementation-plan.md` (run `2026-12-14T14-58-00+05-30`); backlog `stages/develop/prompt-library/prompt-index.md`
- Source architecture: `stages/design/solution/feature-end-to-end-architecture.md` (section 6, feature F02); `stages/design/solution/solution.md`; `stages/design/architecture-hld/high-level-design.md`
- Status: `approved` (as-built design reconciled to code at HEAD `8f2818b`)
- Tranche: P2 (P2 Customer intake and advance)

## Outcome

- User or business outcome: Customer (or admin) uploads invoice files or a Sheet link; the portal reads, validates and saves them or routes them to Upload Review.
- Delivery surface: `full-stack`

## Design Detail

- Route or entry point: Customer page key `uploads` (My Uploads) and Upload button on `invoices`; admin upload button on Master (S04) with client picker.
- Route, resolver, guard, component, and state boundaries: UploadDocumentModal owns queue state `{key, name, phase, job, error}`, preview state and running/finished flags; MyUploads owns list state with persisted filters `customer.uploads.search` and `customer.uploads.status`.
- Backend endpoint or endpoints: Storage upload (bucket invoices) then `POST /functions/v1/process-document`.
- Request params: none
- Request body: `{ kind: invoice, storage_path, original_filename, client_id? }` or `{ kind: invoice, sheet_url, client_id? }`.
- Validation expectations: Function: kind must be invoice or cheque; storage_path or sheet_url required; Sheet links only for invoices; customer path must start with CLIENT/uploads/; cheques admin only. Extraction checks (validateInvoice): invoice number pattern, amount above 0, date from 2020 to today + 7 days, PO of 6+ digits, Ryder vendor number when configured, charges + parts = total before taxes, total before taxes + taxes = grand total.
- Response DTO shape: `{ job }` final document_jobs row with status added, duplicate, needs_review or failed and status_reason.
- Response field semantics: added = invoice created with status Uploaded (table default); duplicate = same live file hash or invoice number exists; needs_review = a check failed (admin Upload Review, S07); failed = exception.
- Contract files or shared types to create or update: document_jobs status vocabulary shared with `src/lib/documentJobs.js`. (none created in this run; portal is live)
- Collection, query, read source, write target, and field-selection choices: document_jobs (attempts, file_sha256, extracted, checks, invoice_id), invoices (storage_path, pdf_path, file_sha256, po_number), Storage invoices bucket, notifications (admin on needs_review/failed), audit_logs.
- Mapping from persistence shape to API DTO: Extracted InvoiceFields map to invoices columns: invoice_number, unit_number, po_number, invoice_date (default today), invoice_amount (grand total), advance_rate from client.
- Loading, empty, degraded, unauthorized, and error states: Queue phases queued, uploading, processing, done, error; file over 25 MB rejected client-side; customer sees friendly labels only (Processing, Added, Deleted, Already uploaded, Under review, Not accepted).
- Security: Customer can only write to and process its own folder; status_reason and checks never shown to customers; RLS on document_jobs by client.
- Observability: admin notification "Upload needs review"; console.error on failure; audit_logs insert on create.

As-built component and file inventory:

| File | Role in this slice |
|---|---|
| `src/components/UploadDocumentModal.jsx` | upload window: picks files (ACCEPT per kind) or a Google Sheet link (SHEET_RE), queues items, uploads each to Storage then calls process-document; in-window Preview / View file / View existing invoice with Back to upload |
| `src/components/FilePreview.jsx` | PDF iframe, image, Excel/CSV table (SheetJS lazy chunk) |
| `src/pages/customer/MyUploads.jsx` | customer list of document_jobs (kind invoice, newest first, limit 500), persisted search and status filter |
| `src/lib/documentJobs.js` | job status vocab: ADMIN_JOB_STATUS, jobDisplayStatus (added without link shows deleted), customerJobStatus friendly labels, fmtMoney, fmtDateTime, jobFileName |
| `src/lib/files.js` | MAX_UPLOAD_BYTES 25 MB, safeFileName, uploadTarget (invoices CLIENT/uploads/UUID/name; cheques uploads/YYYY-MM/UUID/name), uploadDocumentFile |
| `supabase/functions/process-document/index.ts` | admin or customer; validates kind and source; customer client from owner_id and folder prefix check; inserts document_jobs then processJob |
| `supabase/functions/_shared/documents.ts` | processJob, processInvoice, findDuplicateFile (private) |
| `supabase/functions/_shared/extract.ts` | toNumber, round2, normalizeInvoiceNumber, normalizePo, parseDate, invoiceFromRows, rowsFromSpreadsheet, invoiceFromAi, validateInvoice, allOk, failedSummary |
| `supabase/functions/_shared/gemini.ts` | geminiExtract with fallback model, INVOICE_SCHEMA, INVOICE_INSTRUCTIONS |
| `supabase/functions/_shared/files.ts` | sha256Hex, safeName, extOf, mimeFor, downloadStorage, uploadStorage, convertToPdf, isPdf |
| `supabase/functions/_shared/composio.ts` | Drive export of a Sheet link as xlsx and pdf |
| `supabase/functions/_shared/ingest.ts` | createInvoice (duplicate by invoice_number, 23505 race, audit_logs row) |

## Dependencies

- Upstream artifacts: REQ-004..REQ-007, FLOW-002, SM-011
- Shared platform prerequisites: S00 (Storage buckets, files.js), S01 (role)
- External systems: Gemini API, PDF converter service, Composio (Sheets)
- Test data: synthetic RZR sheet rows and invoice objects in `tests/deno/extract_test.ts`

## Authoritative Screen Mocks

Use this section for UI-bearing slices. Copy the slice-to-mock mapping from `stages/develop/implementation-plan/implementation-plan.md` and `stages/develop/prompt-library/prompt-index.md`; do not rediscover or reinterpret it from broad upstream sources unless a blocker or conflict is recorded.

| Mock ID | Mock Path | UI Contract Path | Authority | Parity Readiness | Required Parity Scope | Design-System Dependencies | Implementation Obligation | Notes |
|---|---|---|---|---|---|---|---|---|
| `SM-011` | `stages/design/ui-design/screen-mocks/SM-011-customer-my-uploads.html` | `stages/design/ui-design/screen-mocks/SM-011-customer-my-uploads.ui-contract.md` | close reference | generated | labels, fields, actions, key states, shell treatment | tokens `src/tokens.js`, `ui.jsx` primitives, Shell regions | reference (as-built code is the baseline) | UI contract sidecar produced by 02.08 at this path |

Screen mock notes:

- UI-bearing slice mock coverage: SM-011 (close reference reconstructions of the as-built UI)
- Missing or blocked mocks: none — the UI contract sidecars exist under `stages/design/ui-design/screen-mocks/` (produced by 02.08; earlier statement that they were still being produced refreshed 2026-12-14); authenticated screenshot review is still outstanding; ui-contract-approval is a prerequisite for any future UI change
- Approved deviations: none (mocks were reconstructed from this code)

## Mock-To-Flow Implementation Map

Use this section for UI-bearing slices before prompt authoring and implementation. The feature implementer owns this reasoning. Do not require the planner or prompt librarian to prescribe route/state placement, but do not implement until every mapped mock has a placement decision.

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Flow Step / User Intent | Owning Component / Files | Design-System Mapping | Parity Obligation | Prior Slice Parity To Preserve | Notes |
|---|---|---|---|---|---|---|---|---|---|
| `SM-011` | `stages/design/ui-design/screen-mocks/SM-011-customer-my-uploads.ui-contract.md` | route screen + modal/dialog | customer page key `uploads`; Upload button opens UploadDocumentModal; preview is an in-window state | FLOW-002 upload, outcome, preview | `MyUploads.jsx`, `UploadDocumentModal.jsx`, `FilePreview.jsx` | Card, DataList, SearchBar, FilterChip, StatusPill, Btn, tokens | close reference | S00 shell; S03 Invoices to Advance upload entry | as-built placement; no deviation recorded |

Mock-to-flow notes:

- Route screens: SM-011
- Modal/dialog/state mocks: SM-011
- Inline/reference-only mocks: none
- Prior slice parity preservation obligations: S00 shell; S03 Invoices to Advance upload entry
- Blocked placement decisions: none

## Delta Alignment

Use this section for brownfield, modernization, support, or maintenance slices. Cite applicable target-state delta IDs, current-state evidence, preservation rules, and regression-risk entries.

| Delta ID | Current-State Evidence | Target-State Obligation | Preservation Rule | Regression-Risk Link | Status |
|---|---|---|---|---|---|
| `DELTA-001` | no tests | validator + helper tests in harness | portal unchanged | TS-01, TS-03 | in-scope |

Delta notes:

- Current behavior to preserve: auto-save only when every check passes; duplicate check counts only live invoices; previews stay inside the upload window
- Approved behavior changes: none in this run (portal is live)
- Defective current behavior: none registered for this slice
- Non-goals: fixing DEF items (client accepted the risk on 2026-12-14; REM items waived); renaming the status enum
- Blocked or missing delta inputs: none

## Acceptance And Verification Notes

- Acceptance signals: AC-004-1, AC-004-2, AC-005-1, AC-005-2, AC-005-3, AC-006-1, AC-006-3, AC-007-1, AC-007-2
- Required tests: harness files listed under Project Tool Capability Obligations
- Manual checks: authenticated UAT on DEV with test recipients; visual review against mapped mocks
- Evidence expected: `slices/S02-document-upload-extraction/implementation-evidence.md` plus harness logs
- Quality and verification targets: every capability row evidenced or dispositioned; no portal file changed

## Acceptance Criteria And UAT Planning

Identify acceptance criteria and UAT scenarios expected for this slice. These planned acceptance/UAT items should be carried into the feature prompt and reconciled into `stages/test/acceptance-uat-matrix.md`.

| AC ID | User Outcome Or Business Rule | Acceptance Criterion | Validation Method | UAT Scenario | Signoff Required | Evidence Expected |
|---|---|---|---|---|---|---|
| `AC-004-1` | formats | PDF, image, Excel/CSV and Sheet link accepted, several files per action | UAT scenario | DEV UAT with test recipients | yes | manual UAT on DEV |
| `AC-004-2` | storage location | Customer file lands in its own client folder | automated test | n/a | no | `tests/unit/files.test.js` uploadTarget |
| `AC-005-1` | auto-save | Passing file creates one Uploaded invoice | UAT scenario | DEV UAT with test recipients | yes | manual UAT on DEV |
| `AC-005-2` | arithmetic check | Arithmetic mismatch routes to Upload Review | automated test | n/a | no | `tests/deno/extract_test.ts` validateInvoice arithmetic |
| `AC-005-3` | PO normalisation | Letter O PO stored with leading 0 | automated test | n/a | no | `tests/deno/extract_test.ts` normalizePo |
| `AC-006-1` | same file | Same live file hash marks Duplicate | UAT scenario | DEV UAT with test recipients | yes | findDuplicateFile is private; sha256Hex tested in `tests/deno/files_test.ts` |
| `AC-006-3` | after delete | Same file accepted after the original invoice is deleted | UAT scenario | DEV UAT with test recipients | yes | jobDisplayStatus deleted case in `tests/unit/documentJobs.test.js`; DB path manual |
| `AC-007-1` | outcome list | My Uploads shows friendly outcomes | automated test | n/a | no | `tests/unit/documentJobs.test.js` customerJobStatus |
| `AC-007-2` | in-window preview | Preview opens inside the window with Back to upload | UAT scenario | DEV UAT with test recipients | yes | manual UAT on DEV |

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
| `TS-01` | functional | validation | unit-validation via `tests/unit/documentJobs.test.js`, `tests/unit/files.test.js`, `tests/deno/extract_test.ts`, `tests/deno/files_test.ts` | unit | yes | `tests/unit/documentJobs.test.js`, `tests/unit/files.test.js`, `tests/deno/extract_test.ts`, `tests/deno/files_test.ts` |
| `TS-06` | functional | validation | test-data-management via `tests/deno/extract_test.ts` | unit | yes | `tests/deno/extract_test.ts` |
| `TS-03` | functional | validation | data-quality-validation via `tests/deno/extract_test.ts` | unit | yes | `tests/deno/extract_test.ts` |
| `TS-05 (manual UAT)` | integration | frontend-backend | authenticated journey for FLOW-002 | manual | deferred | UAT notes on DEV |

Test case planning notes:

- Functional cases: harness tests listed above (IDs are the owning test slice; TC-0NN numbering is assigned in 05.02)
- Integration cases: authenticated journey on DEV (manual)
- Performance cases: none (performance-validation waived, QA-DEC-013)
- Deferred or blocked cases and reason: page-level render tests and DB-bound logic need portal changes or a client mock

## Regression Impact Planning

Identify existing behavior that could be affected by this slice. These planned regression checks should be carried into the feature prompt and reconciled into `stages/test/regression-test-suite.md`.

| Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Required Check | Evidence Expected | Notes |
|---|---|---|---|---|---|---|
| data path | Invoice validation rules and PO normalisation | backend | targeted | `tests/deno/extract_test.ts` | backbone section 13 | REG-0021 |
| contract | Job status wording for admin and customer | frontend | targeted | `tests/unit/documentJobs.test.js` | backbone section 13 | REG-0022 |
| integration | Gemini and converter extraction end to end | integration | release-regression | manual DEV upload set | needs live services | REG-0023 |

Regression planning notes:

- Existing behavior at risk: auto-save only when every check passes; duplicate check counts only live invoices; previews stay inside the upload window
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
| `unit-validation` | required | Vitest 3 + jsdom (frontend); deno test (backend) | mixed (React + Deno TypeScript) | `tests/unit/documentJobs.test.js`, `tests/unit/files.test.js` (uploadTarget, uploadDocumentFile, existingFileRef), `tests/deno/extract_test.ts` (invoice parsers, validateInvoice, normalizePo), `tests/deno/files_test.ts` (sha256Hex, mimeFor, isPdf) | synthetic fixtures inside the test files | `npm test` and `npm run test:deno` logs (TS-01, TS-03) | ready | harness-only, imports portal read-only |
| `component-validation` | required | Vitest + @testing-library/react | React | render test of the slice screens (not authored in CR-001) | props fixtures; supabase client mock needed for pages | `npm test` log (TS-02) | blocked | screens import the Supabase client; mock not built; does not gate brownfield implemented status (owner qa-automation-engineer) |
| `api-contract-validation` | required | deno test (guard level) | Node (Deno TypeScript variant, deno test) | request-contract test of the slice edge functions | synthetic Request objects | `npm run test:deno` log (TS-04); live contract notes on DEV | blocked | handlers are inline in Deno.serve and not importable; live contract manual on DEV |
| `browser-e2e-validation` | required | playwright-core + local Chromium | browser | authenticated journey (manual UAT on DEV) | DEV clone + test recipients | `npm run test:e2e` log (TS-05); UAT notes | blocked | needs credentials and live email side effects; authenticated automation deferred (owner qa-architect) |
| `accessibility-validation` | required | axe-core via playwright-core | browser | axe on authenticated screen (not automatable this cycle) | n/a | `tests/e2e/artifacts/axe-report.json` (TS-06) | blocked | authenticated screens only; manual keyboard review on DEV |
| `visual-parity-validation` | required | playwright-core screenshots + human review | browser | screenshot vs SM-011 | DEV clone | `tests/e2e/artifacts/` screenshots + TS-07 review notes | ready | close reference; UI contract sidecar from 02.08 |
| `security-static-analysis` | recommended | TBD (selection-pending) | selection-pending | SAST and secrets scanning | n/a | n/a until selected | selection-pending | owner qa-architect; resolution trigger: hosted CI adoption (ARCH-DEC-013) |
| `security-validation` | required | deno guard tests + npm audit + manual DEV RLS probes | security | role guards, ownership checks, RLS probe, dependency audit | DEV accounts (admin, customer) | guard test log; audit output; probe notes | ready | none open |
| `test-data-management` | required | harness fixtures + `scripts/clone-prod-to-dev.ps1` | PostgreSQL | fixtures are synthetic; no PROD data in git | synthetic invoices, cheques, emails; DEV clone | fixture paths; DEV clone date in UAT notes | ready | DEV recipients only (NFR-004) |
| `data-quality-validation` | required | deno test on validators | Node (Deno TypeScript variant, deno test) | validators, normalisers, parsers | synthetic documents | `npm run test:deno` log (TS-03) | ready | DB-bound matcher not covered |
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
- Waivers or accepted risks: performance-validation waived (QA-DEC-013); no slice defect

## Security Assurance Planning

Identify security-sensitive surfaces and required security checks for this slice. These checks should be carried into the feature prompt and reconciled by `security-agent` into `stages/design/architecture-hld/security-assurance-summary.md`.

| Security Area | Applicability | Required Check | Tool Or Review | Evidence Expected | Notes |
|---|---|---|---|---|---|
| SAST | deferred | n/a | selection-pending | n/a | selection-pending |
| Secrets scanning | not applicable | n/a | review / npm audit | n/a | Gemini / Composio keys are function secrets |
| Dependency/SCA scanning | not applicable | covered under S00 | review / npm audit | n/a | n/a |
| Security code review support | required | data: ownership of upload folder and client | review / npm audit | `process-document/index.ts` | no new finding |

Security planning notes:

- Security-sensitive surfaces: Customer can only write to and process its own folder; status_reason and checks never shown to customers; RLS on document_jobs by client.
- Sensitive data or secrets: invoice amounts and customer data; no secrets in slice code
- Dependency or package changes: none
- Auth/authz impact: consumes S01 guards
- Integration or external trust boundary impact: Gemini API, PDF converter service, Composio (Sheets)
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

- Gemini misreads are contained by validateInvoice; arithmetic check skipped (fails closed) when charge lines are unreadable.
- Admin upload without client_id falls back to the first client by created_at.
- none registered for this slice
