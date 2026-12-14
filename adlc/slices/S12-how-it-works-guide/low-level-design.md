# Low-Level Design

## Slice Context

- Slice ID: `S12`
- Slice name: `How It Works guide` (key `S12-how-it-works-guide`, feature F12, tranche P5)
- Governing plan: backbone section 5 (`docs/levisa-adlc-run-backbone.md`); `stages/develop/implementation-plan/implementation-plan.md` and `stages/develop/prompt-library/prompt-index.md` exist (an earlier note that they were not present was refreshed 2026-12-14)
- Source architecture: `stages/design/solution/solution.md`, `stages/design/solution/feature-end-to-end-architecture.md` section for F12, `stages/design/architecture-hld/qa-strategy.md`
- Status: `approved` (as-built reconciliation of HEAD `8f2818b`; brownfield, slice already implemented)

## Outcome

- User or business outcome: A new admin can learn the whole lifecycle in plain language — every step, every email in and out, every screen and status — with timings and addresses read live from the Automation settings.
- Delivery surface: `frontend`
- Requirements: REQ-032; NFRs: NFR-002, NFR-003
- Flows: FLOW-001 to FLOW-011 (explained content)

## As-Built Code Inventory

| File (repo-relative) | Responsibility |
|---|---|
| `src/pages/admin/HowItWorks.jsx` | Guide page: sections overview, flow, s1..s7, emails, you, screens, customer, statuses, settings; sticky "On this page" rail at 1360 px and wider; screen tiles navigate |
| `src/tokens.js` | `STATUS_COLOURS`, `adminStatus`, `customerStatus` used for status badges |
| `src/components/ui.jsx` | `Card`, `Badge`, `PartyTag`, `useIsMobile`, `useViewportWidth` |
| `supabase/migrations/20261124000001_email_outbox.sql` | `app_settings` keys read (admin RLS) |

## Design Detail

- Route or entry point: admin page key `guide` (group Help, label "How It Works"); `onNavigate` lets every "Go to" link and screen tile switch the admin page.
- Route, resolver, guard, component, and state boundaries: `HowItWorks({ onNavigate })` owns `cfg` (DEFAULTS merged with `app_settings`); `useActiveSection` tracks the section at the top of the PageContent scroller; `Rail` renders only when `useViewportWidth()` is at least 1360; `jump(id)` scrolls smoothly unless the OS asks for reduced motion.
- Backend endpoint or endpoints: none (one read of `app_settings select key, value`).
- Request params: not-applicable.
- Request body: not-applicable.
- Validation expectations: numeric settings coerced with `Number(...) || default` (12 / 7 / 48); address lists rendered only when non-empty arrays.
- Response DTO shape: not-applicable.
- Response field semantics: `auto_paid_hours` → H, `ryder_wait_days` → D, `resubmit_hours` → R in every sentence and in the statuses table; `rzr_email`, `ryder_ap_email`, `admin_alert_email`, `rzr_reply_senders`, `ryder_confirmation_senders` rendered as code chips, else plain-language fallbacks.
- Contract files or shared types to create or update: none.
- Collection, query, read source, write target, and field-selection choices: read-only `app_settings`; no writes.
- Mapping from persistence shape to API DTO: `Object.fromEntries(rows.map(key → value))` merged over DEFAULTS.
- Loading, empty, degraded, unauthorized, and error states: renders immediately with DEFAULTS; on a read error it silently keeps the defaults ("the guide still reads fine").
- Security: admin-only page; `app_settings` admin-only RLS; no secrets are stored in `app_settings` (only addresses and timings).
- Observability: none.
- Timings: none; content reflects settings at page load.

## Dependencies

- Upstream artifacts: `docs/levisa-adlc-run-backbone.md`, `stages/plan/requirements/requirements.md`, `stages/design/flow/flow.md`, `stages/design/solution/solution.md`, `stages/design/solution/feature-end-to-end-architecture.md`, `stages/design/architecture-hld/qa-strategy.md`, `qa-harness/README.md`
- Shared platform prerequisites: S08 (settings keys and job semantics); every flow-owning slice (content must track them)
- External systems: none
- Test data: DEV `app_settings` with a changed `auto_paid_hours` for AC-032-1.

## Authoritative Screen Mocks

| Mock ID | Mock Path | UI Contract Path | Authority | Parity Readiness | Required Parity Scope | Design-System Dependencies | Implementation Obligation | Notes |
|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | n/a | not-applicable | not-applicable | n/a | `src/tokens.js` and `src/components/ui.jsx` still apply | not-applicable | no screen mock mapped to F12 (backbone section 6) |

Screen mock notes:

- UI-bearing slice mock coverage: UI-bearing, but no mock is mapped to F12
- Missing or blocked mocks: none mapped
- Approved deviations: none recorded; mocks are close-reference reconstructions of the as-built UI, so the code is authoritative

