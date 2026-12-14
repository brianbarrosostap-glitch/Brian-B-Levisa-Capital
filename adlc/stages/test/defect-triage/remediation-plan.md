# Defect Triage And Remediation Plan

## Source Context

- Test Execution Records: `stages/test/test-slices/TS-01-frontend-unit/test-execution-record.md`, `TS-03-backend-unit`, `TS-04-api-contract`, `TS-05-browser-e2e-smoke`, `TS-06-accessibility`, `TS-08-build-static-gate` (same file name under each key; present, refreshed 2026-12-14). Underlying real evidence: CR-001 harness runs 2026-12-14 in `adlc/qa-harness/` — `npm test` 145 passed + 2 expected fail (DEF-001, DEF-002); `npm run test:deno` 53 passed, 2 ignored (DEF-003, DEF-005, confirmed failing on current code); `npm run test:e2e` smoke 10 passed, 1 failed (axe critical, DEF-004); root `npm audit --omit=dev` 1 high + 1 moderate (DEF-008) — `docs/levisa-adlc-run-backbone.md` section 13
- Test Slice Index: `stages/test/test-slices/test-slice-index.md` (TS-01 to TS-08)
- Defect Register: `stages/test/defect-register.md` (DEF-001 to DEF-008)
- QA Status Dashboard: `stages/test/qa-status-dashboard.md` (owned by the 05.05/05.07 runs; accepted-risk rollup to be reflected there)
- Test Case Catalog: `stages/test/test-case-design/test-case-catalog.md`
- QA Strategy: `stages/design/architecture-hld/qa-strategy.md` (QA-DEC-003 to QA-DEC-010, QA-DEC-016 defect policy, Failure, Defect, Waiver, And Retest Policy)
- Security Strategy: `stages/design/architecture-hld/security-strategy.md` (RISK-01 = DEF-007, RISK-02 = DEF-006; downstream guidance: new views with `security_invoker = true`)
- Develop Slice Execution Plan: `stages/develop/implementation-plan/implementation-plan.md` (slice keys per backbone section 5)
- Slice Execution Records: `slices/S00-platform-foundation/`, `S01-auth-role-routing`, `S03-customer-advance-request`, `S04-admin-master-invoices`, `S05-dashboard-audit-todos`, `S06-cheques-payment-matching`, `S08-lifecycle-automation`, `S10-audit-logs`, `S13-legacy-ingest-api`
- Client decision: user, 2026-12-14 — "ignore these known risks, we can avoid it" (backbone section 14)
- Client approval for DEF-009 (user, 2026-12-14): "okay you can fix this" — CR-004 / change slice `CS-002-ingest-confirmation-submitted-at` / REM-009 (backbone section 15)
- Last updated: 2026-12-14T16-30-00+05-30 (REM-009 added; REM-001 to REM-008 rows unchanged)
- Maintained by: `qa-architect`

Binding constraint: the portal is LIVE (PROD `fhmdtbvpjqftwsbdihcu`, HEAD `8f2818b`). No portal code, config or database change is made in this run, with one client-approved exception: DEF-009 (REM-009, CR-004), a 3-line change to `supabase/functions/ingest-confirmation/index.ts` made in the working tree and not deployed. Do not implement fixes in this activity; this plan only triages and hands designs to Develop through `03.04 Remediation Execution Records`.

## Triage Summary

| Area | Count | Notes |
|---|---:|---|
| Defects reviewed | 9 | DEF-001 to DEF-009; DEF-009 found by the S13 LLD review (GAP-S13-02); 5 found by harness test slices (TS-01, TS-03, TS-06), 2 by the 02.02 security review (DEF-006 confirmed on PROD with the anon key, DEF-007 code-confirmed), 1 by `npm audit` (DEF-008) |
| Fix in existing slice | 1 | REM-009 (DEF-009, S13) — client-approved 2026-12-14; status `fixed-pending-retest`. Fix designs also exist for REM-001 to REM-008 but none of those is approved for execution |
| New remediation slice | 0 | None needed; every fix stays inside its existing implementation slice |
| Waived / accepted risk | 8 | Client decision 2026-12-14: all 8 are `accepted-risk`; REM-001 to REM-008 carry status `waived`, fix design kept |
| Deferred | 0 | Superseded by the accepted-risk decision; the client may reopen any item later |
| Blocked | 0 | Earlier state `blocked` (pending client approval) is superseded by the accepted-risk decision |

