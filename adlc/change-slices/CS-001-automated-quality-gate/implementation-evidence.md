# Change Slice Implementation Evidence

## Source Context

- CR: CR-001 — isolated automated quality gate (accepted, user-confirmed; approved replay depth `test-replay`).
- Change slice: `CS-001-automated-quality-gate` (row in `stages/change-control/change-slice-index.md`).
- Design and prompt: `change-slices/CS-001-automated-quality-gate/low-level-design.md`, `prompt.md`.
- Backbone: `docs/levisa-adlc-run-backbone.md` sections 8, 9, 13, 14.
- Evidence captured: 2026-12-14 between 14:55 and 15:00 (+05:30) by full-stack-feature-implementer, from repo root `d:/projects/Brian B Levisa Capital`.

## Change Slice Summary

| Field | Value |
|---|---|
| Selected Stack / Tool Family | Vitest 5.1.2 + jsdom 31.3.0 + @testing-library/react 16.3.3 (React 19 + Vite 8 JS frontend); Deno 2.9.7 `deno test` + `jsr:@std/assert@1` (Supabase Edge Functions, Deno TypeScript); playwright-core 1.62.1 + Chromium revision 1234 + axe-core 4.14.1 (browser smoke and accessibility); Node 22.23.5 |
| Stack/tool substitution or blocker | QA-DEC-003 named Vitest 3; Vitest 5.1.2 pinned (same family). Playwright test runner replaced by playwright-core with the locally installed Chromium (QA-DEC-007). No blocker. |

## Scope Guard

Rule: only `adlc/qa-harness/**` may change; every portal file must stay byte-identical to HEAD `8f2818b`.

Commands run from the repo root on 2026-12-14 after the harness runs, root build and root lint:

```text
$ git rev-parse --short HEAD
8f2818b
$ git status --short
?? adlc/
$ git diff --stat
(no output: no tracked file modified)
```

- `?? adlc/` is the untracked ADLC workbench, which contains the harness. No tracked portal file is modified, added or deleted.
- Root `npm run build` writes `dist/`, which is git-ignored (`.gitignore:9:dist/`), so it does not change the tree.
- The e2e build goes to an OS temp folder and is deleted afterwards (`README.md`).
- A Vitest JSON report written to `adlc/qa-harness/.vitest/` during evidence collection was removed after reading.

Result: Scope Guard satisfied.

Later note (2026-12-14T16:30:00+05:30): after this evidence was captured, the user approved CR-004 (DEF-009), and the repo-root portal diff now contains exactly that one change: `git status --short` shows ` M supabase/functions/ingest-confirmation/index.ts` and `?? adlc/`, and `git diff --stat` shows `supabase/functions/ingest-confirmation/index.ts | 5 +++--` (1 file changed, 3 insertions, 2 deletions). That change belongs to `CS-002-ingest-confirmation-submitted-at`, not to CR-001. CR-001 itself still changed no portal file; its Scope Guard result above stands.

## Files And Artifacts Changed

