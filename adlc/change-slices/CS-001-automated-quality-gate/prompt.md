# Prompt — CS-001-automated-quality-gate

## Purpose

Executable prompt for the change slice that delivers CR-001. It is recorded as the reproducible instruction set for rebuilding or extending the harness; the harness already exists (built 2026-12-14).

## Inputs To Read

- `stages/change-control/change-slice-index.md` (row `CS-001-automated-quality-gate`)
- `stages/change-control/decisions/decision-checkpoint.md` (CR-001 accepted, approved replay depth `test-replay`)
- `stages/design/architecture-hld/qa-strategy.md` (QA-DEC-001 to QA-DEC-015)
- `change-slices/CS-001-automated-quality-gate/low-level-design.md`
- `docs/levisa-adlc-run-backbone.md` sections 7, 8, 13, 14

## Selected Stack / Tool Family

- Frontend tests: Vitest 5.1.2 + jsdom 31.3.0 + @testing-library/react 16.3.3 + @testing-library/jest-dom 8.0.0 against React 19 + Vite 8 JS/JSX source.
- Backend tests: Deno 2.9.7 `deno test` + `jsr:@std/assert@1` against `supabase/functions/_shared/*.ts` (Deno TypeScript).
- Browser smoke and accessibility: playwright-core 1.62.1 with locally installed Chromium revision 1234 + axe-core 4.14.1.

## Instructions

1. Work only inside `adlc/qa-harness/`. Do not create, edit, format or delete any file outside `adlc/`. Do not run `npm install` at the repo root.
2. Keep the harness a standalone npm project: own `package.json` (devDependencies only), `.npmrc` with `legacy-peer-deps=true`, `.gitignore` for `node_modules/`, `tests/e2e/artifacts/`, `.e2e-dist/`.
3. Import portal frontend code only through the `@portal` alias (Vitest) and backend code only by relative path from `tests/deno/` (Deno). Never copy portal code into the harness.
4. Mock the Supabase client in every Vitest test that touches it (`vi.mock('@portal/lib/supabase')`). Deno tests must use pure helpers only; no network beyond public package registries.
5. The e2e smoke must never enter a password, submit the login form, call an edge function or send email. Abort Supabase auth, function and non-GET requests. Follow-up HARNESS-OBS-01: abort every Supabase request (GET included) or run against a DEV `.env`.
6. When a test exposes a product defect, keep it as an expected failure tagged with the DEF ID (`it.fails`, Deno `ignore` with comment); never change the assertion to match the bug.
7. Provide scripts: `test`, `test:watch`, `test:deno`, `test:e2e`, `test:e2e:dist`, `quality` (test, test:deno, test:e2e in sequence), `portal:build`, `portal:lint`.
8. Never put secrets, keys or tokens in tests, fixtures, screenshots or reports.

## Done When

- `git status --short` at the repo root shows only `?? adlc/` and `git diff --stat` is empty.
- `npm test`, `npm run test:deno` and `npm run test:e2e` run; results are recorded in `implementation-evidence.md` with expected failures tied to DEF IDs.
- Validator passes: `node adlc/scripts/validate-activity-contract.mjs --activity 03.07 --change-slice CS-001-automated-quality-gate` (run from the repo root).
