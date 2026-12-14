# Low-Level Design

Use this template for slice-local design under `slices/S01-auth-role-routing/low-level-design.md`.

## Slice Context

- Slice ID: `S01`
- Slice name: `Authentication and role routing`
- Governing plan: `stages/develop/implementation-plan/implementation-plan.md` (run `2026-12-14T14-58-00+05-30`); backlog `stages/develop/prompt-library/prompt-index.md`
- Source architecture: `stages/design/solution/feature-end-to-end-architecture.md` (section 6, feature F01); `stages/design/solution/solution.md`; `stages/design/architecture-hld/high-level-design.md`
- Status: `approved` (as-built design reconciled to code at HEAD `8f2818b`)
- Tranche: P1 (P1 Foundation)

## Outcome

- User or business outcome: Users sign in with email and password and land in the admin or customer portal by `profiles.role`; session survives tab focus and token refresh.
- Delivery surface: `full-stack`

## Design Detail

- Route or entry point: Root component `App` in `src/App.jsx`; no URL router (SOL-DEC-002), page keys in localStorage.
- Route, resolver, guard, component, and state boundaries: session state: undefined = loading, null = signed out. Profile effect depends only on `userId` so token refresh or tab focus does not reload the portal (REQ-003). Admin and Customer apps own their nav and persisted page key.
- Backend endpoint or endpoints: Supabase Auth `signInWithPassword`, `getSession`, `onAuthStateChange`, `signOut`; PostgREST `profiles?select=role,full_name,initials&id=eq.UID`. Backend guard helpers used by functions: `requireRole(req, admin, roles)`.
- Request params: none
- Request body: Login: `{ email, password }` to Supabase Auth.
- Validation expectations: Sign In disabled while loading or either field empty; error text mapped from Supabase message.
- Response DTO shape: `profiles` row `{ role, full_name, initials }`; guard throws HttpError 401 Unauthorized or 403 Forbidden.
- Response field semantics: role admin opens AdminApp; role customer opens CustomerApp; any other value shows Access error with Sign Out.
- Contract files or shared types to create or update: `user_role` enum (admin, customer); `Role` type in `_shared/auth.ts`. (none created in this run; portal is live)
- Collection, query, read source, write target, and field-selection choices: auth.users, profiles (trigger-created), clients.owner_id (customer data scope).
- Mapping from persistence shape to API DTO: profile row passed as `user` prop to the portal shells.
- Loading, empty, degraded, unauthorized, and error states: LoadingScreen until first profile; ErrorScreen with "Sign Out & Retry" on profile error (for example PGRST116 when no profile row); Access error for unknown role.
- Security: No custom auth; RLS via current_user_role(); isInternalCall refuses unset or short secrets; DEF-004 accessibility on login.
- Observability: console.error on profile fetch failure.

As-built component and file inventory:

| File | Role in this slice |
|---|---|
| `src/App.jsx` | auth listener (getSession + onAuthStateChange), profile fetch keyed on session.user.id, LoadingScreen, ErrorScreen, unknown-role Access error, routing to AdminApp or CustomerApp |
| `src/pages/Login.jsx` | email + password form; show/hide password toggle; signInWithPassword; error mapping (email not confirmed, invalid credentials, other) |
| `src/pages/admin/AdminApp.jsx` | NAV_GROUPS (unlabelled first group Dashboard, Alerts; Invoices; Payments; System; Help), admin.page persisted with whitelist, review badge poll 30 s, alerts badge poll 120 s |
| `src/pages/customer/CustomerApp.jsx` | NAV_ITEMS invoices, advanced, uploads; customer.page persisted |
| `supabase/functions/_shared/auth.ts` | adminClient, getCaller (anon client getUser + profiles role), requireRole (401 / 403), isInternalCall (timing-safe x-internal-secret, minimum 16 chars) |
| `supabase/migrations/20260616000001_initial_schema.sql` | handle_new_user trigger on auth.users, current_user_role() security definer used by RLS |
| `supabase/migrations/BACKFILL_PROFILES.sql` | profiles for users created before the trigger |

