# Test Automation Record

## Slice Identity

- Test Slice Key: TS-08-build-static-gate
- Test Slice Name: Build, lint baseline, deno check, dependency audit, fixture hygiene and portal-unchanged guard
- Status: automation ready (assets implemented in the CR-001 harness; this record inventories them)
- Automation Owner: `qa-automation-engineer` (accountable: `qa-architect`)
- Source Test Slice Plan: `stages/test/test-slices/TS-08-build-static-gate/test-slice-plan.md`
- Path convention: `stages/test/test-slices/{testSliceKey}/test-automation-record.md` with {testSliceKey} = TS-08-build-static-gate

Run: 05.04 Implement Test Slice Automation, run `2026-12-14T15-15-00+05-30`. The assets were authored under change slice CS-001-automated-quality-gate (harness `adlc/qa-harness/`, read-only against the portal). This record documents assets, commands and evidence paths; execution pass/fail is recorded only by 05.05 Execute Test Slice.

## Automation Assets

| Asset ID | Path / Command | Capability | Selected Stack / Tool Family | Test Cases | Source Trace | Status | Evidence / Smoke Result | Notes |
|---|---|---|---|---|---|---|---|---|
| TS-08-A-01 | portal `vite build --outDir` temp (inside `smoke.mjs`) | build/static gate; security-validation; test-data-management | Vite 8, ESLint, deno check, npm audit, grep, git | TC-062 | COV-024 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-08-A-02 | `npm run lint` (portal ESLint config, read-only) | build/static gate; security-validation; test-data-management | Vite 8, ESLint, deno check, npm audit, grep, git | TC-063 | COV-024 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-08-A-03 | `deno check` with the harness import map | build/static gate; security-validation; test-data-management | Vite 8, ESLint, deno check, npm audit, grep, git | TC-064 | COV-024 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-08-A-04 | `npm audit --omit=dev` | build/static gate; security-validation; test-data-management | Vite 8, ESLint, deno check, npm audit, grep, git | TC-065 | COV-024 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-08-A-05 | grep hygiene command | build/static gate; security-validation; test-data-management | Vite 8, ESLint, deno check, npm audit, grep, git | TC-066 | COV-024 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |
| TS-08-A-06 | `git status --short` | build/static gate; security-validation; test-data-management | Vite 8, ESLint, deno check, npm audit, grep, git | TC-067 | COV-024 | implemented | file present and listed by the runner (collection smoke only) | read-only imports of portal code |

## Capability Boundary

| Capability | Selected Tool | Selected Stack / Tool Family | Implemented Here | Execution Activity | Notes |
|---|---|---|---|---|---|
| browser-e2e-validation | playwright-core + Chromium | browser | no | 05.05 Execute Test Slice | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | screenshots + human review | browser | no | 05.05 Execute Test Slice | owned by TS-07-visual-parity |
| unit-validation | Vitest + jsdom; deno test | React; Deno TypeScript | no | 05.05 Execute Test Slice | Keep separate from component validation. Owned by TS-01 / TS-03. |
| component-validation | Vitest + @testing-library/react | React | no | 05.05 Execute Test Slice | Keep separate from unit validation. Owned by TS-02. |
| api-contract-validation | deno test | Deno TypeScript | no | 05.05 Execute Test Slice | owned by TS-04 |
| accessibility-validation | axe-core | browser | no | 05.05 Execute Test Slice | owned by TS-06 |
| security-validation | deno test, npm audit, reconciled probes | mixed | yes | 05.05 Execute Test Slice | reported separately from the other capabilities of this slice |
| data-quality-validation | deno test | Deno TypeScript | no | 05.05 Execute Test Slice | owned by TS-03 |
| test-data-management | grep + synthetic fixtures | mixed | yes | 05.05 Execute Test Slice | fixture hygiene |
| performance-validation | none | not-applicable | no | none | waived (QA-DEC-013) |

## Automation Disposition By Capability

