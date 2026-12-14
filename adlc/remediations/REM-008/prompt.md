# Remediation Prompt — REM-008

## Prompt Contract

| Item | Instruction |
|---|---|
| Scope | Fix only DEF-008 as designed in `remediations/REM-008/low-level-design.md`; files: `package.json` line 17 (`react-router-dom ^7.17.0`), `package-lock.json` |
| Preserve | Preserve unrelated implemented behavior (charter conventions: inline styles with `src/tokens.js`, no TypeScript in `src/`, status enum unchanged, edge-function `deno.json` per function, DEV before PROD) |
| Defect status | Mark fixed-pending-retest only when Develop evidence supports the fix. |
| Closure owner | Test owns defect closure through 05.05 retest. |

## Execution Gate

Do not run this prompt while the record status is `waived`. Current state: client accepted known risk (user, 2026-12-14: "ignore these known risks, we can avoid it"); portal is live and no code/DB change is approved; resolution trigger: client reopens the risk. Run it only after the client reopens DEF-008 and approves a change on the live portal; then set the index row to `ready`.

## Prompt

You are `full-stack-feature-implementer` on the Levisa Capital portal (React 19 + Vite, Supabase Edge Functions on Deno, Supabase Postgres). Selected stack / tool family: Frontend dependency set (npm; frontend-react); `npm audit --omit=dev`, `npm run build` (Vite 8), `npm run lint` (ESLint).

1. Read `remediations/REM-008/low-level-design.md` and the code at `package.json` line 17 (`react-router-dom ^7.17.0`), `package-lock.json`.
2. Apply exactly the change in "Exact Fix Design". Do not widen scope.
3. Run the validation in "Validation Design" and record command output in `remediations/REM-008/remediation-evidence.md`.
4. Deploy in the order given (DEV `zwvjkhtehkpdjjrfyhhv` first; PROD `fhmdtbvpjqftwsbdihcu` only after DEV check).
5. Set the remediation status to `fixed-pending-retest` and hand off to `05.05 Execute Test Slice` for TS-04, TS-08. Do not close the defect.
