# Test Case Catalog

## Source Context

- Test Plan: `stages/test/test-planning/test-plan.md`
- QA Strategy: `stages/design/architecture-hld/qa-strategy.md` (coverage IDs COV-001 to COV-024)
- Requirements: `stages/plan/requirements/requirements.md` (REQ-001 to REQ-033, AC IDs, NFR-001 to NFR-008)
- Flow: `stages/design/flow/flow.md` (FLOW-001 to FLOW-011)
- Screen Mock Inventory: `stages/design/ui-design/screen-mocks/screen-mock-inventory.md` (present; refreshed 2026-12-14) and the SM-001 to SM-011 HTML mocks present in `stages/design/ui-design/screen-mocks/`
- Develop Slice Execution Plan: `stages/develop/implementation-plan/implementation-plan.md` (present; refreshed 2026-12-14)
- Slice Execution Records: `stages/develop/prompt-library/prompt-index.md` and `slices/*/implementation-evidence.md` (present; refreshed 2026-12-14)
- Harness under test: `adlc/qa-harness/` (CR-001, change slice CS-001-automated-quality-gate); test files catalogued below are the real files in `adlc/qa-harness/tests/`
- Last updated: 2026-12-14T15:05:00+05:30
- Maintained by: `qa-architect`

Catalog rules: one TC per cohesive group of assertions in a real harness file (counts are the Vitest / Deno test counts of that group), plus planned manual or reconciled cases that have no automation. Develop evidence is source context only. The Status column here is the planning status; execution results live only in the per-slice `test-execution-record.md`. Known-defect tests are expected failures (Vitest `it.fails`, Deno `ignore: true`) that assert the correct behaviour; they tie to DEF IDs, all `accepted-risk` per the client decision of 2026-12-14.

## Test Case Summary

