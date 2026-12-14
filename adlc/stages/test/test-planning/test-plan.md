# Test Plan

## Source Context

- QA Strategy: `stages/design/architecture-hld/qa-strategy.md` (QA-CP-001 user-confirmed, delegated; performance-validation user-deferred, QA-DEC-013)
- Build Quality Gate: no `stages/build/` artifact exists yet for this run; the build/static gate is planned as test slice TS-08-build-static-gate (portal `vite build`, `npm run lint` baseline, `deno check`, `npm audit --omit=dev`) and backbone section 8 row "build/static gate"
- Develop Slice Execution Plan: `stages/develop/implementation-plan/implementation-plan.md` (present; cited as the authoritative plan path; refreshed 2026-12-14)
- Slice Execution Records: `stages/develop/prompt-library/prompt-index.md` and `slices/*/implementation-evidence.md` for S00 to S13 plus change slice CS-001-automated-quality-gate (present; refreshed 2026-12-14)
- Slice evidence scope: brownfield as-built portal at HEAD `8f2818b`; CR-001 isolated QA harness `adlc/qa-harness/` (backbone section 13); defect seed DEF-001 to DEF-008 (backbone section 14)
- Upstream inputs also consumed: `stages/plan/requirements/requirements.md` (REQ-001 to REQ-033, AC IDs, NFR-001 to NFR-008), `stages/design/flow/flow.md` (FLOW-001 to FLOW-011), `stages/design/ui-design/screen-mocks/screen-mock-inventory.md` (cited; SM-001 to SM-011 HTML mocks present), `docs/levisa-adlc-run-backbone.md`
- Last updated: 2026-12-14T15:00:00+05:30
- Maintained by: `qa-architect`

This plan treats Develop evidence as source context, not independent QA certification. Existing CR-001 harness output recorded by the orchestrator (backbone section 13) is intake evidence for this plan; Test-stage execution is recorded separately in each test slice's `test-execution-record.md` (05.05).

Hard constraints for the whole cycle:

- The portal is LIVE. No portal file, config, dependency, lockfile or database object is changed. Portal files must stay byte-identical to HEAD `8f2818b` (`git status --short` shows only `?? adlc/`).
- No request is sent to Supabase from any automated test in this cycle. The local `.env` targets PROD (`fhmdtbvpjqftwsbdihcu`), recorded as RISK-ENV-01; authenticated testing must target DEV (`zwvjkhtehkpdjjrfyhhv`) explicitly with DEV credentials.
- No rerun of `npm run test:e2e` or `npm run quality` (they build the portal with the root `.env`, which targets PROD, and the smoke only aborts auth, function and non-GET Supabase requests): observation HARNESS-OBS-01. E2E, accessibility and capture evidence is the recorded result of backbone section 13 (Smoke 10 passed, 1 failed = DEF-004; artifacts in `adlc/qa-harness/tests/e2e/artifacts/`). `npm test`, `npm run test:deno` and the static mock render are safe to rerun.
- Defects are reported, never fixed in this run. Client decision 2026-12-14 ("ignore these known risks, we can avoid it"): DEF-001 to DEF-008 are dispositioned `accepted-risk`, REM-001 to REM-008 are `waived`, retest is not scheduled; the matching test slice remains the retest path if the client reopens a risk.

## Test Cycle Scope

