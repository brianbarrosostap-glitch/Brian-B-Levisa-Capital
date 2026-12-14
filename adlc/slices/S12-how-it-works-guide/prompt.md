# Implementation Prompt — S12 How It Works guide

Governed prompt for regenerating or extending slice `S12-how-it-works-guide` (feature F12, tranche P5). The as-built code at HEAD `8f2818b` is the reference implementation; this prompt describes it precisely enough to rebuild it or to change it safely.

## Role And Mode

- Implementer: `full-stack-feature-implementer` (React + Vite frontend, Supabase Edge Functions on Deno TypeScript, Supabase Postgres).
- Mode: brownfield. The portal is LIVE. Any real change needs client approval and goes DEV (`develop`, project `zwvjkhtehkpdjjrfyhhv`) first, then PROD (`main`, `fhmdtbvpjqftwsbdihcu`). In this ADLC run no portal file may change.

## Governing Inputs

- Slice LLD: `slices/S12-how-it-works-guide/low-level-design.md` (narrowest authoritative contract)
- Backbone: `docs/levisa-adlc-run-backbone.md` sections 3-8, 12-14
- Requirements REQ-032; flows FLOW-001 to FLOW-011 (explained content); ACs AC-032-1, AC-032-2
- Screen mocks: none mapped
- Project charter rules (`CLAUDE.md`): design tokens from `src/tokens.js` only, inline styles, no Tailwind, no TypeScript in `src/`, `callFunction` is the only way the frontend calls edge functions, mutations only through edge functions, Lucide icons, `usePersistentState` for any user-set filter / search / tab.

## Outcome To Deliver

A new admin can learn the whole lifecycle in plain language — every step, every email in and out, every screen and status — with timings and addresses read live from the Automation settings.

## Write Scope

- `src/pages/admin/HowItWorks.jsx` — Guide page: sections overview, flow, s1..s7, emails, you, screens, customer, statuses, settings; sticky "On this page" rail at 1360 px and wider; screen tiles navigate
- `src/tokens.js` — `STATUS_COLOURS`, `adminStatus`, `customerStatus` used for status badges
- `src/components/ui.jsx` — `Card`, `Badge`, `PartyTag`, `useIsMobile`, `useViewportWidth`
- `supabase/migrations/20261124000001_email_outbox.sql` — `app_settings` keys read (admin RLS)
- Tests: `adlc/qa-harness/tests/unit/`, `tests/component/`, `tests/deno/` (harness only; never inside the portal tree in this run)

## Implementation Contract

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

## Slice-Specific Rules

- Any change to a flow, email, timing rule or screen in another slice must update the matching section here in the same change.
- Never hardcode timings or addresses; read them from `app_settings` with DEFAULTS as fallback.
- Keep labels consistent with `adminStatus` / `customerStatus` and the RZR / Ryder / Lavisa party tags.

## Preservation Rules

- Baseline as-built; no target change approved. Guide content must stay aligned with flow.md (SOL-DEC-012).
- Do not rename the invoice status enum; do not migrate it without explicit instruction.
- Keep the S00 Shell contract: grouped sidebar (`NAV_GROUPS`), badges, Sign Out at the bottom, hamburger drawer under 760 px, tables wrapped in `overflow-x: auto`.
- Keep `App.jsx` profile fetch keyed on `session.user.id` (no remount on token refresh).
- Update `src/pages/admin/HowItWorks.jsx` whenever a flow, email, timing rule or screen changes (REQ-032).

## Quality Gates And Commands

- Unit: `cd adlc/qa-harness && npm test` (Vitest) and `npm run test:deno` (Deno); keep the expected-failure markers (`it.fails` / `ignore: true` with DEF IDs) until the defect is fixed, then flip them.
- Component: `npm test` (Testing Library) for any new or changed component.
- Browser smoke + accessibility: `npm run test:e2e` (login only); authenticated journeys are manual UAT on DEV.
- Static: root `npm run build` must pass; `npx eslint` on changed files must not add problems above the baseline recorded in `slices/S12-how-it-works-guide/implementation-evidence.md`.
- Security: role guard review; `npm audit --omit=dev`; no secret in code or artifacts.

## Project Tool Capability Obligations

- unit-validation: pass — `adlc/qa-harness/tests/unit/tokens.test.js` (11 passed, 1 expected fail DEF-001) covers STATUS_COLOURS, adminStatus and customerStatus that the guide uses for its status badges, under Vitest 5.1.2; the guide text itself is static content verified by review, not by unit tests
- component-validation: blocked — no page-level render test; page components need a mocked Supabase client; shared primitive coverage credited to S00 only
- api-contract-validation: not-applicable — no API; a single read of app_settings
- browser-e2e-validation: blocked — the automated smoke covers only the unauthenticated login screen; this slice's admin journey is manual UAT on DEV and was not executed in this run (needs credentials; live email side effects)
- accessibility-validation: blocked — axe-core smoke reaches only the login screen; authenticated screens of this slice were not scanned
- visual-parity-validation: not-applicable — no screen mock is mapped to this feature in backbone section 6
- security-validation: pass (guard review) — admin role guard / RLS reviewed in code; SAST blocked (tool not selected)
- performance-validation: waived — QA strategy waiver (one customer, low volume)

## Acceptance

- AC-032-1: Timings and addresses shown on How It Works equal the current app_settings values (manual verification on DEV (change auto_paid_hours))
- AC-032-2: Any change to a flow, email, timing rule or screen includes a matching How It Works update in the same change (design review / change-control check)

## Known Defects And Gaps To Respect

- GAP-S12-01 (content): the "Every status" table lists Uploaded, Payment Requested, Advance Confirmed, Advance Agreed, Advance Paid, Submitted to Ryder, Resubmitted, Acknowledged, Paid, Void / Cancelled; it omits Eligible and Ready for Payment (legacy enum values still present). Informational; tied to DEF-001 context (Ready for Payment has no customer label).
- GAP-FLOW-01 wording alignment (from 02 design) remains open for this slice.
- No screen mock is mapped to F12 (backbone section 6); visual parity is not-applicable.

## Stop Conditions

- Stop if a change would touch the live portal without client approval.
- Stop if a required behaviour is not described here or in the LLD (do not invent API, persistence or UI states).
- Stop if a change would weaken RLS, a role guard, the outbox dedupe, or the archive-first delete rule.
- Stop if a capability gate listed above cannot be evidenced or explicitly dispositioned.

## Evidence To Produce

- Update `slices/S12-how-it-works-guide/implementation-evidence.md` (files changed, commands run with counts, capability dispositions, failed-test classification).
- Write a new run triplet under `slices/S12-how-it-works-guide/agent-run-record/RUN-ID/` and update `slices/S12-how-it-works-guide/latest-run.md`.