| Test Case ID | Name | Type | Slice | Requirement / Flow / Mock / Coverage Trace | Capability | Selected Stack / Tool Family | Priority | Execution Mode | Status |
|---|---|---|---|---|---|---|---|---|---|
| TC-001 | STATUS_COLOURS has a badge colour for every status and customer label (14) | functional | S00 | REQ-011, NFR-003; COV-006 | unit-validation | React / Vitest + jsdom | P2 | automated (`tests/unit/tokens.test.js`) | ready |
| TC-002 | customerStatus maps lifecycle to customer words, never Ryder/RZR wording, falls back for unknown (17) | functional, negative | S03 | REQ-011, AC-011-2; FLOW-003; COV-006 | unit-validation | React / Vitest + jsdom | P2 | automated (`tokens.test.js`) | ready |
| TC-003 | DEF-001 every enum status maps to a customer word (Ready for Payment leaks raw) (1, expected fail) | negative, defect probe | S03 | REQ-011, AC-011-2; COV-006; DEF-001 | unit-validation | React / Vitest + jsdom | P2 | automated (`it.fails`) | ready |
| TC-004 | adminStatus wording + fallback; TONE built from colour tokens (4) | functional | S04 | REQ-013, NFR-003 | unit-validation | React / Vitest + jsdom | P3 | automated (`tokens.test.js`) | ready |
| TC-005 | documentJobs status mappers: jobDisplayStatus, adminJobStatus, customerJobStatus never exposing internal reasons (24) | functional, role | S02, S07 | REQ-007, REQ-011, REQ-022; FLOW-002, FLOW-007; COV-006 | unit-validation | React / Vitest + jsdom | P2 | automated (`tests/unit/documentJobs.test.js`) | ready |
| TC-006 | documentJobs formatters fmtMoney, fmtDateTime, jobFileName (6) | functional, boundary | S02 | REQ-007 | unit-validation | React / Vitest + jsdom | P3 | automated (`documentJobs.test.js`) | ready |
| TC-007 | errorMessage reads edge-function error bodies without consuming them (6) | functional, negative | S00 | REQ-004, REQ-015 (UI error surfacing) | unit-validation | React / Vitest + jsdom | P3 | automated (`tests/unit/errors.test.js`) | ready |
| TC-008 | safeFileName and uploadTarget (customer folder, cheques by year-month, unique folder) (5) | functional, security | S02 | REQ-004, NFR-001; FLOW-002; COV-004 | unit-validation | React / Vitest + jsdom | P2 | automated (`tests/unit/files.test.js`) | ready |
| TC-009 | file refs, getFileUrl signed URL + cache + fallbacks, existingFileRef, uploadDocumentFile 25 MB (13) | functional, negative | S02, S06 | REQ-006, REQ-007, REQ-021; COV-004 | unit-validation | React / Vitest + jsdom (mocked supabase) | P2 | automated (`files.test.js`) | ready |
| TC-010 | masterFilters STATUS_GROUPS queries and presetMasterFilters persistence (8) | functional, boundary | S04 | REQ-013, AC-013-3, REQ-003; FLOW-008; COV-010 | unit-validation | React / Vitest + jsdom | P2 | automated (`tests/unit/masterFilters.test.js`) | ready |
| TC-011 | loadAlerts 30-day window, plain-language rewrite, merge, skip, source errors; countRecentAlerts (6) | functional, negative | S09 | REQ-027, AC-027-1, AC-027-2; FLOW-010; COV-018 | unit-validation | React / Vitest + jsdom (mocked supabase) | P2 | automated (`tests/unit/alerts.test.js`) | ready |
| TC-012 | usePersistentState round-trip, remount, functional update, corrupt JSON, blocked storage (6) | functional, negative | S00 | REQ-003, AC-003-3; FLOW-001; COV-003 | unit-validation | React / Vitest + jsdom | P2 | automated (`tests/unit/usePersistentState.test.js`) | ready |
| TC-013 | useDateRange presets, grain, leap year, custom range persistence; same ranges west of UTC (8) | functional, boundary | S05 | REQ-018, AC-018-1; FLOW-009; COV-012 | unit-validation | React / Vitest + jsdom | P3 | automated (`tests/unit/useDateRange.test.js`) | ready |
| TC-014 | DEF-002 useDateRange computes the same ranges east of UTC (Asia/Kolkata) (1, expected fail) | negative, defect probe | S05 | REQ-018, AC-018-1; DEF-002 | unit-validation | React / Vitest + jsdom | P3 | automated (`it.fails`) | ready |
| TC-015 | StatusPill tone colours, fallback, title, small size (4) | component render | S00, S02 | REQ-007, REQ-011, NFR-003 | component-validation | React / Vitest + @testing-library/react | P3 | automated (`tests/component/StatusPill.test.jsx`) | ready |
| TC-016 | Badge colours by raw status, label override, neutral unknown (3) | component render | S00 | REQ-011, REQ-013, NFR-003 | component-validation | React / Vitest + @testing-library/react | P3 | automated (`tests/component/ui.test.jsx`) | ready |
| TC-017 | Btn type, onClick, disabled, submit + class names (3) | component interaction | S00 | NFR-003 | component-validation | React / Vitest + @testing-library/react | P3 | automated (`ui.test.jsx`) | ready |
| TC-018 | Tabs accessible tablist with aria-selected and click key (2) | component interaction, a11y semantics | S00, S04 | REQ-013, REQ-003 | component-validation | React / Vitest + @testing-library/react | P3 | automated (`ui.test.jsx`) | ready |
| TC-019 | Modal title/subtitle/body/footer, Close, backdrop vs inside click, no header without title (4) | component interaction | S00, S04 | REQ-014 | component-validation | React / Vitest + @testing-library/react | P2 | automated (`ui.test.jsx`) | ready |
| TC-020 | SearchBar accessible name, typing, clear button (2) | component interaction | S00, S04 | REQ-013 | component-validation | React / Vitest + @testing-library/react | P3 | automated (`ui.test.jsx`) | ready |
| TC-021 | Field label/value, light dash for empty values, keeps 0 (7) | component render, boundary | S00, S04 | REQ-014 | component-validation | React / Vitest + @testing-library/react | P3 | automated (`ui.test.jsx`) | ready |
| TC-022 | FilterChip open, pick, toggle, clear with "All ..." (1) | component interaction | S00, S04 | REQ-013 | component-validation | React / Vitest + @testing-library/react | P3 | automated (`ui.test.jsx`) | ready |
| TC-023 | Pager row window, gaps, aria-current, Next/Previous disabled at bounds (2) | component interaction, boundary | S00, S04 | REQ-013 | component-validation | React / Vitest + @testing-library/react | P3 | automated (`ui.test.jsx`) | ready |
| TC-024 | Login component with mocked Supabase client: error message, disabled/loading states | component render | S01 | REQ-001, AC-001-2; SM-001; COV-001 | component-validation | React / Vitest + @testing-library/react | P2 | planned, not automated | deferred |
| TC-025 | extract normalisers: toNumber, round2, normalizeInvoiceNumber, normalizePo letter O, parseDate accept/reject (6) | data quality, boundary | S02 | REQ-005, AC-005-3; FLOW-002; COV-005 | data-quality-validation | Deno TypeScript / deno test | P2 | automated (`tests/deno/extract_test.ts`) | ready |
| TC-026 | invoiceFromRows RZR sheet + ESTIMATE fallback; invoiceFromAi normalisation (3) | data quality | S02 | REQ-004, REQ-005; COV-005 | data-quality-validation | Deno TypeScript / deno test | P2 | automated (`extract_test.ts`) | ready |
| TC-027 | validateInvoice consistent, 2-cent arithmetic tolerance, bad fields; allOk / failedSummary (4) | data quality, negative | S02, S07 | REQ-005, AC-005-1, AC-005-2; FLOW-002, FLOW-007; COV-005 | data-quality-validation | Deno TypeScript / deno test | P1 | automated (`extract_test.ts`) | ready |
| TC-028 | chequeKey, chequeFromAi, validateCheque pass and per-field failures (4) | data quality, negative | S06 | REQ-020, AC-020-3; FLOW-006; COV-013 | data-quality-validation | Deno TypeScript / deno test | P1 | automated (`extract_test.ts`) | ready |
| TC-029 | files safeName, extOf, mimeFor, isPdf magic bytes, sha256Hex duplicate hash (5) | functional | S02 | REQ-004, REQ-006, AC-006-1; COV-004 | unit-validation | Deno TypeScript / deno test | P2 | automated (`tests/deno/files_test.ts`) | ready |
| TC-030 | mailParse decodeEntities, htmlToText, newReplyText (Gmail, Outlook), quoted-only not approval, isApproval positive/negative (7) | functional, negative | S08 | REQ-010, AC-010-1, AC-010-2; FLOW-004; COV-008 | unit-validation | Deno TypeScript / deno test | P1 | automated (`tests/deno/mailParse_test.ts`) | ready |
| TC-031 | DEF-003 an empty reply that starts with the quoted request is not an approval (1, ignored) | negative, defect probe | S08 | REQ-010, AC-010-2; FLOW-004; DEF-003 | unit-validation | Deno TypeScript / deno test | P1 | automated (`ignore: true`) | ready |
| TC-032 | DEF-005 decodeEntities decodes only once (1, ignored) | negative, defect probe | S08 | REQ-010, REQ-025; DEF-005 | unit-validation | Deno TypeScript / deno test | P3 | automated (`ignore: true`) | ready |
| TC-033 | invoiceNumbersFromSubject, viewerLink, invoiceNumberFromPdfText (3) | functional | S08 | REQ-025, AC-025-2; FLOW-005; COV-016 | unit-validation | Deno TypeScript / deno test | P2 | automated (`mailParse_test.ts`) | ready |
| TC-034 | templates esc, money, subject round-trip, advance-paid, Ryder submission, payment request, escaping, not-approved (8) | functional, security (escaping) | S08 | REQ-009, REQ-023, REQ-024; FLOW-003, FLOW-004, FLOW-005 | unit-validation | Deno TypeScript / deno test | P2 | automated (`tests/deno/templates_test.ts`) | ready |
| TC-035 | mailer applyRedirect DEV safety net: PROD untouched, catch-all, allowed domains, mixed, all blocked error, look-alike domain (6) | security, negative | S08 | REQ-024, NFR-004; COV-017 | security-validation | Deno TypeScript / deno test | P1 | automated (`tests/deno/mailer_test.ts`) | ready |
| TC-036 | isInternalCall exact secret, rejects wrong/partial/padded, never trusts unset or short secret (3) | contract, negative | S08, S09 | REQ-023 to REQ-028, NFR-008 | api-contract-validation | Deno TypeScript / deno test | P1 | automated (`tests/deno/auth_test.ts`) | ready |
| TC-037 | getCaller null without Authorization (no network); requireRole 401 anonymous (2) | contract, RBAC | S01, S04 | NFR-001; COV-011 | api-contract-validation | Deno TypeScript / deno test | P1 | automated (`auth_test.ts`) | ready |
| TC-038 | json() status, JSON content type, CORS headers; preflight OPTIONS only (2) | contract | S00 | REQ-033 response shape | api-contract-validation | Deno TypeScript / deno test | P2 | automated (`auth_test.ts`) | ready |
| TC-039 | ingest-* isServiceRole rejects a forged unsigned service_role JWT | security probe | S13 | REQ-033, AC-033-1; FLOW-011; COV-021; DEF-007 | security-validation | Deno TypeScript / code review (function not importable without a server) | P1 | reconciled (02.02 security review) | ready |
| TC-040 | anon key cannot read business rows through views (`v_invoices`, `v_cheques`, `v_audit_logs`) | security probe | S00 | NFR-001; COV-022; DEF-006 | security-validation | PostgreSQL / read-only probe | P1 | reconciled (orchestrator PROD probe 2026-12-14; no new request from Test) | ready |
| TC-041 | Live edge-function contracts on DEV: ingest-* 403 for anon/user JWT, dedupe key, ingest-confirmation | contract | S08, S13 | AC-033-1, AC-033-2, AC-033-3, AC-024-1 | api-contract-validation | HTTP on DEV (manual) | P2 | manual | deferred |
| TC-042 | Login renders email, masked password, Sign In, Levisa branding, page title (5 checks) | browser journey | S01 | REQ-001, AC-001-1 (render part); FLOW-001; SM-001; COV-001 | browser-e2e-validation | browser / playwright-core + Chromium | P1 | automated (`tests/e2e/smoke.mjs`) | ready |
| TC-043 | Sign In disabled with empty fields and with email only (2 checks; no password typed, never submitted) | browser journey, negative | S01 | REQ-001; FLOW-001; COV-001 | browser-e2e-validation | browser / playwright-core + Chromium | P2 | automated (`smoke.mjs`) | ready |
| TC-044 | Signed out: no protected portal words; deep link /admin still shows login (2 checks) | browser journey, RBAC | S01 | REQ-002, NFR-001; FLOW-001 | browser-e2e-validation | browser / playwright-core + Chromium | P1 | automated (`smoke.mjs`) | ready |
| TC-045 | Mobile 390 px login form visible (1 check) | responsive | S01 | NFR-002; SM-001 | browser-e2e-validation | browser / playwright-core + Chromium | P3 | automated (`smoke.mjs`) | ready |
| TC-046 | Authenticated journeys FLOW-002 to FLOW-010 (admin and customer) manual UAT on DEV | browser journey | S02 to S11 | REQ-002 to REQ-032; FLOW-002 to FLOW-010; COV-002, COV-007, COV-011, COV-012, COV-014, COV-015, COV-019 | browser-e2e-validation | browser / manual on DEV | P2 | manual | deferred |
| TC-047 | axe-core: no CRITICAL violations on the login screen | accessibility | S01 | SM-001, REQ-001; DEF-004 | accessibility-validation | browser / axe-core 4.14.1 via playwright-core | P1 | automated (`smoke.mjs`) | ready |
| TC-048 | axe-core: no SERIOUS violations on the login screen (QA Strategy threshold); moderate findings recorded | accessibility | S01 | SM-001; DEF-004 | accessibility-validation | browser / axe-core | P2 | automated (`smoke.mjs`, reported finding) | ready |
| TC-049 | Manual keyboard and focus order on key admin and customer screens | accessibility | S01 to S09 | SM-002 to SM-011 | accessibility-validation | manual on DEV | P3 | manual | deferred |
| TC-050 | SM-001 login desktop 1280x800 parity: portal screenshot vs mock render | visual parity | S01 | SM-001; REQ-001; NFR-003 | visual-parity-validation | browser / playwright-core screenshots + human review | P2 | manual review of automated captures | ready |
| TC-051 | SM-001 login mobile 390x844 parity | visual parity, responsive | S01 | SM-001; NFR-002 | visual-parity-validation | browser / screenshots + human review | P3 | manual review | ready |
| TC-052 | SM-002 Admin Dashboard + Audit To-Dos parity | visual parity | S05 | SM-002; REQ-018, REQ-019 | visual-parity-validation | manual on DEV | P3 | manual | deferred |
| TC-053 | SM-003 Master invoice table parity | visual parity | S04 | SM-003; REQ-013, REQ-015, REQ-016, REQ-017 | visual-parity-validation | manual on DEV | P3 | manual | deferred |
| TC-054 | SM-004 Invoice detail modal parity | visual parity | S04 | SM-004; REQ-014, REQ-015 | visual-parity-validation | manual on DEV | P3 | manual | deferred |
| TC-055 | SM-005 Cheques list + upload parity | visual parity | S06 | SM-005; REQ-020, REQ-021 | visual-parity-validation | manual on DEV | P3 | manual | deferred |
| TC-056 | SM-006 Upload Review queue parity | visual parity | S07 | SM-006; REQ-022 | visual-parity-validation | manual on DEV | P3 | manual | deferred |
| TC-057 | SM-007 Automation parity | visual parity | S08 | SM-007; REQ-023 to REQ-026 | visual-parity-validation | manual on DEV | P3 | manual | deferred |
| TC-058 | SM-008 Alerts + Connections parity | visual parity | S09 | SM-008; REQ-027 to REQ-029 | visual-parity-validation | manual on DEV | P3 | manual | deferred |
| TC-059 | SM-009 Customer Invoices to Advance parity (Ryder-free) | visual parity | S03 | SM-009; REQ-008, REQ-011 | visual-parity-validation | manual on DEV | P2 | manual | deferred |
| TC-060 | SM-010 Customer Advanced Invoices parity (Ryder-free) | visual parity | S03 | SM-010; REQ-011, REQ-012 | visual-parity-validation | manual on DEV | P2 | manual | deferred |
| TC-061 | SM-011 Customer My Uploads + upload window parity | visual parity | S02 | SM-011; REQ-004 to REQ-007 | visual-parity-validation | manual on DEV | P3 | manual | deferred |
| TC-062 | Portal production build succeeds (portal `vite build`, temp outDir, config untouched) | build gate | S00 | COV-024 | build/static gate | React / Vite 8 | P1 | automated (inside `npm run test:e2e`) | ready |
| TC-063 | Portal lint count does not exceed the 84-error baseline | static gate, regression | S00 | COV-024 | build/static gate | React / ESLint (portal config) | P2 | automated (`npm run lint` at repo root, read-only) | ready |
| TC-064 | `deno check` type-checks every `supabase/functions/_shared/*.ts` module | static gate | S02, S06, S08, S09 | COV-024 | build/static gate | Deno TypeScript / deno check | P2 | automated | ready |
| TC-065 | `npm audit --omit=dev` reports no high or critical production dependency vulnerability | security, dependency | S00 | NFR-008; DEF-008 | security-validation | Node / npm audit | P2 | automated | ready |
| TC-066 | Harness fixtures are synthetic: no JWT-shaped keys and no PROD/DEV project refs in test files | test data hygiene | CS-001 | NFR-004, NFR-008 | test-data-management | grep over `adlc/qa-harness/tests` | P2 | automated | ready |
| TC-067 | Portal byte-identical to HEAD `8f2818b` after the cycle (`git status --short` shows only `?? adlc/`) | regression guard (CR-001 constraint) | CS-001 | CR-001 | build/static gate | git | P1 | automated | ready |

