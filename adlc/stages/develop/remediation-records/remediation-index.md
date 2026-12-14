# Remediation Index

## Source Context

- Defect Triage And Remediation Plan: `stages/test/defect-triage/remediation-plan.md` (05.06, run `2026-12-14T15-00-00+05-30`; all eight decisions `accepted-risk`)
- Defect Register: `stages/test/defect-register.md` (DEF-001 to DEF-008, status `accepted-risk`)
- Test Slice Index: `stages/test/test-slices/test-slice-index.md` (TS-01 to TS-08)
- Develop Slice Execution Plan: `stages/develop/implementation-plan/implementation-plan.md`
- Slice Execution Records: `slices/S00-platform-foundation/`, `S01-auth-role-routing`, `S03-customer-advance-request`, `S05-dashboard-audit-todos`, `S08-lifecycle-automation`, `S13-legacy-ingest-api` (plus S04, S06, S10 as DEF-006 consumers)
- QA Strategy and tooling: `stages/design/architecture-hld/qa-strategy.md`, `shared/qa-tooling-stack-matrix.md`
- Client decision: user, 2026-12-14 — "ignore these known risks, we can avoid it" (backbone section 14)
- Client approval for DEF-009 / REM-009 (user, 2026-12-14): "okay you can fix this" — CR-004, change slice `CS-002-ingest-confirmation-submitted-at` (backbone section 15)
- Last updated: 2026-12-14T16-30-00+05-30 (REM-009 added; REM-001 to REM-008 unchanged)
- Maintained by: `full-stack-feature-implementer` (role `application-prompt-librarian` in the template)

The portal is live. The only approved portal change is REM-009 (DEF-009): a 3-line edit to `supabase/functions/ingest-confirmation/index.ts`, made in the working tree, not committed and not deployed. This index registers the remediation records; it does not close any defect.

## Ownership Rules

- `05.06 Defect Triage And Remediation Planning` owns remediation decisions.
- `03.04 Remediation Execution Records` owns executable remediation records.
- `03.05 Remediate Defect` owns implementation fixes and remediation evidence.
- `05.05 Execute Test Slice` owns retest evidence and defect closure.
- Develop may mark a defect `fixed-pending-retest`; only Test may close a defect.

Status rules (vocabulary for the `status` column):

- `planned` — registered, design not yet written.
- `ready` — fix design and prompt written and the fix is approved for execution.
- `in-progress` — 03.05 is changing code or schema.
- `remediated` — code or schema change made in DEV, Develop checks not yet complete.
- `fixed-pending-retest` — Develop checks pass; waiting for `05.05 Execute Test Slice` retest.
- `blocked` — cannot proceed; owner and unblock condition recorded. (REM-001 to REM-008 were `blocked` pending client approval before the client decision.)
- `waived` — not executed by an owner decision; fix design kept; reopen trigger recorded.
- `deferred` — scheduled for a later change request.

Current state: REM-009 is `fixed-pending-retest` (Develop checks: `deno check --no-lock` passes; retest TS-04-api-contract after DEV deploy). REM-001 to REM-008 are `waived` — reason: client accepted the known risk (2026-12-14); portal live, no code/DB change approved; resolution trigger: client reopens the risk. If reopened, a row moves `waived` to `ready` (client approval recorded) and then follows `in-progress`, `remediated`, `fixed-pending-retest`.

## Remediation Backlog