## Mock-To-Flow Implementation Map

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Flow Step / User Intent | Owning Component / Files | Design-System Mapping | Parity Obligation | Prior Slice Parity To Preserve | Notes |
|---|---|---|---|---|---|---|---|---|---|
| not-applicable | n/a | route screen (no mock) | admin page `guide` | FLOW-001 to FLOW-011 (explained content) | `src/pages/admin/HowItWorks.jsx`, `src/tokens.js`, `src/components/ui.jsx` | tokens C, ui.jsx primitives | not-applicable | S00 Shell | no mock mapped |

Mock-to-flow notes:

- Route screens: admin page `guide`
- Modal/dialog/state mocks: sticky rail at 1360 px and wider
- Inline/reference-only mocks: none
- Prior slice parity preservation obligations: S00 Shell (sidebar groups, badges, hamburger drawer under 760 px), S01 role routing
- Blocked placement decisions: none

## Delta Alignment

| Delta ID | Current-State Evidence | Target-State Obligation | Preservation Rule | Regression-Risk Link | Status |
|---|---|---|---|---|---|
| DELTA-S12-00 (baseline) | code at HEAD `8f2818b` (files above) | none — no target change approved for this slice in this run | Baseline as-built; no target change approved. Guide content must stay aligned with flow.md (SOL-DEC-012). | REG-S12-01, REG-S12-02 | not-applicable |

Delta notes:

- Current behavior to preserve: Baseline as-built; no target change approved. Guide content must stay aligned with flow.md (SOL-DEC-012).
- Approved behavior changes: none (CR-001 adds tests only, outside the portal)
- Defective current behavior: GAP-S12-01 (content); GAP-FLOW-01 wording alignment (from 02 design) remains open for this slice.
- Non-goals: no portal code, config or database change (portal is live)
- Blocked or missing delta inputs: none — implementation plan and prompt index exist under `stages/develop/` (refreshed 2026-12-14)

## Acceptance And Verification Notes

- Acceptance signals: AC-032-1, AC-032-2
- Required tests: harness tests listed under Project Tool Capability Obligations; DEV UAT for authenticated or time-based behaviour
- Manual checks: AC-032-1
- Evidence expected: harness command output (recorded in the run worklog), DEV UAT notes, screenshots for parity
- Quality and verification targets: no regression in the harness suites; lint count for slice files not above the baseline recorded in implementation evidence

## Acceptance Criteria And UAT Planning

| AC ID | User Outcome Or Business Rule | Acceptance Criterion | Validation Method | UAT Scenario | Signoff Required | Evidence Expected |
|---|---|---|---|---|---|---|
| AC-032-1 | REQ-032 | Timings and addresses shown on How It Works equal the current app_settings values | manual verification on DEV (change auto_paid_hours) | n/a | no | DEV UAT notes / harness log |
| AC-032-2 | REQ-032 | Any change to a flow, email, timing rule or screen includes a matching How It Works update in the same change | design review / change-control check | n/a | no | DEV UAT notes / harness log |

Acceptance/UAT planning notes:

- Acceptance criteria: as listed (from `stages/plan/requirements/requirements.md`)
- UAT scenarios: FLOW-001 to FLOW-011 (explained content) QA touchpoint in `stages/design/flow/flow.md`
- Stakeholder or signoff owner: client (Brian, Levisa Capital) for UAT; qa-architect for test evidence
- Deferred or blocked criteria and reason: authenticated UAT not executed in this activity (credentials, live side effects)
- Not-applicable rationale: none

## Test Case Planning

Catalog IDs (TC-0NN) are assigned by 05.02 Test planning; slice-local planning references are used here.

| Test Case ID | Category | Scenario Type | Description | Expected Automation | Required | Evidence Expected |
|---|---|---|---|---|---|---|
| S12-TCP-01 | functional | state-transition | Timings and addresses shown on How It Works equal the current app_settings values | manual | yes | AC-032-1 evidence |
| S12-TCP-02 | functional | happy-path | Any change to a flow, email, timing rule or screen includes a matching How It Works update in the same change | manual | yes | AC-032-2 evidence |

Test case planning notes:

- Functional cases: one per acceptance criterion
- Integration cases: covered by DEV UAT (outside services)
- Performance cases: waived (QA strategy)
- Deferred or blocked cases and reason: manual DEV cases blocked in this activity (credentials)

## Regression Impact Planning

| Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Required Check | Evidence Expected | Notes |
|---|---|---|---|---|---|---|
| feature | Hours / days shown equal app_settings values | frontend | targeted | manual DEV check | REG-S12-01 result | portal unchanged in this run |
| UI shell | Rail appears only at 1360 px and wider; narrow layout keeps an inline contents list | frontend | smoke | manual responsive check | REG-S12-02 result | portal unchanged in this run |

