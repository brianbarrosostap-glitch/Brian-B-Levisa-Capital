# Low-Level Design — CS-001-automated-quality-gate

## Source Context

- CR: CR-001 (accepted, user-confirmed; approved replay depth `test-replay`).
- Source row: `stages/change-control/change-slice-index.md` row `CS-001-automated-quality-gate`.
- Decisions: `stages/change-control/decisions/decision-checkpoint.md`; QA tool decisions QA-DEC-001 to QA-DEC-015 in `stages/design/architecture-hld/qa-strategy.md`.
- Constraint: the portal is live; no file outside `adlc/` changes. Portal stays byte-identical to HEAD `8f2818b`.

## Selected Stack / Tool Family

| Layer Under Test | Portal Stack | Harness Tool | Version (pinned) |
|---|---|---|---|
| Frontend unit and component (TS-01, TS-02) | React 19 + Vite 8, plain JS/JSX | Vitest + jsdom + @testing-library/react + @testing-library/jest-dom + @testing-library/dom | vitest 5.1.2, jsdom 31.3.0, RTL 16.3.3, jest-dom 8.0.0, dom 10.4.2 |
| Backend unit and API-contract guard level (TS-03, TS-04) | Supabase Edge Functions, Deno TypeScript | `deno test` with `jsr:@std/assert@1` | Deno 2.9.7 |
| Browser smoke and accessibility (TS-05, TS-06) | Built portal served by `vite preview` | playwright-core driving locally installed Chromium + axe-core injected into the page | playwright-core 1.62.1 (Chromium revision 1234), axe-core 4.14.1 |
| Visual parity capture (TS-07) | Login screen | Screenshots written by the smoke for manual review | same as above |
| Build and static gate (TS-08) | Root `npm run build`, `npm run lint` | `npm run portal:build`, `npm run portal:lint` wrappers | portal toolchain unchanged |

Version note: QA-DEC-003 names Vitest 3; the harness pins Vitest 5.1.2. Same tool family, newer major; recorded as drift, no redesign.

## Component Design

| Component | Path (under `adlc/qa-harness/`) | Responsibility |
|---|---|---|
| Package manifest | `package.json` | Scripts `test`, `test:watch`, `test:deno`, `test:e2e`, `test:e2e:dist`, `quality`, `portal:build`, `portal:lint`; devDependencies only |
| npm config | `.npmrc` | `legacy-peer-deps=true` so React is not installed in the harness (single React copy from the repo root `node_modules`) |
| Ignore rules | `.gitignore` | `node_modules/`, `tests/e2e/artifacts/`, `.e2e-dist/` |
| Vitest config | `vitest.config.js` | jsdom environment; `@portal` alias to repo `src/`; `server.fs.allow` the repo; includes `tests/unit` and `tests/component`; setup file |
| Test setup | `tests/setup.js` | jest-dom matchers, cleanup |
| Frontend unit tests | `tests/unit/*.test.js` | tokens, documentJobs, files, masterFilters, errors, alerts, usePersistentState, useDateRange; Supabase client mocked with `vi.mock('@portal/lib/supabase')` |
| Component tests | `tests/component/*.test.jsx` | StatusPill; ui.jsx Badge, Btn, Tabs, Modal, SearchBar, Field, FilterChip, Pager |
| Deno config | `tests/deno/deno.json` | import map for `@supabase/supabase-js` and `@std/assert`; no lock, no node_modules dir |
| Deno tests | `tests/deno/*_test.ts` | `_shared/extract.ts`, `mailParse.ts`, `templates.ts`, `files.ts`, `mailer.ts` (applyRedirect), `auth.ts` + `http.ts` guards; imported by relative path read-only |
| E2E smoke | `tests/e2e/smoke.mjs` | Builds the portal to an OS temp dir with the root's own `vite build` (or `--use-dist`), serves it, drives Chromium on desktop and mobile viewports, injects axe-core, writes screenshots and `axe-report.json` to `tests/e2e/artifacts/`, exits non-zero on a failed assertion or a critical axe violation |
| README | `README.md` | Read-only contract, setup, commands, known defects |

## Safety Design

- No password entered, no form submitted, no edge function called, no email sent.
- Request routing aborts Supabase sign-in, sign-up, OTP, recovery, magic-link, `/functions/v1/` and every non-GET request.
- HARNESS-OBS-01: GET requests to `*.supabase.co` are allowed through, and the bundle is built from the root `.env`, which currently targets PROD (RISK-ENV-01). Recommended follow-up inside this slice's scope: abort every Supabase request in the smoke, or point the local `.env` at DEV before running e2e.

## Defect Handling Design

- A test that exposes a product defect stays as an expected failure tagged with its DEF ID: Vitest `it.fails('DEF-NNN ...')` (DEF-001 in `tokens.test.js`, DEF-002 in `useDateRange.test.js`); Deno `ignore: true` with a `DEF-NNN` comment (DEF-003, DEF-005 in `mailParse_test.ts`); the e2e script reports DEF-004 as a critical axe violation and exits 1.
- When a defect is fixed in the portal, the `it.fails` test starts failing; flip to `it` (or drop `ignore`). With the client decision of 2026-12-14 these defects are accepted risk, so the expected-failure tests stay as the documented retest path.

## Out Of Scope

- Any portal file, config, dependency, lockfile, migration or CI change.
- Authenticated browser journeys, live edge-function contracts, RLS policy tests (pgTAP), private helpers `matchLinesToInvoices` and `findDuplicateFile` (not exported).
