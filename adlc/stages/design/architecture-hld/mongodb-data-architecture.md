# Data Architecture

Use this file as the canonical project-level data architecture artifact.

This template is datastore-neutral. The filename remains `mongodb-data-architecture-template.md` for backward compatibility until the methodology path is renamed in a later migration. Do not treat the filename as approval for MongoDB.

Project note: in this run the file documents the **PostgreSQL** (Supabase Postgres 15) data architecture of the Levisa Capital portal. MongoDB (`datastore-mongodb`) is **not-applicable**: no source, requirement or code uses a document store.

## Source Context

- Source artifacts: `docs/levisa-adlc-run-backbone.md` (REQ-001 to REQ-033, NFR-001, NFR-004, NFR-007, NFR-008); `supabase/migrations/*.sql` (26 dated migrations plus `BACKFILL_PROFILES.sql`, `FIX_PROFILES.sql`, `RESTORE_TEST_CHEQUE_TODOS.sql`); `scripts/clone-prod-to-dev.ps1`.
- Intake source paths: `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` (Database Schema, Migration gotchas, Known data fixes); `levisa-SUPABASE_SETUP-2026-12-14.md`; `levisa-GO_LIVE-2026-12-14.md`.
- Governing architecture: `stages/design/architecture-hld/high-level-design.md` (ARCH-DEC-003, ARCH-DEC-009, ARCH-DEC-010, ARCH-DEC-014).
- Stack decision source: `shared/adlc-tech-stack-decision-contract.md`; HLD Stack Decision Matrix row "Datastore / persistence".
- Governing guidelines: `engineering-guidelines/core-engineering-guidelines.md`.
- Last updated: 2026-12-14T14:39:46+05:30
- Maintained by: `agents/data-architect.md` (with `postgres-data-architect` specialist contribution)
- Selected datastore status: `selected` (datastore-postgres)

## Purpose

Document the approved data architecture for the current project, including logical data scope, datastore selection status, physical persistence model, indexing or access strategy, validation, consistency, retention, ingestion, reconciliation, migration, seed/setup needs, and operational database behavior.

## Datastore Decision Summary

Use canonical datastore IDs from `shared/adlc-tech-stack-decision-contract.md`.

| Decision Area | Recommended / Selected Option | Options Considered | Tool / Technology Names | Selection Status | Source / Rationale | Downstream Impact |
|---|---|---|---|---|---|---|
| Datastore / persistence | datastore-postgres (Supabase Postgres 15, Storage, Vault) | `datastore-mongodb`; `datastore-postgres`; `datastore-mssql`; `datastore-selection-pending` | PostgreSQL 15, PostgREST, RLS, pg_cron, pg_net, Supabase Storage, Supabase Vault | `selected` | As-built; relational lifecycle with FKs, generated columns, triggers and RLS. datastore-mongodb not-applicable; datastore-mssql not-applicable | All slices; migrations; RLS tests; data-quality checks |
| Migration / setup approach | Hand-applied timestamped SQL files, DEV first then PROD; DEV refreshed from PROD by `scripts/clone-prod-to-dev.ps1` | Supabase CLI `db push`; hand-applied SQL | psql, Supabase SQL editor, pg_dump/pg_restore | `selected` | Charter: migrations applied by hand; MCP cannot reach the Levisa DB | 03.03 migration slices must ship idempotent SQL plus go-live notes |
| Data-quality evidence approach | Unit tests on extraction validators and matchers plus manual reconciliation via audit to-dos | SQL test framework (pgTAP); unit tests on validators; manual | `deno test` in `adlc/qa-harness/tests/deno/` importing `_shared/extract.ts`, `_shared/documents.ts` read-only; Audit To-Dos screen | `selected` | Backbone section 8 data-quality-validation; pgTAP deferred (no DB test harness this cycle) | 05 Test TS-03, TS-04; 09 Govern data evidence |

## Suggested Coverage

