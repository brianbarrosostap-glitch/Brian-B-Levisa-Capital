# Data Script Manifest

Data setup script catalog for the Levisa Capital portal (Supabase PostgreSQL, brownfield as-built). Owner: `data-architect` with `postgres-data-architect` guidance.

## Source Context

- Governing persistence contract: `stages/design/architecture-hld/mongodb-data-architecture.md` (backward-compatible path; in this run it documents the PostgreSQL data architecture and records MongoDB as not-applicable).
- Solution Design: `stages/design/solution/solution.md` section 8 (Data & Persistence Architecture) and section 14 (Bootstrap Implications); Decision Log SOL-DEC-007 (migrations applied by hand, DEV first, PROD at go-live); open items SOL-OPEN-003 and SOL-OPEN-008.
- Feature blueprint: `stages/design/solution/feature-end-to-end-architecture.md` section 7 (Persistence-To-Feature Map).
- Flows: `stages/design/flow/flow.md` (QA And Evidence Touchpoints, GAP-FLOW-03, GAP-FLOW-05).
- Requirements: REQ-001..REQ-033, NFR-001, NFR-004, NFR-007, NFR-008 (`stages/plan/requirements/requirements.md`).
- Raw intake: `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` (Migration gotchas, Known data fixes, Environments), `stages/00-project-intake/sources/uploads/documents/levisa-SUPABASE_SETUP-2026-12-14.md`, `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md`.
- Repo persistence sources (outside the data-scripts root, authoritative for schema): `supabase/migrations/*.sql` (26 dated migrations + `BACKFILL_PROFILES.sql`, `FIX_PROFILES.sql`, `RESTORE_TEST_CHEQUE_TODOS.sql`), `scripts/clone-prod-to-dev.ps1`.
- Last updated: 2026-12-14T15:00:00+05:30

## Data Readiness Disposition

- The schema, seed and migration scripts that deliver the database already exist in the repository and are applied on both DEV and PROD (PROD except the go-live batch). This activity does not duplicate them under `stages/design/solution/data-scripts/`; they are catalogued below as `not-applicable` (authoritative repo artifacts) or `deferred` (outstanding apply or reconciliation work with owner and trigger).
- Two new artifacts are generated here as executable-ready helpers: DS-001, a read-only schema readiness check that verifies a project has every table, view, function, enum value, bucket, Vault secret name and cron job the portal depends on; and DS-002, a declarative DEV test-data reference for the UAT-critical flows.
- Data-dependent slices S01..S13 are data-ready on DEV and PROD for the as-built baseline. Two items stay open: DS-004 (`ryder_submissions` is missing from repo migrations) and DS-008 (PROD go-live migration batch). Neither blocks CR-001 (`CS-001-automated-quality-gate`), which adds no schema.
- No DS script writes to any database; destructive or data-changing work stays in reviewed repo migrations applied by hand.

## Script Catalog