Regression planning notes:

- Existing behavior at risk: none changed in this run (portal byte-identical to HEAD `8f2818b`)
- Regression checks required: harness suites on every future change touching this slice
- Regression checks deferred or blocked: manual DEV checks
- Not-applicable rationale: n/a

## Test Environment And Tooling Needs

| Test Category | Required Tool | Selected Stack / Tool Family | Command | Execution Environment | Runtime Or Service | Data Setup | Credentials Or Secrets | Dependency Strategy | Readiness Risk |
|---|---|---|---|---|---|---|---|---|---|
| unit | Vitest 5.1.2 + jsdom; deno test 2.9.7 | React (frontend) | npm test / npm run test:deno | local | app | fixture | not-required | mock | none |
| functional | manual UAT | browser | n/a | shared-env (DEV) | app + backend + database | existing (DEV clone) | required | real-service (DEV) | credentials, live email side effects |
| integration | manual UAT | mixed | n/a | shared-env (DEV) | external-service | existing | required | sandbox (DEV recipients) | external services |
| static-analysis | eslint / vite build | React (frontend) | npx eslint FILES; npm run build | local | app | n/a | not-required | local | lint baseline debt |
| accessibility | axe-core | browser | npm run test:e2e | local | browser | n/a | required for authenticated screens | local | login only |
| visual-parity | screenshot + review | browser | manual | manual | browser | n/a | required | n/a | not-applicable |
| security | code review; npm audit | security | npm audit --omit=dev | local | n/a | n/a | not-required | n/a | SAST tool not selected |

Environment and tooling notes:

- Local-only needs: Node 22+, Deno 2.x, harness `npm install` in `adlc/qa-harness`
- CI needs: none (no CI this cycle)
- Shared or sandbox environment needs: DEV project `zwvjkhtehkpdjjrfyhhv` with test recipients
- Data setup needs: DEV `app_settings` with a changed `auto_paid_hours` for AC-032-1.
- Credential or secret needs: DEV admin login for UAT (never PROD); secrets never copied into artifacts
- Dependency mock/stub/real-service choices: pure modules tested with fixtures / mocked query builders; outside services only on DEV
- Blocked or unavailable items: authenticated browser automation; database test tool

## Project Tool Capability Obligations

| Capability | Applicability | Selected Tool | Selected Stack / Tool Family | Required Tests / Checks | Required Test Data | Evidence Expected | Status | Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| unit-validation | required | Vitest 5.1.2 + jsdom / deno test 2.9.7 | React (frontend) | npm test; npm run test:deno (in adlc/qa-harness) | synthetic fixtures in the test files | adlc/qa-harness/tests/unit/tokens.test.js | ready | coverage gap for handlers needing a database |
| component-validation | required | Vitest + @testing-library/react 16.3.3 | React (frontend) | npm test (in adlc/qa-harness) once a page render test exists | props fixtures + mocked Supabase client (not built) | page-level render test (not authored); shared ui.jsx / StatusPill tests credited to S00 only | blocked | blocker: page components need a mocked Supabase client (owner qa-automation-engineer) |
| api-contract-validation | not-applicable | not-applicable | not-applicable | n/a | env stubs | n/a | not-applicable | live contract manual on DEV |
| browser-e2e-validation | blocked | playwright-core 1.62.1 (smoke covers login only) | browser | npm run test:e2e (login smoke); authenticated journey = manual UAT on DEV | DEV clone (manual) | adlc/qa-harness/tests/e2e/artifacts/ (login only) | blocked | blocker: authenticated admin journey needs DEV credentials and has live email side effects; manual UAT not executed in this run (owner client + qa-architect) |
| accessibility-validation | blocked | axe-core 4.14.1 via playwright-core | browser | npm run test:e2e (login only) | n/a | adlc/qa-harness/tests/e2e/artifacts/axe-report.json (login only) | blocked | blocker: axe smoke cannot reach authenticated admin screens without credentials |
| visual-parity-validation | not-applicable | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | no screen mock mapped to this feature (backbone section 6) |
| security-validation | required | code review + guard tests + npm audit | security | review of role guards; npm audit --omit=dev (orchestrator run) | n/a | backbone section 13/14 | ready | DEF-008 dependency finding (accepted risk) applies to the frontend bundle |
| security-static-analysis | blocked | not selected this cycle | security | n/a | n/a | n/a | blocked | tool not selected (QA strategy; owner qa-architect; trigger: hosted CI adoption) |
| data-quality-validation | not-applicable | not-applicable | not-applicable | n/a | n/a | n/a | not-applicable | slice has no extraction / validator logic |
| performance-validation | waived | not-applicable | performance | n/a | n/a | n/a | waived | waived by QA strategy: one customer, low volume |
| build/static gate | required | vite build + eslint | React (frontend) | root npm run build (orchestrator, backbone section 13); npx eslint on slice files (this run, read-only) | n/a | worklog of this run | ready | HowItWorks.jsx 0 problems |