1. data context and source set
2. data scope
3. datastore selection and rationale
4. logical domain/data model
5. physical persistence model for the selected datastore
6. relationships, references, joins, embedding, or normalization approach as applicable
7. query and access patterns
8. indexing, constraints, and performance posture
9. consistency, transaction, and concurrency model
10. validation and governance rules
11. integration, ingestion, and export model
12. migration, seed, bootstrap, and reconciliation expectations
13. operational, performance, retention, and archival expectations
14. downstream testing implications
15. risks, constraints, assumptions, and `TBD` gaps

### Data Context, Scope And Selection

One Postgres database per environment (DEV `zwvjkhtehkpdjjrfyhhv`, PROD `fhmdtbvpjqftwsbdihcu`) holds all business data, automation state and audit history. Files live in Supabase Storage; secrets for cron live in Vault. PostgreSQL was selected because the domain is a strict lifecycle over related entities (client, batch, invoice, cheque, cheque line) with money arithmetic, per-row authorization and SQL reporting.

### Logical Domain Model

- Identity: `profiles` (1:1 with `auth.users`, role admin or customer).
- Parties: `clients` (one per customer company; `owner_id` links the customer user).
- Advances: `batches` (one advance request, `request_number` REQ-YYYY-NNN, `advance_number`), `invoices` (central fact table), `invoice_timeline` (append-only status history).
- Payments: `cheques` (Ryder payment proof), `cheque_invoices` (cheque line to invoice with per-line `amount`).
- Work queues and alerts: `needs_attention`, `document_jobs`, `audit_todos`, `notifications`.
- Automation: `app_settings`, `email_outbox`, `job_runs`, `processed_emails`, `connection_status`.
- History: `audit_logs`, `deleted_invoices` (archive for restore).

### Physical Persistence Model

| Table | Key / identity | Notable columns and rules |
|---|---|---|
| `invoices` | uuid `id`; unique `invoice_number` | `invoice_amount` numeric(12,2); `advance_rate` default 0.97; generated `advance_amount`, `factoring_fee` (never insert); `status` enum `invoice_status`; `batch_id`; `advance_number`; `po_number`; Ryder fields (`ryder_submitted_at`, `ryder_conf_number`, `ryder_confirmed_at`, `resubmit_count`); `customer_confirmed_at`, `advance_agreed_at` (trigger-stamped); `storage_path`, `pdf_path`, `file_sha256`; legacy `drive_file_id`, `drive_file_url` |
| `batches` | uuid; `request_number`; `advance_number` from `advance_number_seq` | `batch_status` enum Pending, Approved, Rejected, Partially Approved |
| `cheques` | uuid; `check_number` (column names kept after rename from `checks`) | `amount`, `check_date`, `batch_number`, `storage_path`, `invoice_number`, `invoice_id` FK, `status` enum `check_status` |
| `cheque_invoices` | PK (`cheque_id`, `invoice_id`) | `amount` per line |
| `needs_attention` | uuid | nullable `invoice_id` plus `cheque_id`; must anchor to one; `attention_type` enum |
| `audit_logs` | uuid | before/after JSON, `actor_id`, `source` ('trigger' or function name) |
| `email_outbox` | uuid; unique `dedupe_key` | `attempts`, `max_attempts` 5, status, next attempt time |
| `audit_todos` | uuid; unique `check_number`; `invoice_id` for kind unconfirmed | kinds cheque, advance, unconfirmed |
| `deleted_invoices` | uuid | full invoice snapshot; `restore_deleted_invoice()` |

Enums: `invoice_status` (13 values, kept as-is; `alter type ... add value` must run alone), `batch_status`, `user_role`, `attention_type`, `audit_action`, `check_status`.

Views: `v_invoices` (adds live `ryder_days_out`), `v_kpi`, `v_audit_logs`, `v_cheques`, `v_audit_todos` (`security_invoker = true`). A view selecting `i.*` must be dropped and recreated after adding columns (error 42P16).

Storage: bucket `invoices` (private, 25 MB limit, path `client_id/uploads/...`, customers read and upload in their own folder), bucket `cheques` (private, admin only).

### Relationships And Normalization

Normalized relational model with FKs: `invoices.client_id` (restrict delete), `invoices.batch_id` (set null), `cheque_invoices` join for many-to-many cheque lines, `cheques.invoice_id` as primary direct reference. Denormalised read models are views and SQL functions, not copies.

