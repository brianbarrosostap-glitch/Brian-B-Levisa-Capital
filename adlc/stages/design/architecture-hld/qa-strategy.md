# QA Strategy

Use this file as the canonical project-level QA strategy and quality architecture artifact.

## Source Context

- Source artifacts: `docs/levisa-adlc-run-backbone.md` (sections 3, 4, 5, 6, 8, 9; REQ-001 to REQ-033, NFR-001 to NFR-008, FLOW-001 to FLOW-011, SM-001 to SM-011, TS-01 to TS-08, CR-001); `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md`; `levisa-GO_LIVE-2026-12-14.md`; repo `package.json` (scripts dev, build, lint, preview; no test runner), `eslint.config.js`, `supabase/functions/_shared/*.ts`, `src/lib/*.js`, `src/hooks/*.js`, `src/tokens.js`, `scripts/clone-prod-to-dev.ps1`.
- Governing architecture: `stages/design/architecture-hld/high-level-design.md` (ARCH-DEC-012 isolated harness, ARCH-DEC-013 hosted CI deferred, RISK-01 to RISK-07), `security-strategy.md`, `integration-architecture.md`, `mongodb-data-architecture.md` (PostgreSQL).
- Governing guidelines: `shared/qa-tooling-stack-matrix.md`, `shared/adlc-tech-stack-decision-contract.md`, `engineering-guidelines/core-engineering-guidelines.md`.
- Last updated: 2026-12-14T14:46:44+05:30
- Maintained by: `agents/qa-architect.md`

Binding constraint (user, 2026-12-14): the portal is LIVE. No portal code or config is changed in this run; portal files stay byte-identical to HEAD `8f2818b`. The whole quality harness (CR-001, change slice `CS-001-automated-quality-gate`) lives in the isolated project `adlc/qa-harness/` with its own `package.json`, and imports portal modules read-only. Tests: `adlc/qa-harness/tests/unit/`, `tests/component/`, `tests/deno/*_test.ts`, `tests/e2e/`. Commands, run inside `adlc/qa-harness`: `npm test`, `npm run test:deno`, `npm run test:e2e`, `npm run quality`. Defects found are reported (DEF-0NN) and planned (REM-0NN, status blocked pending client approval), never fixed in this run.

## Decision Log

Record material QA strategy and project tool capability decisions. Do not leave ordinary QA choices as unexplained `TBD`s.

`Status` must use one of: `resolved`, `inferred`, `user-confirmed`, `selection-pending`, `externally-blocked`, `deferred`, `not-applicable`.

| Decision ID | Decision Area | Decision | Options Considered | Recommendation | Final Decision | Status | Source / Rationale | Owner / Resolution Trigger | Downstream Impact |
|---|---|---|---|---|---|---|---|---|---|
| `QA-DEC-001` | testing type | Supported testing types | unit, component, API/contract, browser E2E, visual, accessibility, security, data quality, performance | All except performance in scope | unit, component, api-contract (guard level), browser-e2e smoke, visual (manual), accessibility smoke, security (partial), data-quality; performance waived | user-confirmed | Backbone section 8; delegated confirmation | qa-architect | 03.01, 05 Test TS-01 to TS-08 |
| `QA-DEC-002` | capability | Harness location | portal repo `src/` and `supabase/` test files; isolated harness | Isolated harness | `adlc/qa-harness/` own package.json, portal imported read-only | user-confirmed | User constraint: portal is live | qa-architect | CS-001; 03.03 must not touch portal files |
| `QA-DEC-003` | tool | Frontend unit-validation | Vitest; Jest; Node test runner | Vitest 3 + jsdom | Vitest 3 + jsdom | user-confirmed | React + Vite stack; `shared/qa-tooling-stack-matrix.md` React row | qa-architect | TS-01 |
| `QA-DEC-004` | tool | component-validation | React Testing Library; Storybook; Cypress Component; Playwright Component | Vitest + @testing-library/react | Vitest + @testing-library/react | user-confirmed | Matrix React row | qa-architect | TS-02 |
| `QA-DEC-005` | tool | Backend unit-validation | deno test; Vitest on transpiled TS | deno test | `deno test` in `tests/deno/` | user-confirmed | Edge functions are Deno TypeScript | qa-architect | TS-03 |
| `QA-DEC-006` | tool | api-contract-validation | deno test on guards and request contracts; Pact; live HTTP against DEV | deno test at guard level; live contracts manual on DEV | As recommended | user-confirmed | No safe automated access to live functions without credentials and side effects | qa-architect | TS-04 |
| `QA-DEC-007` | tool | browser-e2e-validation | Playwright test runner; playwright-core with local Chromium; Cypress; Selenium | playwright-core driving locally installed Chromium against `vite preview` | Unauthenticated smoke (login screen) automated; authenticated journeys manual UAT on DEV | user-confirmed | Live email side effects and credentials make automated journeys unsafe | qa-architect | TS-05 |
| `QA-DEC-008` | tool | accessibility-validation | axe-core; Lighthouse; manual WCAG | axe-core injected via playwright-core | Login screen axe smoke plus manual keyboard notes | user-confirmed | Matrix browser capabilities | qa-architect | TS-06 |
| `QA-DEC-009` | tool | visual-parity-validation | Playwright screenshot diff; manual review | Screenshot capture vs SM mocks with human review | Manual review of `adlc/qa-harness/tests/e2e/artifacts/` screenshots | user-confirmed | Mocks are close-reference reconstructions | qa-architect | TS-07 |
| `QA-DEC-010` | tool | security-validation | guard tests; npm audit; Semgrep; gitleaks; RLS probes | Guard unit tests + npm audit review + manual RLS probes on DEV | Partial: SAST and secrets scanning deferred | user-confirmed | No CI; portal live | qa-architect; SAST resolution trigger: hosted CI adoption | TS-04, 09 Govern |
| `QA-DEC-011` | data | test-data-management | DEV clone; synthetic fixtures; PROD data | DEV clone from PROD plus synthetic fixtures in harness | As recommended | user-confirmed | `scripts/clone-prod-to-dev.ps1`; DEV test recipients | qa-architect | all TS |
| `QA-DEC-012` | capability | data-quality-validation | unit tests on validators; pgTAP; SQL reconciliation | Unit tests on `validateInvoice`, `validateCheque`, normalisers | As recommended; pgTAP deferred | user-confirmed | Exported pure functions in `_shared/extract.ts` | qa-architect | TS-03 |
| `QA-DEC-013` | capability | performance-validation | k6; Lighthouse; none | Waive this cycle | Waived | deferred | One customer, low volume; owner qa-architect; resolution trigger: second customer or volume growth | qa-architect | 09 Govern shows waiver |
| `QA-DEC-014` | gate | Quality gate | hosted CI; local `npm run quality` | Local `npm run quality` in harness; hosted CI deferred | As recommended | user-confirmed | No CI config; ARCH-DEC-013 | qa-architect | 05 Test, 06 Deploy |
| `QA-DEC-015` | gate | Static gate baseline | fail on lint; record baseline | Portal `npm run build` must pass; lint 84 pre-existing react-hooks errors recorded as baseline debt | As recommended | user-confirmed | Backbone section 8 | qa-architect | TS-08 |
| `QA-DEC-016` | defect/waiver/retest | Defect handling while portal is live | fix in run; report and plan | Report DEF-0NN, plan REM-0NN blocked pending client approval, optional CR-002 and up deferred | As recommended | user-confirmed | Backbone section 9 | qa-architect; client approval | 05 Test, 09 Govern |
| `QA-DEC-017` | browser profile | Browser support profile | Chromium; Chromium + Firefox + WebKit | Locally installed Chromium, headless | As recommended; other engines deferred | user-confirmed | Users on desktop Chrome and mobile; no browser matrix in sources | qa-architect | TS-05, TS-06 |
| `QA-DEC-018` | evidence | Evidence capture | CI artifacts; local logs | Command output plus screenshots captured per TS folder in `stages/test/` | As recommended | user-confirmed | No CI | qa-architect | 05 Test, 09 Govern |

