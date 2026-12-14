# Implementation Prompt — S11 Past and deleted invoices

Governed prompt for regenerating or extending slice `S11-past-deleted-invoices` (feature F11, tranche P3). The as-built code at HEAD `8f2818b` is the reference implementation; this prompt describes it precisely enough to rebuild it or to change it safely.

## Role And Mode

- Implementer: `full-stack-feature-implementer` (React + Vite frontend, Supabase Edge Functions on Deno TypeScript, Supabase Postgres).
- Mode: brownfield. The portal is LIVE. Any real change needs client approval and goes DEV (`develop`, project `zwvjkhtehkpdjjrfyhhv`) first, then PROD (`main`, `fhmdtbvpjqftwsbdihcu`). In this ADLC run no portal file may change.

## Governing Inputs

- Slice LLD: `slices/S11-past-deleted-invoices/low-level-design.md` (narrowest authoritative contract)
- Backbone: `docs/levisa-adlc-run-backbone.md` sections 3-8, 12-14
- Requirements REQ-031, REQ-016 (archive feed); flows FLOW-008 (steps 5-6), FLOW-008B, FLOW-003D; ACs AC-031-1, AC-031-2
- Screen mocks: none mapped
- Project charter rules (`CLAUDE.md`): design tokens from `src/tokens.js` only, inline styles, no Tailwind, no TypeScript in `src/`, `callFunction` is the only way the frontend calls edge functions, mutations only through edge functions, Lucide icons, `usePersistentState` for any user-set filter / search / tab.

## Outcome To Deliver

The admin can browse finished invoices (Paid, Void, Cancelled) separately from the live Master list, see whether each came from a portal upload or from the pre-portal Drive folder, and restore an invoice that a customer or admin deleted.

## Write Scope

- `src/pages/admin/PastInvoices.jsx` — Past Invoices: `PAST_STATUSES` = Paid, Void, Cancelled; tabs all / paid / void; Source filter "Before portal uploads" / "Portal uploads"; search; local paging; file links
- `src/pages/admin/DeletedInvoices.jsx` — Deleted Invoices: archive list, search, restore confirmation modal
- `supabase/functions/restore-invoice/index.ts` — Admin API `{ deleted_id }` → RPC `restore_deleted_invoice` → audit row + customer notification
- `supabase/migrations/20261124000003_deleted_invoices.sql` — `deleted_invoices` (snapshot, `status_at_delete`, `restored_at`, `restored_by`), admin-only RLS, backfill from `audit_logs`
- `supabase/migrations/20261124000005_restore_invoice.sql` — `restore_deleted_invoice(uuid, uuid)` security definer, executable by service_role only
- `src/components/FileLink.jsx / src/lib/files.js` — `invoiceFileRef` signed URL with Drive fallback
- Tests: `adlc/qa-harness/tests/unit/`, `tests/component/`, `tests/deno/` (harness only; never inside the portal tree in this run)

## Implementation Contract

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

## Slice-Specific Rules

- Every delete path archives to `deleted_invoices` BEFORE deleting; restore goes only through `restore-invoice` → `restore_deleted_invoice`.
- Keep the restore limitation visible in the UI copy (cascaded history is not restored).
- Past Invoices stays read-only.

## Preservation Rules

- Baseline as-built; no target change approved. Preserve archive-first semantics and the documented limitation that cascaded history (timeline, cheque_invoices, Ryder history, needs_attention) is not restored.
- Do not rename the invoice status enum; do not migrate it without explicit instruction.
- Keep the S00 Shell contract: grouped sidebar (`NAV_GROUPS`), badges, Sign Out at the bottom, hamburger drawer under 760 px, tables wrapped in `overflow-x: auto`.
- Keep `App.jsx` profile fetch keyed on `session.user.id` (no remount on token refresh).
- Update `src/pages/admin/HowItWorks.jsx` whenever a flow, email, timing rule or screen changes (REQ-032).

## Quality Gates And Commands

- Unit: `cd adlc/qa-harness && npm test` (Vitest) and `npm run test:deno` (Deno); keep the expected-failure markers (`it.fails` / `ignore: true` with DEF IDs) until the defect is fixed, then flip them.
- Component: `npm test` (Testing Library) for any new or changed component.
- Browser smoke + accessibility: `npm run test:e2e` (login only); authenticated journeys are manual UAT on DEV.
- Static: root `npm run build` must pass; `npx eslint` on changed files must not add problems above the baseline recorded in `slices/S11-past-deleted-invoices/implementation-evidence.md`.
- Security: role guard review; `npm audit --omit=dev`; no secret in code or artifacts.

## Project Tool Capability Obligations

- unit-validation: pass — `adlc/qa-harness/tests/unit/files.test.js` (18 passed, incl. invoiceFileRef prefers the PDF copy with Drive fallback and getFileUrl signed-URL fallbacks used by both lists) and `tests/unit/usePersistentState.test.js` (6 passed, persisted tab / source / search) under Vitest 5.1.2; the restore RPC and function need a database and have no unit test — coverage gap recorded
- component-validation: blocked — no page-level render test; page components need a mocked Supabase client; shared primitive coverage credited to S00 only
- api-contract-validation: pass (guard level) — `tests/deno/auth_test.ts` requireRole throws 401 for anonymous requests (guard used by restore-invoice); the live 409 / 400 contract is manual on DEV and blocked in this run
- browser-e2e-validation: blocked — the automated smoke covers only the unauthenticated login screen; this slice's admin journey is manual UAT on DEV and was not executed in this run (needs credentials; live email side effects)
- accessibility-validation: blocked — axe-core smoke reaches only the login screen; authenticated screens of this slice were not scanned
- visual-parity-validation: not-applicable — no screen mock is mapped to this feature in backbone section 6
- security-validation: pass (guard review) — admin role guard / RLS reviewed in code; SAST blocked (tool not selected)
- performance-validation: waived — QA strategy waiver (one customer, low volume)

## Acceptance

- AC-031-1: Past Invoices lists only Paid, Void and Cancelled invoices (design review of query + manual verification)
- AC-031-2: Restoring a deleted invoice recreates it in Master; timeline, cheque links and Ryder history are not restored (UAT scenario on DEV)

## Known Defects And Gaps To Respect

- The function header comment says it restores an invoice "the customer deleted"; as built it restores any archived invoice, including admin bulk deletes (S04). Documentation drift only.
- No screen mock is mapped to F11 (backbone section 6); visual parity is not-applicable.

## Stop Conditions

- Stop if a change would touch the live portal without client approval.
- Stop if a required behaviour is not described here or in the LLD (do not invent API, persistence or UI states).
- Stop if a change would weaken RLS, a role guard, the outbox dedupe, or the archive-first delete rule.
- Stop if a capability gate listed above cannot be evidenced or explicitly dispositioned.

## Evidence To Produce

- Update `slices/S11-past-deleted-invoices/implementation-evidence.md` (files changed, commands run with counts, capability dispositions, failed-test classification).
- Write a new run triplet under `slices/S11-past-deleted-invoices/agent-run-record/RUN-ID/` and update `slices/S11-past-deleted-invoices/latest-run.md`.