### Query And Access Patterns

- SPA reads through PostgREST under RLS: Master table (invoices with search by invoice/PO/ADV/cheque number), Dashboard (`dashboard_metrics`, `dashboard_volume`, `dashboard_profit_trend` filtered by `invoice_date` range), Audit To-Dos (`v_audit_todos`), Cheques (`v_cheques`), Audit Logs (`v_audit_logs`), notifications polling every 20 s.
- Edge functions write with the service role; pg_cron jobs call SQL helpers `claim_email_outbox()`, `cron_status()`, `invoke_edge_function()` (execute revoked from anon and authenticated).

### Indexing, Constraints And Performance

35 explicit indexes across migrations plus unique constraints on `invoice_number`, `dedupe_key`, `audit_todos.check_number`. `ryder_days_out` is computed live (never a generated column, because `now()` is not immutable). `max_rows = 1000` on the API. Volume is low; no partitioning needed.

### Consistency, Transactions And Concurrency

- Database triggers enforce invariants regardless of caller: `trg_invoice_status_log`, `trg_audit_*` (`record_audit_log`), `trg_assign_advance_number` (assigned once at Advance Agreed or later, shared per batch), `trg_cheque_todo`, `trg_repoint_cheque_todo`, `trg_stamp_advance_agreed_at`, `set_updated_at`, `on_auth_user_created`.
- Outbox claiming uses `for update skip locked` so overlapping cron runs never double-send.
- Advance-number and to-do logic re-opens a verified to-do when another invoice joins the advance or another row arrives for a cheque number.

### Validation And Governance Rules

RLS on every table (admin all via `current_user_role()`; customer limited to rows whose client has `owner_id = auth.uid()`); notifications filtered by `audience`; secrets never stored in tables except Vault. Customer-facing views must not leak Ryder data (enforced in UI; see RISK-02 for view-level exposure).

### Integration, Ingestion And Export

Ingestion paths: customer uploads into Storage then `process-document` writes `document_jobs` and `invoices`; admin cheque uploads; legacy n8n `ingest-*`; one-time `import-drive-files`. Export: email attachments to Ryder (PDF from Storage), dashboard charts. No bulk export API.

### Migration, Seed, Bootstrap And Reconciliation

- Order matters: `20261013000001_advance_number.sql` before `20261013000002_audit_todos.sql`; enum additions alone first; `20260617000005_needs_attention_check_only.sql` never applied to PROD (run at go-live, enum step first).
- Data fixes: `BACKFILL_PROFILES.sql` (users created before the profile trigger), client `owner_id` link fix (charter Known data fixes), `20261124000007_fix_po_letter_o.sql`.
- Seed: `20260616000002_seed_data.sql` (demo only). DEV test data = PROD clone, excluding the two n8n Database Webhook triggers; DEV `app_settings` use test recipients.
- Reconciliation: Audit To-Dos (cheque vs bank deposit, advance vs bank transfer, Ryder no-confirmation).

### Operational, Retention And Archival

Append-only `audit_logs` and `invoice_timeline` are kept indefinitely; deleted invoices are archived to `deleted_invoices` (restorable; cascaded child rows are not restored); Alerts feed reads the last 30 days. PROD backup dump taken before go-live (`.dbclone/`, git-ignored). Backup posture beyond Supabase platform backups is not defined; owner data-architect, resolution trigger: 07 Operate runbook.

### Downstream Testing Implications

- Location: all automated tests live in the isolated harness `adlc/qa-harness/` (portal is live; no portal file changes).
- data-quality-validation: `deno test` (`adlc/qa-harness/tests/deno/`) for `validateInvoice`, `validateCheque`, `matchLinesToInvoices`, PO normalisation.
- security-validation: RLS probes on DEV with anon, customer and admin sessions (manual this cycle; candidate for pgTAP later).
- test-data-management: DEV clone plus fixtures in test files; never PROD data in fixtures committed to git beyond synthetic values.

### Risks, Constraints, Assumptions And Gaps