### QA Decision Checkpoint Record

Testing Capability Scope:

| QA Capability | Recommended Scope | Options Considered | Tool Names |
| --- | --- | --- | --- |
| unit-validation | required | required; optional | Vitest 3 + jsdom; deno test |
| component-validation | required | required; optional | Vitest + @testing-library/react |
| api-validation (api-contract-validation) | required at guard level; live contract manual | required; deferred | deno test |
| browser-e2e-validation | required as unauthenticated smoke; journeys manual UAT | required; deferred | playwright-core + local Chromium |
| visual-parity-validation | required, manual | required; optional | screenshots + human review |
| accessibility-validation | required as smoke | required; optional | axe-core |
| security-validation | required, partial | required; deferred | deno test guards, npm audit, DEV RLS probes |
| performance-validation | deferred (waived) | required; deferred | none |
| test-data-management | required | required | DEV clone script, synthetic fixtures |
| data-quality-validation | required | required; optional | deno test on validators |
| evidence-capture | required | required | command logs, screenshots |
| defect-retest-policy | required | required | DEF/REM registers |

Project Tool Capability Selection:

| QA Capability | Recommended Tool / Tool Family | Options Considered | Tool Names |
| --- | --- | --- | --- |
| unit-validation | Vitest runner (frontend), Deno test runner (backend) | Vitest; Jest; deno test | Vitest 3, jsdom, deno test |
| component-validation | Testing Library on Vitest | RTL; Storybook; Cypress Component | @testing-library/react |
| api-validation | Deno guard and contract tests | deno test; Pact; Supertest | deno test |
| browser-e2e-validation | Playwright core library | Playwright; Cypress; Selenium | playwright-core |
| visual-parity-validation | Screenshot capture plus manual review | Playwright diff; manual | playwright-core screenshots |
| accessibility-validation | axe engine in the browser | axe; Lighthouse | axe-core |
| security-validation | Guard tests and dependency audit | Semgrep; gitleaks; npm audit | deno test, npm audit |
| performance-validation | none (waived) | k6; Lighthouse | not-applicable |
| test-data-management | DEV clone plus fixtures | seeds; clone | `scripts/clone-prod-to-dev.ps1` |
| data-quality-validation | Validator unit tests | pgTAP; unit tests | deno test |
| evidence-capture | Local logs and screenshots | CI artifacts | npm scripts output |
| defect-retest-policy | Registers in `stages/test/` | tracker; markdown registers | none |

```text
Decision Checkpoint
- checkpointId: QA-CP-001
- activityId: 02.03
- decisionClass: qa-capability-and-tool-selection
- status: user-confirmed
- decisionQuestion: Confirm the testing capability scope and the concrete tools in the two tables above, with the harness isolated in adlc/qa-harness/.
- whyItMatters: These tools become CR-001 implementation gates and the evidence basis for 05 Test and 09 Govern.
- recommendationTable: see Testing Capability Scope and Project Tool Capability Selection above.
- optionsConsidered:
  - isolated-harness: all tests in adlc/qa-harness/, portal read-only - safe for a live portal
  - in-repo tests: tests beside portal code - rejected, portal is live
- recommendedOption: isolated-harness with the listed tools
- rationale: React + Vite and Deno stack; backbone section 8; live-portal constraint.
- sourceEvidence:
  - docs/levisa-adlc-run-backbone.md section 8
  - stages/design/architecture-hld/high-level-design.md
  - shared/qa-tooling-stack-matrix.md
- deferralImpact: performance-validation waived; SAST and secrets scanning deferred until hosted CI.
- allowedResponses: confirm | override | defer | mark-externally-blocked | not-applicable
- recordingTarget: qa-strategy.md Decision Log and capability sections; qa-strategy run-record triplet
User response disposition: confirm (delegated: the user instructed the run to answer ADLC questions from project knowledge); performance-validation user-deferred.
```

## Purpose

Document the approved QA strategy for the current project, including quality scope, test architecture, coverage model, environment strategy, test data strategy, quality governance, and CI/CD quality gates.

## Required Validation Capability Scope

This section is mandatory for every QA Strategy artifact. It decides which validation capabilities apply to the project before concrete tools are selected.

`Scope Status` must be one of `required`, `optional`, `deferred`, `not-applicable`, or `externally-blocked`.

