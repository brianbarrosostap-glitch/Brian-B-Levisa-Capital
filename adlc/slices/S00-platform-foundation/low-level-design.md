# Low-Level Design

Use this template for slice-local design under `slices/S00-platform-foundation/low-level-design.md`.

## Slice Context

- Slice ID: `S00`
- Slice name: `Platform foundation`
- Governing plan: `stages/develop/implementation-plan/implementation-plan.md` (run `2026-12-14T14-58-00+05-30`); backlog `stages/develop/prompt-library/prompt-index.md`
- Source architecture: `stages/design/solution/feature-end-to-end-architecture.md` (section 4 shared platform baseline); `stages/design/solution/solution.md`; `stages/design/architecture-hld/high-level-design.md`
- Status: `approved` (as-built design reconciled to code at HEAD `8f2818b`)
- Tranche: P1 (P1 Foundation)

## Outcome

- User or business outcome: Shared shell, design tokens, Supabase client, hooks, file-link helpers, migrations baseline and deploy scripts every feature builds on.
- Delivery surface: `full-stack`

## Design Detail

- Route or entry point: `index.html` loads `src/main.jsx`; App (S01) renders inside StrictMode.
- Route, resolver, guard, component, and state boundaries: Presentation primitives in `ui.jsx` hold no data access; pages own queries. Shell receives `nav`, `user`, `onSignOut`; collapses to a drawer when `useIsMobile()` (width under 760). Tokens are the only colour source (NFR-003).
- Backend endpoint or endpoints: No endpoint of its own. `callFunction` is the single frontend gateway to edge functions; `_shared/http.ts` gives every function the same CORS, JSON and error shape.
- Request params: n/a
- Request body: n/a
- Validation expectations: supabase.js throws at import when `VITE_SUPABASE_URL` or `VITE_SUPABASE_ANON_KEY` is missing.
- Response DTO shape: `json(body, status)` adds CORS and JSON content type; errors are `{ error }` with the HttpError status.
- Response field semantics: `customerStatus()` and `adminStatus()` map enum values to display words; the DB enum is unchanged.
- Contract files or shared types to create or update: `src/tokens.js` (shared labels), `_shared/http.ts` (response shape). (none created in this run; portal is live)
- Collection, query, read source, write target, and field-selection choices: Migrations define all tables used by later slices; Storage buckets `invoices` and `cheques` (migration 20261124000004); Vault secrets `project_url`, `internal_secret`.
- Mapping from persistence shape to API DTO: File refs map rows to `{ bucket, path, altPath, fallbackUrl }`; signed URL first, Drive URL fallback.
- Loading, empty, degraded, unauthorized, and error states: Loading and empty states are per page; FileLink shows an empty label when no file; errorMessage gives a readable failure text.
- Security: Anon key only in the frontend (NFR-008); service-role only in functions; DEF-006 views without security_invoker are part of the migrations baseline; DEF-008 dependency audit.
- Observability: console.error in functions; audit trigger record_audit_log on core tables.

As-built component and file inventory:

| File | Role in this slice |
|---|---|
| `src/main.jsx` | entry; registers PWA service worker (`virtual:pwa-register`), renders App in StrictMode |
| `src/tokens.js` | design tokens C, FONT_MONO, R, PARTY_STYLE, TONE, shadows, STATUS_COLOURS, ROW_BG, CUSTOMER_STATUS_LABEL and customerStatus(), ADMIN_STATUS_LABEL and adminStatus() |
| `src/components/ui.jsx` | shared primitives: Shell (sidebar, hamburger drawer under 760px, Sign Out at bottom), Topbar, PageContent, Card, Btn, Badge, Field, TH, TD, Modal, ModalBody, ModalFooter, Tabs, SearchBar, FilterChip, KebabMenu, TimelineStep, NavSection, NavItem, DataList, Grid, Pager, Spinner, BusyPill, ToastStack, PartyTag, useIsMobile, useViewportWidth |
| `src/components/StatusPill.jsx` | tone pill used for job, email and run statuses |
| `src/components/FileLink.jsx` | opens a file ref (signed Storage URL or legacy Drive link) |
| `src/components/InstallPWA.jsx` | install prompt button (NFR-005) |
| `src/lib/supabase.js` | createClient with persistSession and autoRefreshToken; throws when env vars missing; callFunction(name, body) wraps functions.invoke |
| `src/lib/errors.js` | errorMessage(e, fallback) reads FunctionsHttpError JSON body |
| `src/lib/files.js` | getFileUrl (signed URL cache, TTL 3600 s reused 50 min), hasFile, invoiceFileRef, chequeFileRef, jobFileRef, existingFileRef |
| `src/hooks/usePersistentState.js` | useState backed by localStorage (filters, tabs) |
| `src/hooks/useRefreshOnReturn.js` | quiet refresh after 2+ minutes away (NFR-006) |
| `src/hooks/useDebounced.js` | debounced value for search boxes |
| `supabase/functions/_shared/http.ts` | corsHeaders, json(), preflight(), HttpError, runInBackground() |
| `supabase/functions/_shared/settings.ts` | getSetting / getSettings over app_settings |
| `supabase/migrations/ (26 timestamped files + BACKFILL_PROFILES.sql, FIX_PROFILES.sql, RESTORE_TEST_CHEQUE_TODOS.sql)` | schema baseline: enums, tables, generated columns advance_amount and factoring_fee, set_updated_at, record_audit_log, RLS |
| `vite.config.js` | React plugin + VitePWA (autoUpdate; NetworkOnly for *.supabase.co) |
| `deploy-functions.ps1, deploy-functions.sh` | deploy every function folder except _shared; DEV default, -Target prod asks to confirm |
| `scripts/clone-prod-to-dev.ps1` | read-only PROD dump to DEV (test data source) |

## Dependencies

- Upstream artifacts: HLD ARCH-DEC-001..003; DESIGN.md; global-shell.html
- Shared platform prerequisites: Supabase DEV and PROD projects, Vercel
- External systems: none directly
- Test data: synthetic props and storage mocks in the harness

## Authoritative Screen Mocks

Use this section for UI-bearing slices. Copy the slice-to-mock mapping from `stages/develop/implementation-plan/implementation-plan.md` and `stages/develop/prompt-library/prompt-index.md`; do not rediscover or reinterpret it from broad upstream sources unless a blocker or conflict is recorded.

| Mock ID | Mock Path | UI Contract Path | Authority | Parity Readiness | Required Parity Scope | Design-System Dependencies | Implementation Obligation | Notes |
|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | n/a | close reference (global shell) | not-applicable | shell regions, tokens | `stages/design/ui-design/global-shell.html`, `stages/design/ui-design/DESIGN.md` | reference | not-applicable for a single screen mock: shell contract is `stages/design/ui-design/global-shell.html` + `stages/design/ui-design/DESIGN.md` (consumed by SM-001..SM-011) |

Screen mock notes:

- UI-bearing slice mock coverage: not-applicable for a single screen mock: shell contract is `stages/design/ui-design/global-shell.html` + `stages/design/ui-design/DESIGN.md` (consumed by SM-001..SM-011)
- Missing or blocked mocks: none required
- Approved deviations: none (mocks were reconstructed from this code)

## Mock-To-Flow Implementation Map

Use this section for UI-bearing slices before prompt authoring and implementation. The feature implementer owns this reasoning. Do not require the planner or prompt librarian to prescribe route/state placement, but do not implement until every mapped mock has a placement decision.

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Flow Step / User Intent | Owning Component / Files | Design-System Mapping | Parity Obligation | Prior Slice Parity To Preserve | Notes |
|---|---|---|---|---|---|---|---|---|---|
| `global-shell (no SM ID)` | n/a | reusable component | every portal page via Shell | all flows | `src/components/ui.jsx` Shell, Topbar, NavSection, NavItem | tokens C, R, shadow; Inter font | close reference | none (foundation) | as-built placement; no deviation recorded |

Mock-to-flow notes:

- Route screens: none
- Modal/dialog/state mocks: none
- Inline/reference-only mocks: global shell (reusable component)
- Prior slice parity preservation obligations: none (foundation)
- Blocked placement decisions: none