## Capability Catalog

Create or preserve one row for every capability in scope, including capabilities with pending, blocked, waived, or not-applicable cases.

| Capability | Selected Stack / Tool Family | Test Case IDs | Requirement / Flow / Slice Trace | Evidence Expected | Current Coverage Status | Gap / Disposition |
|---|---|---|---|---|---|---|
| unit-validation | React / Vitest + jsdom; Deno TypeScript / deno test | TC-001 to TC-014, TC-029 to TC-034 | REQ-003 to REQ-027 subset; FLOW-001 to FLOW-010; S00, S02 to S05, S07 to S09 | `npm test` and `npm run test:deno` logs | ready | DEF-001, DEF-002, DEF-003, DEF-005 probes included (accepted-risk) |
| component-validation | React / Vitest + @testing-library/react | TC-015 to TC-024 | REQ-001, REQ-007, REQ-011, REQ-013, REQ-014, NFR-003; S00, S01, S04 | `npm test` log (tests/component) | ready (TC-024 deferred) | GAP-05 Login component test deferred |
| api-contract-validation | Deno TypeScript / deno test (guard level); HTTP on DEV (manual) | TC-036, TC-037, TC-038, TC-041 | REQ-023 to REQ-028, REQ-033, NFR-001, NFR-008; S01, S08, S09, S13 | `npm run test:deno` log | ready (TC-041 deferred) | GAP-03 live contracts deferred |
| browser-e2e-validation | browser / playwright-core + local Chromium | TC-042 to TC-046 | REQ-001, REQ-002, NFR-002; FLOW-001 (+ FLOW-002 to FLOW-010 manual); S01 | e2e log, screenshots | ready (TC-046 deferred) | GAP-02 authenticated journeys deferred |
| visual-parity-validation | browser / screenshots + human review | TC-050 to TC-061 | SM-001 to SM-011; NFR-002, NFR-003 | paired screenshots + review notes | ready for SM-001; SM-002 to SM-011 deferred | GAP-06 |
| accessibility-validation | browser / axe-core via playwright-core; manual | TC-047, TC-048, TC-049 | SM-001, REQ-001; S01 | `axe-report.json`, e2e log | ready (TC-049 deferred) | DEF-004 accepted-risk |
| security-validation | Deno test, npm audit, reconciled probes | TC-035, TC-039, TC-040, TC-065 | NFR-001, NFR-004, NFR-008, REQ-033; S00, S08, S13 | test logs, audit log, reconciled probe notes | ready | DEF-006, DEF-007, DEF-008 accepted-risk; GAP-04 pgTAP pending; GAP-07 SAST pending |
| test-data-management | synthetic fixtures; grep hygiene check | TC-066 | NFR-004, NFR-008; CS-001 | grep output | ready | DEV clone for UAT deferred |
| data-quality-validation | Deno TypeScript / deno test | TC-025 to TC-028 | REQ-004, REQ-005, REQ-020; FLOW-002, FLOW-006, FLOW-007; S02, S06 | `npm run test:deno` log | ready | GAP-01 private matcher blocked |
| performance-validation | none | none | none | waiver record | waived | QA-DEC-013 (one customer, low volume) |