| Capability | Scope Status | Applicability Rule | Capability Expectations | Evidence Expectations | Missing Evidence Disposition | Downstream Gate Impact | Source / Rationale |
|---|---|---|---|---|---|---|---|
| `unit-validation` | `required` | Frontend pure logic (`src/tokens.js` `customerStatus`, `src/lib/masterFilters.js`, `src/lib/files.js` helpers, `src/lib/documentJobs.js` status mappers, `src/hooks/usePersistentState.js`, `useDateRange.js`) and backend pure logic in `supabase/functions/_shared/` (`extract.ts`, `mailParse.ts`, `mailer.ts` `applyRedirect`, `auth.ts` `isInternalCall`) | Status label mapping, filter presets, date range presets, PO/invoice normalisation, reply detection, redirect safety net | `npm test` and `npm run test:deno` output in `adlc/qa-harness`; logs captured to TS-01 and TS-03 evidence | pending until CR-001 harness runs | Blocks CS-001 completion; 09 Govern rollup | REQ-003, REQ-005, REQ-010, REQ-011, NFR-004; QA-DEC-003, QA-DEC-005 |
| `component-validation` | `required` | Shared UI components and simple pages that render without a live backend (`src/components/ui.jsx` Badge, Btn, Modal, Tabs; `src/pages/Login.jsx` with mocked supabase client) | Render states, status badge colours from tokens, login error message, button disabled/loading states | `npm test` output (tests in `tests/component/`) | pending | Blocks CS-001 completion | REQ-001, REQ-011, NFR-003; SM-001 |
| `api-contract-validation` | `required` | Edge-function guards and request contracts reachable without network: `requireRole`, `isInternalCall`, `HttpError` shapes | 401 without JWT, 403 wrong role, internal secret too short refused, constant-time compare; ingest `service_role` claim acceptance documented as defect probe (RISK-01) | `npm run test:deno` output; live endpoint contract notes from DEV manual runs | pending; live contract manual | Guard-level automated; live endpoints advisory | REQ-033, NFR-001, NFR-008; QA-DEC-006 |
| `browser-e2e-validation` | `required` | Unauthenticated smoke of the built SPA (login screen) via `vite preview`; authenticated journeys FLOW-002 to FLOW-010 as manual UAT on DEV | Route loads, login form renders, invalid credentials message, no console errors | `npm run test:e2e` output, screenshots in `adlc/qa-harness/tests/e2e/artifacts/`; UAT notes per FLOW | pending; journeys manual | Smoke blocks CS-001; UAT advisory for this cycle | FLOW-001; QA-DEC-007 |
| `visual-parity-validation` | `required` | SM-001 automated screenshot; SM-002 to SM-011 manual comparison on DEV | Shell, tokens, layout match close-reference mocks; responsive drawer under 760 px | Screenshots plus review notes in TS-07 evidence | pending; manual | Advisory (close reference authority) | SM-001 to SM-011; NFR-002, NFR-003 |
| `accessibility-validation` | `required` | Login screen automated axe smoke; manual keyboard and focus notes for key admin and customer screens | No serious or critical axe violations on login; labels, focus order, contrast | axe JSON summary from `npm run test:e2e`; manual notes | pending | Smoke blocks CS-001; manual advisory | SM-001; QA-DEC-008 |
| `security-validation` | `required` | Auth guards, RLS isolation, secrets handling, dependency audit | Guard tests; DEV probes with anon, customer, admin sessions for RISK-02 and RISK-03; `npm audit` review; DEV-only secrets absent on PROD (checklist) | Guard test output; probe notes; audit output | partial; SAST and secrets scanning deferred | High findings reported as DEF and REM (blocked pending client approval); visible in 09 Govern | NFR-001, NFR-004, NFR-008; security-strategy.md RISK-01 to RISK-04 |
| `test-data-management` | `required` | All automated tests use synthetic fixtures in the harness; manual UAT uses DEV cloned from PROD with test recipients | Repeatable fixtures; no PROD data or secrets committed; DEV `app_settings` test recipients | Fixture files in `adlc/qa-harness/tests/`; DEV clone date noted in UAT notes | pending | Blocks trustworthy validation | NFR-004; `scripts/clone-prod-to-dev.ps1` |
| `data-quality-validation` | `required` | Extraction validators and normalisers: `validateInvoice`, `validateCheque`, `invoiceFromAi`, `chequeFromAi`, `invoiceFromRows`, `normalizePo`, `normalizeInvoiceNumber`, `toNumber`, `parseDate` | Arithmetic checks (charges plus parts equals subtotal; plus tax equals total), PO letter O to 0, date parsing, malformed input | `npm run test:deno` output | pending; DB-bound `matchLinesToInvoices` not exported, covered by manual DEV cheque upload | Blocks CS-001 completion | REQ-005, REQ-020; QA-DEC-012 |
| `performance-validation` | `deferred` | Not exercised this cycle | none | none | waived (one customer, low volume) | Waiver visible in 09 Govern; no gate | QA-DEC-013 |

Capability scope rules:

- Preserve every row. Mark non-applicable capabilities `not-applicable` with rationale instead of deleting them.
- Scope decisions are separate from tool decisions. A capability can be `required` while tool selection remains `selection-pending`.
- Apply the Validation Capability Independence Rule from the Downstream Consumption Contract.

## Required Project Tool Capability Selection

This section is mandatory for every QA Strategy artifact. Preserve this heading and all tables in this section even when no concrete project tool is selected yet.

Project tool capabilities are project-local tools, scripts, dependencies, configuration files, and evidence outputs used to prove quality. They are not external provider integrations. Existing project dependencies, package scripts, generated tests, or prior implementation evidence are discovery evidence only; they do not approve a selected tool unless an approved project source or explicit user decision selects it.

Discovery evidence: the portal `package.json` has no test dependencies or test scripts. All selected tools below are approved by QA-CP-001 (user-confirmed, delegated) and are installed only in `adlc/qa-harness/package.json`.

## Required Stack-Aware QA Tooling Matrix

This section is mandatory for every QA Strategy artifact. Use `shared/qa-tooling-stack-matrix.md`, `shared/adlc-tech-stack-decision-contract.md`, HLD stack decisions, selected datastore guidance, and approved project constraints to map QA capability choices to the selected project stack.

Do not default to Node, Vitest, Angular TestBed, Playwright, MongoDB, PostgreSQL, Microsoft SQL, or any other tool/stack merely because the methodology supports it. Preserve candidate tools as candidates until confirmed by the user or approved project source.