## Delta Alignment

Use this section for brownfield, modernization, support, or maintenance slices. Cite applicable target-state delta IDs, current-state evidence, preservation rules, and regression-risk entries.

| Delta ID | Current-State Evidence | Target-State Obligation | Preservation Rule | Regression-Risk Link | Status |
|---|---|---|---|---|---|
| `DELTA-001` | no automated tests in the portal | isolated harness in `adlc/qa-harness/` (target text said `src/**/*.test.js`; moved out by the live-portal decision) | portal byte-identical to 8f2818b | TS-01, TS-02, TS-03 | in-scope |

Delta notes:

- Current behavior to preserve: tokens-only styling, single Shell, callFunction as the only function gateway, NetworkOnly caching for Supabase calls
- Approved behavior changes: none in this run (portal is live)
- Defective current behavior: DEF-001 (tokens CUSTOMER_STATUS_LABEL lacks Ready for Payment), DEF-006 (views bypass RLS), DEF-008 (react-router audit findings)
- Non-goals: fixing DEF items (client accepted the risk on 2026-12-14; REM items waived); renaming the status enum
- Blocked or missing delta inputs: none

## Acceptance And Verification Notes

- Acceptance signals: AC-003-3, AC-001-3
- Required tests: harness files listed under Project Tool Capability Obligations
- Manual checks: authenticated UAT on DEV with test recipients; visual review against mapped mocks
- Evidence expected: `slices/S00-platform-foundation/implementation-evidence.md` plus harness logs
- Quality and verification targets: every capability row evidenced or dispositioned; no portal file changed

## Acceptance Criteria And UAT Planning

Identify acceptance criteria and UAT scenarios expected for this slice. These planned acceptance/UAT items should be carried into the feature prompt and reconciled into `stages/test/acceptance-uat-matrix.md`.

| AC ID | User Outcome Or Business Rule | Acceptance Criterion | Validation Method | UAT Scenario | Signoff Required | Evidence Expected |
|---|---|---|---|---|---|---|
| `AC-003-3` | REQ-003 persistent filters | Filters survive screen switches and refresh until Clear filters | automated test | n/a | no | `tests/unit/usePersistentState.test.js` |
| `AC-001-3` | REQ-001 sign out placement | Sign Out is at the bottom of the sidebar in both portals | manual verification | n/a | no | manual UAT on DEV |

Acceptance/UAT planning notes:

- Acceptance criteria: as listed (IDs from `stages/plan/requirements/requirements.md`)
- UAT scenarios: DEV project cloned from PROD, test recipients only
- Stakeholder or signoff owner: Brian (Levisa admin) for UAT scenarios
- Deferred or blocked criteria and reason: authenticated UAT not executed in this run (credentials and live side effects)
- Not-applicable rationale: none

## Test Case Planning

Identify functional, integration, and performance test cases expected for this slice. These planned cases should be carried into the feature prompt and reconciled into `stages/test/test-case-catalog.md`.

| Test Case ID | Category | Scenario Type | Description | Expected Automation | Required | Evidence Expected |
|---|---|---|---|---|---|---|
| `TS-01` | functional | validation | unit-validation via `tests/unit/tokens.test.js`, `tests/unit/usePersistentState.test.js`, `tests/unit/errors.test.js`, `tests/unit/files.test.js`, `tests/deno/files_test.ts`, `tests/deno/auth_test.ts` | unit | yes | `tests/unit/tokens.test.js`, `tests/unit/usePersistentState.test.js`, `tests/unit/errors.test.js`, `tests/unit/files.test.js`, `tests/deno/files_test.ts`, `tests/deno/auth_test.ts` |
| `TS-02` | functional | validation | component-validation via `tests/component/ui.test.jsx`, `tests/component/StatusPill.test.jsx` | unit | yes | `tests/component/ui.test.jsx`, `tests/component/StatusPill.test.jsx` |
| `TS-04` | functional | authorization | api-contract-validation via `tests/deno/auth_test.ts` (json, preflight) | contract | yes | `tests/deno/auth_test.ts` (json, preflight) |
| `TS-05` | functional | validation | browser-e2e-validation via `tests/e2e/smoke.mjs` | e2e | yes | `tests/e2e/smoke.mjs` |
| `TS-06` | functional | validation | accessibility-validation via `tests/e2e/artifacts/axe-report.json` | e2e | yes | `tests/e2e/artifacts/axe-report.json` |
| `TS-05 (manual UAT)` | integration | frontend-backend | authenticated journey for all (shared) | manual | deferred | UAT notes on DEV |