## Dependencies

- Upstream artifacts: REQ-001..REQ-003, FLOW-001, SM-001
- Shared platform prerequisites: S00
- External systems: Supabase Auth
- Test data: DEV admin and customer accounts (manual UAT only)

## Authoritative Screen Mocks

Use this section for UI-bearing slices. Copy the slice-to-mock mapping from `stages/develop/implementation-plan/implementation-plan.md` and `stages/develop/prompt-library/prompt-index.md`; do not rediscover or reinterpret it from broad upstream sources unless a blocker or conflict is recorded.

| Mock ID | Mock Path | UI Contract Path | Authority | Parity Readiness | Required Parity Scope | Design-System Dependencies | Implementation Obligation | Notes |
|---|---|---|---|---|---|---|---|---|
| `SM-001` | `stages/design/ui-design/screen-mocks/SM-001-login.html` | `stages/design/ui-design/screen-mocks/SM-001-login.ui-contract.md` | close reference | generated | labels, fields, actions, key states, shell treatment | tokens `src/tokens.js`, `ui.jsx` primitives, Shell regions | reference (as-built code is the baseline) | UI contract sidecar produced by 02.08 at this path |

Screen mock notes:

- UI-bearing slice mock coverage: SM-001 (close reference reconstructions of the as-built UI)
- Missing or blocked mocks: none — the UI contract sidecars exist under `stages/design/ui-design/screen-mocks/` (produced by 02.08; earlier statement that they were still being produced refreshed 2026-12-14); authenticated screenshot review is still outstanding; ui-contract-approval is a prerequisite for any future UI change
- Approved deviations: none (mocks were reconstructed from this code)

## Mock-To-Flow Implementation Map

Use this section for UI-bearing slices before prompt authoring and implementation. The feature implementer owns this reasoning. Do not require the planner or prompt librarian to prescribe route/state placement, but do not implement until every mapped mock has a placement decision.

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Flow Step / User Intent | Owning Component / Files | Design-System Mapping | Parity Obligation | Prior Slice Parity To Preserve | Notes |
|---|---|---|---|---|---|---|---|---|---|
| `SM-001` | `stages/design/ui-design/screen-mocks/SM-001-login.ui-contract.md` | route screen | signed-out root (no session) | FLOW-001 sign in | `src/pages/Login.jsx` | tokens C.primary, C.textMut; Layers logo lockup | close reference | S00 shell tokens | as-built placement; no deviation recorded |

Mock-to-flow notes:

- Route screens: SM-001
- Modal/dialog/state mocks: none
- Inline/reference-only mocks: none
- Prior slice parity preservation obligations: S00 shell tokens
- Blocked placement decisions: none

## Delta Alignment

Use this section for brownfield, modernization, support, or maintenance slices. Cite applicable target-state delta IDs, current-state evidence, preservation rules, and regression-risk entries.

| Delta ID | Current-State Evidence | Target-State Obligation | Preservation Rule | Regression-Risk Link | Status |
|---|---|---|---|---|---|
| `DELTA-001` | no tests | login smoke + axe + guard tests in harness | portal unchanged | TS-04, TS-05, TS-06 | in-scope |

Delta notes:

- Current behavior to preserve: profile re-fetch only on user id change; Sign Out at sidebar bottom; persisted page keys
- Approved behavior changes: none in this run (portal is live)
- Defective current behavior: DEF-004 (show-password button has no accessible name; labels not linked; low-contrast helper text)
- Non-goals: fixing DEF items (client accepted the risk on 2026-12-14; REM items waived); renaming the status enum
- Blocked or missing delta inputs: none

## Acceptance And Verification Notes