| Selected Stack / Surface | Source Decision | Applicable QA Capabilities | Recommended Tool / Tool Family | Alternatives Considered | Selection Status | Evidence Implications | Downstream Impact |
|---|---|---|---|---|---|---|---|
| Frontend: React 19 + Vite 8 SPA (frontend-react) | HLD ARCH-DEC-001 | unit-validation; component-validation; browser-e2e-validation; accessibility-validation; visual-parity-validation | Vitest 3 + jsdom; @testing-library/react; playwright-core + local Chromium; axe-core; screenshots + review | Jest; Storybook; Cypress; Lighthouse | `selected` | Test logs, screenshots, axe summary | TS-01, TS-02, TS-05, TS-06, TS-07 |
| Backend: Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant) | HLD ARCH-DEC-002 | unit-validation; api-contract-validation; security-validation; data-quality-validation | deno test (harness `tests/deno/`, imports `_shared/` read-only) | Vitest on TS; Supertest; Pact | `selected` | Deno test output | TS-03, TS-04 |
| Backend runtime alternatives backend-python, backend-dotnet, backend-java | HLD ARCH-DEC-016 | none | none | pytest; xUnit; JUnit | `not-applicable` | none | none |
| Datastore: Supabase Postgres 15 (datastore-postgres) | HLD ARCH-DEC-003 | security-validation (RLS); test-data-management; data-quality-validation | Manual RLS probes on DEV; DEV clone; validator unit tests | pgTAP; Testcontainers; migration dry runs | `selected` (pgTAP selection-pending, owner qa-architect, resolution trigger: hosted CI) | Probe notes, clone date | Security rollup, 09 Govern |
| Datastore alternatives datastore-mongodb, datastore-mssql | HLD ARCH-DEC-016 | none | none | MongoDB integration tests; tSQLt | `not-applicable` | none | none |
| Integrations (SMTP, Composio, Gemini, Docufree, converter) | integration-architecture.md | api-contract-validation; unit-validation | deno test with mocked fetch where module is pure; Connections "Check now" on DEV for live | Live calls from tests | `selected` (mocked); live manual | Test output; Connections screenshot | TS-03, TS-04 |
| Security / dependency surface | security-strategy.md | security-validation | npm audit review; guard tests | Semgrep; gitleaks; CodeQL | `selected` (SAST, secrets scanning selection-pending until hosted CI) | Audit output | 09 Govern |
| Build / static surface | Backbone section 8 | build/static gate | `npm run build`, `npm run lint` on portal (read-only run), `deno check` | none | `selected` | Build log; lint count (84 baseline) | TS-08 |

Stack-aware QA rules:

- For each selected frontend stack, record unit/component/browser/accessibility/visual candidates and whether each is selected, pending, or not applicable.
- For each selected backend/runtime stack, record unit/module/API/contract/security/performance candidates and whether each is selected, pending, or not applicable.
- For each selected datastore stack, record repository/migration/seed/reconciliation/data-quality/performance candidates and whether each is selected, pending, or not applicable.
- For unresolved stack decisions, record tool families as `selection-pending` and identify the owner/resolution trigger.
- Preserve capability independence even when one tool can execute multiple checks; evidence must still be recorded under the correct capability row.

### Capability Decision Matrix

Populate one row for every capability below. Add rows for additional project-local quality capabilities when requirements, flows, architecture, implementation evidence, or regulated evidence needs require them.

`Selection Status` must be one of `selected`, `selection-pending`, or `not-applicable`.

| Capability | Classification | Selection Status | Selected Tool | Candidate Tools / Observed Dependencies | Dependency / Provider Mode | Execution Location | Evidence Path Expectations | Source / Rationale |
|---|---|---|---|---|---|---|---|---|
| `browser-e2e-validation` | `project-tool-capability` | `selected` | playwright-core with locally installed Chromium against `vite preview` | Playwright test runner, Cypress, Selenium; no observed dependency in portal | `project dependency` (harness only) | local dev, headless | `adlc/qa-harness/tests/e2e/artifacts/` screenshots; command log in TS-05 evidence | FLOW-001; QA-DEC-007 |
| `api-contract-validation` | `project-tool-capability` | `selected` | deno test (guard level) | Pact, Supertest, live HTTP on DEV | `project dependency` (harness only) | local dev | `npm run test:deno` log in TS-04 evidence | REQ-033, NFR-001; QA-DEC-006 |
| `accessibility-validation` | `project-tool-capability` | `selected` | axe-core via playwright-core | Lighthouse, manual checklist | `project dependency` (harness only) | local dev, browser | axe summary in TS-06 evidence; manual notes | SM-001; QA-DEC-008 |
| `visual-parity-validation` | `project-tool-capability` | `selected` | playwright-core screenshots plus human review | visual diff service; Storybook | `project dependency` plus manual | local dev, manual | screenshots plus review notes in TS-07 evidence | SM-001 to SM-011; QA-DEC-009 |
| `security-static-analysis` | `project-tool-capability` | `selection-pending` | none this cycle (ESLint without security rules runs in TS-08) | Semgrep, CodeQL, gitleaks | `project dependency` | CI (when adopted) | n/a until selected | Owner qa-architect; resolution trigger: hosted CI adoption (ARCH-DEC-013) |
| `security-validation` | `project-tool-capability` | `selected` | deno test guard tests + npm audit review + manual DEV RLS probes | Semgrep, gitleaks, pgTAP | `project dependency` plus manual | local dev, DEV project | guard test log; audit output; probe notes | security-strategy.md; QA-DEC-010 |
| `unit-validation` | `project-tool-capability` | `selected` | Vitest 3 + jsdom (frontend); deno test (backend) | Jest, Node test runner | `project dependency` (harness only) | local dev | `npm test` and `npm run test:deno` logs in TS-01 and TS-03 evidence | QA-DEC-003, QA-DEC-005 |
| `component-validation` | `project-tool-capability` | `selected` | Vitest + @testing-library/react | Storybook, Cypress Component | `project dependency` (harness only) | local dev (jsdom) | `npm test` log in TS-02 evidence | QA-DEC-004 |
| `test-data-management` | `project-tool-capability` | `selected` | synthetic fixtures in harness; `scripts/clone-prod-to-dev.ps1` for DEV UAT | seed SQL, factories | `project dependency` plus manual | local dev, DEV database | fixture paths; DEV clone date in UAT notes | QA-DEC-011 |
| `data-quality-validation` | `project-tool-capability` | `selected` | deno test on validators and normalisers | pgTAP, reconciliation SQL | `project dependency` (harness only) | local dev | `npm run test:deno` log in TS-03 evidence | QA-DEC-012 |
| `performance-validation` | `project-tool-capability` | `not-applicable` | none (waived this cycle) | k6, Lighthouse | none | none | none | QA-DEC-013 user-deferred |

### Selection Criteria And Constraints