| Path | Change Type | In Scope? | Source Trace |
|---|---|---|---|
| `adlc/qa-harness/package.json` | added | yes | CR-001; QA-DEC-003 to QA-DEC-008, QA-DEC-015; scripts test, test:deno, test:e2e, quality, portal:build, portal:lint |
| `adlc/qa-harness/package-lock.json` | added | yes | CR-001; pinned devDependencies |
| `adlc/qa-harness/.npmrc` | added | yes | CR-001; single React copy (`legacy-peer-deps=true`) |
| `adlc/qa-harness/.gitignore` | added | yes | CR-001; ignores node_modules, e2e artifacts, `.e2e-dist/` |
| `adlc/qa-harness/vitest.config.js` | added | yes | CR-001; QA-DEC-003, QA-DEC-004; `@portal` alias read-only |
| `adlc/qa-harness/README.md` | added | yes | CR-001; read-only contract and known defects |
| `adlc/qa-harness/tests/setup.js` | added | yes | TS-01, TS-02 |
| `adlc/qa-harness/tests/unit/tokens.test.js` | added | yes | TS-01; REQ-011, NFR-003; DEF-001 expected failure |
| `adlc/qa-harness/tests/unit/useDateRange.test.js` | added | yes | TS-01; REQ-018; DEF-002 expected failure |
| `adlc/qa-harness/tests/unit/usePersistentState.test.js` | added | yes | TS-01; REQ-003 |
| `adlc/qa-harness/tests/unit/masterFilters.test.js` | added | yes | TS-01; REQ-013 |
| `adlc/qa-harness/tests/unit/alerts.test.js` | added | yes | TS-01; REQ-027 |
| `adlc/qa-harness/tests/unit/documentJobs.test.js` | added | yes | TS-01; REQ-007 |
| `adlc/qa-harness/tests/unit/files.test.js` | added | yes | TS-01; REQ-004, REQ-007 |
| `adlc/qa-harness/tests/unit/errors.test.js` | added | yes | TS-01; error message helpers |
| `adlc/qa-harness/tests/component/StatusPill.test.jsx` | added | yes | TS-02; REQ-007, REQ-011 |
| `adlc/qa-harness/tests/component/ui.test.jsx` | added | yes | TS-02; NFR-003 shared UI components |
| `adlc/qa-harness/tests/deno/deno.json` | added | yes | TS-03, TS-04; import map |
| `adlc/qa-harness/tests/deno/extract_test.ts` | added | yes | TS-03; REQ-005, REQ-020 (data-quality validators) |
| `adlc/qa-harness/tests/deno/mailParse_test.ts` | added | yes | TS-03; REQ-010, REQ-025; DEF-003, DEF-005 ignored |
| `adlc/qa-harness/tests/deno/templates_test.ts` | added | yes | TS-03; REQ-024 |
| `adlc/qa-harness/tests/deno/files_test.ts` | added | yes | TS-03; REQ-006 |
| `adlc/qa-harness/tests/deno/mailer_test.ts` | added | yes | TS-03; NFR-004 DEV email redirect |
| `adlc/qa-harness/tests/deno/auth_test.ts` | added | yes | TS-04; REQ-033, NFR-001 guard level |
| `adlc/qa-harness/tests/e2e/smoke.mjs` | added | yes | TS-05, TS-06, TS-07; REQ-001, SM-001 |
| `adlc/qa-harness/tests/e2e/artifacts/login-desktop.png`, `login-mobile.png`, `axe-report.json` | generated (git-ignored) | yes | TS-06, TS-07 evidence |
| `adlc/qa-harness/node_modules/` | installed (git-ignored) | yes | harness devDependencies only |
| `adlc/change-slices/CS-001-automated-quality-gate/*` | added (ADLC records) | yes | 03.07 activity outputs |
| any file outside `adlc/` | none (by CR-001) | no (out of scope) | Scope Guard: `git diff --stat` empty at CR-001 time; the later diff holds only the CR-004 file, owned by `CS-002-ingest-confirmation-submitted-at` |

## Validation Evidence