- Acceptance signals: AC-001-1, AC-001-2, AC-002-1, AC-002-2, AC-003-1, AC-003-2
- Required tests: harness files listed under Project Tool Capability Obligations
- Manual checks: authenticated UAT on DEV with test recipients; visual review against mapped mocks
- Evidence expected: `slices/S01-auth-role-routing/implementation-evidence.md` plus harness logs
- Quality and verification targets: every capability row evidenced or dispositioned; no portal file changed

## Acceptance Criteria And UAT Planning

Identify acceptance criteria and UAT scenarios expected for this slice. These planned acceptance/UAT items should be carried into the feature prompt and reconciled into `stages/test/acceptance-uat-matrix.md`.

| AC ID | User Outcome Or Business Rule | Acceptance Criterion | Validation Method | UAT Scenario | Signoff Required | Evidence Expected |
|---|---|---|---|---|---|---|
| `AC-001-1` | sign in | Valid credentials open a portal | UAT scenario | DEV UAT with test recipients | yes | manual UAT on DEV |
| `AC-001-2` | bad credentials | Invalid password shows an error and no portal | UAT scenario | DEV UAT with test recipients | yes | smoke never submits the form by design |
| `AC-002-1` | admin route | Admin sees grouped admin navigation | UAT scenario | DEV UAT with test recipients | yes | manual UAT on DEV |
| `AC-002-2` | customer route | Customer sees only the three customer pages | UAT scenario | DEV UAT with test recipients | yes | manual UAT on DEV |
| `AC-003-1` | no reload on focus | Tab switch does not show loading or close modals | manual verification | n/a | no | code review of `App.jsx` userId effect |
| `AC-003-2` | persistent tab | Refresh reopens the same screen | manual verification | n/a | no | code review of admin.page / customer.page |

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
| `TS-03` | functional | validation | unit-validation via `tests/deno/auth_test.ts`, `tests/unit/usePersistentState.test.js` | unit | yes | `tests/deno/auth_test.ts`, `tests/unit/usePersistentState.test.js` |
| `TS-04` | functional | authorization | api-contract-validation via `tests/deno/auth_test.ts` | contract | yes | `tests/deno/auth_test.ts` |
| `TS-05` | functional | validation | browser-e2e-validation via `tests/e2e/smoke.mjs`; `tests/e2e/artifacts/login-desktop.png`, `login-mobile.png` | e2e | yes | `tests/e2e/smoke.mjs`; `tests/e2e/artifacts/login-desktop.png`, `login-mobile.png` |
| `TS-06` | functional | validation | accessibility-validation via `tests/e2e/artifacts/axe-report.json` | e2e | yes | `tests/e2e/artifacts/axe-report.json` |
| `TS-06` | functional | validation | security-validation via `tests/deno/auth_test.ts` | unit | yes | `tests/deno/auth_test.ts` |
| `TS-05 (manual UAT)` | integration | frontend-backend | authenticated journey for FLOW-001 | manual | deferred | UAT notes on DEV |

Test case planning notes:

- Functional cases: harness tests listed above (IDs are the owning test slice; TC-0NN numbering is assigned in 05.02)
- Integration cases: authenticated journey on DEV (manual)
- Performance cases: none (performance-validation waived, QA-DEC-013)
- Deferred or blocked cases and reason: page-level render tests and DB-bound logic need portal changes or a client mock

## Regression Impact Planning

Identify existing behavior that could be affected by this slice. These planned regression checks should be carried into the feature prompt and reconciled into `stages/test/regression-test-suite.md`.

| Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Required Check | Evidence Expected | Notes |
|---|---|---|---|---|---|---|
| auth | Signed-out user never sees a portal; deep link shows login | frontend | smoke | `tests/e2e/smoke.mjs` | backbone section 13 | REG-0011 |
| auth | Function guards return 401 for anonymous callers | backend | targeted | `tests/deno/auth_test.ts` | backbone section 13 | REG-0012 |

Regression planning notes:

- Existing behavior at risk: profile re-fetch only on user id change; Sign Out at sidebar bottom; persisted page keys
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
| `unit-validation` | required | Vitest 3 + jsdom (frontend); deno test (backend) | mixed (React + Deno TypeScript) | `tests/deno/auth_test.ts` (isInternalCall, getCaller, requireRole), `tests/unit/usePersistentState.test.js` (REQ-003 persistence) | synthetic fixtures inside the test files | `npm test` and `npm run test:deno` logs (TS-01, TS-03) | ready | harness-only, imports portal read-only |
| `component-validation` | required | Vitest + @testing-library/react | React | render test of the slice screens (not authored in CR-001) | props fixtures; supabase client mock needed for pages | `npm test` log (TS-02) | blocked | screens import the Supabase client; mock not built; does not gate brownfield implemented status (owner qa-automation-engineer) |
| `api-contract-validation` | required | deno test (guard level) | Node (Deno TypeScript variant, deno test) | `tests/deno/auth_test.ts` guard and response-shape tests | synthetic Request objects | `npm run test:deno` log (TS-04); live contract notes on DEV | ready | guard level only |
| `browser-e2e-validation` | required | playwright-core + local Chromium | browser | `tests/e2e/smoke.mjs` login smoke (unauthenticated) | none (no credentials) | `npm run test:e2e` log (TS-05); UAT notes | ready | smoke only |
| `accessibility-validation` | required | axe-core via playwright-core | browser | axe on the login screen (tokens contrast for S00) | n/a | `tests/e2e/artifacts/axe-report.json` (TS-06) | ready | DEF-004 found |
| `visual-parity-validation` | required | playwright-core screenshots + human review | browser | screenshot vs SM-001 | DEV clone | `tests/e2e/artifacts/` screenshots + TS-07 review notes | ready | close reference; UI contract sidecar from 02.08 |
| `security-static-analysis` | recommended | TBD (selection-pending) | selection-pending | SAST and secrets scanning | n/a | n/a until selected | selection-pending | owner qa-architect; resolution trigger: hosted CI adoption (ARCH-DEC-013) |
| `security-validation` | required | deno guard tests + npm audit + manual DEV RLS probes | security | role guards, ownership checks, RLS probe, dependency audit | DEV accounts (admin, customer) | guard test log; audit output; probe notes | ready | none open |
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
- Waivers or accepted risks: performance-validation waived (QA-DEC-013); DEF-004 accepted risk

## Security Assurance Planning

Identify security-sensitive surfaces and required security checks for this slice. These checks should be carried into the feature prompt and reconciled by `security-agent` into `stages/design/architecture-hld/security-assurance-summary.md`.

| Security Area | Applicability | Required Check | Tool Or Review | Evidence Expected | Notes |
|---|---|---|---|---|---|
| SAST | deferred | n/a | selection-pending | n/a | selection-pending |
| Secrets scanning | not applicable | n/a | review / npm audit | n/a | no secrets in slice code |
| Dependency/SCA scanning | not applicable | covered under S00 | review / npm audit | n/a | n/a |
| Security code review support | required | auth: guards, profile keyed on user id, RLS helper | review / npm audit | `supabase/functions/_shared/auth.ts` | no new finding |

Security planning notes:

- Security-sensitive surfaces: No custom auth; RLS via current_user_role(); isInternalCall refuses unset or short secrets; DEF-004 accessibility on login.
- Sensitive data or secrets: invoice amounts and customer data; no secrets in slice code
- Dependency or package changes: none
- Auth/authz impact: defines it
- Integration or external trust boundary impact: Supabase Auth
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

- AC-002-1 names an "Overview" group; as-built first nav group has no label (rendered without heading).
- Missing profile row gives ErrorScreen (fix BACKFILL_PROFILES.sql), operational not code.
- DEF-004 (high, a11y critical) `src/pages/Login.jsx` show-password button has no accessible name; labels not linked; low-contrast helper text — open — accepted risk (client decision 2026-12-14)
