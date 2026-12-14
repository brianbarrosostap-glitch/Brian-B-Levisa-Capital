# Slice Prompt — S00 Platform foundation

Governed implementation prompt for `S00-platform-foundation`. It regenerates or extends this slice exactly as built at HEAD `8f2818b`. Owner: `full-stack-feature-implementer` (prompt author role `full-stack-feature-prompt-author`). Tranche: P1.

## Execution Package

- Low-level design (primary contract): `slices/S00-platform-foundation/low-level-design.md`
- Plan row: `stages/develop/implementation-plan/implementation-plan.md` slice `S00`
- Backlog row: `stages/develop/prompt-library/prompt-index.md` slice `S00`
- Requirements: NFR-002, NFR-003, NFR-005, NFR-006, NFR-008. Flows: all (shared). Acceptance: AC-003-3, AC-001-3.
- Screen mocks: not-applicable for a single screen mock: shell contract is `stages/design/ui-design/global-shell.html` + `stages/design/ui-design/DESIGN.md` (consumed by SM-001..SM-011)

## Prompt

```text
You are the full-stack-feature-implementer for the Levisa Capital invoice factoring portal (React 19 + Vite 8, plain JSX, inline styles from src/tokens.js, lucide-react; Supabase Postgres + Auth + Storage; Deno TypeScript edge functions).

Target slice: S00 S00-platform-foundation — Platform foundation.
Outcome: Shared shell, design tokens, Supabase client, hooks, file-link helpers, migrations baseline and deploy scripts every feature builds on.

HARD CONSTRAINT: the portal is LIVE. Do not modify any portal file, config, dependency or database unless the client (Brian) has approved the change in writing. Without that approval, produce evidence only (tests in adlc/qa-harness/, notes in slices/S00-platform-foundation/).

Scope (files owned by this slice):
- src/main.jsx — entry; registers PWA service worker (`virtual:pwa-register`), renders App in StrictMode
- src/tokens.js — design tokens C, FONT_MONO, R, PARTY_STYLE, TONE, shadows, STATUS_COLOURS, ROW_BG, CUSTOMER_STATUS_LABEL and customerStatus(), ADMIN_STATUS_LABEL and adminStatus()
- src/components/ui.jsx — shared primitives: Shell (sidebar, hamburger drawer under 760px, Sign Out at bottom), Topbar, PageContent, Card, Btn, Badge, Field, TH, TD, Modal, ModalBody, ModalFooter, Tabs, SearchBar, FilterChip, KebabMenu, TimelineStep, NavSection, NavItem, DataList, Grid, Pager, Spinner, BusyPill, ToastStack, PartyTag, useIsMobile, useViewportWidth
- src/components/StatusPill.jsx — tone pill used for job, email and run statuses
- src/components/FileLink.jsx — opens a file ref (signed Storage URL or legacy Drive link)
- src/components/InstallPWA.jsx — install prompt button (NFR-005)
- src/lib/supabase.js — createClient with persistSession and autoRefreshToken; throws when env vars missing; callFunction(name, body) wraps functions.invoke
- src/lib/errors.js — errorMessage(e, fallback) reads FunctionsHttpError JSON body
- src/lib/files.js — getFileUrl (signed URL cache, TTL 3600 s reused 50 min), hasFile, invoiceFileRef, chequeFileRef, jobFileRef, existingFileRef
- src/hooks/usePersistentState.js — useState backed by localStorage (filters, tabs)
- src/hooks/useRefreshOnReturn.js — quiet refresh after 2+ minutes away (NFR-006)
- src/hooks/useDebounced.js — debounced value for search boxes
- supabase/functions/_shared/http.ts — corsHeaders, json(), preflight(), HttpError, runInBackground()
- supabase/functions/_shared/settings.ts — getSetting / getSettings over app_settings
- supabase/migrations/ (26 timestamped files + BACKFILL_PROFILES.sql, FIX_PROFILES.sql, RESTORE_TEST_CHEQUE_TODOS.sql) — schema baseline: enums, tables, generated columns advance_amount and factoring_fee, set_updated_at, record_audit_log, RLS
- vite.config.js — React plugin + VitePWA (autoUpdate; NetworkOnly for *.supabase.co)
- deploy-functions.ps1, deploy-functions.sh — deploy every function folder except _shared; DEV default, -Target prod asks to confirm
- scripts/clone-prod-to-dev.ps1 — read-only PROD dump to DEV (test data source)

Contracts to preserve:
- Entry: `index.html` loads `src/main.jsx`; App (S01) renders inside StrictMode.
- State boundaries: Presentation primitives in `ui.jsx` hold no data access; pages own queries. Shell receives `nav`, `user`, `onSignOut`; collapses to a drawer when `useIsMobile()` (width under 760). Tokens are the only colour source (NFR-003).
- Endpoints: No endpoint of its own. `callFunction` is the single frontend gateway to edge functions; `_shared/http.ts` gives every function the same CORS, JSON and error shape.
- Request body: n/a
- Validation: supabase.js throws at import when `VITE_SUPABASE_URL` or `VITE_SUPABASE_ANON_KEY` is missing.
- Response: `json(body, status)` adds CORS and JSON content type; errors are `{ error }` with the HttpError status.
- Semantics: `customerStatus()` and `adminStatus()` map enum values to display words; the DB enum is unchanged.
- Persistence: Migrations define all tables used by later slices; Storage buckets `invoices` and `cheques` (migration 20261124000004); Vault secrets `project_url`, `internal_secret`.
- States: Loading and empty states are per page; FileLink shows an empty label when no file; errorMessage gives a readable failure text.
- Security: Anon key only in the frontend (NFR-008); service-role only in functions; DEF-006 views without security_invoker are part of the migrations baseline; DEF-008 dependency audit.

Project rules: colours only from src/tokens.js (no hex, no Tailwind); every privileged write through an edge function using the service-role client, reads through the anon client under RLS; callFunction is the only frontend gateway; user-set filters use usePersistentState; background refresh only through useRefreshOnReturn; keep new tables inside overflow-x auto; new outside service = check-connections check + Connections META; any flow, email, timing or screen change also updates HowItWorks.jsx; do not rename the invoice_status enum.

Mock-to-flow placement to keep:
- global-shell (no SM ID): reusable component at every portal page via Shell (`src/components/ui.jsx` Shell, Topbar, NavSection, NavItem); preserve none (foundation)

Required project tool capabilities (Validation Capability Independence Rule: evidence from one validation capability must not be used to satisfy another capability):
- unit-validation: required; tool Vitest 3 + jsdom (frontend); deno test (backend); family mixed (React + Deno TypeScript); checks `tests/unit/tokens.test.js`, `tests/unit/usePersistentState.test.js`, `tests/unit/errors.test.js`, `tests/unit/files.test.js` (file refs, getFileUrl), `tests/deno/files_test.ts`, `tests/deno/auth_test.ts` (json, preflight); status ready
- component-validation: required; tool Vitest + @testing-library/react; family React; checks `tests/component/ui.test.jsx`, `tests/component/StatusPill.test.jsx`; status ready
- api-contract-validation: required; tool deno test (guard level); family Node (Deno TypeScript variant, deno test); checks `tests/deno/auth_test.ts` guard and response-shape tests; status ready
- browser-e2e-validation: required; tool playwright-core + local Chromium; family browser; checks `tests/e2e/smoke.mjs` login smoke (unauthenticated); status ready
- accessibility-validation: required; tool axe-core via playwright-core; family browser; checks axe on the login screen (tokens contrast for S00); status ready
- visual-parity-validation: required; tool playwright-core screenshots + human review; family browser; checks shell vs `global-shell.html`; status ready
- security-static-analysis: recommended; tool TBD (selection-pending); family selection-pending; checks SAST and secrets scanning; status selection-pending
- security-validation: required; tool deno guard tests + npm audit + manual DEV RLS probes; family security; checks role guards, ownership checks, RLS probe, dependency audit; status ready
- test-data-management: required; tool harness fixtures + `scripts/clone-prod-to-dev.ps1`; family PostgreSQL; checks fixtures are synthetic; no PROD data in git; status ready
- data-quality-validation: not-applicable; tool not-applicable; family not-applicable; checks none; status not-applicable
- performance-validation: not-applicable; tool not-applicable; family performance; checks none; status waived

Commands (run in adlc/qa-harness): npm test, npm run test:deno, npm run test:e2e, npm run quality; root: npm run build, npm run lint (baseline 84 errors).

Known accepted risks (do not fix without client approval): DEF-001, DEF-006, DEF-008.

Stop and record a blocker when: a change would touch a portal file without client approval; a mapped mock or UI contract conflicts with the as-built screen; a required capability has no selected tool; a requirement conflicts with code (see LLD Risks And TBDs).

Output: update slices/S00-platform-foundation/implementation-evidence.md (files, commands, per-capability result lines, failed-test disposition, mock parity, review evidence) and a run triplet under slices/S00-platform-foundation/agent-run-record/RUN-ID/.
```

## Acceptance And Regression Obligations

- AC-003-3: Filters survive screen switches and refresh until Clear filters (automated test)
- AC-001-3: Sign Out is at the bottom of the sidebar in both portals (manual verification)
- REG-0001: Shell drawer under 760px and sidebar Sign Out — mobile 390px login check + manual DEV review
- REG-0002: Status labels and colours for every enum value — `tests/unit/tokens.test.js`
- REG-0003: Production build of the SPA — root `npm run build`

## Open Items Carried Into The Prompt

- Charter references `supabase/migrations/STEP1_drop_and_recreate.sql`, which is not in the repo (setup docs drift).
- Local `.env` targets PROD (RISK-ENV-01).
- Lint baseline 84 errors (react-hooks rules).