## Test Cases

| Test Case ID | Preconditions / Data | Steps Or Check Description | Expected Result | Evidence Expected | Owner | Notes |
|---|---|---|---|---|---|---|
| TC-001 to TC-014 | Repo-root `npm install` done; harness `npm install`; jsdom; synthetic statuses, filters, alerts rows; supabase client mocked with `vi.mock` | `npm test` in `adlc/qa-harness` (files under `tests/unit/`) | Each assertion group green; TC-003 and TC-014 reported as expected fail while DEF-001 / DEF-002 exist | Vitest summary + per-file counts | `qa-automation-engineer` | An `it.fails` that starts passing means the defect was fixed: flip it to `it` |
| TC-015 to TC-023 | Same as above; @testing-library/react with the repo-root single React copy | `npm test` (files under `tests/component/`) | Components render and react as asserted | Vitest summary | `qa-automation-engineer` | Independent from unit rows |
| TC-024 | Mocked `src/lib/supabase.js` client | Render `Login.jsx`, simulate bad credentials | Generic error shown, no portal | Vitest log | `qa-automation-engineer` | Deferred (not yet automated) |
| TC-025 to TC-035 | Deno 2.9.7; `tests/deno/deno.json`; synthetic AI JSON, sheet rows, emails, env stubs restored per test | `npm run test:deno` | Groups green; TC-031 and TC-032 reported as ignored while DEF-003 / DEF-005 exist | Deno summary line | `qa-automation-engineer` | Imports `supabase/functions/_shared/` read-only |
| TC-036 to TC-038 | Env stubs for `INTERNAL_SECRET`; no Authorization header | `npm run test:deno` (`auth_test.ts`) | Guards refuse anonymous / wrong secret; helpers return documented shapes | Deno summary | `qa-automation-engineer` | No network call |
| TC-039 | Source `supabase/functions/ingest-invoice/index.ts` lines 51-65 | Review `isServiceRole` decoding path | Forged unsigned token rejected | 02.02 security review note | `security-agent` | Reconciled; code-confirmed defect DEF-007 |
| TC-040 | Public anon key only; zero-row count request | Reconcile the orchestrator probe of 2026-12-14 | Views return 0 rows to anon | backbone section 14 DEF-006 row | `security-agent` | No new Supabase request from Test |
| TC-041 | DEV project, DEV service key and user JWTs | Call ingest-* and queue duplicate dedupe key on DEV | 403 / no duplicate row | DEV notes | `qa-architect` | Deferred |
| TC-042 to TC-045 | HARNESS-OBS-01: rerun only once the smoke blocks every Supabase request or uses a DEV env; Portal built to OS temp dir; local static server; headless Chromium rev 1234; Supabase sign-in, function and non-GET requests aborted | `npm run test:e2e` | 10 smoke checks PASS | e2e log, `login-desktop.png`, `login-mobile.png` | `qa-automation-engineer` | Never types a password, never submits |
| TC-046 | DEV credentials, DEV clone, DEV test recipients | Walk FLOW-002 to FLOW-010 | Flow outcomes per `flow.md` | UAT notes with clone date | `qa-architect` | Deferred (RISK-ENV-01) |
| TC-047, TC-048 | Same run as TC-042 | axe-core `run` on the login document | Zero critical and zero serious violations | `axe-report.json` | `qa-automation-engineer` | Moderate findings recorded as observations |
| TC-049 | DEV session | Keyboard-only walk of key screens | Visible focus, logical order | notes | `qa-architect` | Deferred |
| TC-050, TC-051 | `login-desktop.png`, `login-mobile.png`; mock render via `node tests/e2e/render-mock.mjs SM-001-login` | Side-by-side human review of shell, tokens, layout, components, fields/actions, responsive | Close-reference parity; deviations listed | four PNGs + review notes in TS-07 execution record | `qa-architect` | Mock renders as a state board (default + two error states) |
| TC-052 to TC-061 | DEV session per role | Screenshot each screen and compare with its mock | Close-reference parity | screenshots + notes | `frontend-ui-designer` | Deferred |
| TC-062 | Repo-root node_modules | `vite build --outDir` temp (inside `npm run test:e2e`) | Exit 0 | e2e log "Building portal" + server start | `qa-automation-engineer` | Root `npm run build` not rerun because it writes `dist/` |
| TC-063 | Repo-root ESLint config | `npm run lint` at repo root | 84 errors, 2 warnings or fewer | lint log | `qa-automation-engineer` | Baseline debt (react-hooks rules) |
| TC-064 | Deno 2.9.7, harness import map | `deno check --config adlc/qa-harness/tests/deno/deno.json --no-lock supabase/functions/_shared/*.ts` | Exit 0 | deno check log | `qa-automation-engineer` | No lockfile written |
| TC-065 | Repo-root lockfile | `npm audit --omit=dev` | No high/critical | audit log | `qa-automation-engineer` | Read-only |
| TC-066 | Harness tests folder | grep for JWT-shaped strings and project refs | No match | grep exit code | `qa-automation-engineer` | |
| TC-067 | Git working tree | `git status --short`; `git rev-parse --short HEAD` | Only `?? adlc/`; HEAD `8f2818b` | git output | `qa-automation-engineer` | |