Test case planning notes:

- Functional cases: harness tests listed above (IDs are the owning test slice; TC-0NN numbering is assigned in 05.02)
- Integration cases: authenticated journey on DEV (manual)
- Performance cases: none (performance-validation waived, QA-DEC-013)
- Deferred or blocked cases and reason: page-level render tests and DB-bound logic need portal changes or a client mock

## Regression Impact Planning

Identify existing behavior that could be affected by this slice. These planned regression checks should be carried into the feature prompt and reconciled into `stages/test/regression-test-suite.md`.

| Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Required Check | Evidence Expected | Notes |
|---|---|---|---|---|---|---|
| UI shell | Shell drawer under 760px and sidebar Sign Out | shared | smoke | mobile 390px login check + manual DEV review | `tests/e2e/artifacts/login-mobile.png` (login only) | REG-0001 |
| contract | Status labels and colours for every enum value | shared | targeted | `tests/unit/tokens.test.js` | DEF-001 expected fail | REG-0002 |
| other | Production build of the SPA | frontend | smoke | root `npm run build` | backbone section 13 | REG-0003 |

Regression planning notes:

- Existing behavior at risk: tokens-only styling, single Shell, callFunction as the only function gateway, NetworkOnly caching for Supabase calls
- Regression checks required: `npm run quality` in `adlc/qa-harness` plus root build
- Regression checks deferred or blocked: authenticated journeys (manual UAT)
- Not-applicable rationale: none

## Test Environment And Tooling Needs

Identify tools, commands, runtimes, data, credentials, dependency strategy, and execution environments needed for planned tests. These needs should be carried into the feature prompt and reconciled into `stages/test/test-environment-tooling-matrix.md`.

| Test Category | Required Tool | Selected Stack / Tool Family | Command | Execution Environment | Runtime Or Service | Data Setup | Credentials Or Secrets | Dependency Strategy | Readiness Risk |
|---|---|---|---|---|---|---|---|---|---|
| unit | Vitest 3 + jsdom | React | `npm test` | local | app | fixture | not-required | mock | ready |
| unit | deno test | Node (Deno TypeScript variant) | `npm run test:deno` | local | backend | fixture | not-required | stub | ready |
| functional | playwright-core + Chromium 1234 | browser | `npm run test:e2e` | local | browser | n/a | not-required | local | ready |
| accessibility | axe-core 4.14.1 | browser | `npm run test:e2e` | local | browser | n/a | not-required | local | ready |
| visual-parity | screenshots + review | browser | manual | manual | browser | existing | required | real-service | missing-env |
| security | npm audit; code review | security | `npm audit --omit=dev` | local | n/a | n/a | not-required | n/a | ready |

Environment and tooling notes:

- Local-only needs: Node 22+, Deno 2.9.7, Chromium revision 1234 for playwright-core 1.62.1
- CI needs: none (no hosted CI; ARCH-DEC-013)
- Shared or sandbox environment needs: DEV project `zwvjkhtehkpdjjrfyhhv` for UAT
- Data setup needs: `scripts/clone-prod-to-dev.ps1`; synthetic fixtures in harness
- Credential or secret needs: DEV test accounts for UAT only; never stored in artifacts
- Dependency mock/stub/real-service choices: Supabase aborted in the smoke; pure modules imported directly
- Blocked or unavailable items: authenticated automation; Supabase client mock for page render tests

## Project Tool Capability Obligations

Copy this mapping from the Develop Slice Execution Plan and Slice Execution Records. Use it to decide which executable tests, fixtures, seed data, evidence, and blockers are in scope for this slice.