## Defect To Remediation Map

Decision vocabulary: `fix-existing-slice`, `new-remediation-slice`, `waive`, `accepted-risk`, `defer`, `blocked`. Rows REM-001 to REM-008 are `accepted-risk` (the fix path if reopened, in the notes, is `fix-existing-slice`). REM-009 is `fix-existing-slice` (client-approved 2026-12-14).

| remediationId | defectIds | failedTestSlices | capabilities | selectedStackOrToolFamily | requirementFlowTrace | affectedImplementationSlices | decision | remediationOwner | retestTestSlices | status | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| REM-001 | DEF-001 | TS-01 | unit-validation | Frontend React 19 + Vite (frontend-react); Vitest 3 + jsdom | REQ-011; FLOW-003; SM-009, SM-010 | S03 | accepted-risk | full-stack-feature-implementer (if reopened); risk owner client (Brian) | TS-01 | waived | Fix path if reopened: fix-existing-slice — add `'Ready for Payment': 'Submitted'` to `CUSTOMER_STATUS_LABEL` in `src/tokens.js` |
| REM-002 | DEF-002 | TS-01 | unit-validation | Frontend React 19 + Vite (frontend-react); Vitest 3 + jsdom | REQ-018; FLOW-009; SM-002 | S05 | accepted-risk | full-stack-feature-implementer (if reopened); risk owner client | TS-01 | waived | Fix path: fix-existing-slice — `src/hooks/useDateRange.js:19` build YYYY-MM-DD from local getFullYear/getMonth/getDate |
| REM-003 | DEF-003 | TS-03 | unit-validation, data-quality-validation | Backend Supabase Edge Functions, Deno TypeScript (backend-node-typescript, Deno variant); deno test | REQ-010, REQ-025; FLOW-004 | S08 | accepted-risk | full-stack-feature-implementer (if reopened); risk owner client | TS-03 (plus manual DEV mailbox check) | waived | Fix path: fix-existing-slice — `_shared/mailParse.ts:22,27` cut when the marker index is 0 or more (`i >= 0`). Highest business impact of the non-security items: an empty reply can auto-approve an advance |
| REM-004 | DEF-004 | TS-06, TS-05 | accessibility-validation, browser-e2e-validation | Frontend React (frontend-react); axe-core 4.14.1 via playwright-core 1.62.1 on local Chromium | REQ-001; FLOW-001; SM-001; NFR-002, NFR-003 | S01 | accepted-risk | full-stack-feature-implementer (if reopened); risk owner client | TS-06, TS-05, TS-07 | waived | Fix path: fix-existing-slice — `src/pages/Login.jsx` aria-label on the eye button, label htmlFor plus input id, helper text `C.textSm`, main landmark and heading level 1 |
| REM-005 | DEF-005 | TS-03 | unit-validation | Backend Deno TypeScript; deno test | REQ-025; FLOW-004, FLOW-005 | S08 | accepted-risk | full-stack-feature-implementer (if reopened); risk owner client | TS-03 | waived | Fix path: fix-existing-slice — `_shared/mailParse.ts:4` decode `&amp;` last. Same file as REM-003; may be bundled if both are reopened |
| REM-006 | DEF-006 | TS-04 (security-validation, manual anon probe) | security-validation, api-contract-validation | Datastore Supabase Postgres (datastore-postgres) migration SQL; manual anon-key probe on DEV then PROD | NFR-001, NFR-008; REQ-013, REQ-021, REQ-030; FLOW-006, FLOW-008 | S00, S04, S06, S10 | accepted-risk | full-stack-feature-implementer + security-agent (if reopened); risk owner client | TS-04, TS-05 (admin UAT on DEV) | waived | Fix path: fix-existing-slice (S00 migration) — `alter view ... set (security_invoker = true)` and `revoke all ... from anon` for v_invoices, v_cheques, v_audit_logs, v_kpi. Critical; QA recommends reopening first |
| REM-007 | DEF-007 | TS-04 (security review RISK-01) | security-validation, api-contract-validation | Backend Deno TypeScript; deno test on guard; DEV probe | REQ-033; FLOW-011; NFR-001, NFR-008 | S13 | accepted-risk | full-stack-feature-implementer + security-agent (if reopened); risk owner client | TS-04 | waived | Fix path: fix-existing-slice — accept only the exact injected service-role key (move guard to `_shared/auth.ts`), or set `verify_jwt = true` for ingest-* so the gateway verifies the signature. Retired anyway at n8n shutdown (go-live step 8) |
| REM-008 | DEF-008 | TS-04 (npm audit review), TS-08 | security-validation, build/static gate | Frontend dependency set (npm, frontend-react); `npm audit`, `npm run build` | NFR-008 | S00 | accepted-risk | full-stack-feature-implementer (if reopened); risk owner client | TS-04, TS-08 | waived | Fix path: fix-existing-slice — remove unused `react-router-dom` from `package.json` (no import under `src/`), or upgrade to a patched 7.x |
| REM-009 | DEF-009 | none (found by S13 as-built LLD review GAP-S13-02, not by a test run) | api-contract-validation, data-quality-validation | Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno check`; manual DEV HTTP check | REQ-033; FLOW-011 | S13 | fix-existing-slice | full-stack-feature-implementer (fix); developer (deploy); qa-engineer (retest) | TS-04-api-contract | fixed-pending-retest | Client-approved 2026-12-14 (CR-004, change slice `CS-002-ingest-confirmation-submitted-at`). `ingest-confirmation/index.ts`: select `ryder_submitted_at`; set it only when empty. Working tree only; deploy pending (DEV first, PROD after approval) |

## Remediation Decisions

| Decision | Defects | Rationale | Owner | Required Action | Release Impact |
|---|---|---|---|---|---|
| accepted-risk | DEF-001, DEF-002, DEF-005 | Low/medium display and parsing defects with limited blast radius; client accepted them on 2026-12-14 | client (Brian); recorded by qa-architect | None now. Keep REM fix designs; reopen trigger: client reopens the risk | accepted |
| accepted-risk | DEF-003 | Medium: an empty RZR reply that starts with the quoted request can auto-approve an advance. Mitigation the client relies on: RZR approver replies by writing text; admin sees Advance Agreed before the 12h payout | client; qa-architect | None now; QA recommends reopening before the n8n cutover routes all RZR replies through poll-mailbox | conditional risk |
| accepted-risk | DEF-004 | High accessibility obligation failure on SM-001; three named users, none reported to depend on assistive technology | client; qa-architect | None now; reopen trigger: any new user or accessibility requirement | conditional risk |
| accepted-risk | DEF-006 | Critical: RLS bypass through owner-rights views, confirmed on PROD with the public anon key. Client accepted on 2026-12-14 | client; security-agent advises | None now. QA and security-agent recommend reopening REM-006 first; the migration is small and reversible | conditional risk (accepted by client, not a release blocker by client decision) |
| accepted-risk | DEF-007 | High: forged unsigned service_role JWT accepted by ingest-*. Exposure ends when n8n is shut down and ingest-* functions are removed (go-live step 8) | client; security-agent advises | None now; reopen trigger: client reopens, or ingest-* kept after cutover | conditional risk |
| accepted-risk | DEF-008 | Medium dependency advisory in an unused package | client | None now; reopen trigger: next dependency maintenance | accepted |
| fix-existing-slice | DEF-009 | Medium data-integrity defect: a Ryder confirmation reset `ryder_submitted_at`, so days-out and overdue math restarted at the confirmation date. Small, low-risk change inside S13; client approved the fix on 2026-12-14 ("okay you can fix this") | client (approval); full-stack-feature-implementer (fix) | Change made (REM-009, `fixed-pending-retest`); deploy ingest-confirmation to DEV, retest TS-04-api-contract, then PROD with approval | not a release blocker; pending deployment item in `stages/deploy/release-readiness.md` |

No defect is closed by this plan. DEF-009 stays open (`fixed-pending-retest`) until Test records retest evidence. Closure, if a risk is reopened and fixed, stays with Test through `05.05 Execute Test Slice`.

## Stack / Tool Family Impact

| Stack / Tool Family | Defects | Affected Capabilities | Remediation Implication | Retest Command / Evidence Impact |
|---|---|---|---|---|
| Frontend React 19 + Vite 8 (frontend-react), Vitest 3 + jsdom | DEF-001, DEF-002 | unit-validation | Pure JS edits in `src/tokens.js`, `src/hooks/useDateRange.js` | `npm test` in `adlc/qa-harness`; flip the two `it.fails` tests to `it` |
| Backend Supabase Edge Functions on Deno TypeScript, deno test | DEF-003, DEF-005, DEF-007 | unit-validation, data-quality-validation, api-contract-validation, security-validation | Edits in `supabase/functions/_shared/mailParse.ts` and the ingest-* guards; redeploy of poll-mailbox (and any function importing mailParse) and ingest-* via `deploy-functions.ps1`, DEV first | `npm run test:deno`; drop `ignore: true` on DEF-003, DEF-005; add a guard test once the guard is in `_shared/auth.ts` |
| Browser: playwright-core + axe-core on local Chromium | DEF-004 | accessibility-validation, browser-e2e-validation, visual-parity-validation | JSX attribute and token edits in `src/pages/Login.jsx` | `npm run test:e2e` must exit 0 with zero critical axe violations; screenshot review for SM-001 |
| Datastore Supabase Postgres (datastore-postgres) | DEF-006 | security-validation | Hand-applied migration (SQL editor/psql), DEV `zwvjkhtehkpdjjrfyhhv` first then PROD `fhmdtbvpjqftwsbdihcu` | Manual anon-key zero-row count probe on each view; admin UAT of Cheques and Audit Logs; pgTAP remains selection-pending |
| npm dependency set | DEF-008 | security-validation, build/static gate | `package.json` and lockfile change | `npm audit --omit=dev`; `npm run build`; lint count unchanged (84 errors baseline) |

## Retest Plan

Retest is waived and not scheduled because every defect is a client-accepted risk. The rows below are the retest path if the client reopens a risk and approves a fix.

| remediationId | Retest Test Slices | Retest Scope | Evidence Expected | Closure Rule |
|---|---|---|---|---|
| REM-001 | TS-01 | `tests/unit/tokens.test.js` DEF-001 test as a normal `it` | `npm test` log: 0 failed, 0 expected-fail for DEF-001 | Test closes the defect only after retest evidence passes or an approved waiver is recorded. |
| REM-002 | TS-01 | `tests/unit/useDateRange.test.js` DEF-002 test as `it`, run under TZ Asia/Kolkata and UTC | `npm test` logs for both time zones | Test closes the defect only after retest evidence passes or an approved waiver is recorded. |
| REM-003 | TS-03 | DEF-003 Deno test without `ignore`; manual DEV mailbox check with an empty reply | `npm run test:deno` log; DEV `processed_emails` row showing no status change | Test closes the defect only after retest evidence passes or an approved waiver is recorded. |
| REM-004 | TS-06, TS-05, TS-07 | Login axe scan and smoke; screenshot review | `npm run test:e2e` exit 0; `axe-report.json` with no critical or serious violation; screenshots | Test closes the defect only after retest evidence passes or an approved waiver is recorded. |
| REM-005 | TS-03 | DEF-005 Deno test without `ignore` | `npm run test:deno` log | Test closes the defect only after retest evidence passes or an approved waiver is recorded. |
| REM-006 | TS-04, TS-05 | Anon-key probes on all four views (DEV then PROD); admin and customer UAT on DEV | Probe results 0 rows or permission denied; UAT notes | Test closes the defect only after retest evidence passes or an approved waiver is recorded. |
| REM-007 | TS-04 | Guard unit test (forged unsigned token rejected); DEV probe | `npm run test:deno` log; DEV 403 response record | Test closes the defect only after retest evidence passes or an approved waiver is recorded. |
| REM-008 | TS-04, TS-08 | `npm audit --omit=dev`, build, lint | Audit 0 high; build passes; lint 84 errors unchanged | Test closes the defect only after retest evidence passes or an approved waiver is recorded. |
| REM-009 | TS-04-api-contract | Manual DEV check after deploying ingest-confirmation to DEV: `kind = ryder` confirmation on an invoice with an existing `ryder_submitted_at` keeps it unchanged; on an invoice without it, it is stamped | DEV request/response record plus before/after `ryder_submitted_at`, `ryder_confirmed_at`, status and `due_date` values | Test closes the defect only after retest evidence passes or an approved waiver is recorded. |

## Handoff To Develop

Do not implement fixes for REM-001 to REM-008. REM-009 is the one client-approved fix (CR-004); Develop executes it through 03.05 and sets `fixed-pending-retest`. Develop registers REM-001 to REM-008 through `03.04 Remediation Execution Records` with status `waived` and writes the fix design for each through `03.05 Remediate Defect`, so the work is ready if the client reopens a risk.

| remediationId | Develop Activity | Affected Slice | Prompt Hint | Required Outputs |
|---|---|---|---|---|
| REM-001 | 03.04 Remediation Execution Records then 03.05 Remediate Defect | S03 | Add the missing customer label; no other mapping changes | remediation record, prompt, evidence, status waived (fixed-pending-retest only after an approved fix) |
| REM-002 | 03.04 Remediation Execution Records then 03.05 Remediate Defect | S05 | Replace `toISOString` slicing with local date components | remediation record, prompt, evidence, status waived |
| REM-003 | 03.04 Remediation Execution Records then 03.05 Remediate Defect | S08 | Treat a quote marker at index 0 as a quote; keep isApproval unchanged | remediation record, prompt, evidence, status waived |
| REM-004 | 03.04 Remediation Execution Records then 03.05 Remediate Defect | S01 | Accessible name, label association, contrast token, landmarks; tokens only | remediation record, prompt, evidence, status waived |
| REM-005 | 03.04 Remediation Execution Records then 03.05 Remediate Defect | S08 | Move the `&amp;` replacement to the end of the chain | remediation record, prompt, evidence, status waived |
| REM-006 | 03.04 Remediation Execution Records then 03.05 Remediate Defect | S00 (S04, S06, S10 consumers) | New migration: security_invoker on four views, revoke anon; DEV first | remediation record, prompt, evidence, migration SQL text, status waived |
| REM-007 | 03.04 Remediation Execution Records then 03.05 Remediate Defect | S13 | Remove the unsigned-claim fallback; shared guard in `_shared/auth.ts` | remediation record, prompt, evidence, status waived |
| REM-008 | 03.04 Remediation Execution Records then 03.05 Remediate Defect | S00 | Remove unused react-router-dom (or upgrade) | remediation record, prompt, evidence, status waived |
| REM-009 | 03.04 Remediation Execution Records then 03.05 Remediate Defect | S13 | Select `ryder_submitted_at` and set it only when empty; no other behaviour change | remediation record, prompt, evidence, status fixed-pending-retest |

## Open Questions And Blockers

| Item | Owner | Impact | Disposition |
|---|---|---|---|
| Client accepted all eight risks, including the critical DEF-006 confirmed on PROD | client (Brian); security-agent advises | Invoice, cheque and audit data readable with the public anon key while accepted | accepted-risk; QA recommends reopening REM-006 and REM-007 first |
| Write-through via `v_invoices` (anon `all` grant) was not tested | security-agent | Could widen DEF-006 from read to write exposure | not tested by design (live PROD); verify on DEV only if reopened |
| RLS policy tests (pgTAP) not selected | qa-architect | Automated retest for DEF-006 not available | selection-pending; resolution trigger: hosted CI adoption |
| RISK-ENV-01: local `.env` targets PROD, not DEV | developer | Any local run of the portal talks to PROD | recorded as environment risk, not a code defect |