## Coverage Gaps

| Gap ID | Source Trace | Gap | Impact | Owner | Disposition |
|---|---|---|---|---|---|
| GAP-01 | REQ-006 AC-006-3, REQ-020 AC-020-1/2; COV-013 | `matchLinesToInvoices` and `findDuplicateFile` in `_shared/documents.ts` are private and DB-bound | Cheque line matching and duplicate-after-delete only provable on DEV | `full-stack-feature-implementer` | blocked (needs client-approved refactor) |
| GAP-02 | FLOW-002 to FLOW-010; COV-002, COV-007, COV-011, COV-012, COV-014, COV-015, COV-019 | Authenticated browser journeys | Main business flows not exercised end to end this cycle | `qa-architect` | deferred (DEV UAT; RISK-ENV-01) |
| GAP-03 | AC-033-1 to AC-033-3, AC-024-1, AC-025-1 | Live edge-function contracts | Contract drift undetected | `qa-architect` | deferred |
| GAP-04 | NFR-001; COV-022 | RLS policy tests (pgTAP) | RLS regressions undetected (DEF-006 shows the risk) | `qa-architect` | pending (resolution trigger: hosted CI) |
| GAP-05 | REQ-001 AC-001-2; COV-001 | Login component test (TC-024) | Error-message path only covered manually | `qa-automation-engineer` | deferred |
| GAP-06 | SM-002 to SM-011 | Visual parity for authenticated screens | UI drift undetected | `frontend-ui-designer` | deferred |
| GAP-07 | security-static-analysis | SAST / secrets scanning | Code-level security issues found only by review | `qa-architect` | pending |
| GAP-08 | performance-validation | No load or speed checks | Low (one customer) | client | waived (QA-DEC-013) |
| GAP-09 | `screen-mock-inventory.md`, `SM-0NN-*.ui-contract.md` | Inventory and UI contract sidecars were not present when this catalog was first written; both now exist under `stages/design/ui-design/screen-mocks/` (refreshed 2026-12-14) | UI contract paths below are the backbone-defined paths and match the files | `frontend-ui-designer` | resolved (refreshed 2026-12-14) |
| GAP-10 | `implementation-plan.md`, `prompt-index.md`, `slices/S0N-*/implementation-evidence.md` | Develop records were not present when this catalog was first written; they now exist (refreshed 2026-12-14) | Develop evidence links cited by path | `full-stack-feature-implementer` | resolved (refreshed 2026-12-14) |

