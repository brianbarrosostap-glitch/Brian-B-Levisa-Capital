# Implementation Prompt — S07 Upload Review

Governed prompt for regenerating or extending slice `S07-upload-review` (feature F07, tranche P3). The as-built code at HEAD `8f2818b` is the reference implementation; this prompt describes it precisely enough to rebuild it or to change it safely.

## Role And Mode

- Implementer: `full-stack-feature-implementer` (React + Vite frontend, Supabase Edge Functions on Deno TypeScript, Supabase Postgres).
- Mode: brownfield. The portal is LIVE. Any real change needs client approval and goes DEV (`develop`, project `zwvjkhtehkpdjjrfyhhv`) first, then PROD (`main`, `fhmdtbvpjqftwsbdihcu`). In this ADLC run no portal file may change.

## Governing Inputs

- Slice LLD: `slices/S07-upload-review/low-level-design.md` (narrowest authoritative contract)
- Backbone: `docs/levisa-adlc-run-backbone.md` sections 3-8, 12-14
- Requirements REQ-022; flows FLOW-007, FLOW-007A, FLOW-002B, FLOW-002C, FLOW-006 (unreadable cheque branch); ACs AC-022-1, AC-022-2, AC-022-3
- Screen mocks: SM-006 `stages/design/ui-design/screen-mocks/SM-006-upload-review.html` (close reference)
- Project charter rules (`CLAUDE.md`): design tokens from `src/tokens.js` only, inline styles, no Tailwind, no TypeScript in `src/`, `callFunction` is the only way the frontend calls edge functions, mutations only through edge functions, Lucide icons, `usePersistentState` for any user-set filter / search / tab.

## Outcome To Deliver

An admin resolves every upload the extraction pipeline could not save automatically (invoice that failed a check, unreadable cheque, failed job): preview the file in-window, correct the fields and save, re-read, or reject with a reason the customer sees.

## Write Scope

- `src/pages/admin/UploadReview.jsx` — Upload Review screen: tabs "Needs review" / "All uploads", filters, ReviewPanel (form, checks, actions), job modal
- `src/components/FileLink.jsx` — In-window "View file" / "Open link" button for the job file
- `src/components/FilePreview.jsx` — In-window PDF iframe, image, Excel/CSV table (SheetJS lazy chunk)
- `src/lib/documentJobs.js` — `REVIEW_JOB_STATUSES` (needs_review, failed), `adminJobStatus`, `jobDisplayStatus`, `customerJobStatus` ("Not accepted" + review note), formatters
- `src/lib/files.js` — `jobFileRef` / `getFileUrl` signed Storage URL with Drive or sheet-link fallback
- `src/pages/admin/AdminApp.jsx` — Nav item `review` ("Upload Review"), live badge (`REVIEW_POLL_MS` = 30000, head count of review statuses), `onChanged` refresh
- `supabase/functions/review-document/index.ts` — Admin API: approve / retry / reject a `document_jobs` row
- `supabase/functions/_shared/documents.ts` — `processJob` used by retry (same pipeline as process-document)
- `supabase/functions/_shared/ingest.ts` — `createInvoice` / `ingestCheque` used by approve (same writes as the automatic path)
- `supabase/functions/_shared/extract.ts` — Normalisers `normalizeInvoiceNumber`, `normalizePo`, `parseDate`, `toNumber` applied to admin-typed fields
- `supabase/functions/_shared/auth.ts` — `requireRole(req, admin, [admin])` guard
- `supabase/migrations/20261124000004_documents_storage.sql` — `document_jobs` table and RLS (admin all, customer read own client)
- `supabase/config.toml` — `[functions.review-document] verify_jwt = true`
- Tests: `adlc/qa-harness/tests/unit/`, `tests/component/`, `tests/deno/` (harness only; never inside the portal tree in this run)

## Implementation Contract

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

## Slice-Specific Rules

- Keep `review-document` as the only write path; never write `document_jobs` from the browser.
- Approve must reuse `createInvoice` / `ingestCheque` so audit rows, ADV and cheque matching behave exactly like the automatic path.
- Retry must call `processJob` (no duplicated extraction logic).
- Reject must notify the customer (audience customer, client_id) only for invoice jobs with a client.
- Keep the badge source = head count of `REVIEW_JOB_STATUSES` with a 30 s visible-tab poll.

## Preservation Rules

