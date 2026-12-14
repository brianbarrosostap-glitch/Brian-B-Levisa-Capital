# Slice Prompt — S03 Customer advance request

Governed implementation prompt for `S03-customer-advance-request`. It regenerates or extends this slice exactly as built at HEAD `8f2818b`. Owner: `full-stack-feature-implementer` (prompt author role `full-stack-feature-prompt-author`). Tranche: P2.

## Execution Package

- Low-level design (primary contract): `slices/S03-customer-advance-request/low-level-design.md`
- Plan row: `stages/develop/implementation-plan/implementation-plan.md` slice `S03`
- Backlog row: `stages/develop/prompt-library/prompt-index.md` slice `S03`
- Requirements: REQ-008, REQ-009, REQ-011, REQ-012. Flows: FLOW-003, FLOW-004. Acceptance: AC-008-1, AC-008-2, AC-008-3, AC-009-1, AC-009-2, AC-011-2, AC-011-3, AC-012-1, AC-012-2.
- Screen mocks: SM-009 `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.html` with UI contract `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.ui-contract.md` (close reference); SM-010 `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.html` with UI contract `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.ui-contract.md` (close reference)

## Prompt

```text
You are the full-stack-feature-implementer for the Levisa Capital invoice factoring portal (React 19 + Vite 8, plain JSX, inline styles from src/tokens.js, lucide-react; Supabase Postgres + Auth + Storage; Deno TypeScript edge functions).

Target slice: S03 S03-customer-advance-request — Customer advance request.
Outcome: Customer selects Uploaded/Eligible invoices and submits an advance request; RZR is emailed; customer sees only friendly statuses.

HARD CONSTRAINT: the portal is LIVE. Do not modify any portal file, config, dependency or database unless the client (Brian) has approved the change in writing. Without that approval, produce evidence only (tests in adlc/qa-harness/, notes in slices/S03-customer-advance-request/).

Scope (files owned by this slice):
- src/pages/customer/InvoicesToAdvance.jsx — lists own Uploaded/Eligible invoices, multi-select, submit modal (submit-advance-request), remove modal (delete-invoice), upload entry
- src/pages/customer/AdvancedInvoices.jsx — own invoices with submitted_at, customerStatus badges, APPROVED list gates the 97% advance, persisted search/status/period/pageSize, mobile cards
- supabase/functions/submit-advance-request/index.ts — customer only; ownership + Uploaded/Eligible check (422); REQ-YYYY-NNN; batch Pending; invoices Payment Requested; audit; admin notification; queues payment_request email (dedupe payment_request:BATCH) and kicks the outbox
- supabase/functions/delete-invoice/index.ts — customer only; own invoice; Uploaded/Eligible only (409); snapshot to deleted_invoices then delete; undo archive on failure; admin notification
- supabase/functions/_shared/templates.ts — paymentRequestEmail, paymentRequestSubject
- src/tokens.js — CUSTOMER_STATUS_LABEL and customerStatus() (shared with S00)

Contracts to preserve:
- Entry: Customer page keys `invoices` (Invoices to Advance) and `advanced` (Advanced Invoices).
- State boundaries: InvoicesToAdvance state: invoices, selected Set, submit and remove modals, clientId, upload modal. AdvancedInvoices state: invoices plus persisted filters `customer.advanced.search/status/period/pageSize`.
- Endpoints: `POST /functions/v1/submit-advance-request`; `POST /functions/v1/delete-invoice`.
- Request body: submit: `{ invoice_ids: [uuid] }`; delete: `{ invoice_id }`.
- Validation: submit: 401 no user, 403 not customer, 400 empty ids, 404 no client, 422 when any invoice is not own or not Uploaded/Eligible. delete: 403/404 ownership, 409 status not deletable.
- Response: submit `{ success, batch, email_queued }`; delete success JSON; errors `{ error }`.
- Semantics: email_queued false means the batch exists but the RZR email failed to queue; admin gets a notification instead. After the email is sent the S08 after-send hook moves invoices to Advance Confirmed and the batch to Approved.
- Persistence: batches (request_number, client_id, status), invoices (status, batch_id, submitted_at), email_outbox, deleted_invoices, notifications, audit_logs.
- States: loading, empty, error banners in modals; 97% advance shows a dash until status is in APPROVED.
- Security: Ryder-free customer UI (REQ-011); ownership checked server-side; DEF-006 means `v_invoices` is readable with the anon key even though the customer pages query the `invoices` table under RLS.

Project rules: colours only from src/tokens.js (no hex, no Tailwind); every privileged write through an edge function using the service-role client, reads through the anon client under RLS; callFunction is the only frontend gateway; user-set filters use usePersistentState; background refresh only through useRefreshOnReturn; keep new tables inside overflow-x auto; new outside service = check-connections check + Connections META; any flow, email, timing or screen change also updates HowItWorks.jsx; do not rename the invoice_status enum.

Mock-to-flow placement to keep:
- SM-009: route screen + modal/dialog at customer page key `invoices`; submit and remove are modals (`InvoicesToAdvance.jsx`); preserve S02 upload entry
- SM-010: route screen at customer page key `advanced` (`AdvancedInvoices.jsx`); preserve S00 shell

Required project tool capabilities (Validation Capability Independence Rule: evidence from one validation capability must not be used to satisfy another capability):
- unit-validation: required; tool Vitest 3 + jsdom (frontend); deno test (backend); family mixed (React + Deno TypeScript); checks `tests/unit/tokens.test.js` (customerStatus), `tests/deno/templates_test.ts` (paymentRequestEmail, paymentRequestSubject); status ready
- component-validation: required; tool Vitest + @testing-library/react; family React; checks render test of the slice screens (not authored in CR-001); status blocked
- api-contract-validation: required; tool deno test (guard level); family Node (Deno TypeScript variant, deno test); checks request-contract test of the slice edge functions; status blocked
- browser-e2e-validation: required; tool playwright-core + local Chromium; family browser; checks authenticated journey (manual UAT on DEV); status blocked
- accessibility-validation: required; tool axe-core via playwright-core; family browser; checks axe on authenticated screen (not automatable this cycle); status blocked
- visual-parity-validation: required; tool playwright-core screenshots + human review; family browser; checks screenshot vs SM-009, SM-010; status ready
- security-static-analysis: recommended; tool TBD (selection-pending); family selection-pending; checks SAST and secrets scanning; status selection-pending
- security-validation: required; tool deno guard tests + npm audit + manual DEV RLS probes; family security; checks role guards, ownership checks, RLS probe, dependency audit; status ready
- test-data-management: required; tool harness fixtures + `scripts/clone-prod-to-dev.ps1`; family PostgreSQL; checks fixtures are synthetic; no PROD data in git; status ready
- data-quality-validation: not-applicable; tool not-applicable; family not-applicable; checks none; status not-applicable
- performance-validation: not-applicable; tool not-applicable; family performance; checks none; status waived

Commands (run in adlc/qa-harness): npm test, npm run test:deno, npm run test:e2e, npm run quality; root: npm run build, npm run lint (baseline 84 errors).

Known accepted risks (do not fix without client approval): DEF-001, DEF-003, DEF-006.

Stop and record a blocker when: a change would touch a portal file without client approval; a mapped mock or UI contract conflicts with the as-built screen; a required capability has no selected tool; a requirement conflicts with code (see LLD Risks And TBDs).

Output: update slices/S03-customer-advance-request/implementation-evidence.md (files, commands, per-capability result lines, failed-test disposition, mock parity, review evidence) and a run triplet under slices/S03-customer-advance-request/agent-run-record/RUN-ID/.
```

