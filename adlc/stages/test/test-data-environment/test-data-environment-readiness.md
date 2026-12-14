# Test Data And Environment Readiness

## Source Context

- Test Plan: `stages/test/test-planning/test-plan.md`
- Test Case Catalog: `stages/test/test-case-design/test-case-catalog.md`
- QA Strategy: `stages/design/architecture-hld/qa-strategy.md` (Data And State Coverage Matrix; Capability Decision Matrix)
- Build Quality Gate: no `stages/build/` record yet; build readiness evidenced by the portal `vite build` inside `npm run test:e2e` (TS-08, TC-062)
- Harness: `adlc/qa-harness/README.md`, `adlc/qa-harness/package.json`
- Last updated: 2026-12-14T15:10:00+05:30
- Maintained by: `qa-architect`

Readiness checks below were observed on this workstation on 2026-12-14 between 14:55 and 14:58 +05:30. Nothing in this record claims QA execution results; those live in the per-slice execution records.

## Environment Readiness

| Environment / Runtime | Required For | Status | Evidence | Blockers / Notes |
|---|---|---|---|---|
| Node 22+ with repo-root `node_modules` (portal `npm install`) | TS-01, TS-02, TS-05, TS-06, TS-07, TS-08 | ready | `npm test` and `npm run test:e2e` started and resolved React from the repo root | single React copy by design (harness `.npmrc` legacy-peer-deps) |
| Harness `node_modules` (`adlc/qa-harness`) | all automated slices | ready | vitest 5.1.2, jsdom 31.3.0, @testing-library/react 16.3.3, playwright-core 1.62.1, axe-core 4.14.1 installed | isolated from the portal lockfile |
| Deno 2.9.7 with `jsr:@std/assert@1` and `npm:@supabase/supabase-js@2` | TS-03, TS-04, TS-08 (deno check) | ready | `npm run test:deno` and `deno check` both exit 0 | `--no-lock`; no lockfile written in the repo |
| Playwright Chromium revision 1234 in `%LOCALAPPDATA%/ms-playwright` | TS-05, TS-06, TS-07 | ready | headless launch succeeded for smoke and mock render | no browser download needed |
| Local static server on 127.0.0.1 (free port) serving a temp-dir portal build | TS-05, TS-06 | ready | e2e log "Serving ... at http://127.0.0.1:52934/" | build dir in OS temp, deleted after the run |
| Network isolation from Supabase | all automated slices | partial | Vitest, Deno, deno check and the static mock render make no Supabase request (render helper: "Non-file requests blocked: none"); the single e2e rerun in this session (14:56, before the coordinator stop instruction) logged "Supabase requests seen (GET only allowed): none" | HARNESS-OBS-01: the e2e smoke builds with the root `.env` (PROD) and only aborts auth, function and non-GET Supabase requests, so GETs could reach PROD; `npm run test:e2e` / `npm run quality` must not be rerun until the smoke blocks every Supabase request or builds with a DEV env |
| Local `.env` (portal) | e2e build only (bundled public URL + anon key) | partial | `.env` targets PROD `fhmdtbvpjqftwsbdihcu` | RISK-ENV-01: contrary to the charter (which says local `.env` points at DEV); safe for the unauthenticated smoke because no request leaves, unsafe for any authenticated or write test |
| DEV Supabase project `zwvjkhtehkpdjjrfyhhv` + Vercel Preview (`develop`) | TC-041, TC-046, TC-049, TC-052 to TC-061 | blocked | not used this cycle | needs DEV credentials and an explicit DEV env file; live email side effects to DEV test recipients |
| PROD Supabase `fhmdtbvpjqftwsbdihcu` | none | not-applicable | Test never targets PROD | DEF-006 evidence is a reconciled orchestrator probe, not a Test-stage request |

## Tool And Capability Readiness

| Capability | Tool | Selection Status | Readiness | Evidence Capture | Notes |
|---|---|---|---|---|---|
| unit-validation | Vitest + jsdom; deno test | selected | ready | Vitest summary + JSON reporter per-file counts; Deno summary line | TS-01, TS-03 |
| component-validation | Vitest + @testing-library/react | selected | ready | Vitest summary + per-file counts | TS-02 |
| api-contract-validation | deno test (guard level) | selected | partial | Deno summary | live contracts deferred to DEV |
| browser-e2e-validation | playwright-core + Chromium | selected | ready | e2e log, `adlc/qa-harness/tests/e2e/artifacts/login-desktop.png`, `login-mobile.png` | authenticated journeys blocked (DEV) |
| visual-parity-validation | screenshots + `tests/e2e/render-mock.mjs` + human review | selected | partial | `artifacts/SM-001-login-mock-desktop.png`, `SM-001-login-mock-mobile.png` | SM-002 to SM-011 blocked (DEV) |
| accessibility-validation | axe-core via playwright-core | selected | ready | `adlc/qa-harness/tests/e2e/artifacts/axe-report.json` | manual keyboard notes deferred |
| security-validation | deno test, npm audit, reconciled probes | selected | partial | Deno log; audit log; backbone section 14 references | pgTAP pending |
| security-static-analysis | none | selection-pending | blocked | not-applicable | resolution trigger: hosted CI |
| test-data-management | synthetic fixtures + grep | selected | ready | grep exit code (no match) | DEV clone deferred |
| data-quality-validation | deno test | selected | ready | Deno log | DB-bound matcher blocked (GAP-01) |
| performance-validation | none | not-applicable | not-applicable | waiver QA-DEC-013 | |
| build/static gate | Vite build, ESLint, deno check | selected | ready | e2e build log, lint log, deno check log | root `npm run build` not rerun (writes `dist/` outside `adlc/`) |