| Capability | Selected Stack / Tool Family | Test Case IDs | Automation Disposition | Asset / Command | Evidence Output | Blocker / Waiver / Notes |
|---|---|---|---|---|---|---|
| unit-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-01-frontend-unit / TS-03-backend-unit |
| component-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-02-frontend-component |
| api-contract-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-04-api-contract |
| browser-e2e-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-05-browser-e2e-smoke |
| visual-parity-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-07-visual-parity |
| accessibility-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-06-accessibility |
| security-validation | Vite 8, ESLint, deno check, npm audit, grep, git | TC-065 | automated | protocol: (1) portal build inside `npm run test:e2e`; (2) `npm run lint` at repo root; (3) `deno check --config adlc/qa-harness/tests/deno/deno.json --no-lock supabase/functions/_shared/*.ts`; (4) `npm audit --omit=dev`; (5) grep of `adlc/qa-harness/tests` for JWT-shaped strings and project refs; (6) `git status --short` + `git rev-parse --short HEAD` | summary lines in the execution record | none |
| test-data-management | Vite 8, ESLint, deno check, npm audit, grep, git | TC-066 | automated | protocol: (1) portal build inside `npm run test:e2e`; (2) `npm run lint` at repo root; (3) `deno check --config adlc/qa-harness/tests/deno/deno.json --no-lock supabase/functions/_shared/*.ts`; (4) `npm audit --omit=dev`; (5) grep of `adlc/qa-harness/tests` for JWT-shaped strings and project refs; (6) `git status --short` + `git rev-parse --short HEAD` | summary lines in the execution record | none |
| data-quality-validation | not-applicable in this slice | none | not-applicable | none | none | owned by TS-03-backend-unit |
| performance-validation | not-applicable in this slice | none | not-applicable | none | none | owned by none (waived, QA-DEC-013) |
| build/static gate | Vite / ESLint / Deno / git | TC-062, TC-063, TC-064, TC-067 | automated | protocol steps 1, 2, 3, 6 | command logs | lint baseline 84 errors is accepted baseline debt |

Per test case:

| Test Case ID | Automation Disposition | Asset |
|---|---|---|
| TC-062 | automated | portal `vite build --outDir` temp (inside `smoke.mjs`) |
| TC-063 | automated | `npm run lint` (portal ESLint config, read-only) |
| TC-064 | automated | `deno check` with the harness import map |
| TC-065 | automated | `npm audit --omit=dev` |
| TC-066 | automated | grep hygiene command |
| TC-067 | automated | `git status --short` |

## UI Contract Automation Mapping

Use this section when browser-e2e-validation or visual-parity-validation is in scope. Automation should verify screen mock and UI contract continuity, not only content presence.

| Mock ID | UI Contract Path | Route / State | Checks Implemented | Evidence Output | Status | Notes |
|---|---|---|---|---|---|---|
| not-applicable | not-applicable | not-applicable | not-applicable | not-applicable | not-applicable | no UI surface in this slice |

## Commands

| Command | Purpose | Scope Guard | Status | Notes |
|---|---|---|---|---|
| protocol: (1) portal build inside `npm run test:e2e`; (2) `npm run lint` at repo root; (3) `deno check --config adlc/qa-harness/tests/deno/deno.json --no-lock supabase/functions/_shared/*.ts`; (4) `npm audit --omit=dev`; (5) grep of `adlc/qa-harness/tests` for JWT-shaped strings and project refs; (6) `git status --short` + `git rev-parse --short HEAD` | run TS-08-build-static-gate | read-only against the portal; no password typed | blocked | HARNESS-OBS-01: do not rerun `npm run test:e2e` until the smoke blocks every Supabase request or builds with a DEV env; current evidence = recorded result |
| `npm run quality` | full harness gate (test + test:deno + test:e2e) | same | blocked | includes `test:e2e` (HARNESS-OBS-01); run `npm test` and `npm run test:deno` separately meanwhile |

## Evidence Capture

| Evidence Kind | Path / Convention | Produced By | Status |
|---|---|---|---|
| Command summary lines + timestamps | `stages/test/test-slices/TS-08-build-static-gate/test-execution-record.md` (Evidence Inventory) | 05.05 | configured |
| Raw logs | session scratch area, summarised verbatim in the execution record | runner stdout | configured |
| Binary artifacts | not-applicable | none | not-applicable |

## Handoff To Execution

- Ready for `05.05 Execute Test Slice`: yes
- Known blockers: RISK-ENV-01 (local `.env` targets PROD: never run authenticated cases from this workstation); HARNESS-OBS-01 (e2e build uses the PROD `.env` and only auth, function and non-GET Supabase requests are aborted: no rerun until fixed)
- Waivers / accepted risks: DEF-008 accepted-risk (client waiver 2026-12-14); defect probes stay as expected-fail / ignored tests; performance-validation waived (QA-DEC-013)
- Do not claim execution pass/fail from this record.
