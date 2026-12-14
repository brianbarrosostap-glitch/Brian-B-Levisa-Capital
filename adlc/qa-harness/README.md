# Levisa portal QA harness (CR-001)

An isolated, **read-only** quality gate for the Levisa Capital portal. The portal is live, so
this harness never changes a portal file, config, dependency or lockfile. Everything lives under
`adlc/qa-harness/` with its own `package.json`, `node_modules`, Vitest config and Deno config.

## What it touches

| Portal path | How |
|---|---|
| `src/**` | imported read-only by Vitest through the `@portal` alias |
| `supabase/functions/_shared/*.ts` | imported read-only by Deno tests (relative paths) |
| `node_modules/` (repo root) | React / lucide etc. are resolved from here so there is one React copy |
| `vite.config.js`, `.env` | used unchanged by the e2e build (the root's own `vite build`) |

The e2e build goes to a temp folder in the OS temp dir (deleted afterwards), not `dist/`.
Nothing runs against PROD. The smoke test never enters a password, never submits the login form,
never calls an edge function and never sends email; Supabase sign-in / function / non-GET
requests are aborted as a safety net.

## Setup

```bash
cd adlc/qa-harness
npm install            # .npmrc sets legacy-peer-deps: react is NOT installed here on purpose
```

Requires: the portal's own `npm install` at the repo root, Node 22+, Deno 2.x, and Playwright's
Chromium revision 1234 in `%LOCALAPPDATA%/ms-playwright` (matches `playwright-core@1.62.1`).

## Commands (run inside `adlc/qa-harness/`)

| Script | What |
|---|---|
| `npm test` | Vitest unit + component tests (`tests/unit`, `tests/component`), jsdom |
| `npm run test:watch` | Vitest watch mode |
| `npm run test:deno` | Deno tests of `supabase/functions/_shared` (`tests/deno`, config `tests/deno/deno.json`) |
| `npm run test:e2e` | builds the portal to a temp dir, serves it, Playwright smoke + axe-core on the login screen |
| `npm run test:e2e:dist` | same, but serves the existing `<repo>/dist` |
| `npm run quality` | test + test:deno + test:e2e |
| `npm run portal:build` / `portal:lint` | the portal's own build / lint (lint has 84 pre-existing errors; kept out of `quality`) |

Screenshots and `axe-report.json` are written to `tests/e2e/artifacts/` (git-ignored).
The e2e script exits non-zero on any failed smoke assertion or a CRITICAL axe violation;
SERIOUS violations are printed as findings.

## Known product defects (reported, not fixed)

Tests that expose a real defect are kept as expected failures, never adjusted to the bug:
Vitest `it.fails('DEF-NNN …')`, Deno `ignore: true` with a `DEF-NNN` comment. When a defect is
fixed in the portal, the `it.fails` test starts failing — flip it to `it` (or drop `ignore`).

- DEF-001 `customerStatus('Ready for Payment')` returns the raw internal status (tokens.js).
- DEF-002 `useDateRange` presets are one day early east of UTC (`toISOString` on local dates).
- DEF-003 `newReplyText` does not strip a quote that starts at position 0 → empty reply can auto-approve.
- DEF-004 login "show password" button has no accessible name (axe `button-name`, critical).
- DEF-005 `decodeEntities` double-decodes `&amp;lt;` → `<` (low).