| Scope Area | Included | Source Trace | Notes |
|---|---|---|---|
| Requirements | REQ-001 to REQ-033 and NFR-001 to NFR-008, at the depth the QA Strategy coverage model sets (COV-001 to COV-024) | `stages/plan/requirements/requirements.md`; `qa-strategy.md` Requirement / Flow / Feature Coverage Matrix | Pure-logic requirements automated; DB-bound and authenticated behaviour is manual UAT on DEV (deferred this cycle) |
| Flows | FLOW-001 automated (unauthenticated smoke); FLOW-002 to FLOW-011 covered at unit/data-quality/contract level where logic is pure, journeys deferred to DEV UAT | `stages/design/flow/flow.md` | Authenticated journeys need DEV credentials and create live email side effects |
| Slices | S00, S01, S02, S03, S04, S05, S06, S07, S08, S09, S13 through pure-module tests; S10, S11, S12 through manual UAT only (deferred) | backbone section 5; `implementation-plan.md` | Change slice CS-001-automated-quality-gate is the harness itself |
| Screen mocks / visual parity | SM-001 manual parity review against the automated login screenshot; SM-002 to SM-011 deferred (authenticated screens) | `screen-mock-inventory.md`; `stages/design/ui-design/screen-mocks/SM-0NN-*.html` | Authority Level `close reference` for all mocks |
| Project tool capabilities | Vitest + jsdom, @testing-library/react, deno test, playwright-core + local Chromium, axe-core, npm audit, portal build/lint, deno check | `qa-strategy.md` Capability Decision Matrix; `adlc/qa-harness/package.json` | All installed only in `adlc/qa-harness/` |
| Non-functional / cross-cutting | NFR-001 (guards automated, RLS probe reconciled), NFR-002 (390 px login smoke), NFR-003 (token badge tests), NFR-004 (`applyRedirect` safety net), NFR-008 (`isInternalCall`, fixture hygiene); NFR-005, NFR-006, NFR-007 manual | `qa-strategy.md` Non-Functional And Cross-Cutting Coverage Matrix | Performance waived (QA-DEC-013) |

## Entry Criteria

| Criterion | Status | Evidence | Owner | Notes |
|---|---|---|---|---|
| Build gate ready | ready | Portal `vite build` succeeds inside `npm run test:e2e` (temp outDir, no `dist/` write); backbone section 13 root build passes | `qa-architect` | `stages/build/build-quality-gate.md` now exists (refreshed 2026-12-14); TS-08 carries the test-side gate evidence |
| Slice QA Overlay reconciled | ready | `stages/develop/prompt-library/prompt-index.md`, `slices/*/implementation-evidence.md` (present; refreshed 2026-12-14) | `full-stack-feature-implementer` | Not a blocker for harness execution; the Develop records now exist and carry per-slice capability rows |
| Test data identified | ready | Synthetic fixtures inside `adlc/qa-harness/tests/`; DEV clone (`scripts/clone-prod-to-dev.ps1`) for manual UAT | `qa-architect` | DEV clone date to be recorded when manual UAT runs (deferred) |
| Environment available | ready for local automation; blocked for authenticated UAT | Node 22+, Deno 2.9.7, Chromium revision 1234 present locally | `qa-architect` | RISK-ENV-01: local `.env` targets PROD, so no authenticated run from this workstation without an explicit DEV env |
| E2E harness safe to rerun | blocked | HARNESS-OBS-01 | `qa-automation-engineer` | rerun only after the smoke blocks every Supabase request or builds with a DEV env |
| Selected tools available | ready | `adlc/qa-harness/package.json` pins vitest 5.1.2, jsdom 31.3.0, @testing-library/react 16.3.3, playwright-core 1.62.1, axe-core 4.14.1 | `qa-architect` | performance tool not-applicable (waived); security-static-analysis selection-pending |

## Capability And Tool Scope

| Capability | Selection Status | Selected Tool | In Scope For This Cycle | Evidence Expected | Notes |
|---|---|---|---|---|---|
| unit-validation | selected | Vitest 5.1.2 + jsdom (frontend); deno test 2.9.7 (backend) | yes | `npm test` and `npm run test:deno` logs | TS-01 frontend, TS-03 backend |
| component-validation | selected | Vitest + @testing-library/react 16.3.3 | yes | `npm test` log (tests/component) | TS-02; kept separate from unit-validation |
| api-contract-validation | selected (guard level) | deno test on `_shared/auth.ts`, `_shared/http.ts` | yes (guard level); live endpoint contract deferred | `npm run test:deno` log | TS-04 |
| browser-e2e-validation | selected | playwright-core 1.62.1 + local Chromium against a temp-dir portal build | yes (unauthenticated smoke); authenticated journeys deferred | `npm run test:e2e` log, `login-desktop.png`, `login-mobile.png` | TS-05 |
| visual-parity-validation | selected (manual) | screenshots + human review; mock render helper `tests/e2e/render-mock.mjs` | yes for SM-001; SM-002 to SM-011 deferred | review notes and paired screenshots | TS-07 |
| accessibility-validation | selected | axe-core 4.14.1 via playwright-core | yes (login screen); manual keyboard notes deferred | `axe-report.json`, e2e log | TS-06 |
| security-validation | selected (partial) | guard tests, `applyRedirect` tests, `npm audit`, reconciled DEF-006 / DEF-007 evidence | yes | test logs, audit log, reconciled probe notes | TS-03, TS-04, TS-08 |
| security-static-analysis | selection-pending | none this cycle | no | not-applicable until selected | owner `qa-architect`; resolution trigger: hosted CI adoption |
| test-data-management | selected | synthetic fixtures; fixture hygiene grep | yes | grep result in TS-08 | DEV clone for manual UAT deferred |
| data-quality-validation | selected | deno test on extraction validators and normalisers | yes | `npm run test:deno` log | TS-03 |
| performance-validation | not-applicable this cycle | none | no (waived, QA-DEC-013) | waiver record | one customer, low volume |
| build/static gate | selected | portal `vite build`, `npm run lint`, `deno check` | yes | build, lint, deno check logs | TS-08; lint baseline 84 errors |

