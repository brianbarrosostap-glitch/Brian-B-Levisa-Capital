# Remediation Evidence — REM-006

## Source Context

- Remediation ID: REM-006
- Record path pattern: `remediations/{remediationId}/` with {remediationId} = REM-006
- Defect IDs: DEF-006 (severity critical; register status `accepted-risk`)
- Affected Implementation Slice: S00 (consumers S04, S06, S10) (`slices/S00-platform-foundation/`)
- Failed Test Slices: TS-04 (security-validation; 02.02 review RISK-02 + PROD anon probe)
- Defect Triage And Remediation Plan: `stages/test/defect-triage/remediation-plan.md` (decision `accepted-risk`)
- Remediation Index: `stages/develop/remediation-records/remediation-index.md` (status `waived`)
- Defect Register: `stages/test/defect-register.md`
- Last updated: 2026-12-14T15:20:00+05:30
- Maintained by: `full-stack-feature-implementer`

## Remediation Status

- Status: `waived`
- Reason: client accepted known risk (user, 2026-12-14: "ignore these known risks, we can avoid it"); portal is live and no code/DB change is approved; resolution trigger: client reopens the risk. Before the client decision this item was `blocked` (portal is live — awaiting client approval for code/DB change); the client decision supersedes that.
- Waiver owner: client (Brian / Levisa Capital); recorded by `full-stack-feature-implementer`
- Resolution trigger: client reopens the risk; then status moves to `ready` and this prompt is executed.
- No code, config or database change was made. Portal files remain byte-identical to HEAD `8f2818b`.

## Remediation Evidence

| Evidence Area | Selected Stack / Tool Family | Result | Evidence Path | Notes |
|---|---|---|---|---|
| Code changes | Datastore Supabase Postgres (datastore-postgres) migration SQL applied by hand (SQL editor or psql); manual anon-key probe (pgTAP selection-pending) | none (waived) | `remediations/REM-006/low-level-design.md` | Fix designed only: `supabase/migrations/20261124000004_documents_storage.sql:96-102` (v_invoices rebuild + `grant all ... to anon`); `20260616000001_initial_schema.sql:583-660` (v_invoices, v_kpi, v_audit_logs, v_checks); `20260618000004_cheque_invoice_ref.sql:41` (v_cheques); new migration file `supabase/migrations/20261215000001_views_security_invoker.sql` (name indicative) |
| Unit validation | Datastore Supabase Postgres (datastore-postgres) migration SQL applied by hand (SQL editor or psql); manual anon-key probe (pgTAP selection-pending) | not run (waived) | `adlc/qa-harness/` | Defect evidence remains the CR-001 harness result (backbone section 13) |
| Component validation | Datastore Supabase Postgres (datastore-postgres) migration SQL applied by hand (SQL editor or psql); manual anon-key probe (pgTAP selection-pending) | not-applicable / not run | n/a | No change made |
| API / browser / data / security validation | Datastore Supabase Postgres (datastore-postgres) migration SQL applied by hand (SQL editor or psql); manual anon-key probe (pgTAP selection-pending) | not run (waived) | `stages/test/defect-register.md` | TS-04 manual probe with the public anon key only (read-only zero-row count requests on `v_invoices`, `v_cheques`, `v_audit_logs`, `v_kpi`) must return 0 rows or permission denied, on DEV and then on PROD |
| Defect disposition | Datastore Supabase Postgres (datastore-postgres) migration SQL applied by hand (SQL editor or psql); manual anon-key probe (pgTAP selection-pending) | waived | `stages/test/defect-register.md` | Defect stays `accepted-risk` (open but accepted); Test owns closure |

## Changed Files

None. Planned files if reopened: `supabase/migrations/20261124000004_documents_storage.sql:96-102` (v_invoices rebuild + `grant all ... to anon`); `20260616000001_initial_schema.sql:583-660` (v_invoices, v_kpi, v_audit_logs, v_checks); `20260618000004_cheque_invoice_ref.sql:41` (v_cheques); new migration file `supabase/migrations/20261215000001_views_security_invoker.sql` (name indicative).

## Retest Handoff

Retest is waived and not scheduled. If the client reopens DEF-006 and the fix reaches `fixed-pending-retest`, retest runs through `05.05 Execute Test Slice` with retestTestSlices: TS-04, TS-05.

| Retest Test Slice | Scope | Evidence Expected | Owner |
|---|---|---|---|
| TS-04, TS-05 | DEF-006: Views bypass RLS and are readable with the anon key | TS-04 manual probe with the public anon key only (read-only zero-row count requests on `v_invoices`, `v_cheques`, `v_audit_logs`, `v_kpi`) must return 0 rows or permission denied, on DEV and then on PROD | qa-engineer |