| Capability | Applicability | Selected Tool | Selected Stack / Tool Family | Required Tests / Checks | Required Test Data | Evidence Expected | Status | Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| `unit-validation` | required | Vitest 3 + jsdom (frontend); deno test (backend) | mixed (React + Deno TypeScript) | `tests/unit/tokens.test.js`, `tests/unit/usePersistentState.test.js`, `tests/unit/errors.test.js`, `tests/unit/files.test.js` (file refs, getFileUrl), `tests/deno/files_test.ts`, `tests/deno/auth_test.ts` (json, preflight) | synthetic fixtures inside the test files | `npm test` and `npm run test:deno` logs (TS-01, TS-03) | ready | harness-only, imports portal read-only |
| `component-validation` | required | Vitest + @testing-library/react | React | `tests/component/ui.test.jsx`, `tests/component/StatusPill.test.jsx` | props fixtures; supabase client mock needed for pages | `npm test` log (TS-02) | ready | shared primitives covered |
| `api-contract-validation` | required | deno test (guard level) | Node (Deno TypeScript variant, deno test) | `tests/deno/auth_test.ts` guard and response-shape tests | synthetic Request objects | `npm run test:deno` log (TS-04); live contract notes on DEV | ready | guard level only |
| `browser-e2e-validation` | required | playwright-core + local Chromium | browser | `tests/e2e/smoke.mjs` login smoke (unauthenticated) | none (no credentials) | `npm run test:e2e` log (TS-05); UAT notes | ready | smoke only |
| `accessibility-validation` | required | axe-core via playwright-core | browser | axe on the login screen (tokens contrast for S00) | n/a | `tests/e2e/artifacts/axe-report.json` (TS-06) | ready | DEF-004 found |
| `visual-parity-validation` | required | playwright-core screenshots + human review | browser | shell vs `global-shell.html` | DEV clone | `tests/e2e/artifacts/` screenshots + TS-07 review notes | ready | close reference shell |
| `security-static-analysis` | recommended | TBD (selection-pending) | selection-pending | SAST and secrets scanning | n/a | n/a until selected | selection-pending | owner qa-architect; resolution trigger: hosted CI adoption (ARCH-DEC-013) |
| `security-validation` | required | deno guard tests + npm audit + manual DEV RLS probes | security | role guards, ownership checks, RLS probe, dependency audit | DEV accounts (admin, customer) | guard test log; audit output; probe notes | ready | DEF-006, DEF-008 |
| `test-data-management` | required | harness fixtures + `scripts/clone-prod-to-dev.ps1` | PostgreSQL | fixtures are synthetic; no PROD data in git | synthetic invoices, cheques, emails; DEV clone | fixture paths; DEV clone date in UAT notes | ready | DEV recipients only (NFR-004) |
| `data-quality-validation` | not-applicable | not-applicable | not-applicable | none | n/a | n/a | not-applicable | no data transformation owned |
| `performance-validation` | not-applicable | not-applicable | performance | none | n/a | waiver QA-DEC-013 | waived | user-deferred: 1 customer, low volume |

Project tool capability notes:

- Validation Capability Independence Rule: each capability must have capability-specific evidence or an explicit `not-applicable`, `waived`, `blocked`, or `pending` disposition. Evidence from one capability must not be used to satisfy another capability.
- `unit-validation` and `component-validation` must remain separate rows when applicable. Browser E2E, API, visual parity, or manual evidence must not close either obligation.
- Preserve explicit rows for every QA Strategy capability selected, required, selection-pending, deferred, or marked not-applicable by the plan. Do not omit a capability row because it appears irrelevant.
- Preserve the selected stack/tool-family for every capability row. Capability evidence must use the selected family or record an approved substitution, blocker, waiver, or not-applicable disposition.
- This slice cannot be marked `verified` unless every required capability row has capability-specific evidence or an explicit `waived`, `blocked`, `pending`, or `not-applicable` disposition with rationale, owner, and downstream impact.
- Required executable tests to create or update: none in this run (CR-001 harness already holds the tests listed above)
- Slice-local fixtures, seeds, or data helpers: none
- Cross-slice or central test data needs: DEV clone for UAT
- Capability blockers: page-level render tests need a Supabase client mock; authenticated browser checks need credentials on DEV
- Waivers or accepted risks: performance-validation waived (QA-DEC-013); DEF-001, DEF-006, DEF-008 accepted risk