## Develop Evidence Intake

Treat Develop evidence as source context, not independent QA certification. Preserve missing capability evidence as pending, blocked, waived, or not-applicable.

| Slice ID | Capability | Develop Evidence Present | Evidence Path | Test Stage Need | Disposition |
|---|---|---|---|---|---|
| CS-001-automated-quality-gate | unit-validation, component-validation, api-contract-validation, browser-e2e-validation, accessibility-validation, data-quality-validation | yes | `adlc/qa-harness/` and backbone section 13 (Vitest 145 passed + 2 expected fail; Deno 53 passed, 2 ignored; e2e smoke 10 passed, 1 failed) | execute (fresh rerun under TS-01 to TS-08) | ready |
| S00-platform-foundation | unit-validation, component-validation | partial | `slices/S00-platform-foundation/implementation-evidence.md` (present; refreshed 2026-12-14) | execute (tokens, ui.jsx) | ready |
| S01-auth-role-routing | browser-e2e-validation, accessibility-validation, visual-parity-validation, component-validation | partial | `slices/S01-auth-role-routing/implementation-evidence.md` (present; refreshed 2026-12-14) | execute smoke; Login component test deferred | ready |
| S02-document-upload-extraction | unit-validation, data-quality-validation | partial | `slices/S02-document-upload-extraction/implementation-evidence.md` (present; refreshed 2026-12-14) | execute | ready |
| S03-customer-advance-request | unit-validation | partial | `slices/S03-customer-advance-request/implementation-evidence.md` (present; refreshed 2026-12-14) | execute (customerStatus); journey deferred | ready |
| S04-admin-master-invoices | unit-validation, component-validation | partial | `slices/S04-admin-master-invoices/implementation-evidence.md` (present; refreshed 2026-12-14) | execute (masterFilters, ui.jsx) | ready |
| S05-dashboard-audit-todos | unit-validation | partial | `slices/S05-dashboard-audit-todos/implementation-evidence.md` (present; refreshed 2026-12-14) | execute (useDateRange) | ready |
| S06-cheques-payment-matching | data-quality-validation | partial | `slices/S06-cheques-payment-matching/implementation-evidence.md` (present; refreshed 2026-12-14) | execute (validateCheque); matcher DB-bound deferred | ready |
| S07-upload-review | unit-validation | partial | `slices/S07-upload-review/implementation-evidence.md` (present; refreshed 2026-12-14) | execute (documentJobs) | ready |
| S08-lifecycle-automation | unit-validation, security-validation, api-contract-validation | partial | `slices/S08-lifecycle-automation/implementation-evidence.md` (present; refreshed 2026-12-14) | execute (mailParse, templates, mailer, auth) | ready |
| S09-alerts-connections-notifications | unit-validation | partial | `slices/S09-alerts-connections-notifications/implementation-evidence.md` (present; refreshed 2026-12-14) | execute (alerts.js) | ready |
| S10-audit-logs | browser-e2e-validation | no | not-applicable for automation this cycle | manual UAT on DEV | blocked (DEV credentials; RISK-ENV-01) |
| S11-past-deleted-invoices | browser-e2e-validation | no | not-applicable for automation this cycle | manual UAT on DEV | blocked (DEV credentials) |
| S12-how-it-works-guide | visual-parity-validation | no | not-applicable for automation this cycle | manual review on DEV | blocked (DEV credentials) |
| S13-legacy-ingest-api | api-contract-validation, security-validation | partial | 02.02 security review (DEF-007, code-confirmed) | reconcile | ready |