## Visual Parity And UI Contract Coverage

Use this section when visual-parity-validation is in scope. Test cases should cite screen mock IDs and UI contract sidecars, not only routes or feature names.

| Test Case ID | Mock ID | UI Contract Path | Route / State | Contract Areas Checked | Evidence Expected | Status |
|---|---|---|---|---|---|---|
| TC-050 | SM-001 | `stages/design/ui-design/screen-mocks/SM-001-login.ui-contract.md` | `/` signed out, default state, 1280x800 | shell, tokens, layout, components, fields/actions | `login-desktop.png` vs `SM-001-login-mock-desktop.png` | ready |
| TC-051 | SM-001 | `stages/design/ui-design/screen-mocks/SM-001-login.ui-contract.md` | `/` signed out, 390x844 | responsive, layout, tokens | `login-mobile.png` vs `SM-001-login-mock-mobile.png` | ready |
| TC-047, TC-048 | SM-001 | `stages/design/ui-design/screen-mocks/SM-001-login.ui-contract.md` | `/` signed out | accessibility | `axe-report.json` | ready |
| TC-052 | SM-002 | `stages/design/ui-design/screen-mocks/SM-002-admin-dashboard.ui-contract.md` | admin Dashboard | shell, tokens, layout, components | DEV screenshot | blocked (DEV credentials) |
| TC-053 | SM-003 | `stages/design/ui-design/screen-mocks/SM-003-admin-master.ui-contract.md` | admin Master | shell, layout, fields/actions, responsive | DEV screenshot | blocked (DEV credentials) |
| TC-054 | SM-004 | `stages/design/ui-design/screen-mocks/SM-004-invoice-detail.ui-contract.md` | Master row, detail modal | components, fields/actions | DEV screenshot | blocked (DEV credentials) |
| TC-055 | SM-005 | `stages/design/ui-design/screen-mocks/SM-005-cheques.ui-contract.md` | admin Cheques | layout, fields/actions | DEV screenshot | blocked (DEV credentials) |
| TC-056 | SM-006 | `stages/design/ui-design/screen-mocks/SM-006-upload-review.ui-contract.md` | admin Upload Review | layout, fields/actions | DEV screenshot | blocked (DEV credentials) |
| TC-057 | SM-007 | `stages/design/ui-design/screen-mocks/SM-007-automation.ui-contract.md` | admin Automation | layout, components | DEV screenshot | blocked (DEV credentials) |
| TC-058 | SM-008 | `stages/design/ui-design/screen-mocks/SM-008-alerts-connections.ui-contract.md` | admin Alerts, Connections | layout, components | DEV screenshot | blocked (DEV credentials) |
| TC-059 | SM-009 | `stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.ui-contract.md` | customer Invoices to Advance | shell, fields/actions | DEV screenshot | blocked (DEV credentials) |
| TC-060 | SM-010 | `stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.ui-contract.md` | customer Advanced Invoices | fields/actions (Ryder-free) | DEV screenshot | blocked (DEV credentials) |
| TC-061 | SM-011 | `stages/design/ui-design/screen-mocks/SM-011-customer-my-uploads.ui-contract.md` | customer My Uploads + upload window | layout, components, responsive | DEV screenshot | blocked (DEV credentials) |