Project tool capability notes:

- Validation Capability Independence Rule: each capability must have capability-specific evidence or an explicit `not-applicable`, `waived`, `blocked`, or `pending` disposition. Evidence from one capability must not be used to satisfy another capability.
- `unit-validation` and `component-validation` must remain separate rows when applicable. Browser E2E, API, visual parity, or manual evidence must not close either obligation.
- Preserve explicit rows for every QA Strategy capability selected, required, selection-pending, deferred, or marked not-applicable by the plan. Do not omit a capability row because it appears irrelevant.
- Preserve the selected stack/tool-family for every capability row. Capability evidence must use the selected family or record an approved substitution, blocker, waiver, or not-applicable disposition.
- This slice cannot be marked `verified` unless every required capability row has capability-specific evidence or an explicit `waived`, `blocked`, `pending`, or `not-applicable` disposition with rationale, owner, and downstream impact.
- Required executable tests to create or update: none in this activity (CR-001 harness already holds the slice-relevant tests; no new test files written by 03.03)
- Slice-local fixtures, seeds, or data helpers: none
- Cross-slice or central test data needs: DEV clone (`scripts/clone-prod-to-dev.ps1`)
- Capability blockers: authenticated browser / accessibility / visual checks; handler code needing a live database
- Waivers or accepted risks: performance waived; no slice defect

## Security Assurance Planning

| Security Area | Applicability | Required Check | Tool Or Review | Evidence Expected | Notes |
|---|---|---|---|---|---|
| SAST | deferred | src files of this slice | tool not selected this cycle | n/a | owner qa-architect; trigger: hosted CI adoption |
| Secrets scanning | deferred | slice files | manual review only | no secret literals in slice code observed | gitleaks not selected |
| Dependency/SCA scanning | required | root package.json | npm audit --omit=dev | DEF-008 (accepted risk) | applies to the shared frontend bundle |
| Security code review | required | auth | code review of guards and RLS | no new finding | see Design Detail Security bullet |

Security planning notes:

- Security-sensitive surfaces: admin-only page; `app_settings` admin-only RLS; no secrets are stored in `app_settings` (only addresses and timings).
- Sensitive data or secrets: function secrets and Vault only; email addresses live in `app_settings` (not copied into artifacts)
- Dependency or package changes: none
- Auth/authz impact: none in this run (no code change)
- Integration or external trust boundary impact: none
- Deferred or blocked security checks: SAST, secrets scanning tools

## Quality Gate Checklist

| Gate | Applicability | Expected Command Or Check | Evidence Required | Notes |
|---|---|---|---|---|
| Unit tests | required | npm test; npm run test:deno | harness output | slice-relevant tests listed in evidence |
| Integration tests | deferred | DEV UAT | UAT notes | owner client + qa-architect |
| API or contract tests | not applicable | npm run test:deno (auth_test.ts) | harness output | guard level only |
| Lint | required | npx eslint on slice files | per-file counts | baseline debt, not a blocker (QA-DEC-015) |
| Typecheck or compile | required | npm run build | build log | build evidence from backbone section 13 |
| Build | required | npm run build | build log | orchestrator run |
| Accessibility | blocked | axe on authenticated screens | axe report | credentials needed |
| Visual or mock parity | not applicable | manual comparison | screenshots | no mock mapped |
| Data setup or migration validation | not applicable | n/a | n/a | no migration in this run |
| Security or authorization check | required | code review of guards + RLS | review notes | no new finding |
| Project tool capability checks | required | capability rows above | implementation evidence | dispositions recorded |

Quality gate notes:

- Required gates: unit (where importable), lint baseline, build, security review
- Deferred gates and owner: integration / UAT on DEV — client + qa-architect
- Blocked gates and blocker: authenticated accessibility / visual parity / browser journeys — credentials and live side effects
- Gates intentionally not applicable: data migration (no change)

## Risks And TBDs

- GAP-S12-01 (content): the "Every status" table lists Uploaded, Payment Requested, Advance Confirmed, Advance Agreed, Advance Paid, Submitted to Ryder, Resubmitted, Acknowledged, Paid, Void / Cancelled; it omits Eligible and Ready for Payment (legacy enum values still present). Informational; tied to DEF-001 context (Ready for Payment has no customer label).
- GAP-FLOW-01 wording alignment (from 02 design) remains open for this slice.
- No screen mock is mapped to F12 (backbone section 6); visual parity is not-applicable.