| remediationId | defectIds | affectedSlice | failedTestSlices | capabilities | selectedStackOrToolFamily | decision | status | remediationPath | lowLevelDesignPath | promptPath | evidencePath | retestTestSlices | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| REM-001 | DEF-001 | S03 | TS-01 | unit-validation | frontend-react; Vitest 3 + jsdom | accepted-risk (fix path if reopened: fix-existing-slice) | waived | remediations/REM-001/ | remediations/REM-001/low-level-design.md | remediations/REM-001/prompt.md | remediations/REM-001/remediation-evidence.md | TS-01 | `src/tokens.js` add Ready for Payment label |
| REM-002 | DEF-002 | S05 | TS-01 | unit-validation | frontend-react; Vitest 3 + jsdom | accepted-risk (fix-existing-slice if reopened) | waived | remediations/REM-002/ | remediations/REM-002/low-level-design.md | remediations/REM-002/prompt.md | remediations/REM-002/remediation-evidence.md | TS-01 | `src/hooks/useDateRange.js:19` local date format |
| REM-003 | DEF-003 | S08 | TS-03 | unit-validation, data-quality-validation | backend Deno TypeScript (backend-node-typescript, Deno variant); deno test | accepted-risk (fix-existing-slice if reopened) | waived | remediations/REM-003/ | remediations/REM-003/low-level-design.md | remediations/REM-003/prompt.md | remediations/REM-003/remediation-evidence.md | TS-03 | `_shared/mailParse.ts` quote marker at index 0 |
| REM-004 | DEF-004 | S01 | TS-06, TS-05 | accessibility-validation, browser-e2e-validation | frontend-react; axe-core via playwright-core, local Chromium | accepted-risk (fix-existing-slice if reopened) | waived | remediations/REM-004/ | remediations/REM-004/low-level-design.md | remediations/REM-004/prompt.md | remediations/REM-004/remediation-evidence.md | TS-06, TS-05, TS-07 | `src/pages/Login.jsx` accessible name, labels, contrast |
| REM-005 | DEF-005 | S08 | TS-03 | unit-validation | backend Deno TypeScript; deno test | accepted-risk (fix-existing-slice if reopened) | waived | remediations/REM-005/ | remediations/REM-005/low-level-design.md | remediations/REM-005/prompt.md | remediations/REM-005/remediation-evidence.md | TS-03 | `_shared/mailParse.ts:4` decode order |
| REM-006 | DEF-006 | S00 (consumers S04, S06, S10) | TS-04 | security-validation, api-contract-validation | datastore-postgres (Supabase Postgres migration SQL); manual anon-key probe | accepted-risk (fix-existing-slice if reopened) | waived | remediations/REM-006/ | remediations/REM-006/low-level-design.md | remediations/REM-006/prompt.md | remediations/REM-006/remediation-evidence.md | TS-04, TS-05 | Critical; security_invoker + revoke anon on four views, DEV first |
| REM-007 | DEF-007 | S13 | TS-04 | security-validation, api-contract-validation | backend Deno TypeScript; deno test guard + DEV probe | accepted-risk (fix-existing-slice if reopened) | waived | remediations/REM-007/ | remediations/REM-007/low-level-design.md | remediations/REM-007/prompt.md | remediations/REM-007/remediation-evidence.md | TS-04 | High; ingest-* unsigned role claim |
| REM-008 | DEF-008 | S00 | TS-04, TS-08 | security-validation, build/static gate | npm dependency set (frontend-react); npm audit, vite build | accepted-risk (fix-existing-slice if reopened) | waived | remediations/REM-008/ | remediations/REM-008/low-level-design.md | remediations/REM-008/prompt.md | remediations/REM-008/remediation-evidence.md | TS-04, TS-08 | Unused react-router-dom |
| REM-009 | DEF-009 | S13 | none (found by S13 LLD review GAP-S13-02) | api-contract-validation, data-quality-validation | backend Deno TypeScript (backend-node-typescript, Deno variant); `deno check`; manual DEV HTTP check | fix-existing-slice (client-approved 2026-12-14; CR-004 / CS-002) | fixed-pending-retest | remediations/REM-009/ | remediations/REM-009/low-level-design.md | remediations/REM-009/prompt.md | remediations/REM-009/remediation-evidence.md | TS-04-api-contract | `ingest-confirmation/index.ts`: keep an existing `ryder_submitted_at`; deploy pending (DEV first) |

## Capability Obligations