| Capability | Selected Stack / Tool Family | Evidence Ref | Disposition | Notes |
|---|---|---|---|---|
| unit-validation (frontend), TS-01 | Vitest 5.1.2 + jsdom | `npm test` in `adlc/qa-harness`, re-run 2026-12-14 14:56: "Test Files 10 passed (10); Tests 145 passed, 2 expected fail (147)" | satisfied | Expected failures: DEF-001 (`tokens.test.js`), DEF-002 (`useDateRange.test.js`). Per file: tokens 36, documentJobs 30, files 18, useDateRange 9, masterFilters 8, alerts 6, errors 6, usePersistentState 6 |
| component-validation, TS-02 | Vitest + @testing-library/react | same run: StatusPill 4, ui.jsx 24 | satisfied | Badge, Btn, Tabs, Modal, SearchBar, Field, FilterChip, Pager |
| unit-validation (backend), TS-03 | Deno 2.9.7 `deno test` | `npm run test:deno`, re-run 2026-12-14: "ok, 53 passed, 0 failed, 2 ignored" | satisfied | extract 17, mailParse 12 (2 ignored: DEF-003, DEF-005), templates 8, mailer 6, files 5 |
| api-contract-validation (guard level), TS-04 | Deno `deno test` | same run: auth_test 7 | satisfied (guard level); live endpoint contracts manual on DEV, not run | `isInternalCall`, `requireRole`, http helpers |
| browser-e2e-validation smoke, TS-05 | playwright-core 1.62.1 + Chromium 1234 | backbone section 13 (orchestrator-verified run 2026-12-14): "Smoke 10 passed, 1 failed (exit 1)" | satisfied as harness capability; product finding DEF-004 | Not re-run in this activity: the smoke lets GET requests reach `*.supabase.co` and the build uses root `.env` (PROD), and this run forbids any Supabase request (HARNESS-OBS-01) |
| accessibility-validation, TS-06 | axe-core 4.14.1 via playwright-core | `adlc/qa-harness/tests/e2e/artifacts/axe-report.json` | satisfied as harness capability; product finding DEF-004 (client-accepted risk) | critical `button-name`; serious `color-contrast`; moderate `landmark-one-main`, `page-has-heading-one`, `region` |
| visual-parity-validation, TS-07 | screenshots for manual review | `adlc/qa-harness/tests/e2e/artifacts/login-desktop.png`, `login-mobile.png` | pending human review (owner qa-architect) | Manual by QA-DEC-009 |
| build/static gate, TS-08 | portal toolchain (Vite 8, ESLint) | root `npm run build` re-run 2026-12-14: "2384 modules transformed; built in 533ms"; PWA `dist/sw.js` generated. Root `npm run lint`: "86 problems (84 errors, 2 warnings)" | build satisfied; lint at recorded baseline | Lint debt is pre-existing react-hooks rules, unchanged |
| security-validation | guard tests + `npm audit` | `auth_test.ts`; backbone section 13 `npm audit --omit=dev`: 2 vulnerabilities (1 moderate, 1 high) | partial; DEF-008 client-accepted risk | SAST and secret scanning deferred (QA-DEC-010) |
| data-quality-validation | Deno unit tests on validators | `extract_test.ts` 17 tests | satisfied | `validateInvoice`, `validateCheque`, normalisers |
| performance-validation | none | not run | waived | Backbone section 8: one customer, low volume |

## QA And Security Disposition

| Obligation | Selected Stack / Tool Family | Status | Evidence Or Rationale |
|---|---|---|---|
| Portal unchanged (scope guard) | git | satisfied | Scope Guard section: `git status --short` shows only `?? adlc/`; `git diff --stat` empty |
| No sign-in, email, function call or write to Supabase | playwright-core routing; Vitest mocks; pure Deno helpers | satisfied | `smoke.mjs` aborts auth, functions and non-GET; `vi.mock('@portal/lib/supabase')` |
| No Supabase request at all | playwright-core routing | open (HARNESS-OBS-01) | GET to `*.supabase.co` is allowed through; follow-up owner full-stack-feature-implementer |
| Defects never masked | Vitest `it.fails`, Deno `ignore` | satisfied | DEF-001, DEF-002, DEF-003, DEF-005 tagged; DEF-004 reported by e2e exit 1 |
| No secrets in harness files or evidence | review | satisfied | No keys, tokens or passwords in `tests/`; anon key is only inside the temp build output |
| Dependency advisories in harness devDependencies | npm | not-applicable for the portal runtime | Harness is dev-only and not shipped |
| Product security findings DEF-006, DEF-007 | outside harness reach (DB views, function auth) | client-accepted risk (CR-002 rejected) | `stages/change-control/decisions/decision-checkpoint.md` |

## Defects Waivers Blockers Retests

| Item | Status | Owner | Next Action |
|---|---|---|---|
| DEF-001, DEF-002 (Vitest expected failures) | accepted-risk (client decision 2026-12-14; CR-003 rejected) | Client | Retest path TS-01 if reopened |
| DEF-003, DEF-005 (Deno ignored) | accepted-risk | Client | Retest path TS-03 if reopened |
| DEF-004 (e2e exit 1, axe critical) | accepted-risk | Client | `npm run quality` stays red until reopened and fixed, or the gate records the exception |
| DEF-008 (`npm audit`) | accepted-risk | Client | Retest path TS-08 if reopened |
| HARNESS-OBS-01 | open | full-stack-feature-implementer | Abort all Supabase requests in `smoke.mjs` or use a DEV `.env` before the next e2e run |
| TS-07 manual visual review | pending | qa-architect | Compare screenshots with SM-001 |

## Handoff

- 05.08 qa-architect: reconcile direct validation (rows above) separately from impacted regression (scope guard, root build, lint baseline).
- 09.02 governance-agent: record CR-001 as change-control evidence, distinct from first-build and remediation evidence.
