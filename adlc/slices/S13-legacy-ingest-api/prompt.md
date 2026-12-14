# Implementation Prompt — S13 Legacy ingest API

Governed prompt for regenerating or extending slice `S13-legacy-ingest-api` (feature F13, tranche P5). The as-built code at HEAD `8f2818b` is the reference implementation; this prompt describes it precisely enough to rebuild it or to change it safely.

## Role And Mode

- Implementer: `full-stack-feature-implementer` (React + Vite frontend, Supabase Edge Functions on Deno TypeScript, Supabase Postgres).
- Mode: brownfield. The portal is LIVE. Any real change needs client approval and goes DEV (`develop`, project `zwvjkhtehkpdjjrfyhhv`) first, then PROD (`main`, `fhmdtbvpjqftwsbdihcu`). In this ADLC run no portal file may change.

## Governing Inputs

- Slice LLD: `slices/S13-legacy-ingest-api/low-level-design.md` (narrowest authoritative contract)
- Backbone: `docs/levisa-adlc-run-backbone.md` sections 3-8, 12-14
- Requirements REQ-033; flows FLOW-011, FLOW-011A; ACs AC-033-1, AC-033-2, AC-033-3
- Screen mocks: none mapped
- Project charter rules (`CLAUDE.md`): design tokens from `src/tokens.js` only, inline styles, no Tailwind, no TypeScript in `src/`, `callFunction` is the only way the frontend calls edge functions, mutations only through edge functions, Lucide icons, `usePersistentState` for any user-set filter / search / tab.

## Outcome To Deliver

Until the n8n cutover completes, the legacy n8n workflows can still record invoices, cheques and confirmations through service-role machine endpoints with the same persisted outcome as the portal path; admin legacy helpers (match-confirmation, approve-batch) and the one-time Drive → Storage import stay available.

## Write Scope

- `supabase/functions/ingest-invoice/index.ts` — Service-role upsert of an invoice by `invoice_number` with Drive handle, PO, client resolution; needs_attention / audit rows
- `supabase/functions/ingest-check/index.ts` — Service-role cheque insert, match by invoice number, `cheque_invoices`, non-terminal matched invoices → Paid, unmatched / unreadable → cheque-only needs_attention
- `supabase/functions/ingest-confirmation/index.ts` — Service-role customer / Ryder confirmation by invoice number
- `supabase/functions/match-confirmation/index.ts` — Admin: link conf # or cheque # to an invoice from a needs_attention row, advance status, resolve the row
- `supabase/functions/approve-batch/index.ts` — Admin: approve / exclude invoices of a batch (keeps Advance Confirmed), customer notification; still called by Master.jsx legacy batch modal
- `supabase/functions/import-drive-files/index.ts` — Internal or admin: one-time Drive → Storage copy in batches, returns `{ imported, failed, remaining }`
- `supabase/functions/*/deno.json + deno.lock` — Per-function import map (`@supabase/supabase-js` → `npm:@supabase/supabase-js@2`) so each bundles on deploy
- `supabase/config.toml` — `verify_jwt = false` for ingest-invoice, ingest-check, ingest-confirmation, import-drive-files; `true` for match-confirmation, approve-batch
- Tests: `adlc/qa-harness/tests/unit/`, `tests/component/`, `tests/deno/` (harness only; never inside the portal tree in this run)

## Implementation Contract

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

## Slice-Specific Rules

- Do not change ingest request bodies before cutover; n8n depends on them.
- Each function keeps its own `deno.json` import map or it will not bundle.
- If the guard is touched (only with client approval), accept only the exact injected key or verify the JWT signature (REM-007 design).
- After GO_LIVE step 8 these functions become regression-only and are then retired (TBD-08).

## Preservation Rules

- Baseline as-built; legacy surface frozen and scheduled for retirement after cutover (SOL-OPEN-002, TBD-08). No target change approved.
- Do not rename the invoice status enum; do not migrate it without explicit instruction.
- Keep the S00 Shell contract: grouped sidebar (`NAV_GROUPS`), badges, Sign Out at the bottom, hamburger drawer under 760 px, tables wrapped in `overflow-x: auto`.
- Keep `App.jsx` profile fetch keyed on `session.user.id` (no remount on token refresh).
- Update `src/pages/admin/HowItWorks.jsx` whenever a flow, email, timing rule or screen changes (REQ-032).

## Quality Gates And Commands