Evidence Capture convention: raw command logs are captured in the session scratch area and summarised verbatim (summary lines and timestamps) in each `test-execution-record.md`; durable binary evidence (PNGs, axe JSON) lives in `adlc/qa-harness/tests/e2e/artifacts/` (git-ignored by the harness).

## Test Data Readiness

| Data Set / Fixture | Required For | Source / Reset Method | Masking / Compliance | Status | Notes |
|---|---|---|---|---|---|
| 13 `invoice_status` enum values | TC-001 to TC-004 | inline arrays in `tokens.test.js` | synthetic | ready | |
| Document job rows, alerts source rows, file refs | TC-005, TC-006, TC-009, TC-011 | inline objects; supabase client mocked per test | synthetic | ready | |
| localStorage filters, persisted state | TC-010, TC-012, TC-013 | jsdom storage, cleared after each test (`tests/setup.js`) | synthetic | ready | |
| Timezones UTC, America/New_York, Asia/Kolkata | TC-013, TC-014 | `TZ` handling in `useDateRange.test.js` | n/a | ready | |
| Invoice AI JSON, sheet rows, cheque JSON | TC-025 to TC-028 | inline fixtures in `extract_test.ts` | synthetic amounts and numbers | ready | |
| Reply email bodies (Gmail HTML, Outlook, quoted-only) and Docufree subjects / PDF text | TC-030 to TC-033 | inline strings in `mailParse_test.ts` | synthetic addresses | ready | |
| Env stubs `EMAIL_ALLOWED_DOMAINS`, `EMAIL_REDIRECT_TO`, `INTERNAL_SECRET` | TC-035, TC-036 | set and restored per test | fake values only | ready | |
| Fixture hygiene | TC-066 | grep of `adlc/qa-harness/tests` for JWT-shaped strings and project refs | no PROD data, no keys | ready | grep returned no match |
| DEV clone of PROD (`scripts/clone-prod-to-dev.ps1`) with DEV test recipients | TC-041, TC-046, TC-052 to TC-061 | `-Reset` re-clone by admin | contains real business data copied from PROD; DEV-only recipients | blocked | not run this cycle; clone date to be recorded at UAT |

## Persona And Credential Readiness

| Persona / Role | Required Tests | Credential Source | Status | Notes |
|---|---|---|---|---|
| Anonymous (signed out) | TC-042 to TC-045, TC-047, TC-048, TC-050, TC-051 | none needed | ready | smoke never types a password |
| ACT-ADMIN on DEV | TC-046, TC-049, TC-052 to TC-058 | DEV admin user from client / developer | blocked | not provided this cycle; never use PROD credentials |
| ACT-CUSTOMER on DEV | TC-046, TC-059 to TC-061 | DEV customer user linked via `clients.owner_id` | blocked | same |
| ACT-SYSTEM (internal secret) | TC-036 | env stub in test | ready | fake secret only |
| ACT-N8N (service role) | TC-039 (reconciled), TC-041 | DEV service key (function secret) | blocked for live; not-applicable for reconciled review | never copied into artifacts |
| ACT-RZR-MAILBOX, ACT-RYDER | TC-030 to TC-033 | synthetic emails | ready | live mailbox UAT deferred |

## Blockers And Follow-Ups

| Blocker ID | Area | Impact | Owner | Disposition | Target Date |
|---|---|---|---|---|---|
| RISK-ENV-01 | Environment | Local `.env` targets PROD; any authenticated or write test from this workstation would hit live data | developer / `qa-architect` | accepted for this cycle (no authenticated testing); follow-up: create a DEV-only env file (for example `.env.development.local` pointing at `zwvjkhtehkpdjjrfyhhv`) before UAT | before next UAT session |
| ENV-BLK-01 | Credentials | No DEV admin / customer credentials; blocks TC-046, TC-049, TC-052 to TC-061 | client (Brian) | deferred | next cycle |
| ENV-BLK-02 | Live contracts | DEV service key and user JWTs needed for TC-041 | developer | deferred | next cycle |
| ENV-BLK-03 | Tooling | pgTAP and SAST not selected | `qa-architect` | pending (resolution trigger: hosted CI) | when CI is adopted |
| ENV-BLK-04 | Build record | No `stages/build/` artifact | `full-stack-feature-implementer` | pending; TS-08 carries build evidence | Build stage run |
| HARNESS-OBS-01 | Harness (e2e) | e2e smoke could let GET requests reach PROD; e2e evidence for TS-05, TS-06, TS-07 captures and TC-062 rests on the recorded result (backbone section 13) plus the one pre-instruction rerun | `qa-automation-engineer` | blocked for rerun; follow-up: abort all `*.supabase.co` requests in `smoke.mjs` or build with a DEV env file (harness change only, no portal change) | before the next e2e run |
| ENV-BLK-05 | Test data | DEV clone not refreshed for this cycle | admin | deferred | at UAT |