- Baseline as-built; no target change approved. Preserve approve/retry/reject semantics, the 409 guard on saved jobs and the customer "Not accepted" wording.
- Do not rename the invoice status enum; do not migrate it without explicit instruction.
- Keep the S00 Shell contract: grouped sidebar (`NAV_GROUPS`), badges, Sign Out at the bottom, hamburger drawer under 760 px, tables wrapped in `overflow-x: auto`.
- Keep `App.jsx` profile fetch keyed on `session.user.id` (no remount on token refresh).
- Update `src/pages/admin/HowItWorks.jsx` whenever a flow, email, timing rule or screen changes (REQ-032).

## Quality Gates And Commands

- Unit: `cd adlc/qa-harness && npm test` (Vitest) and `npm run test:deno` (Deno); keep the expected-failure markers (`it.fails` / `ignore: true` with DEF IDs) until the defect is fixed, then flip them.
- Component: `npm test` (Testing Library) for any new or changed component.
- Browser smoke + accessibility: `npm run test:e2e` (login only); authenticated journeys are manual UAT on DEV.
- Static: root `npm run build` must pass; `npx eslint` on changed files must not add problems above the baseline recorded in `slices/S07-upload-review/implementation-evidence.md`.
- Security: role guard review; `npm audit --omit=dev`; no secret in code or artifacts.

## Project Tool Capability Obligations

- unit-validation: pass — `adlc/qa-harness/tests/unit/documentJobs.test.js` (30 tests: REVIEW statuses, adminJobStatus, jobDisplayStatus, customerJobStatus "Not accepted" + review note) and `tests/unit/files.test.js` (18 tests incl. jobFileRef / getFileUrl) under Vitest 5.1.2, plus `tests/deno/extract_test.ts` (17 tests on the normalisers review-document applies) under deno test 2.9.7; review-document handler itself has no unit test (needs a live Supabase client) — recorded as coverage gap
- component-validation: blocked — no page-level render test; page components need a mocked Supabase client; shared primitive coverage credited to S00 only
- api-contract-validation: pass (guard level) — `tests/deno/auth_test.ts` "requireRole throws 401 for anonymous requests" covers the shared guard review-document uses; live request/response contract is manual on DEV and blocked in this run (needs admin credentials)
- browser-e2e-validation: blocked — the automated smoke covers only the unauthenticated login screen; this slice's admin journey is manual UAT on DEV and was not executed in this run (needs credentials; live email side effects)
- accessibility-validation: blocked — axe-core smoke reaches only the login screen; authenticated screens of this slice were not scanned
- visual-parity-validation: blocked — manual comparison against SM-006 needs an authenticated screenshot, none captured in this run
- security-validation: pass (guard review) — admin role guard / RLS reviewed in code; SAST blocked (tool not selected)
- performance-validation: waived — QA strategy waiver (one customer, low volume)

## Acceptance

- AC-022-1: Approve and save on a corrected invoice job creates the invoice and removes the job from the queue (UAT scenario on DEV)
- AC-022-2: Retry reading re-runs extraction; Reject creates nothing (UAT scenario on DEV)
- AC-022-3: Upload Review nav badge shows the count of jobs waiting for review (manual verification on DEV)

## Known Defects And Gaps To Respect

- GAP-S07-01 (informational): the UI requires a reject note but the API accepts a reject without one (then "Rejected by admin"). As-built; no change proposed.
- Implementation plan and prompt index (03.01 / 03.02) were not read during the original slice run but now exist in `stages/develop/` (refreshed 2026-12-14); the slice-to-mock mapping was taken from backbone section 6, which the implementation plan uses too (SM-006, Authority close reference, Parity Readiness generated).
- Correction (2026-12-14): the `SM-006-upload-review.ui-contract.md` sidecar exists at `stages/design/ui-design/screen-mocks/SM-006-upload-review.ui-contract.md` (produced by 02.08); earlier text saying it was missing is superseded. UI contract continuity is assessed against that sidecar plus `src/tokens.js` and `src/components/ui.jsx`; parity review stays pending (no authenticated screenshot).

## Stop Conditions

- Stop if a change would touch the live portal without client approval.
- Stop if a required behaviour is not described here or in the LLD (do not invent API, persistence or UI states).
- Stop if a change would weaken RLS, a role guard, the outbox dedupe, or the archive-first delete rule.
- Stop if a capability gate listed above cannot be evidenced or explicitly dispositioned.

## Evidence To Produce

- Update `slices/S07-upload-review/implementation-evidence.md` (files changed, commands run with counts, capability dispositions, failed-test classification).
- Write a new run triplet under `slices/S07-upload-review/agent-run-record/RUN-ID/` and update `slices/S07-upload-review/latest-run.md`.