| Capability | Must Support | Constraints | Selection Criteria | Open Decision / Owner |
|---|---|---|---|---|
| `browser-e2e-validation` | Login route load, form render, invalid-credential message, screenshots | No credentials in tests; no live email; locally installed Chromium only (no browser download) | Zero portal changes; runs against `vite preview` of the portal build | Authenticated automation deferred; owner qa-architect |
| `api-contract-validation` | 401/403 guard behaviour, internal secret rules, error shapes | Cannot call deployed functions without side effects | Pure-module import from `_shared/` read-only | Live contract manual on DEV |
| `accessibility-validation` | Serious and critical axe rules on login; keyboard and focus manual notes | Only unauthenticated screen automatable | axe-core injectable without app change | none |
| `visual-parity-validation` | SM-001 to SM-011 close-reference comparison; responsive drawer | Mocks are reconstructions; authenticated screens manual | Human review with screenshot evidence | none |
| `security-static-analysis` | SAST, secrets scanning | No CI | Low-noise, local or CI | Owner qa-architect; trigger hosted CI |
| `security-validation` | Guards, RLS, secrets, dependencies | Portal live: findings reported only | Evidence of each RISK probe | RISK-02 DEV probe owner security-agent |
| `unit-validation` | Pure functions in `src/` and `_shared/` | Read-only imports; modules that import `supabase.js` need env stubs or mocks | Fast, deterministic, offline | none |
| `component-validation` | Render states of shared UI and Login | Login imports the supabase client; mock it in the harness | jsdom-compatible | none |
| `test-data-management` | Synthetic invoices, cheques, emails, sheets | No PROD data or secrets in git; DEV recipients only | Repeatable, offline | none |
| `data-quality-validation` | Arithmetic, normalisation, parsing edge cases | `matchLinesToInvoices` is DB-bound and not exported | Coverage of exported validators | DB-bound matcher manual on DEV; owner qa-architect |

### Downstream Consumption Contract

For every capability marked `selected` or `selection-pending`, define how downstream activities must consume it.

Validation Capability Independence Rule:

- Each validation capability must be satisfied by evidence specific to that capability, or explicitly marked `not-applicable`, `waived`, `blocked`, or `pending`.
- Evidence from one capability must not be used to satisfy another capability.
- `unit-validation`, `component-validation`, `api-contract-validation`, `browser-e2e-validation`, `visual-parity-validation`, `accessibility-validation`, `security-validation`, and other selected capabilities remain independent downstream obligations unless the capability is explicitly dispositioned.

| Capability | Develop Slice Execution Plan Obligation | Slice Execution Records Obligation | Implement Slice Obligation | Test Stage Obligation | Govern / Dashboard Obligation |
|---|---|---|---|---|---|
| `unit-validation` | 03.01 maps CS-001 tests to S00, S01, S02, S03, S08 pure modules | 03.02 records tool and status per slice | 03.03 writes tests only under `adlc/qa-harness/tests/unit/` and `tests/deno/`; no portal edits | 05 Test TS-01, TS-03 run and record counts | 09 Govern rolls up pass, fail, pending |
| `component-validation` | Map to S00 (ui.jsx) and S01 (Login) | Record per slice | Tests under `tests/component/` | TS-02 | Rollup |
| `api-contract-validation` | Map to S01, S13 guards | Record RISK-01 probe as defect candidate | Tests under `tests/deno/` | TS-04; DEF for RISK-01 | Open high risk visible |
| `browser-e2e-validation` | Map to S01 smoke; FLOW-002 to FLOW-010 UAT on DEV | Record manual UAT status | Script under `tests/e2e/` | TS-05; UAT notes | Smoke status plus UAT disposition |
| `visual-parity-validation` | Map to SM-001 to SM-011 | Record deviations | Screenshot capture only | TS-07 manual review | Deviations listed |
| `accessibility-validation` | Map to SM-001 | Record violations | axe injection in `tests/e2e/` | TS-06 | Violations as DEF |
| `security-validation` | Map RISK-01 to RISK-04 | Record probe results | Guard tests; probes are notes | Security evidence; DEF and REM blocked | High risks block go-live step 8 sign-off unless client accepts |
| `security-static-analysis` | selection-pending: note in plan | Record pending | none | none | Shown pending |
| `test-data-management` | Fixture plan per test slice | Record fixture paths | Synthetic fixtures only | Verify no PROD data | Data hygiene note |
| `data-quality-validation` | Map to S02, S06 validators | Record coverage gaps | Tests under `tests/deno/` | TS-03 | Rollup |
| `performance-validation` | Not planned (waived) | Record waiver | none | none | Waiver visible |

### Failure, Defect, Waiver, And Retest Policy

| Failure Type | Required Disposition | Defect Register Rule | Retest Rule | Release Impact |
|---|---|---|---|---|
| Product behavior failure | Open defect; portal is not changed in this run | Create DEF-0NN; plan REM-0NN with status blocked (owner: client approval); optional CR-002 and up deferred | Retest after a client-approved fix, rerun the same harness command | Blocks release of the affected change unless client records accepted risk |
| Screen mock parity gap | Defect or approved deviation (mocks are close reference) | DEF only when not an approved deviation | Review rerun with new screenshots | Advisory for this cycle |
| Regression failure | Open defect | DEF-0NN with REM-0NN blocked | Full `npm run quality` rerun | Blocks release unless accepted risk |
| Test data or fixture issue | Blocker in harness (harness may be fixed; it is not portal code) | DEF only if product behaviour implicated | Rerun after fixture fix | Blocks trustworthy validation |
| Tooling or environment failure | Blocker (for example Chromium not found) | No DEF unless product implicated | Rerun after environment fix | Blocks validation, not product |
| Accepted risk or waiver | Approved waiver (performance-validation; SEC-AR-01) | Link waiver to decision ID | Not required unless waiver expires | Visible in 09 Govern |

Capability selection rules:

- Do not hardcode Playwright, Cypress, Selenium, Lighthouse, Axe, ESLint, Pact, Vitest, Jest, Semgrep, CodeQL, or any other tool unless it is explicitly selected by project source or user decision.
- If an existing dependency, script, or prior test is found but no approved selection exists, record it as `Candidate Tools / Observed Dependencies` and set `Selection Status` to `selection-pending`.
- If a capability is not applicable, keep the row and record `not-applicable` with rationale in `Source / Rationale`.
- If a capability is `selection-pending`, identify the downstream activity or owner that must resolve it before it becomes an implementation gate.
- If a capability is `selected`, define the selected tool, execution location, evidence paths, affected slices or slice-selection rule, and failure/retest policy.
- The QA Strategy is incomplete if this section is absent, renamed beyond recognition, or contains only prose without the decision matrix.

