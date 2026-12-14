# Slice Prompt — S02 Document upload and extraction

Governed implementation prompt for `S02-document-upload-extraction`. It regenerates or extends this slice exactly as built at HEAD `8f2818b`. Owner: `full-stack-feature-implementer` (prompt author role `full-stack-feature-prompt-author`). Tranche: P2.

## Execution Package

- Low-level design (primary contract): `slices/S02-document-upload-extraction/low-level-design.md`
- Plan row: `stages/develop/implementation-plan/implementation-plan.md` slice `S02`
- Backlog row: `stages/develop/prompt-library/prompt-index.md` slice `S02`
- Requirements: REQ-004, REQ-005, REQ-006, REQ-007. Flows: FLOW-002. Acceptance: AC-004-1, AC-004-2, AC-005-1, AC-005-2, AC-005-3, AC-006-1, AC-006-3, AC-007-1, AC-007-2.
- Screen mocks: SM-011 `stages/design/ui-design/screen-mocks/SM-011-customer-my-uploads.html` with UI contract `stages/design/ui-design/screen-mocks/SM-011-customer-my-uploads.ui-contract.md` (close reference)

## Prompt

```text
You are the full-stack-feature-implementer for the Levisa Capital invoice factoring portal (React 19 + Vite 8, plain JSX, inline styles from src/tokens.js, lucide-react; Supabase Postgres + Auth + Storage; Deno TypeScript edge functions).

Target slice: S02 S02-document-upload-extraction — Document upload and extraction.
Outcome: Customer (or admin) uploads invoice files or a Sheet link; the portal reads, validates and saves them or routes them to Upload Review.

HARD CONSTRAINT: the portal is LIVE. Do not modify any portal file, config, dependency or database unless the client (Brian) has approved the change in writing. Without that approval, produce evidence only (tests in adlc/qa-harness/, notes in slices/S02-document-upload-extraction/).

Scope (files owned by this slice):
- src/components/UploadDocumentModal.jsx — upload window: picks files (ACCEPT per kind) or a Google Sheet link (SHEET_RE), queues items, uploads each to Storage then calls process-document; in-window Preview / View file / View existing invoice with Back to upload
- src/components/FilePreview.jsx — PDF iframe, image, Excel/CSV table (SheetJS lazy chunk)
- src/pages/customer/MyUploads.jsx — customer list of document_jobs (kind invoice, newest first, limit 500), persisted search and status filter
- src/lib/documentJobs.js — job status vocab: ADMIN_JOB_STATUS, jobDisplayStatus (added without link shows deleted), customerJobStatus friendly labels, fmtMoney, fmtDateTime, jobFileName
- src/lib/files.js — MAX_UPLOAD_BYTES 25 MB, safeFileName, uploadTarget (invoices CLIENT/uploads/UUID/name; cheques uploads/YYYY-MM/UUID/name), uploadDocumentFile
- supabase/functions/process-document/index.ts — admin or customer; validates kind and source; customer client from owner_id and folder prefix check; inserts document_jobs then processJob
- supabase/functions/_shared/documents.ts — processJob, processInvoice, findDuplicateFile (private)
- supabase/functions/_shared/extract.ts — toNumber, round2, normalizeInvoiceNumber, normalizePo, parseDate, invoiceFromRows, rowsFromSpreadsheet, invoiceFromAi, validateInvoice, allOk, failedSummary
- supabase/functions/_shared/gemini.ts — geminiExtract with fallback model, INVOICE_SCHEMA, INVOICE_INSTRUCTIONS
- supabase/functions/_shared/files.ts — sha256Hex, safeName, extOf, mimeFor, downloadStorage, uploadStorage, convertToPdf, isPdf
- supabase/functions/_shared/composio.ts — Drive export of a Sheet link as xlsx and pdf
- supabase/functions/_shared/ingest.ts — createInvoice (duplicate by invoice_number, 23505 race, audit_logs row)

Contracts to preserve:
- Entry: Customer page key `uploads` (My Uploads) and Upload button on `invoices`; admin upload button on Master (S04) with client picker.
- State boundaries: UploadDocumentModal owns queue state `{key, name, phase, job, error}`, preview state and running/finished flags; MyUploads owns list state with persisted filters `customer.uploads.search` and `customer.uploads.status`.
- Endpoints: Storage upload (bucket invoices) then `POST /functions/v1/process-document`.
- Request body: `{ kind: invoice, storage_path, original_filename, client_id? }` or `{ kind: invoice, sheet_url, client_id? }`.
- Validation: Function: kind must be invoice or cheque; storage_path or sheet_url required; Sheet links only for invoices; customer path must start with CLIENT/uploads/; cheques admin only. Extraction checks (validateInvoice): invoice number pattern, amount above 0, date from 2020 to today + 7 days, PO of 6+ digits, Ryder vendor number when configured, charges + parts = total before taxes, total before taxes + taxes = grand total.
- Response: `{ job }` final document_jobs row with status added, duplicate, needs_review or failed and status_reason.
- Semantics: added = invoice created with status Uploaded (table default); duplicate = same live file hash or invoice number exists; needs_review = a check failed (admin Upload Review, S07); failed = exception.
- Persistence: document_jobs (attempts, file_sha256, extracted, checks, invoice_id), invoices (storage_path, pdf_path, file_sha256, po_number), Storage invoices bucket, notifications (admin on needs_review/failed), audit_logs.
- States: Queue phases queued, uploading, processing, done, error; file over 25 MB rejected client-side; customer sees friendly labels only (Processing, Added, Deleted, Already uploaded, Under review, Not accepted).
- Security: Customer can only write to and process its own folder; status_reason and checks never shown to customers; RLS on document_jobs by client.

Project rules: colours only from src/tokens.js (no hex, no Tailwind); every privileged write through an edge function using the service-role client, reads through the anon client under RLS; callFunction is the only frontend gateway; user-set filters use usePersistentState; background refresh only through useRefreshOnReturn; keep new tables inside overflow-x auto; new outside service = check-connections check + Connections META; any flow, email, timing or screen change also updates HowItWorks.jsx; do not rename the invoice_status enum.

Mock-to-flow placement to keep:
- SM-011: route screen + modal/dialog at customer page key `uploads`; Upload button opens UploadDocumentModal; preview is an in-window state (`MyUploads.jsx`, `UploadDocumentModal.jsx`, `FilePreview.jsx`); preserve S00 shell; S03 Invoices to Advance upload entry

Required project tool capabilities (Validation Capability Independence Rule: evidence from one validation capability must not be used to satisfy another capability):
- unit-validation: required; tool Vitest 3 + jsdom (frontend); deno test (backend); family mixed (React + Deno TypeScript); checks `tests/unit/documentJobs.test.js`, `tests/unit/files.test.js` (uploadTarget, uploadDocumentFile, existingFileRef), `tests/deno/extract_test.ts` (invoice parsers, validateInvoice, normalizePo), `tests/deno/files_test.ts` (sha256Hex, mimeFor, isPdf); status ready
- component-validation: required; tool Vitest + @testing-library/react; family React; checks render test of the slice screens (not authored in CR-001); status blocked
- api-contract-validation: required; tool deno test (guard level); family Node (Deno TypeScript variant, deno test); checks request-contract test of the slice edge functions; status blocked
- browser-e2e-validation: required; tool playwright-core + local Chromium; family browser; checks authenticated journey (manual UAT on DEV); status blocked
- accessibility-validation: required; tool axe-core via playwright-core; family browser; checks axe on authenticated screen (not automatable this cycle); status blocked
- visual-parity-validation: required; tool playwright-core screenshots + human review; family browser; checks screenshot vs SM-011; status ready
- security-static-analysis: recommended; tool TBD (selection-pending); family selection-pending; checks SAST and secrets scanning; status selection-pending
- security-validation: required; tool deno guard tests + npm audit + manual DEV RLS probes; family security; checks role guards, ownership checks, RLS probe, dependency audit; status ready
- test-data-management: required; tool harness fixtures + `scripts/clone-prod-to-dev.ps1`; family PostgreSQL; checks fixtures are synthetic; no PROD data in git; status ready
- data-quality-validation: required; tool deno test on validators; family Node (Deno TypeScript variant, deno test); checks validators, normalisers, parsers; status ready
- performance-validation: not-applicable; tool not-applicable; family performance; checks none; status waived

Commands (run in adlc/qa-harness): npm test, npm run test:deno, npm run test:e2e, npm run quality; root: npm run build, npm run lint (baseline 84 errors).

Known accepted risks (do not fix without client approval): none for this slice.

Stop and record a blocker when: a change would touch a portal file without client approval; a mapped mock or UI contract conflicts with the as-built screen; a required capability has no selected tool; a requirement conflicts with code (see LLD Risks And TBDs).

Output: update slices/S02-document-upload-extraction/implementation-evidence.md (files, commands, per-capability result lines, failed-test disposition, mock parity, review evidence) and a run triplet under slices/S02-document-upload-extraction/agent-run-record/RUN-ID/.
```

## Acceptance And Regression Obligations

- AC-004-1: PDF, image, Excel/CSV and Sheet link accepted, several files per action (UAT scenario)
- AC-004-2: Customer file lands in its own client folder (automated test)
- AC-005-1: Passing file creates one Uploaded invoice (UAT scenario)
- AC-005-2: Arithmetic mismatch routes to Upload Review (automated test)
- AC-005-3: Letter O PO stored with leading 0 (automated test)
- AC-006-1: Same live file hash marks Duplicate (UAT scenario)
- AC-006-3: Same file accepted after the original invoice is deleted (UAT scenario)
- AC-007-1: My Uploads shows friendly outcomes (automated test)
- AC-007-2: Preview opens inside the window with Back to upload (UAT scenario)
- REG-0021: Invoice validation rules and PO normalisation — `tests/deno/extract_test.ts`
- REG-0022: Job status wording for admin and customer — `tests/unit/documentJobs.test.js`
- REG-0023: Gemini and converter extraction end to end — manual DEV upload set

## Open Items Carried Into The Prompt

- Gemini misreads are contained by validateInvoice; arithmetic check skipped (fails closed) when charge lines are unreadable.
- Admin upload without client_id falls back to the first client by created_at.
