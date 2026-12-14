# Remediation Prompt — REM-004

## Prompt Contract

| Item | Instruction |
|---|---|
| Scope | Fix only DEF-004 as designed in `remediations/REM-004/low-level-design.md`; files: `src/pages/Login.jsx` (outer wrapper line 38, heading line 72, labels lines 94-98 and 118-122, inputs lines 100 and 125, show-password button lines 140-149, helper text line 171) |
| Preserve | Preserve unrelated implemented behavior (charter conventions: inline styles with `src/tokens.js`, no TypeScript in `src/`, status enum unchanged, edge-function `deno.json` per function, DEV before PROD) |
| Defect status | Mark fixed-pending-retest only when Develop evidence supports the fix. |
| Closure owner | Test owns defect closure through 05.05 retest. |

## Execution Gate

Do not run this prompt while the record status is `waived`. Current state: client accepted known risk (user, 2026-12-14: "ignore these known risks, we can avoid it"); portal is live and no code/DB change is approved; resolution trigger: client reopens the risk. Run it only after the client reopens DEF-004 and approves a change on the live portal; then set the index row to `ready`.

## Prompt

You are `full-stack-feature-implementer` on the Levisa Capital portal (React 19 + Vite, Supabase Edge Functions on Deno, Supabase Postgres). Selected stack / tool family: Frontend React 19 + Vite 8 (frontend-react); axe-core 4.14.1 injected via playwright-core 1.62.1 on local Chromium (revision 1234); screenshot review.

1. Read `remediations/REM-004/low-level-design.md` and the code at `src/pages/Login.jsx` (outer wrapper line 38, heading line 72, labels lines 94-98 and 118-122, inputs lines 100 and 125, show-password button lines 140-149, helper text line 171).
2. Apply exactly the change in "Exact Fix Design". Do not widen scope.
3. Run the validation in "Validation Design" and record command output in `remediations/REM-004/remediation-evidence.md`.
4. Deploy in the order given (DEV `zwvjkhtehkpdjjrfyhhv` first; PROD `fhmdtbvpjqftwsbdihcu` only after DEV check).
5. Set the remediation status to `fixed-pending-retest` and hand off to `05.05 Execute Test Slice` for TS-06, TS-05, TS-07. Do not close the defect.