## Acceptance And Regression Obligations

- AC-008-1: Only Uploaded/Eligible can be selected (manual verification)
- AC-008-2: One REQ-YYYY-NNN batch per submit (UAT scenario)
- AC-008-3: Payment Requested shown as Submitted (automated test)
- AC-009-1: Payment-request email with invoice, PO, amount, 97% table (automated test)
- AC-009-2: Sent email moves invoices to Advance Confirmed, batch Approved (UAT scenario)
- AC-011-2: Every customer status uses CUSTOMER_STATUS_LABEL (automated test)
- AC-011-3: 97% shows a dash before approval (manual verification)
- AC-012-1: Remove only for Uploaded/Eligible (manual verification)
- AC-012-2: Removed invoice snapshotted to deleted_invoices (UAT scenario)
- REG-0031: Customer status wording — `tests/unit/tokens.test.js`
- REG-0032: Payment-request subject round-trips for RZR reply matching — `tests/deno/templates_test.ts`
- REG-0033: Submit to Advance Confirmed via email send — manual UAT on DEV

## Open Items Carried Into The Prompt

- Source conflict: charter says customer remove is UI-only in localStorage `customer.hiddenInvoices`; as-built code has no such key and calls `delete-invoice` (archive-first DB delete). REQ-012 wording vs AC-012-1/2 to be reconciled by business-analyst.
- GAP-FLOW-01: guide says delete only at Uploaded; code allows Uploaded and Eligible.
- GAP-FLOW-02 / DELTA-002: no `agree-advance` function or Agree button; agreement only by RZR email reply (S08).
- REQ number = count of batches this year + 1; a deleted batch could reuse a number (observation, not a registered defect).