## Required QA Coverage Model

This section is mandatory. Do not leave it as a checklist or high-level narrative. Populate the tables with project-specific coverage obligations traced to requirements, flows, features, slices when available, personas, data states, quality capabilities, evidence, and gate impact.

Coverage is authoritative for downstream Develop, Test, and Govern activities. The QA Strategy is incomplete if this section is missing, empty, or populated only with generic coverage categories.

### Requirement / Flow / Feature Coverage Matrix

Create one row for every materially testable requirement, flow, feature surface, or cross-cutting quality obligation. Use Requirements and Flow artifacts as primary sources; use Architecture/HLD, Experience Design, Solution, Feature End To End, and Screen Mock Inventory as supporting/checklist sources.

| Coverage ID | Requirement / Flow / Feature Source | Business Behavior To Prove | Personas / Roles | Positive Scenarios | Negative / Boundary Scenarios | Project Tool Capability | Evidence Expectations | Gate Impact |
|---|---|---|---|---|---|---|---|---|
| `COV-001` | REQ-001, FLOW-001, F01, SM-001 | Login screen renders and signs in with email+password only | anon, admin, customer | Login page loads; fields and submit present | Wrong password shows generic message; empty fields | browser-e2e-validation; component-validation; accessibility-validation | e2e log, screenshot, axe summary, component test log | release blocker for CS-001 |
| `COV-002` | REQ-002, FLOW-001 | Role routing from `profiles.role` | admin, customer | Admin sees AdminApp, customer sees CustomerApp | User without profile sees error, not a portal | browser-e2e-validation (manual UAT) | UAT notes on DEV | advisory |
| `COV-003` | REQ-003, NFR-006 | Persistent tabs and filters; no reload on token refresh | admin, customer | `usePersistentState` round-trips localStorage; `useDateRange` presets | Corrupt localStorage value falls back to default | unit-validation | `npm test` log | test readiness |
| `COV-004` | REQ-004, REQ-006, FLOW-002, F02 | Upload target path and duplicate detection | customer, admin | `uploadTarget` builds `client_id/uploads/...` path; safe file names | Duplicate of deleted invoice allowed again (manual on DEV) | unit-validation; browser-e2e-validation (manual) | test log; UAT notes | test readiness |
| `COV-005` | REQ-005, FLOW-002, FLOW-007 | Extraction auto-save only when all checks pass | ACT-SYSTEM | `validateInvoice` passes on consistent totals | Charges plus parts not equal subtotal; tax mismatch; missing number; PO with letter O | data-quality-validation; unit-validation | `npm run test:deno` log | release blocker for CS-001 |
| `COV-006` | REQ-007, REQ-011, F03, SM-010, SM-011 | Customer-friendly labels; Ryder-free customer UI | customer | `customerStatus()` maps every enum value to a friendly label | Internal statuses never returned raw for customer | unit-validation; visual-parity-validation | test log; screenshots | test readiness |
| `COV-007` | REQ-008, REQ-009, FLOW-003 | Advance request and payment-request email then Advance Confirmed | customer, ACT-SYSTEM | Manual UAT on DEV with test recipients | Ineligible status rejected by function (manual) | browser-e2e-validation (manual UAT) | UAT notes, outbox row screenshot | advisory |
| `COV-008` | REQ-010, FLOW-004 | RZR approval reply detection | ACT-RZR-MAILBOX | `isApproval` on "Approved"/"Accepted" new text; `newReplyText` strips quotes | Approval only in quoted text ignored; non allow-listed sender ignored (manual) | unit-validation | test:deno log | test readiness |
| `COV-009` | REQ-012 | Customer remove is UI-only | customer | Hidden invoice ids persist in localStorage | No DB call (manual) | unit-validation; browser-e2e-validation (manual) | test log; UAT note | advisory |
| `COV-010` | REQ-013, REQ-017, F04, SM-003 | Master search including ADV-NNNN and presets | admin | `presetMasterFilters` returns expected filter sets | Unknown preset handled | unit-validation | test log | test readiness |
| `COV-011` | REQ-014, REQ-015, REQ-016, REQ-031, FLOW-008 | Manual status actions, bulk delete, restore | admin | Manual UAT on DEV | Customer cannot call admin functions (guard test) | api-contract-validation; browser-e2e-validation (manual) | guard test log; UAT notes | test readiness |
| `COV-012` | REQ-018, REQ-019, FLOW-009, SM-002 | Dashboard metrics and audit to-dos | admin | Manual UAT comparing tiles to SQL on DEV | Empty date range | browser-e2e-validation (manual); visual-parity-validation | UAT notes; screenshots | advisory |
| `COV-013` | REQ-020, REQ-021, FLOW-006, SM-005 | Cheque extraction and line matching | admin, ACT-SYSTEM | `validateCheque`, `chequeFromAi` on good input | Missing amount or number to Upload Review; matcher DB-bound (manual) | data-quality-validation; browser-e2e-validation (manual) | test log; UAT notes | test readiness |
| `COV-014` | REQ-022, FLOW-007, SM-006 | Upload Review resolution | admin | Manual UAT | Retry of failed job | browser-e2e-validation (manual) | UAT notes | advisory |
| `COV-015` | REQ-023, REQ-024, FLOW-004, FLOW-005 | Scheduler timings and outbox | ACT-SYSTEM | DEV dry_run job runs show due items | Already-acknowledged invoice not resent (manual) | browser-e2e-validation (manual) | job_runs screenshots | advisory |
| `COV-016` | REQ-025, FLOW-005 | Docufree confirmation to Acknowledged | ACT-RYDER | `invoiceNumbersFromSubject`, `invoiceNumberFromPdfText` extract numbers | Text without numbers yields none | unit-validation | test log | test readiness |
| `COV-017` | REQ-026, NFR-004 | DEV email safety net and job switches | ACT-SYSTEM | `applyRedirect` redirects non-allowed domains | No redirect configured and blocked domain throws | unit-validation; security-validation | test log | release blocker for CS-001 |
| `COV-018` | REQ-027, REQ-028, REQ-029, FLOW-010, SM-008 | Alerts, connections, notifications | admin, customer | Alert status helpers; Connections Check now on DEV | Customer sees only own notifications (manual RLS probe) | unit-validation; security-validation | test log; probe notes | advisory |
| `COV-019` | REQ-030, NFR-007 | Audit trail on every state change | admin | Manual check of audit_logs after a UAT action | none | browser-e2e-validation (manual) | UAT notes | advisory |
| `COV-020` | REQ-032, F12 | How It Works reads live settings | admin | Manual UAT | Missing setting falls back | visual-parity-validation (manual) | screenshot | advisory |
| `COV-021` | REQ-033, FLOW-011, RISK-01 | ingest-* accept only service role | ACT-N8N, anon | Exact service key accepted | Forged unsigned `service_role` claim (expected defect, reported only) | api-contract-validation; security-validation | test:deno log or code-review note; DEF entry | release risk, client decision |
| `COV-022` | NFR-001, RISK-02, RISK-03 | RLS role isolation | anon, customer, admin | Customer reads own client only | anon read of `v_invoices`; customer direct insert into invoices | security-validation (manual DEV probe) | probe notes; DEF entries | release risk, client decision |
| `COV-023` | NFR-002, NFR-003 | Responsive drawer and tokens only | admin, customer | Drawer under 760 px | none | visual-parity-validation | screenshots | advisory |
| `COV-024` | Build/static (TS-08) | Portal builds; lint baseline stable | none | `npm run build` passes; `deno check` on `_shared/` | Lint count above 84 baseline | build/static gate | build and lint logs | release blocker for CS-001 |

