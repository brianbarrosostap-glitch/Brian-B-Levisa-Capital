# Remediation Prompt — REM-003

## Prompt Contract

| Item | Instruction |
|---|---|
| Scope | Fix only DEF-003 as designed in `remediations/REM-003/low-level-design.md`; files: `supabase/functions/_shared/mailParse.ts` lines 20-28 (`newReplyText`); consumer `supabase/functions/poll-mailbox/index.ts:65-69` |
| Preserve | Preserve unrelated implemented behavior (charter conventions: inline styles with `src/tokens.js`, no TypeScript in `src/`, status enum unchanged, edge-function `deno.json` per function, DEV before PROD) |
| Defect status | Mark fixed-pending-retest only when Develop evidence supports the fix. |
| Closure owner | Test owns defect closure through 05.05 retest. |

## Execution Gate

Do not run this prompt while the record status is `waived`. Current state: client accepted known risk (user, 2026-12-14: "ignore these known risks, we can avoid it"); portal is live and no code/DB change is approved; resolution trigger: client reopens the risk. Run it only after the client reopens DEF-003 and approves a change on the live portal; then set the index row to `ready`.

## Prompt

You are `full-stack-feature-implementer` on the Levisa Capital portal (React 19 + Vite, Supabase Edge Functions on Deno, Supabase Postgres). Selected stack / tool family: Backend Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant); `deno test` (Deno 2.9.7, `jsr:@std/assert@1`) in `adlc/qa-harness/tests/deno/`.

1. Read `remediations/REM-003/low-level-design.md` and the code at `supabase/functions/_shared/mailParse.ts` lines 20-28 (`newReplyText`); consumer `supabase/functions/poll-mailbox/index.ts:65-69`.
2. Apply exactly the change in "Exact Fix Design". Do not widen scope.
3. Run the validation in "Validation Design" and record command output in `remediations/REM-003/remediation-evidence.md`.
4. Deploy in the order given (DEV `zwvjkhtehkpdjjrfyhhv` first; PROD `fhmdtbvpjqftwsbdihcu` only after DEV check).
5. Set the remediation status to `fixed-pending-retest` and hand off to `05.05 Execute Test Slice` for TS-03. Do not close the defect.