- RISK-02: owner-rights views (`v_invoices`, `v_kpi`, `v_audit_logs`, `v_cheques`) without `security_invoker`; `v_invoices` granted all to anon. Owner postgres-data-architect; resolution trigger: DEV probe, then a client-approved migration (reported and planned only in this run).
- RISK-03: legacy `invoices: cust insert` and `batches: cust insert` policies allow direct inserts. Owner security-agent.
- Constraint: Supabase MCP in this environment targets an unrelated project; DB facts come from migration source.
- Gap: no automated migration test or schema-diff between DEV and PROD; GO_LIVE records "PROD schema = DEV schema" as a manual check. Owner data-architect; explicitly deferred to a later CR.

## Persistence Contract Coverage

- In-scope data entities: profiles, clients, batches, invoices, invoice_timeline, cheques, cheque_invoices, needs_attention, notifications, audit_logs, audit_todos, deleted_invoices, document_jobs, processed_emails, email_outbox, job_runs, app_settings, connection_status.
- Logical fields and identifiers: invoice_number (business key), request_number REQ-YYYY-NNN, advance_number ADV-NNNN, check_number, po_number, dedupe_key, Gmail message id.
- Physical persistence artifacts: tables, enums, views, SQL functions, triggers, Storage buckets, Vault secrets, cron jobs listed above.
- Identifier and key fields: uuid primary keys; unique invoice_number, dedupe_key, audit_todos.check_number; composite PK on cheque_invoices.
- Relationship or reference choices: FKs with restrict on client, set null on batch; join table for cheque lines.
- Index, constraint, or access strategy: unique constraints, 35 indexes, RLS policies, revoked execute on privileged SQL functions.
- Validation or schema expectations: enums for statuses; generated money columns; nullable anchors with check constraint on needs_attention.
- Read and write responsibilities by workflow or capability: SPA reads under RLS; edge functions write with service role; triggers write timeline, audit, advance numbers, to-dos.
- Mapping from persistence shape to API or application DTOs: PostgREST row JSON consumed directly by React pages; function responses are small JSON summaries.
- Retention, lifecycle, and operational constraints: append-only audit; archive-first deletes; 30-day alerts window.
- Required bootstrap, migration, seed, reconciliation, or setup scripts: initial schema (fresh only), dated migrations, BACKFILL_PROFILES, seed, clone-prod-to-dev.
- Script location and execution intent: `supabase/migrations/` applied by hand DEV first then PROD; `scripts/clone-prod-to-dev.ps1` refreshes DEV.

## Data Modeling Detail

- Entity/table/collection names: as listed in Persistence Contract Coverage (tables, no collections).
- Field-level design: money numeric(12,2); rates numeric(5,4); timestamps timestamptz; files referenced by Storage path plus legacy Drive id/url.
- Indexes and constraints: see Indexing section.
- Relationships, references, joins, embedding, or normalization choices: normalized; no embedding except JSON snapshots in `audit_logs` and `deleted_invoices`.
- Persistence-to-contract mapping decisions: customer UI maps internal statuses to friendly labels via `customerStatus()`; 97% advance shown only after approval.

## Data Scripts Detail

- Executable-ready schema, collection, table, index, or bootstrap scripts: `20260616000001_initial_schema.sql` (fresh DB only). The charter mentions `STEP1_drop_and_recreate.sql`, but that file is not in `supabase/migrations/` at HEAD `8f2818b` (documentation drift; owner data-architect).
- Migration or backfill scripts: dated migrations through `20261125000001_connections.sql`; `BACKFILL_PROFILES.sql`; `20261124000003_deleted_invoices.sql` includes backfill from audit_logs.
- Seed-data scripts required for delivery readiness, demos, local verification, or baseline environment setup: `20260616000002_seed_data.sql`; DEV clone script.
- Transformation or operational setup scripts: `20261124000007_fix_po_letter_o.sql`; Vault secret creation statements documented in `20261124000002_cron_send_emails.sql` header (values never committed).

## Source Trace Notes

- Source trace: tables, triggers, views, grants and bucket policies read from `supabase/migrations/*.sql` on 2026-12-14.
- Source trace: RISK-02 from `20261124000004_documents_storage.sql` line granting all on `v_invoices` to anon and from the absence of `security_invoker` on views other than `v_audit_todos`.
