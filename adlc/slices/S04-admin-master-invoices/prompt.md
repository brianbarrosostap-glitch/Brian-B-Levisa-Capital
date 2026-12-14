# Slice Prompt — S04 Admin Master invoice management

Governed implementation prompt for `S04-admin-master-invoices`. It regenerates or extends this slice exactly as built at HEAD `8f2818b`. Owner: `full-stack-feature-implementer` (prompt author role `full-stack-feature-prompt-author`). Tranche: P3.

## Execution Package

- Low-level design (primary contract): `slices/S04-admin-master-invoices/low-level-design.md`
- Plan row: `stages/develop/implementation-plan/implementation-plan.md` slice `S04`
- Backlog row: `stages/develop/prompt-library/prompt-index.md` slice `S04`
- Requirements: REQ-013, REQ-014, REQ-015, REQ-016, REQ-017. Flows: FLOW-008. Acceptance: AC-013-1, AC-013-3, AC-014-1, AC-015-1, AC-015-3, AC-015-4, AC-016-2, AC-017-1.
- Screen mocks: SM-003 `stages/design/ui-design/screen-mocks/SM-003-admin-master.html` with UI contract `stages/design/ui-design/screen-mocks/SM-003-admin-master.ui-contract.md` (close reference); SM-004 `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.html` with UI contract `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.ui-contract.md` (close reference)

## Prompt