## Capability Scope Matrix

| Capability | Affected Requirements / Flows | Affected Slices | Test Case Need | Test Slice Need | Release Impact If Missing |
|---|---|---|---|---|---|
| unit-validation | REQ-003, REQ-004, REQ-006, REQ-007, REQ-010, REQ-011, REQ-013, REQ-018, REQ-022, REQ-025, REQ-027; FLOW-001 to FLOW-005, FLOW-007, FLOW-009, FLOW-010 | S00, S02, S03, S04, S05, S07, S08, S09 | TC-001 to TC-014, TC-029 to TC-035 | TS-01-frontend-unit, TS-03-backend-unit | blocks CS-001 completion |
| component-validation | REQ-001, REQ-007, REQ-011, REQ-013, REQ-014, NFR-003 | S00, S01, S04 | TC-015 to TC-024 | TS-02-frontend-component | blocks CS-001 completion |
| api-contract-validation | REQ-023 to REQ-028 (internal calls), REQ-033, NFR-001, NFR-008 | S08, S09, S13 | TC-036 to TC-039, TC-041 | TS-04-api-contract | guard level blocks CS-001; live contract advisory |
| browser-e2e-validation | REQ-001, REQ-002, NFR-002; FLOW-001; FLOW-002 to FLOW-010 manual | S01 (+ all for UAT) | TC-042 to TC-046 | TS-05-browser-e2e-smoke | smoke blocks CS-001; UAT advisory |
| visual-parity-validation | SM-001 to SM-011; NFR-002, NFR-003 | S01 to S09 UI | TC-050 to TC-061 | TS-07-visual-parity | advisory (close reference) |
| accessibility-validation | SM-001; REQ-001 | S01 | TC-047 to TC-049 | TS-06-accessibility | violations become DEF; DEF-004 accepted-risk |
| security-validation | NFR-001, NFR-004, NFR-008, REQ-033 | S08, S13, S00 | TC-035, TC-036, TC-037, TC-039, TC-040, TC-065 | TS-03, TS-04, TS-08 | DEF-006 / DEF-007 accepted-risk (client waiver); visible in Govern |
| test-data-management | NFR-004, NFR-008 | all (harness) | TC-066 | TS-08-build-static-gate | blocks trustworthy validation |
| data-quality-validation | REQ-005, REQ-020; FLOW-002, FLOW-006, FLOW-007 | S02, S06 | TC-025 to TC-028 | TS-03-backend-unit | blocks CS-001 completion |
| performance-validation | none this cycle | none | none (waived) | none | none; waiver QA-DEC-013 visible in Govern |

Validation Capability Independence Rule (from QA Strategy): each validation capability must be satisfied by evidence specific to that capability, or explicitly marked `not-applicable`, `waived`, `blocked`, or `pending`. Evidence from one capability must not be used to satisfy another. In particular unit-validation and component-validation stay independent of browser-e2e-validation, api-contract-validation, visual-parity-validation, accessibility-validation and security-validation even when one command (for example `npm test` or `npm run test:e2e`) produces results for several capabilities; each capability is reported in its own row and test slice.

## Risk-Based Priorities

| Priority | Requirement / Flow / Slice | Risk | Test Focus | Owner |
|---|---|---|---|---|
| P1 | NFR-001, DEF-006, S00 views | Anon key reads `v_invoices`, `v_cheques`, `v_audit_logs` (RLS bypass) | Reconcile orchestrator probe (TC-040); no new Supabase request from Test | `security-agent` / `qa-architect` |
| P1 | REQ-033, FLOW-011, DEF-007, S13 | Forged unsigned service_role JWT accepted by ingest-* | Reconcile code-confirmed review (TC-039); live probe deferred to DEV | `security-agent` |
| P1 | REQ-010, FLOW-004, DEF-003, S08 | Empty reply can auto-approve an advance | `mailParse` reply tests (TC-030, TC-031) | `qa-architect` |
| P2 | REQ-005, REQ-020, S02, S06 | Wrong extraction saved or cheque misapplied | validators and normalisers (TC-025 to TC-028) | `qa-architect` |
| P2 | REQ-011, DEF-001, S03 | Internal status leaks to customer | `customerStatus` mapping (TC-002, TC-003) | `qa-architect` |
| P2 | REQ-001, SM-001, DEF-004 | Login inaccessible to screen-reader users | axe smoke (TC-047, TC-048) | `qa-architect` |
| P2 | NFR-004, S08 | DEV email reaches real recipients | `applyRedirect` (TC-035) | `qa-architect` |
| P3 | REQ-018, DEF-002, S05 | Dashboard ranges one day early east of UTC | `useDateRange` zone tests (TC-013, TC-014) | `qa-architect` |
| P3 | NFR-002, NFR-003, SM-001 to SM-011 | UI drift from mocks | parity review (TC-050 to TC-061) | `frontend-ui-designer` |
| P3 | Build / dependencies, DEF-008 | Vulnerable unused react-router | `npm audit` (TC-065) | `full-stack-feature-implementer` |