- Unit: `cd adlc/qa-harness && npm test` (Vitest) and `npm run test:deno` (Deno); keep the expected-failure markers (`it.fails` / `ignore: true` with DEF IDs) until the defect is fixed, then flip them.
- Component: `npm test` (Testing Library) for any new or changed component.
- Browser smoke + accessibility: `npm run test:e2e` (login only); authenticated journeys are manual UAT on DEV.
- Static: root `npm run build` must pass; `npx eslint` on changed files must not add problems above the baseline recorded in `slices/S13-legacy-ingest-api/implementation-evidence.md`.
- Security: role guard review; `npm audit --omit=dev`; no secret in code or artifacts.

## Project Tool Capability Obligations

- unit-validation: blocked — the ingest guard (`isServiceRole`) and handlers are module-private in files that call Deno.serve on import, so `deno test` cannot import them without changing portal code (portal is live, CR-001 forbids edits); owner qa-architect with client approval; downstream impact: DEF-007 evidenced by code review only. The shared guard used by import-drive-files is covered by `adlc/qa-harness/tests/deno/auth_test.ts` (7 passed)
- component-validation: not-applicable — no UI surface in this slice (machine API; Master.jsx batch modal belongs to S04)
- api-contract-validation: blocked — guard-level contract test not possible without exporting the guard (portal change); live probe on DEV with anon vs service-role key is manual and was not executed in this run (needs the service-role key, operator-held); DEF-007 confirmed by code review
- browser-e2e-validation: not-applicable — machine API with no browser surface
- accessibility-validation: not-applicable — no UI
- visual-parity-validation: not-applicable — no UI
- security-validation: fail — DEF-007 (high) unsigned service_role JWT accepted; open — accepted risk (client decision 2026-12-14)
- performance-validation: waived — QA strategy waiver (one customer, low volume)

## Acceptance

- AC-033-1: An ingest-* call with the anon key or a user JWT returns 403; the service_role key or a service_role JWT succeeds (code review (guard not importable); live probe manual on DEV)
- AC-033-2: ingest-confirmation kind ryder stamps ryder_confirmed_at and conf number and advances Submitted to Ryder to Acknowledged, matching by invoice number only (code review + manual on DEV)
- AC-033-3: import-drive-files reports a remaining count that reaches 0 when all files are copied (manual on DEV / PROD cutover step 7)

## Known Defects And Gaps To Respect

- DEF-007 (high, security): signature not verified in `isServiceRole` fallback (ingest-invoice, ingest-check, ingest-confirmation). Open — accepted risk (client decision 2026-12-14).
- GAP-S13-01 (as-built vs AC-033-2): ingest-confirmation kind ryder moves ANY non-terminal status to Acknowledged, not only Submitted to Ryder.
- DEF-009 (medium; was GAP-S13-02): the code comment said `ryder_submitted_at` is stamped "if it wasn't set", but the code set `update.ryder_submitted_at = now` unconditionally, overwriting the real submission time used for days-out math. Registered as DEF-009; fix approved by the user 2026-12-14 (CR-004, change slice `CS-002-ingest-confirmation-submitted-at`, REM-009 `fix-existing-slice`). Change made in the working tree (`supabase/functions/ingest-confirmation/index.ts`: select adds `ryder_submitted_at`; `if (!inv.ryder_submitted_at) update.ryder_submitted_at = now`; 3 insertions, 2 deletions; `deno check --no-lock` passes). Status `fixed-pending-retest`: not committed, not deployed; retest TS-04-api-contract on DEV after deploy (05.05). No longer an open candidate.
- The isServiceRole guard is a module-private function inside a file that calls `Deno.serve` at load time, so it cannot be imported by `deno test` without a portal change; unit and api-contract tests for this guard are blocked (portal is live, no code change).

## Stop Conditions

- Stop if a change would touch the live portal without client approval.
- Stop if a required behaviour is not described here or in the LLD (do not invent API, persistence or UI states).
- Stop if a change would weaken RLS, a role guard, the outbox dedupe, or the archive-first delete rule.
- Stop if a capability gate listed above cannot be evidenced or explicitly dispositioned.

## Evidence To Produce

- Update `slices/S13-legacy-ingest-api/implementation-evidence.md` (files changed, commands run with counts, capability dispositions, failed-test classification).
- Write a new run triplet under `slices/S13-legacy-ingest-api/agent-run-record/RUN-ID/` and update `slices/S13-legacy-ingest-api/latest-run.md`.