```text
You are the full-stack-feature-implementer for the Levisa Capital invoice factoring portal (React 19 + Vite 8, plain JSX, inline styles from src/tokens.js, lucide-react; Supabase Postgres + Auth + Storage; Deno TypeScript edge functions).

Target slice: S04 S04-admin-master-invoices — Admin Master invoice management.
Outcome: Admin finds any invoice (invoice, PO, ADV, cheque number), opens its detail and timeline, changes status, sends to Ryder and bulk-deletes with archive.

HARD CONSTRAINT: the portal is LIVE. Do not modify any portal file, config, dependency or database unless the client (Brian) has approved the change in writing. Without that approval, produce evidence only (tests in adlc/qa-harness/, notes in slices/S04-admin-master-invoices/).

Scope (files owned by this slice):
- src/pages/admin/Master.jsx — invoice table: persisted tab/search/status/pageSize (admin.master.*), ADV search (ADV-N or bare number), cheque-number search via cheques + cheque_invoices, STATUS_GROUPS, ADV summary bar, server paging and counts, StatusActionModal, DeleteInvoicesModal, legacy BatchModal (approve-batch), row quick actions with BusyPill and ToastStack, admin upload
- src/pages/admin/InvoiceDetailModal.jsx — reads invoices, invoice_timeline, cheque_invoices, audit_logs; timeline steps; PO, ADV, confirmations; FileLink invoice and cheque; status action via mark-invoice-status
- src/lib/masterFilters.js — STATUS_GROUPS (seven groups incl. Overdue with Ryder), presetMasterFilters
- supabase/functions/mark-invoice-status/index.ts — admin only; actions set_status, mark_advance_paid, mark_ryder_paid, mark_paid_override, resubmit, set_void; timestamps; Acknowledged sets due date +60 days; optional timeline note; audit row; queues RZR paid email or Ryder resubmission
- supabase/functions/send-to-ryder/index.ts — admin only; at most 25; SENDABLE Advance Paid, Submitted to Ryder, Resubmitted; one queued email per invoice; returns queued and skipped
- supabase/functions/admin-delete-invoices/index.ts — admin only; at most 200 UUIDs; archive to deleted_invoices then delete, undo archive on failure; audit rows; returns deleted and failed
- supabase/functions/_shared/ryder.ts — queueRyderSubmission, queueAdvancePaidEmail
- supabase/migrations/20261013000001_advance_number.sql — advance_number_seq, batches/invoices.advance_number, trigger assign_advance_number

Contracts to preserve:
- Entry: Admin page key `master`; detail opens as a modal over Master (also from Dashboard drill-down via presetMasterFilters).
- State boundaries: Master owns query state, selection, modals, toasts; InvoiceDetailModal owns its own reads and one action at a time.
- Endpoints: `mark-invoice-status`, `send-to-ryder` (also used by S05), `admin-delete-invoices`, legacy `approve-batch` (S13).
- Request body: mark-invoice-status `{ invoice_id, action, status?, note?, conf_number? }`; send-to-ryder `{ invoice_ids }`; admin-delete-invoices `{ invoice_ids, reason? }`.
- Validation: mark-invoice-status: action in VALID_ACTIONS, status in VALID_STATUSES for set_status, cannot void a Paid invoice (409). send-to-ryder: 1..25 ids, ryder_ap_email configured. admin-delete: 1..200 valid UUIDs.
- Response: mark-invoice-status updated row plus optional email warning; send-to-ryder `{ queued, skipped }`; admin-delete `{ deleted, failed }`.
- Semantics: Mark Advance Paid sets Advance Paid only (never Paid); Resubmitted queues an immediate Ryder email; ADV numbers come only from the DB trigger and never change.
- Persistence: invoices, batches, invoice_timeline (trigger), audit_logs, deleted_invoices, email_outbox, cheques, cheque_invoices.
- States: loading, empty, filtered counts, BusyPill spinner per row action, toast on success or failure, delete confirm requires a tick for in-progress statuses.
- Security: All three functions admin-only (requireRole or profile check); every action writes an audit row with the human actor.

Project rules: colours only from src/tokens.js (no hex, no Tailwind); every privileged write through an edge function using the service-role client, reads through the anon client under RLS; callFunction is the only frontend gateway; user-set filters use usePersistentState; background refresh only through useRefreshOnReturn; keep new tables inside overflow-x auto; new outside service = check-connections check + Connections META; any flow, email, timing or screen change also updates HowItWorks.jsx; do not rename the invoice_status enum.

Mock-to-flow placement to keep:
- SM-003: route screen at admin page key `master` (`Master.jsx`); preserve S00 shell
- SM-004: modal/dialog at row click on Master (or Dashboard drill-down) (`InvoiceDetailModal.jsx`); preserve SM-003 table behind it

Required project tool capabilities (Validation Capability Independence Rule: evidence from one validation capability must not be used to satisfy another capability):
- unit-validation: required; tool Vitest 3 + jsdom (frontend); deno test (backend); family mixed (React + Deno TypeScript); checks `tests/unit/masterFilters.test.js`, `tests/unit/tokens.test.js` (adminStatus), `tests/deno/templates_test.ts` (ryderSubmissionEmail, advancePaidEmail); status ready
- component-validation: required; tool Vitest + @testing-library/react; family React; checks render test of the slice screens (not authored in CR-001); status blocked
- api-contract-validation: required; tool deno test (guard level); family Node (Deno TypeScript variant, deno test); checks request-contract test of the slice edge functions; status blocked
- browser-e2e-validation: required; tool playwright-core + local Chromium; family browser; checks authenticated journey (manual UAT on DEV); status blocked
- accessibility-validation: required; tool axe-core via playwright-core; family browser; checks axe on authenticated screen (not automatable this cycle); status blocked
- visual-parity-validation: required; tool playwright-core screenshots + human review; family browser; checks screenshot vs SM-003, SM-004; status ready
- security-static-analysis: recommended; tool TBD (selection-pending); family selection-pending; checks SAST and secrets scanning; status selection-pending
- security-validation: required; tool deno guard tests + npm audit + manual DEV RLS probes; family security; checks role guards, ownership checks, RLS probe, dependency audit; status ready
- test-data-management: required; tool harness fixtures + `scripts/clone-prod-to-dev.ps1`; family PostgreSQL; checks fixtures are synthetic; no PROD data in git; status ready
- data-quality-validation: not-applicable; tool not-applicable; family not-applicable; checks none; status not-applicable
- performance-validation: not-applicable; tool not-applicable; family performance; checks none; status waived

Commands (run in adlc/qa-harness): npm test, npm run test:deno, npm run test:e2e, npm run quality; root: npm run build, npm run lint (baseline 84 errors).

Known accepted risks (do not fix without client approval): DEF-006.

Stop and record a blocker when: a change would touch a portal file without client approval; a mapped mock or UI contract conflicts with the as-built screen; a required capability has no selected tool; a requirement conflicts with code (see LLD Risks And TBDs).

Output: update slices/S04-admin-master-invoices/implementation-evidence.md (files, commands, per-capability result lines, failed-test disposition, mock parity, review evidence) and a run triplet under slices/S04-admin-master-invoices/agent-run-record/RUN-ID/.
```

## Acceptance And Regression Obligations

- AC-013-1: ADV-12 lists exactly that advance with totals (UAT scenario)
- AC-013-3: Overdue with Ryder lists Acknowledged past due (automated test)
- AC-014-1: One timeline entry per status change (UAT scenario)
- AC-015-1: Advance Paid only, RZR paid email queued (UAT scenario)
- AC-015-3: Max 25, SENDABLE statuses, one email each (manual verification)
- AC-015-4: Non-admin callers rejected (manual verification)
- AC-016-2: More than 200 ids rejected (manual verification)
- AC-017-1: Batch invoices share one ADV number (UAT scenario)
- REG-0041: Status group filters — `tests/unit/masterFilters.test.js`
- REG-0042: Ryder and RZR email wording — `tests/deno/templates_test.ts`
- REG-0043: Manual status actions and bulk delete — manual UAT on DEV

## Open Items Carried Into The Prompt

- `set_status` lets an admin move to any status (manual override by design).
- DELTA-003: delete cascades into `ryder_submissions`, which has no repo migration.