### Persona And Role Coverage Matrix

Create one row for every persona, role, permission boundary, or user class that materially changes behavior, access, screen state, field visibility, action availability, data scope, or evidence expectations.

| Persona / Role | Requirements / Flows Covered | Screens / APIs / Data Scope | Allowed Behaviors | Denied Behaviors | Evidence Expectations | Open Gaps / Owner |
|---|---|---|---|---|---|---|
| ACT-ADMIN | REQ-013 to REQ-033; FLOW-006 to FLOW-010 | All admin screens; all admin functions; all rows | All actions | none | Manual UAT on DEV; guard tests | Authenticated automation deferred; qa-architect |
| ACT-CUSTOMER | REQ-004 to REQ-012; FLOW-002 to FLOW-004 | Customer screens; submit-advance-request, delete-invoice, process-document; own client rows and `invoices` bucket folder | Upload, request advance, remove (UI-only) | Admin functions (403); other clients' rows; Ryder data; raw statuses | Guard tests; RLS probe notes; screenshots | RISK-02, RISK-03 probes; security-agent |
| Anonymous (anon key only) | REQ-001; NFR-001 | Login screen; PostgREST with anon key | View login | Any business data read | e2e smoke; anon probe of views | RISK-02 verification; security-agent |
| ACT-SYSTEM (cron, internal secret) | REQ-023 to REQ-028 | send-emails, scheduler, poll-mailbox, check-connections | Run jobs per `app_settings` mode | Run without valid secret | `isInternalCall` tests | none |
| ACT-N8N (service role) | REQ-033 | ingest-* | Ingest until cutover | Calls without real service key | COV-021 | RISK-01 defect; security-agent |
| ACT-RZR-MAILBOX | REQ-010 | Gmail reply parsed by poll-mailbox | Approve by reply | Approval in quoted text; unknown sender | mailParse tests | none |
| ACT-RYDER | REQ-025 | Docufree confirmation emails | Acknowledge invoices | Non-allow-listed sender | parsing tests; DEV UAT | none |

### Data And State Coverage Matrix

Create one row for every important data condition, lifecycle state, integration state, migration state, seeded fixture, account/persona condition, or environment condition required to make validation trustworthy and repeatable.

| Data / State Condition | Source | Affected Requirements / Flows / Slices | Setup / Fixture / Seed Need | Validation Expectations | Reset / Isolation Expectations | Evidence Path Expectations |
|---|---|---|---|---|---|---|
| Every `invoice_status` enum value (13) | Backbone section 4 | REQ-011, S03 | Enum list fixture | Each maps to a customer label and admin badge colour | Pure, no reset | TS-01 log |
| Consistent and inconsistent invoice extraction payloads | integration-architecture.md section 5 | REQ-005, S02 | Synthetic AI JSON fixtures | Pass and fail reasons from `validateInvoice` | Pure | TS-03 log |
| Cheque payloads with and without number or amount | REQ-020 | S06 | Synthetic fixtures | `validateCheque` outcomes | Pure | TS-03 log |
| Spreadsheet rows (RZR sheet with `=TODAY()` date) | Charter data facts | REQ-004, REQ-005 | Synthetic row arrays | `invoiceFromRows` reads values | Pure | TS-03 log |
| RZR reply emails (new text vs quoted) | REQ-010 | S08 | Synthetic email bodies | `isApproval`, `newReplyText` | Pure | TS-03 log |
| Docufree confirmation subjects and PDF text | REQ-025 | S08 | Synthetic strings | Invoice numbers extracted | Pure | TS-03 log |
| DEV env with and without `EMAIL_ALLOWED_DOMAINS`/`EMAIL_REDIRECT_TO` | NFR-004 | S08 | Env stubs in test | Redirect or throw | Restore env after each test | TS-03 log |
| Missing or short `INTERNAL_SECRET` | security-strategy.md | S08, S09 | Env stubs | `isInternalCall` false | Restore env | TS-04 log |
| localStorage persisted filters and hidden invoices | REQ-003, REQ-012 | S01, S03, S04 | jsdom localStorage | Round-trip and fallback | Clear storage per test | TS-01 log |
| DEV database cloned from PROD | `scripts/clone-prod-to-dev.ps1` | All manual UAT | Clone run by admin; test recipients in `app_settings` | UAT outcomes | `-Reset` re-clone | UAT notes with clone date |
| Built portal served by `vite preview` | TS-05 | S01 | Portal `npm run build` (read-only, output outside git-tracked files) | Login renders | Fresh build per run | TS-05 screenshots |

### Non-Functional And Cross-Cutting Coverage Matrix

Create one row for every applicable non-functional quality category. Keep rows that are pending or not applicable and record why.

