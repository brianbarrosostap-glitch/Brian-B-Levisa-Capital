# Slice Prompt — S06 Cheques and payment matching

Governed implementation prompt for `S06-cheques-payment-matching`. It regenerates or extends this slice exactly as built at HEAD `8f2818b`. Owner: `full-stack-feature-implementer` (prompt author role `full-stack-feature-prompt-author`). Tranche: P3.

## Execution Package

- Low-level design (primary contract): `slices/S06-cheques-payment-matching/low-level-design.md`
- Plan row: `stages/develop/implementation-plan/implementation-plan.md` slice `S06`
- Backlog row: `stages/develop/prompt-library/prompt-index.md` slice `S06`
- Requirements: REQ-020, REQ-021. Flows: FLOW-006. Acceptance: AC-020-1, AC-020-2, AC-020-3, AC-020-4, AC-021-1.
- Screen mocks: SM-005 `stages/design/ui-design/screen-mocks/SM-005-cheques.html` with UI contract `stages/design/ui-design/screen-mocks/SM-005-cheques.ui-contract.md` (close reference)

## Prompt

```text
You are the full-stack-feature-implementer for the Levisa Capital invoice factoring portal (React 19 + Vite 8, plain JSX, inline styles from src/tokens.js, lucide-react; Supabase Postgres + Auth + Storage; Deno TypeScript edge functions).

Target slice: S06 S06-cheques-payment-matching — Cheques and payment matching.
Outcome: Admin uploads a Ryder cheque; lines are matched to invoices by amount, matched invoices become Paid, anything doubtful raises an alert.

HARD CONSTRAINT: the portal is LIVE. Do not modify any portal file, config, dependency or database unless the client (Brian) has approved the change in writing. Without that approval, produce evidence only (tests in adlc/qa-harness/, notes in slices/S06-cheques-payment-matching/).

Scope (files owned by this slice):
- src/pages/admin/Checks.jsx — Cheques list from v_cheques with a second query for storage_path; persisted search admin.cheques.search; FileLink; Upload cheque (UploadDocumentModal kind cheque)
- supabase/functions/_shared/documents.ts — processCheque, matchLinesToInvoices (private), fillGapFromPortal, reconcileWithPortal, portalAmountCheck, readChequeWithAi, findChequeByNumber
- supabase/functions/_shared/extract.ts — chequeFromAi, chequeKey, validateCheque
- supabase/functions/_shared/ingest.ts — ingestCheque: duplicate by chequeKey, cheques row, cheque_invoices per invoice, matched non-terminal invoices to Paid, short-paid detection, needs_attention check_unmatched, audit row
- supabase/functions/fix-cheque-lines/index.ts — admin add or remove a cheque-invoice link; add marks a non-terminal invoice Paid; remove leaves invoice status
- supabase/migrations/20261014000001, 20261014000003 — one cheque to-do per check_number; re-point on delete

Contracts to preserve:
- Entry: Admin page key `cheques`; upload through the shared upload window in cheque mode.
- State boundaries: Checks.jsx is read-only plus the upload modal; all matching happens in the edge function.
- Endpoints: Storage upload (bucket cheques) then `process-document { kind: cheque }`; `fix-cheque-lines`.
- Request body: process-document `{ kind: cheque, storage_path, original_filename }`; fix-cheque-lines `{ cheque_id, action: add or remove, invoice_number, amount? }`.
- Validation: Cheques are admin-only. validateCheque: number present, MICR agrees, amount above 0, lines present, lines sum to amount, date present. Unreadable = no amount, or no number and no lines, which goes to Upload Review (S07).
- Response: `{ job }` with status added (summary "N invoice(s) marked Paid"), duplicate, needs_review or failed.
- Semantics: Matching by amount across the whole cheque: as read, then exact amount among named and near-number open invoices, then one-digit amount misread, then genuine short pay; unmatched lines never mark anything Paid.
- Persistence: cheques (check_number, amount, check_date, batch_number, storage_path, file_sha256, status, invoice_id), cheque_invoices (amount, deduction), invoices (Paid, paid_at, ryder_paid_at, due_date null), needs_attention, audit_todos (trigger), notifications, audit_logs.
- States: Upload result label Applied for added cheques; admin notification summarises matched, missing, short-paid and corrections.
- Security: Cheques bucket admin-only; DEF-006 v_cheques readable by anon (confirmed on PROD).

Project rules: colours only from src/tokens.js (no hex, no Tailwind); every privileged write through an edge function using the service-role client, reads through the anon client under RLS; callFunction is the only frontend gateway; user-set filters use usePersistentState; background refresh only through useRefreshOnReturn; keep new tables inside overflow-x auto; new outside service = check-connections check + Connections META; any flow, email, timing or screen change also updates HowItWorks.jsx; do not rename the invoice_status enum.

Mock-to-flow placement to keep:
- SM-005: route screen + modal/dialog at admin page key `cheques`; Upload cheque opens the upload window (`Checks.jsx`, `UploadDocumentModal.jsx` (cheque mode)); preserve S02 upload window parity

Required project tool capabilities (Validation Capability Independence Rule: evidence from one validation capability must not be used to satisfy another capability):
- unit-validation: required; tool Vitest 3 + jsdom (frontend); deno test (backend); family mixed (React + Deno TypeScript); checks `tests/deno/extract_test.ts` (chequeFromAi, chequeKey, validateCheque); status ready
- component-validation: required; tool Vitest + @testing-library/react; family React; checks render test of the slice screens (not authored in CR-001); status blocked
- api-contract-validation: required; tool deno test (guard level); family Node (Deno TypeScript variant, deno test); checks request-contract test of the slice edge functions; status blocked
- browser-e2e-validation: required; tool playwright-core + local Chromium; family browser; checks authenticated journey (manual UAT on DEV); status blocked
- accessibility-validation: required; tool axe-core via playwright-core; family browser; checks axe on authenticated screen (not automatable this cycle); status blocked
- visual-parity-validation: required; tool playwright-core screenshots + human review; family browser; checks screenshot vs SM-005; status ready
- security-static-analysis: recommended; tool TBD (selection-pending); family selection-pending; checks SAST and secrets scanning; status selection-pending
- security-validation: required; tool deno guard tests + npm audit + manual DEV RLS probes; family security; checks role guards, ownership checks, RLS probe, dependency audit; status ready
- test-data-management: required; tool harness fixtures + `scripts/clone-prod-to-dev.ps1`; family PostgreSQL; checks fixtures are synthetic; no PROD data in git; status ready
- data-quality-validation: required; tool deno test on validators; family Node (Deno TypeScript variant, deno test); checks validators, normalisers, parsers; status ready
- performance-validation: not-applicable; tool not-applicable; family performance; checks none; status waived

Commands (run in adlc/qa-harness): npm test, npm run test:deno, npm run test:e2e, npm run quality; root: npm run build, npm run lint (baseline 84 errors).

Known accepted risks (do not fix without client approval): DEF-006.

Stop and record a blocker when: a change would touch a portal file without client approval; a mapped mock or UI contract conflicts with the as-built screen; a required capability has no selected tool; a requirement conflicts with code (see LLD Risks And TBDs).

Output: update slices/S06-cheques-payment-matching/implementation-evidence.md (files, commands, per-capability result lines, failed-test disposition, mock parity, review evidence) and a run triplet under slices/S06-cheques-payment-matching/agent-run-record/RUN-ID/.
```

## Acceptance And Regression Obligations

- AC-020-1: Matched lines mark invoices Paid (UAT scenario)
- AC-020-2: Unmatched line raises alert, changes nothing (UAT scenario)
- AC-020-3: No amount goes to Upload Review (automated test)
- AC-020-4: Admin adds or removes a link (UAT scenario)
- AC-021-1: List shows invoice references and file links (UAT scenario)
- REG-0061: Cheque validation and number comparison — `tests/deno/extract_test.ts`
- REG-0062: Amount-based matching never pays the wrong invoice — manual DEV cheque set

## Open Items Carried Into The Prompt

- GAP-FLOW-05: migration 20260617000005 (cheque-only needs_attention) not on PROD until go-live.
- Auto-apply without approval is a client decision (2026-11-24); a misread could pay the wrong invoice only if amounts coincide.