## Security Assurance Planning

Identify security-sensitive surfaces and required security checks for this slice. These checks should be carried into the feature prompt and reconciled by `security-agent` into `stages/design/architecture-hld/security-assurance-summary.md`.

| Security Area | Applicability | Required Check | Tool Or Review | Evidence Expected | Notes |
|---|---|---|---|---|---|
| SAST | deferred | n/a | selection-pending | n/a | selection-pending (owner qa-architect) |
| Secrets scanning | deferred | manual review of frontend env usage | review / npm audit | `src/lib/supabase.js` reads only the anon key | no secret values copied into artifacts |
| Dependency/SCA scanning | required | npm audit --omit=dev | review / npm audit | backbone section 13 | DEF-008 open — accepted risk (client decision 2026-12-14) |
| Security code review support | required | views and grants in migrations | review / npm audit | backbone section 14 | DEF-006 open — accepted risk (client decision 2026-12-14) |

Security planning notes:

- Security-sensitive surfaces: Anon key only in the frontend (NFR-008); service-role only in functions; DEF-006 views without security_invoker are part of the migrations baseline; DEF-008 dependency audit.
- Sensitive data or secrets: invoice amounts and customer data; no secrets in slice code
- Dependency or package changes: none
- Auth/authz impact: consumes S01 guards
- Integration or external trust boundary impact: none directly
- Deferred or blocked security checks: SAST and secrets scanning selection-pending; DEV RLS probe manual

## Quality Gate Checklist

Use this checklist to define which gates apply before prompt authoring and implementation begin. Mark each gate as `required`, `not applicable`, `deferred`, or `blocked`, and record the reason for anything other than `required`.

| Gate | Applicability | Expected Command Or Check | Evidence Required | Notes |
|---|---|---|---|---|
| Unit tests | required | `npm test`; `npm run test:deno` | test logs | harness only |
| Integration tests | deferred | manual UAT on DEV | UAT notes | owner qa-architect |
| API or contract tests | required | `npm run test:deno` guard tests | test log | guard level |
| Lint | required | root `npm run lint` | problem count | baseline 84 errors (not a slice regression) |
| Typecheck or compile | required | `deno check` / root build | build log | no TypeScript in frontend |
| Build | required | root `npm run build` | build log | passes |
| Accessibility | required | axe via `npm run test:e2e` | axe report | login only |
| Visual or mock parity | deferred | screenshot review | review notes | owner frontend-ui-designer |
| Data setup or migration validation | not applicable | n/a | n/a | no migration in this run |
| Security or authorization check | required | guard tests + review | review notes | DEF items accepted risk |
| Project tool capability checks | required | per obligations table | implementation evidence | independence rule applies |

Quality gate notes:

- Required gates: unit, lint, build, security review, capability checks
- Deferred gates and owner: integration UAT and visual parity (qa-architect, frontend-ui-designer)
- Blocked gates and blocker: page-level component and authenticated accessibility (no client mock, no credentials in automation)
- Gates intentionally not applicable: migration validation (no data change)

## Risks And TBDs

- Charter references `supabase/migrations/STEP1_drop_and_recreate.sql`, which is not in the repo (setup docs drift).
- Local `.env` targets PROD (RISK-ENV-01).
- Lint baseline 84 errors (react-hooks rules).
- DEF-001 (low) `src/tokens.js` CUSTOMER_STATUS_LABEL has no Ready for Payment label — open — accepted risk (client decision 2026-12-14)
- DEF-006 (critical, security) views v_invoices, v_cheques, v_audit_logs, v_kpi not security_invoker; anon can read (confirmed on PROD) — open — accepted risk (client decision 2026-12-14)
- DEF-008 (medium, security) npm audit 1 high, 1 moderate via react-router / react-router-dom — open — accepted risk (client decision 2026-12-14)