| remediationId | Capability | Selected Stack / Tool Family | Obligation | Evidence Expected | Disposition |
|---|---|---|---|---|---|
| REM-001 | unit-validation | Vitest 3 + jsdom (frontend-react) | DEF-001 `it.fails` becomes `it` and passes | `npm test` log in `adlc/qa-harness` | waived |
| REM-002 | unit-validation | Vitest 3 + jsdom (frontend-react) | DEF-002 `it.fails` becomes `it`; pass under TZ Asia/Kolkata and UTC | `npm test` logs | waived |
| REM-003 | unit-validation | deno test (Deno TypeScript) | DEF-003 test without `ignore` passes; other mailParse tests unchanged | `npm run test:deno` log | waived |
| REM-003 | data-quality-validation | deno test + manual DEV mailbox check | Empty reply does not change invoice status | DEV `processed_emails` / invoice timeline note | waived |
| REM-004 | accessibility-validation | axe-core 4.14.1 via playwright-core 1.62.1 | Zero critical and zero serious violations on SM-001 | `axe-report.json`; `npm run test:e2e` exit 0 | waived |
| REM-004 | visual-parity-validation | screenshots + human review | Login layout unchanged apart from contrast | `login-desktop.png`, `login-mobile.png` review | waived |
| REM-005 | unit-validation | deno test (Deno TypeScript) | DEF-005 test without `ignore` passes | `npm run test:deno` log | waived |
| REM-006 | security-validation | Supabase Postgres; manual anon-key probe (pgTAP selection-pending) | Anon key reads 0 rows or permission denied on v_invoices, v_cheques, v_audit_logs, v_kpi; admin screens still load; customer sees only own client | Probe records DEV then PROD; UAT notes | waived |
| REM-007 | security-validation, api-contract-validation | deno test on `_shared/auth.ts` guard; DEV HTTP probe | Unsigned or forged token rejected; exact service-role key accepted | `npm run test:deno` log; DEV 403 record | waived |
| REM-008 | security-validation, build/static gate | npm audit; vite build; eslint | 0 high advisories; build passes; lint baseline unchanged | audit, build, lint logs | waived |
| REM-009 | api-contract-validation | manual DEV HTTP check of ingest-confirmation (service-role caller) | `kind = ryder` keeps an existing `ryder_submitted_at`; stamps it only when empty; status, `ryder_confirmed_at`, `due_date` unchanged in behaviour | DEV request/response and before/after column values | pending (after DEV deploy) |
| REM-009 | unit-validation | `deno test` | not possible without refactoring: the handler is inside `Deno.serve` at import | none | not-applicable (rationale recorded) |
| REM-009 | build/static gate | `deno check --no-lock` | Type check of the changed function passes | `deno check` output in `remediations/REM-009/remediation-evidence.md` | satisfied |

## Retest Handoff

REM-009 retest is pending (scheduled after the DEV deploy of ingest-confirmation). For REM-001 to REM-008 retest is waived (client-accepted risk) and not scheduled; their rows are the retest path if a risk is reopened and a fix reaches `fixed-pending-retest`.

| remediationId | Defects | Retest Test Slices | Expected Test Activity | Closure Owner |
|---|---|---|---|---|
| REM-001 | DEF-001 | TS-01 | 05.05 Execute Test Slice | qa-engineer |
| REM-002 | DEF-002 | TS-01 | 05.05 Execute Test Slice | qa-engineer |
| REM-003 | DEF-003 | TS-03 | 05.05 Execute Test Slice | qa-engineer |
| REM-004 | DEF-004 | TS-06, TS-05, TS-07 | 05.05 Execute Test Slice | qa-engineer |
| REM-005 | DEF-005 | TS-03 | 05.05 Execute Test Slice | qa-engineer |
| REM-006 | DEF-006 | TS-04, TS-05 | 05.05 Execute Test Slice | qa-engineer with security-agent |
| REM-007 | DEF-007 | TS-04 | 05.05 Execute Test Slice | qa-engineer with security-agent |
| REM-008 | DEF-008 | TS-04, TS-08 | 05.05 Execute Test Slice | qa-engineer |
| REM-009 | DEF-009 | TS-04-api-contract | 05.05 Execute Test Slice | qa-engineer |