| Script ID | Script Path | Purpose | Execution Status | Downstream Slice Impact |
|---|---|---|---|---|
| DS-001 | `stages/design/solution/data-scripts/DS-001-schema-readiness-check.mjs` | Read-only readiness check: prints one SQL query (or runs it via psql with `DATABASE_URL` from the environment) reporting presence of 18 tables, 1 prod-only table, 4 views, 1 sequence, 17 SQL functions, all enum values (incl. Advance Agreed, check_unmatched), buckets `invoices`/`cheques`, Vault secret names, 4 cron jobs | executable-ready | S00 bootstrap check; precondition evidence for S02..S10 UAT on DEV and for the PROD go-live checklist |
| DS-002 | `stages/design/solution/data-scripts/DS-002-dev-test-data-reference.json` | Declarative DEV test-data reference: personas, DEV-only settings and secrets (names only), per-flow fixtures and time-shift instructions for FLOW-002..FLOW-010 | executable-ready | Test-data management for TS-05/TS-07 and manual UAT of S02..S09; consumed by QA test plans |
| DS-003 | `supabase/migrations/20260616000001_initial_schema.sql` through `20261125000001_connections.sql` | Authoritative schema, RLS, triggers, views, RPCs, pg_cron, Storage buckets | not-applicable | Repo-owned and already applied; schema changes for any slice go through a new dated migration, not this folder |
| DS-004 | `supabase/migrations/` (future migration capturing `public.ryder_submissions`) | Reconcile migration drift: table exists in the PROD schema dump (`.dbclone/`) but no repo migration creates it | deferred | Owner data-architect; blocker: needs the PROD DDL extracted from the git-ignored clone dump and reviewed; affects S04 delete-cascade documentation and S08; resolution trigger: next schema reconciliation CR |
| DS-005 | `supabase/migrations/BACKFILL_PROFILES.sql` | Data fix: create missing `profiles` rows for pre-trigger auth users; plus the `clients.owner_id` link fix (charter Known data fixes) | not-applicable | Existing operational fix, run only when FLOW-001A/B symptoms appear; S01 |
| DS-006 | `supabase/migrations/20260616000002_seed_data.sql` | Demo seed for a fresh project | not-applicable | DEV is cloned from PROD instead (DS-007); a fresh-project seed is out of scope for this brownfield run |
| DS-007 | `scripts/clone-prod-to-dev.ps1` | Fill DEV from PROD read-only (skips PROD n8n database webhooks) | not-applicable | Repo-owned ops script; provides the S02..S13 test baseline on DEV |
| DS-008 | `supabase/migrations/20261124000001..07`, `20261125000001`, `20260617000005` (PROD go-live batch) | Apply the portal-automation migrations and the cheque-only `needs_attention` change to PROD (enum step alone first) | deferred | Owner release-readiness-agent; blocker: PROD cutover window per `docs/GO_LIVE.md`; impacts S06 cheque-anchored alerts and S08/S09 on PROD; run DS-001 against PROD afterwards |

## Execution Readiness

- DS-001 run modes: `node adlc/stages/design/solution/data-scripts/DS-001-schema-readiness-check.mjs` prints the SQL for the Supabase SQL editor; `--json` prints the expectation list; `--run` pipes the SQL to `psql` using `DATABASE_URL` from the environment (never printed, never stored) and exits 1 when a required object is missing.
- DS-001 was dry-run in this activity (print mode: 80 lines of SQL; `--run` without `DATABASE_URL` exits 2 with guidance). It was not executed against DEV or PROD in this run; execution evidence is pending and owned by the QA test-data owner on DEV and by release-readiness-agent on PROD.
- DS-001 prerequisites: pg_cron and Vault extensions present (both used by the cron migrations); the role running it can read `vault.secrets` names and `cron.job` (the SQL editor default role can).
- DS-002 is a data file; its validity was checked by parsing it as JSON in this run. Fixtures are created by hand on DEV (or via the existing Upload and admin flows), never on PROD.
- Charter migration gotchas apply to every future migration: `alter type ... add value` in its own statement; views selecting `i.*` must be dropped and recreated; a 42P01 error usually means the wrong project is selected in the SQL editor.
- Secrets: no script contains or prints keys, passwords, or connection strings.

## Downstream Consumption

- Develop planning: S00..S13 are data-ready for the as-built baseline; CS-001 has no data dependency. Track DS-004 and DS-008 as backlog / release items, not slice blockers.
- Slice implementation: any slice that needs a schema change adds a new dated file under `supabase/migrations/` (DEV first) and extends the `EXPECTED` lists in DS-001 in the same change.
- Test: run DS-001 against DEV before UAT and attach the output to test evidence; build fixtures from DS-002; never run fixture setup on PROD.
- Release: after applying DS-008 on PROD, run DS-001 with `--run` (or paste the SQL) and keep the output as go-live evidence.