Failed-check handling: a product behaviour failure becomes a DEF-0NN in `stages/test/defect-register.md` (owned by 05.06, not written here) with REM-0NN; a tooling or environment failure is a blocker (no DEF); a mock deviation is a DEF only when it is not an approved close-reference deviation; accepted risks and waivers link to the client decision of 2026-12-14; retest reruns the same harness command of the owning test slice.

## Exit Criteria

| Criterion | Required Threshold | Evidence Source | Notes |
|---|---|---|---|
| Test execution completion | Every TS-01 to TS-08 has a `test-execution-record.md` with executed or reconciled evidence, or an explicit deferred / blocked / waived disposition per test case | `stages/test/test-slices/*/test-execution-record.md` | Planned TCs that are deferred (DEV UAT) stay visible as deferred, never as passed |
| Critical/high defects | Zero open critical/high defects, or each one carries a recorded client accepted-risk decision | `stages/test/defect-register.md` (05.06) | DEF-004, DEF-006, DEF-007 are critical/high and are accepted-risk per client decision 2026-12-14 |
| Retest queue | Empty, or each item waived with owner and resolution trigger | execution records, QA Status Dashboard | Retest not scheduled for DEF-001 to DEF-008 (waived; resolution trigger: client reopens the risk) |
| Waivers / accepted risks | Every waiver traced to a decision ID or client decision | QA Status Dashboard; `qa-strategy.md` QA-DEC-013 | performance-validation waived; DEF-001 to DEF-008 accepted-risk |
| Capability readiness | Every capability row has capability-specific evidence or an explicit pending, blocked, waived, or not-applicable disposition | QA Status Dashboard Capability Evidence Status | Test exit recommendation is made only by 05.07, not by this plan |

## Deferred Or Out-Of-Scope Validation

| Item | Reason | Owner | Disposition | Target Follow-Up |
|---|---|---|---|---|
| Authenticated browser journeys FLOW-002 to FLOW-010 (manual UAT) | Need DEV credentials and create live email side effects; local `.env` targets PROD (RISK-ENV-01) | `qa-architect` with client admin | deferred | Next cycle on DEV with explicit DEV env file |
| Visual parity SM-002 to SM-011 | Authenticated screens | `frontend-ui-designer` | deferred | Same DEV UAT session |
| Live edge-function contracts (AC-033-1 to AC-033-3, AC-024-1) | Calls have side effects; no Supabase request from Test this cycle | `qa-architect` | deferred | DEV manual run |
| RLS policy tests (pgTAP) | Tool selection-pending | `qa-architect` | pending | resolution trigger: hosted CI adoption |
| Private `matchLinesToInvoices` / `findDuplicateFile` | Not exported; testing needs a portal change | `full-stack-feature-implementer` | blocked | client approval for a refactor |
| Login component test with mocked Supabase client (TC-024) | Not implemented in the harness yet | `qa-architect` | deferred | harness backlog |
| security-static-analysis (SAST, secrets scanning) | No hosted CI | `qa-architect` | pending | hosted CI adoption |
| performance-validation | One customer, low volume | client (QA-DEC-013) | waived | revisit on volume growth |
| NFR-005 PWA install, NFR-006 polling budgets, NFR-007 audit trail | Need running authenticated app | `qa-architect` | deferred | DEV UAT |
| Capabilities with no surface (for example mobile native) | Not part of the product | `qa-architect` | not-applicable | none |