| Quality Category | Applicability | Required Checks | Capability / Tool Status | Thresholds / Criteria | Evidence Expectations | Release Impact |
|---|---|---|---|---|---|---|
| Security / RBAC | applicable | Guard tests; RLS probes for RISK-02/03; ingest probe RISK-01; npm audit; DEV-only secrets absent on PROD | security-validation selected (partial); security-static-analysis selection-pending | No unreported high finding; high findings logged as DEF with REM blocked | Test log, probe notes, audit output | blocker for go-live step 8 sign-off unless client accepts risk |
| Accessibility | applicable | axe on login; manual keyboard and focus on key screens | accessibility-validation selected | Zero serious or critical axe violations on login (WCAG 2.1 AA rules in axe) | axe summary, notes | violations become DEF; advisory for this cycle |
| Visual parity | applicable | SM-001 screenshot; manual SM-002 to SM-011 | visual-parity-validation selected (manual) | Close-reference parity; deviations listed | screenshots, review notes | advisory |
| Performance | not-applicable this cycle | none | performance-validation waived (user-deferred) | none | waiver record | none; visible in Govern |
| Resilience / Recovery | applicable (manual) | Outbox retries, mailbox errors, Gemini fallback observed on DEV | browser-e2e-validation manual | Failed email visible in Alerts after max attempts | Automation tab screenshots | advisory |
| Data quality / Migration | applicable | Validator unit tests; migration order checklist for any future CR | data-quality-validation selected | All validator cases pass | TS-03 log | blocker for CS-001 |

### Test Case And Evidence Inventory Expectations

Define how downstream Test artifacts must translate this coverage model into executable or reviewable evidence.

| Inventory Area | Required Contents | Traceability Keys | Producer Activity | Consumer Activity | Completion Rule |
|---|---|---|---|---|---|
| Test case catalog | TC-0NN per COV row, persona and state, with capability and harness path | COV, REQ, FLOW, F, SM, TS, TC | 05 Test planning (TS-01 to TS-08) | 05 Test execution, 09 Govern | Every COV row has at least one TC or a recorded manual or waived disposition |
| Regression suite | `npm run quality` in `adlc/qa-harness` (unit, component, deno, e2e smoke, axe) | COV, TS, CS-001 | 03.03 Implement (CS-001) | 05 Test, 06 Deploy | Suite runs green or each failure has a DEF |
| QA status dashboard | Pass, fail, pending, manual, waived per capability and TS | COV, TS, DEF | 05 Test | 09 Govern, dashboard | Each capability row shows capability-specific evidence |
| Defect register | DEF-0NN with severity, source COV, owner, REM-0NN link (blocked pending client approval), retest command | DEF, REM, COV, REQ, RISK | 05 Test | 09 Govern | No defect is claimed fixed in this run; each has a disposition |

## Additional QA Strategy Sections

Complete the following sections after the required capability selection and coverage model. Each section must contain project-specific detail and source trace notes, not only headings.

1. QA context and source set
2. quality scope
3. test strategy
4. test architecture and ownership model
5. automation approach and reusable test assets
6. project tool capability needs and selection status
7. test data strategy
8. environment strategy
9. browser support and execution profiles
10. API, integration, and message validation approach
11. non-functional testing approach
12. defect and quality governance
13. CI/CD quality gates
14. reporting and regulated evidence expectations
15. code-quality review and summary expectations
16. static-analysis metrics, thresholds, tools, commands, evidence paths, and reconciliation expectations
17. acceptance criteria, UAT scenario, evidence, signoff, and reconciliation expectations
18. regression impact, scope, suite, and execution expectations
19. risks, constraints, assumptions, and `TBD` gaps

Project detail:

1. Context: brownfield live portal; sources listed in Source Context. Source trace: backbone sections 1 and 8.
2. Quality scope: pure logic, shared components, login smoke, guards, validators automated; authenticated journeys, RLS and integrations manual on DEV; performance waived.
3. Test strategy: test pyramid weighted to offline unit tests because the portal cannot be changed and live journeys send real email.
4. Architecture and ownership: qa-architect owns strategy; full-stack-feature-implementer builds `adlc/qa-harness/` under CS-001; 05 Test executes; security-agent owns RISK probes.
5. Automation and reusable assets: harness `package.json` with Vitest config (jsdom), Deno config with import of portal `_shared/` by relative path, shared fixtures folder, playwright-core launcher pointing at the locally installed Chromium.
6. Tool needs: see Capability Decision Matrix; only security-static-analysis and pgTAP remain selection-pending (owner qa-architect, trigger hosted CI).
7. Test data: synthetic fixtures for automation; DEV clone for UAT; never PROD data or secrets in the harness.
8. Environments: local Windows dev machine (Node, Deno, locally installed Chromium); DEV Supabase `zwvjkhtehkpdjjrfyhhv` and Vercel Preview for UAT; PROD is never a test target.
9. Browser profile: Chromium headless for automation; manual UAT on desktop Chrome and a mobile-width viewport; Firefox and WebKit deferred.
10. API/integration/message: guard-level Deno tests; mocked email parsing; live provider checks via Connections Check now on DEV.
11. Non-functional: see Non-Functional matrix.
12. Defect governance: DEF-0NN and REM-0NN (blocked pending client approval); CR-002 and up deferred.
13. Quality gates: CS-001 complete when `npm run quality` runs in `adlc/qa-harness` with each failure dispositioned; hosted CI deferred.
14. Reporting: command output and screenshots stored with each TS slice in `stages/test/`; no regulated evidence regime applies.
15. Code-quality review: harness code reviewed by qa-architect; portal lint count compared to the 84 baseline, never fixed in this run.
16. Static analysis: `npm run lint` (portal, read-only run), `deno check` on `_shared/`; threshold: no increase over baseline.
17. Acceptance and UAT: AC-NNN-n from 01.x requirements map to COV rows; UAT on DEV signed off by Levisa admin (matches GO_LIVE "Preview testing signed off" item).
18. Regression: rerun `npm run quality` on every new portal commit pulled for review and before go-live steps 4 to 8.
19. Risks and gaps: modules importing `src/lib/supabase.js` throw without env vars, so harness must stub env; `matchLinesToInvoices` and `findDuplicateFile` are not unit-testable without portal change (manual coverage); Chromium availability on the runner machine; requirements and flow artifacts were absent at run time (backbone IDs used).

## Source Trace Notes

- Source trace: tooling decisions from `docs/levisa-adlc-run-backbone.md` section 8 (re-read after the coordinator update that the portal is live and the harness is isolated).
- Source trace: testable units from exports in `supabase/functions/_shared/extract.ts`, `mailParse.ts`, `mailer.ts`, `auth.ts`, `src/tokens.js`, `src/lib/*.js`, `src/hooks/*.js` read on 2026-12-14.
- Source trace: security coverage from `stages/design/architecture-hld/security-strategy.md` RISK-01 to RISK-04.
