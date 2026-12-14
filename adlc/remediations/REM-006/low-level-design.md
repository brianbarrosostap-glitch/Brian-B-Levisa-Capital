# Remediation Record — REM-006 Low-Level Design

## Source Context

- Remediation ID: REM-006
- Defect IDs: DEF-006 (critical) — Views bypass RLS and are readable with the anon key
- Affected Implementation Slice: S00 (consumers S04, S06, S10) (`slices/S00-platform-foundation/`)
- Failed Test Slices: TS-04 (security-validation; 02.02 review RISK-02 + PROD anon probe)
- Defect Triage And Remediation Plan: `stages/test/defect-triage/remediation-plan.md`
- Remediation Index: `stages/develop/remediation-records/remediation-index.md`
- Defect Register: `stages/test/defect-register.md`
- Last updated: 2026-12-14T15:20:00+05:30
- Maintained by: `full-stack-feature-implementer`

Status: `waived` — client accepted known risk (user, 2026-12-14: "ignore these known risks, we can avoid it"); portal is live and no code/DB change is approved; resolution trigger: client reopens the risk. This design is kept so the fix can be executed unchanged if the client reopens the risk. Nothing below has been applied to the portal.

## Low-Level Remediation Design

| Area | Decision |
|---|---|
| Root cause | See "Root Cause Detail" |
| Fix boundary | Only `supabase/migrations/20261124000004_documents_storage.sql:96-102` (v_invoices rebuild + `grant all ... to anon`); `20260616000001_initial_schema.sql:583-660` (v_invoices, v_kpi, v_audit_logs, v_checks); `20260618000004_cheque_invoice_ref.sql:41` (v_cheques); new migration file `supabase/migrations/20261215000001_views_security_invoker.sql` (name indicative); no other behaviour changes |
| Files / components likely affected | `supabase/migrations/20261124000004_documents_storage.sql:96-102` (v_invoices rebuild + `grant all ... to anon`); `20260616000001_initial_schema.sql:583-660` (v_invoices, v_kpi, v_audit_logs, v_checks); `20260618000004_cheque_invoice_ref.sql:41` (v_cheques); new migration file `supabase/migrations/20261215000001_views_security_invoker.sql` (name indicative) |
| Data or migration impact | Schema privileges only; no row is changed. The migration is idempotent and reversible. Applied by hand (charter: migrations are applied manually, DEV first, PROD at go-live). If the SQL editor reports 42P01 on PROD, check the selected project first (charter operational note). |
| Security impact | Removes a critical confidentiality exposure (NFR-001, NFR-008): anon reads of invoices, cheques and the audit trail. Also removes any anon write-through path on `v_invoices`. |
| QA capability obligations | security-validation, api-contract-validation |
| Selected stack / tool family | Datastore Supabase Postgres (datastore-postgres) migration SQL applied by hand (SQL editor or psql); manual anon-key probe (pgTAP selection-pending) |

## Root Cause Detail

Postgres views run with the privileges of the view OWNER (postgres) unless created `with (security_invoker = true)`. `v_invoices`, `v_cheques`, `v_audit_logs` and `v_kpi` were created without it, so the RLS policies on `invoices`, `cheques`, `cheque_invoices`, `audit_logs` and `profiles` are not applied to the caller. In addition `v_invoices` is explicitly granted `all` to `anon`, and the Supabase default privileges grant the other views to `anon` and `authenticated`. Result, confirmed on PROD 2026-12-14 with only the public anon key (read-only zero-row count requests): v_invoices 361 rows, v_cheques 211, v_audit_logs 5631 visible while the table `invoices` returns 0. Only `v_audit_todos` is already `security_invoker`. Write-through via the view was not tested.

## Exact Fix Design

- New migration (DEV `zwvjkhtehkpdjjrfyhhv` first; PROD `fhmdtbvpjqftwsbdihcu` only after DEV UAT). Exact SQL text:

```sql
-- 20261215000001_views_security_invoker.sql
-- Make every reporting view respect the caller RLS and remove anon access.
alter view public.v_invoices   set (security_invoker = true);
alter view public.v_cheques    set (security_invoker = true);
alter view public.v_audit_logs set (security_invoker = true);
alter view public.v_kpi        set (security_invoker = true);

revoke all on public.v_invoices   from anon;
revoke all on public.v_cheques    from anon;
revoke all on public.v_audit_logs from anon;
revoke all on public.v_kpi        from anon;

-- signed-in users keep read access only; RLS on the base tables now decides the rows
revoke insert, update, delete, truncate, references, trigger
  on public.v_invoices, public.v_cheques, public.v_audit_logs, public.v_kpi from authenticated;
grant select on public.v_invoices, public.v_cheques, public.v_audit_logs, public.v_kpi to authenticated;
```

- Verification SQL (run after the migration in the same project):

```sql
select c.relname, c.reloptions
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
 where n.nspname = 'public' and c.relkind = 'v';

select table_name, grantee, privilege_type
  from information_schema.role_table_grants
 where table_schema = 'public' and table_name like 'v\_%' and grantee in ('anon', 'authenticated')
 order by 1, 2, 3;
```

- Expected: every `v_*` view shows `security_invoker=true` in reloptions; no `anon` rows; `authenticated` has SELECT only.
- Rollback SQL (only if an admin screen breaks): `alter view public.v_cheques reset (security_invoker);` (per view) and `grant select on public.v_cheques to authenticated;` — never re-grant to `anon`.
- Process rule for later migrations: the repo pattern `drop view ... cascade; create view ...` (charter migration gotcha 42P16) must recreate these views `with (security_invoker = true)` and must not add `grant all ... to anon` (security-strategy downstream guidance).
- No frontend change: `Checks.jsx` reads `v_cheques` and `AuditLogs.jsx` reads `v_audit_logs` as an admin; admin RLS (`current_user_role() = 'admin'`) still returns all rows.

## Validation Design

TS-04 manual probe with the public anon key only (read-only zero-row count requests on `v_invoices`, `v_cheques`, `v_audit_logs`, `v_kpi`) must return 0 rows or permission denied, on DEV and then on PROD. TS-05 manual UAT on DEV: admin opens Cheques and Audit Logs (rows still load), customer sees only own-client data. pgTAP RLS tests stay selection-pending.

## Deployment Order

DB migration by hand: DEV first, UAT, then PROD in a quiet window; no function redeploy needed. Portal is live: nothing is deployed until the client reopens the risk and approves the change.

## Rollback

Per-view `reset (security_invoker)` and `grant select ... to authenticated` (see change list).

## Trace

- Requirements: NFR-001, NFR-008; REQ-013, REQ-021, REQ-030
- Flows: FLOW-006, FLOW-008
- Screen mocks: SM-003, SM-005
- Feature: F04, F06, F10 (foundation S00)
- Retest test slices: TS-04, TS-05
