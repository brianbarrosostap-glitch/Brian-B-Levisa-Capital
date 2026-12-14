# Slice Prompt — S01 Authentication and role routing

Governed implementation prompt for `S01-auth-role-routing`. It regenerates or extends this slice exactly as built at HEAD `8f2818b`. Owner: `full-stack-feature-implementer` (prompt author role `full-stack-feature-prompt-author`). Tranche: P1.

## Execution Package

- Low-level design (primary contract): `slices/S01-auth-role-routing/low-level-design.md`
- Plan row: `stages/develop/implementation-plan/implementation-plan.md` slice `S01`
- Backlog row: `stages/develop/prompt-library/prompt-index.md` slice `S01`
- Requirements: REQ-001, REQ-002, REQ-003, NFR-001. Flows: FLOW-001. Acceptance: AC-001-1, AC-001-2, AC-002-1, AC-002-2, AC-003-1, AC-003-2.
- Screen mocks: SM-001 `stages/design/ui-design/screen-mocks/SM-001-login.html` with UI contract `stages/design/ui-design/screen-mocks/SM-001-login.ui-contract.md` (close reference)

## Prompt

```text
You are the full-stack-feature-implementer for the Levisa Capital invoice factoring portal (React 19 + Vite 8, plain JSX, inline styles from src/tokens.js, lucide-react; Supabase Postgres + Auth + Storage; Deno TypeScript edge functions).

Target slice: S01 S01-auth-role-routing — Authentication and role routing.
Outcome: Users sign in with email and password and land in the admin or customer portal by `profiles.role`; session survives tab focus and token refresh.

HARD CONSTRAINT: the portal is LIVE. Do not modify any portal file, config, dependency or database unless the client (Brian) has approved the change in writing. Without that approval, produce evidence only (tests in adlc/qa-harness/, notes in slices/S01-auth-role-routing/).

Scope (files owned by this slice):
- src/App.jsx — auth listener (getSession + onAuthStateChange), profile fetch keyed on session.user.id, LoadingScreen, ErrorScreen, unknown-role Access error, routing to AdminApp or CustomerApp
- src/pages/Login.jsx — email + password form; show/hide password toggle; signInWithPassword; error mapping (email not confirmed, invalid credentials, other)
- src/pages/admin/AdminApp.jsx — NAV_GROUPS (unlabelled first group Dashboard, Alerts; Invoices; Payments; System; Help), admin.page persisted with whitelist, review badge poll 30 s, alerts badge poll 120 s
- src/pages/customer/CustomerApp.jsx — NAV_ITEMS invoices, advanced, uploads; customer.page persisted
- supabase/functions/_shared/auth.ts — adminClient, getCaller (anon client getUser + profiles role), requireRole (401 / 403), isInternalCall (timing-safe x-internal-secret, minimum 16 chars)
- supabase/migrations/20260616000001_initial_schema.sql — handle_new_user trigger on auth.users, current_user_role() security definer used by RLS
- supabase/migrations/BACKFILL_PROFILES.sql — profiles for users created before the trigger

Contracts to preserve:
- Entry: Root component `App` in `src/App.jsx`; no URL router (SOL-DEC-002), page keys in localStorage.
- State boundaries: session state: undefined = loading, null = signed out. Profile effect depends only on `userId` so token refresh or tab focus does not reload the portal (REQ-003). Admin and Customer apps own their nav and persisted page key.
- Endpoints: Supabase Auth `signInWithPassword`, `getSession`, `onAuthStateChange`, `signOut`; PostgREST `profiles?select=role,full_name,initials&id=eq.UID`. Backend guard helpers used by functions: `requireRole(req, admin, roles)`.
- Request body: Login: `{ email, password }` to Supabase Auth.
- Validation: Sign In disabled while loading or either field empty; error text mapped from Supabase message.
- Response: `profiles` row `{ role, full_name, initials }`; guard throws HttpError 401 Unauthorized or 403 Forbidden.
- Semantics: role admin opens AdminApp; role customer opens CustomerApp; any other value shows Access error with Sign Out.
- Persistence: auth.users, profiles (trigger-created), clients.owner_id (customer data scope).
- States: LoadingScreen until first profile; ErrorScreen with "Sign Out & Retry" on profile error (for example PGRST116 when no profile row); Access error for unknown role.
- Security: No custom auth; RLS via current_user_role(); isInternalCall refuses unset or short secrets; DEF-004 accessibility on login.

Project rules: colours only from src/tokens.js (no hex, no Tailwind); every privileged write through an edge function using the service-role client, reads through the anon client under RLS; callFunction is the only frontend gateway; user-set filters use usePersistentState; background refresh only through useRefreshOnReturn; keep new tables inside overflow-x auto; new outside service = check-connections check + Connections META; any flow, email, timing or screen change also updates HowItWorks.jsx; do not rename the invoice_status enum.

Mock-to-flow placement to keep:
- SM-001: route screen at signed-out root (no session) (`src/pages/Login.jsx`); preserve S00 shell tokens

Required project tool capabilities (Validation Capability Independence Rule: evidence from one validation capability must not be used to satisfy another capability):
- unit-validation: required; tool Vitest 3 + jsdom (frontend); deno test (backend); family mixed (React + Deno TypeScript); checks `tests/deno/auth_test.ts` (isInternalCall, getCaller, requireRole), `tests/unit/usePersistentState.test.js` (REQ-003 persistence); status ready
- component-validation: required; tool Vitest + @testing-library/react; family React; checks render test of the slice screens (not authored in CR-001); status blocked
- api-contract-validation: required; tool deno test (guard level); family Node (Deno TypeScript variant, deno test); checks `tests/deno/auth_test.ts` guard and response-shape tests; status ready
- browser-e2e-validation: required; tool playwright-core + local Chromium; family browser; checks `tests/e2e/smoke.mjs` login smoke (unauthenticated); status ready
- accessibility-validation: required; tool axe-core via playwright-core; family browser; checks axe on the login screen (tokens contrast for S00); status ready
- visual-parity-validation: required; tool playwright-core screenshots + human review; family browser; checks screenshot vs SM-001; status ready
- security-static-analysis: recommended; tool TBD (selection-pending); family selection-pending; checks SAST and secrets scanning; status selection-pending
- security-validation: required; tool deno guard tests + npm audit + manual DEV RLS probes; family security; checks role guards, ownership checks, RLS probe, dependency audit; status ready
- test-data-management: required; tool harness fixtures + `scripts/clone-prod-to-dev.ps1`; family PostgreSQL; checks fixtures are synthetic; no PROD data in git; status ready
- data-quality-validation: not-applicable; tool not-applicable; family not-applicable; checks none; status not-applicable
- performance-validation: not-applicable; tool not-applicable; family performance; checks none; status waived

Commands (run in adlc/qa-harness): npm test, npm run test:deno, npm run test:e2e, npm run quality; root: npm run build, npm run lint (baseline 84 errors).

Known accepted risks (do not fix without client approval): DEF-004.

Stop and record a blocker when: a change would touch a portal file without client approval; a mapped mock or UI contract conflicts with the as-built screen; a required capability has no selected tool; a requirement conflicts with code (see LLD Risks And TBDs).

Output: update slices/S01-auth-role-routing/implementation-evidence.md (files, commands, per-capability result lines, failed-test disposition, mock parity, review evidence) and a run triplet under slices/S01-auth-role-routing/agent-run-record/RUN-ID/.
```

## Acceptance And Regression Obligations

- AC-001-1: Valid credentials open a portal (UAT scenario)
- AC-001-2: Invalid password shows an error and no portal (UAT scenario)
- AC-002-1: Admin sees grouped admin navigation (UAT scenario)
- AC-002-2: Customer sees only the three customer pages (UAT scenario)
- AC-003-1: Tab switch does not show loading or close modals (manual verification)
- AC-003-2: Refresh reopens the same screen (manual verification)
- REG-0011: Signed-out user never sees a portal; deep link shows login — `tests/e2e/smoke.mjs`
- REG-0012: Function guards return 401 for anonymous callers — `tests/deno/auth_test.ts`

## Open Items Carried Into The Prompt

- AC-002-1 names an "Overview" group; as-built first nav group has no label (rendered without heading).
- Missing profile row gives ErrorScreen (fix BACKFILL_PROFILES.sql), operational not code.
