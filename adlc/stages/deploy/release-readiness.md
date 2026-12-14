# Release Readiness

## Purpose

Describe the release readiness for the ADLC 2.1.0 Deploy phase.

This artifact governs the release readiness of the Levisa Capital invoice factoring portal for three release units in this run (REL-C added 2026-12-14T16:30:00+05:30 for the approved DEF-009 fix):

| Release unit | Scope | Runtime impact | Source of truth |
| --- | --- | --- | --- |
| REL-A — Portal automation PROD cutover | Replace the 9 n8n workflows and Google Drive folder intake with in-portal automation (Supabase Storage, edge functions, pg_cron, SMTP, Composio, Gemini, Docufree downloader, PDF converter) on PROD `fhmdtbvpjqftwsbdihcu` | High — changes who sends emails, who reads the mailbox, who moves invoice statuses on timers | `docs/GO_LIVE.md` (snapshot `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md`) |
| REL-B — CR-001 automated quality gate (`CS-001-automated-quality-gate`) | Vitest unit + component tests, Deno backend tests, Playwright smoke + axe accessibility, `npm run quality` | None at runtime (dev tooling and test files only); it becomes a new release gate for every later release | `stages/build/build-quality-gate.md`, `stages/test/test-exit-report.md` (both present; refreshed 2026-12-14: test exit `conditional-pass`, gate G7 red on DEF-004 under exception EXC-01) |
| REL-C — CR-004 / DEF-009 ingest-confirmation fix (`CS-002-ingest-confirmation-submitted-at`, REM-009) | `supabase/functions/ingest-confirmation/index.ts`: keep an existing `ryder_submitted_at` on a Ryder confirmation (3 insertions, 2 deletions) | Legacy n8n endpoint behaviour; only differs when `ryder_submitted_at` was already set | `remediations/REM-009/remediation-evidence.md`; `stages/test/defect-register.md` DEF-009 (`fixed-pending-retest`) |

This is a brownfield retro-application. Readiness is stated only from evidence in the repository and the runbook; anything not evidenced is marked `pending` with an owner.

Overall readiness position on 2026-12-14: **REL-A is partially cut over (runbook steps 1 to 3 backend done on 2026-12-02); steps 3 (n8n part), 4, 5, 6, 7 and 8 remain open, and the preview-testing signoff and key rotation are still open.** REL-B readiness depends on the CR-001 exit evidence, which now exists (refreshed 2026-12-14): `stages/test/test-exit-report.md` recommends `conditional-pass` and `stages/build/build-quality-gate.md` records `npm run quality` red on DEF-004 under client-accepted exception EXC-01.

## Source Inputs

| Source | Relevance | Decision |
| --- | --- | --- |
| `docs/levisa-adlc-run-backbone.md` | Binding IDs (REQ, FLOW, F, S, CR-001), writing rules, agent owners | Adopted as binding |
| `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md` (= repo `docs/GO_LIVE.md`, identical by diff) | Real cutover runbook with progress dated 2026-12-02 | Adopted as the authoritative step list and step status |
| `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` (= repo `CLAUDE.md`, identical by diff) | Environments, DEV-only secrets and settings, edge-function inventory, data facts (PO letter O, cheque matching) | Adopted |
| `deploy-functions.ps1` | Function deployment mechanism (default DEV, `-Target prod` asks to type PROD) | Adopted; CLI-flag drift noted (see Open Items) |
| `scripts/clone-prod-to-dev.ps1` | DEV refresh from PROD, PROD read-only, refuses to write when the DEV URL points at PROD | Adopted as test-data mechanism |
| `supabase/functions/.env.example` | Function secret names (no values) | Adopted for config validation by name only |
| `supabase/migrations/20261124000001_email_outbox.sql` | `app_settings` defaults: real addresses, `automation` switches (`send_emails` live, every other job off) | Adopted for rollback and switch plan |
| `supabase/migrations/20261124000002_cron_send_emails.sql`, `20261124000006_cron_scheduler_mailbox.sql`, `20261125000001_connections.sql` | pg_cron timers (2 min, 10 min, 5 min, hourly at :07), `invoke_edge_function()` reading Vault `project_url` and `internal_secret`, `cron_status()` | Adopted |
| `supabase/functions/check-connections/index.ts` | 8 health checks used as the post-deploy smoke gate | Adopted as release gate RG-03 |
| `supabase/functions/scheduler/index.ts` | Timed jobs and their `off / dry_run / live` switch; DEV-only `ryder_only_invoices` | Adopted |
| Git history (`git log main`, `git merge-base --is-ancestor`) observed 2026-12-14 | `origin/main` (8f2818b, 2026-12-02 13:35 +05:30) already contains `origin/develop` (f3e28b7); the portal automation code entered `main` from c8191a8 (2026-11-24) onwards; pre-automation commit is 01658fc | Adopted as evidence; GO_LIVE checkbox "Merge develop to main" is stale |
| `stages/build/build-quality-gate.md`, `stages/test/test-exit-report.md` | CR-001 build and test exit evidence | Referenced; both artifacts exist (refreshed 2026-12-14): test exit `conditional-pass`, build gate with exceptions EXC-01 and EXC-02 |

## Phase Decisions

| Decision | Rationale | Owner | Status |
| --- | --- | --- | --- |
| DEP-D01: Treat REL-A as a staged cutover that follows `docs/GO_LIVE.md` step by step, one n8n workflow switched off per portal job switched on | Runbook rule: never run an n8n workflow and its portal job at the same time (double emails, double status moves) | Developer (release owner) with Brian (business owner) | adopted |
| DEP-D02: Steps 1 to 3 (backend) are recorded as done on 2026-12-02; no further PROD step is recorded as done without a dated runbook tick or equivalent evidence | Truthfulness rule of the run; the runbook progress block is the only dated evidence | release-readiness-agent | adopted |
| DEP-D03: Use the per-job `app_settings.automation` switch (`off / dry_run / live`) as the primary rollback lever, with re-activation of the matching n8n workflow | Switch is read on every run (`jobMode()` defaults to `off` on anything unknown, fail safe); no redeploy needed | Developer | adopted |
| DEP-D04: Make the CR-001 quality gate (`npm run quality`) a new mandatory release gate (RG-06) for every change merged to `main` after this run; lint is gated as "no new errors above the 84-error baseline" until the debt is burned down | CR-001 is the approved change; lint debt is pre-existing (observed 2026-12-14: 86 problems, 84 errors, 2 warnings) | Developer; qa-architect | proposed (evidence now in `stages/build/build-quality-gate.md` and `stages/test/test-exit-report.md`; gate currently red on DEF-004 under EXC-01; refreshed 2026-12-14) |
| DEP-D05: The 8 Advance Paid invoices that n8n never sent to Ryder (22157055, 22157022, 22157067, 22157062, 22157049, 22157074, 22157064, 22157059 as of 2026-11-24) need an explicit Brian decision before `submit_to_ryder` goes live | First live run emails them to Ryder; the earlier informal "ignore" was not a runbook decision | Brian | pending (decision checkpoint at step 6) |
| DEP-D06: Configuration validation is by secret NAME and settings KEY only; no values are copied into ADLC artifacts | Writing rule 7 and NFR-008 | release-readiness-agent | adopted |

### Cutover step status (from GO_LIVE.md progress, 2026-12-02, plus git evidence 2026-12-14)

| Step | Content | Status | Evidence | Owner of remaining work |
| --- | --- | --- | --- | --- |
| Pre | PROD backup | done 2026-12-02 | `.dbclone/prod-before-golive-20261202-1309.dump` and `.dbclone/prod-n8n-webhook-triggers.sql` exist (git-ignored, contain real data, not opened) | none |
| Pre | Preview testing signoff (uploads, cheques, advance request, reply, paid, Ryder, resubmit, deleted/restore, Automation tab) | open | runbook box unticked | Brian with developer |
| Pre | Rotate keys that appeared in n8n exports / chat: Supabase service_role key and Composio API key | open | runbook box unticked | Developer |
| Pre | Pick a quiet time (no advance requests in flight) | open | runbook box unticked | Brian |
| 1 | 12 PROD function secrets set, new PROD `INTERNAL_SECRET`, values cross-checked against DEV by hash, no DEV-only secrets | done 2026-12-02 | runbook progress | none |
| 2 | 9 migrations + Vault secrets (`project_url`, `internal_secret`); PO letter-O fix applied (0 "O" POs left); PROD schema = DEV schema | done 2026-12-02 | runbook progress | none |
| 3a | All 20 functions deployed to PROD (CLI 3.x form `npx supabase functions deploy FN --remote=fhmdtbvpjqftwsbdihcu --yes`) | done 2026-12-02 | runbook progress; repo has exactly 20 function folders | none |
| 3b | PROD Database Webhook "Advance Invoice Requested By RzR" dropped (07:48 UTC) | done 2026-12-02 | runbook progress | none |
| 3c | Connections Check now: 8/8 green | done 2026-12-02 | runbook progress | Re-check at every later step |
| 3d | n8n: deactivate "Send Confirmation Mail for Requested Amount to Customer" and "Removed Invoices Move To Removed Invoices By RZR" | open | runbook box unticked ("they no longer fire anyway") | Brian (n8n owner) |
| 3e | Merge `develop` to `main`, Vercel production build, check live site and new tabs | git part evidenced; Vercel part pending | `origin/main` contains `origin/develop` (ancestry checked on 2026-12-14; head 8f2818b dated 2026-12-02); runbook box still unticked; Vercel deployment history not visible from the repo | Developer to confirm the Vercel Production deployment of 8f2818b and tick the box |
| 4 | Uploads instead of Drive folders (deactivate 2 n8n intake workflows, tell RZR to upload in portal) | open | none | Brian |
| 5 | Mailbox: deactivate 2 n8n mailbox workflows; PROD has no `mailbox_never_mark_read_from`; `ryder_confirmation_senders` = Docufree workflow address only; `poll_mailbox` dry_run then live | open | none | Developer + Brian |
| 6 | Timed jobs: no `ryder_only_invoices` on PROD; `auto_advance_paid`, `submit_to_ryder`, `ryder_resubmit` live after their n8n workflows are off and waiting n8n executions are stopped; delete remaining PROD DB webhook "Send Invoice to Ryder on change of status as Advance Paid" | open | none | Developer + Brian (DEP-D05) |
| 7 | One-time Drive to Storage copy via `import-drive-files` until `remaining` is 0 for invoices and cheques | open | none | Developer |
| 8 | Watch 1 to 2 weeks (Automation tab, Upload Review daily), then delete `ingest-*` functions and shut n8n down | open | none | Developer + Brian |

Current PROD operating state implied by the evidence (hybrid): since 2026-12-02 the portal sends the RZR payment-request email itself (`submit-advance-request`) and archives deletes itself (`delete-invoice`); `send_emails` is `live` by migration default; every other portal job is `off`; n8n still owns Drive intake, the mailbox and the timed Ryder jobs. Whether any switch changed on PROD after 2026-12-02 is not recorded — owner: developer to read `app_settings.automation` on PROD and record it.

### Release gates

| Gate | Check | Applies to | Evidence path | Status |
| --- | --- | --- | --- | --- |
| RG-01 Backup | Fresh PROD `pg_dump` before any PROD schema or switch change (Supabase PROD is not on Pro, so no point-in-time recovery) | REL-A each step | `.dbclone/` (git-ignored) | met for steps 1 to 3; repeat before steps 5 and 6 |
| RG-02 DEV first | Migration and function change applied and exercised on DEV `zwvjkhtehkpdjjrfyhhv` / Vercel Preview before PROD | REL-A, any later change | charter "Environments"; memory note of 2026-11-24 DEV e2e run (40/41 then fixed) | met for REL-A code; preview signoff open |
| RG-03 Connections smoke | `check-connections` "Check now" returns ok for smtp, gemini, composio_gmail, composio_drive, composio_sheets, doc_downloader, doc_converter, cron | REL-A after each step | `public.connection_status` on PROD; runbook 8/8 on 2026-12-02 | met at step 3; re-run at steps 4 to 6 |
| RG-04 Config validation | Secrets present by name, DEV-only secrets and settings absent (table below) | REL-A | `supabase secrets list` names; `app_settings` keys | met for secrets on 2026-12-02; settings part open (steps 5, 6) |
| RG-05 Dry run before live | `poll_mailbox` and `submit_to_ryder` run in `dry_run` and the Mailbox log / Job runs reviewed before `live` | REL-A steps 5 and 6 | `job_runs`, `processed_emails` | open |
| RG-06 CR-001 quality gate | `npm run quality` (Vitest unit + component, `deno test`, Playwright smoke + axe) green; `npm run build` passes; lint shows no new errors above the 84 baseline | REL-B and every later merge to `main` | `stages/build/build-quality-gate.md`, `stages/test/test-exit-report.md` | not green: G7 `npm run quality` red on DEF-004 with client-accepted exception EXC-01; test exit `conditional-pass` (refreshed 2026-12-14; the harness scripts live in `adlc/qa-harness/package.json`, the root `package.json` is unchanged by design) |
| RG-07 Business signoff | Brian confirms preview testing and DEP-D05 | REL-A | runbook ticks | open |
| RG-08 DEF-009 deploy order | `ingest-confirmation` deployed to DEV, TS-04-api-contract retest recorded via 05.05, then PROD with `-Target prod` after explicit approval | REL-C | `remediations/REM-009/remediation-evidence.md`; TS-04-api-contract test execution record | pending (not deployed; working tree only, not committed) |

### Rollback plan

| Scope | Trigger | Rollback action | Data consideration |
| --- | --- | --- | --- |
| One automated job (`poll_mailbox`, `auto_advance_paid`, `submit_to_ryder`, `ryder_resubmit`, `send_emails`) | Wrong emails, wrong status moves, repeated job_runs errors | Automation tab → Advanced — automation switches → set the job `off`; re-activate the matching n8n workflow | Emails already sent cannot be recalled; check `email_outbox` and `audit_logs` for what went out; pending rows can be cancelled |
| Advance request email / customer delete (`submit-advance-request`, `delete-invoice`) | Portal path misbehaves after step 3 | Redeploy those two functions from the last pre-automation commit 01658fc with `deploy-functions.ps1 -Target prod`; re-activate the two n8n flows; if n8n relied on the dropped PROD Database Webhook, recreate it from `.dbclone/prod-n8n-webhook-triggers.sql` | Batches and `deleted_invoices` rows written by the new path stay; reconcile manually |
| Frontend (Vercel) | Live site broken after a `main` deployment | Promote the previous Vercel Production deployment (Vercel dashboard), then revert the commit on `main` | None (frontend only reads; writes go through edge functions) |
| Database migrations | A PROD migration causes errors | Migrations of this release are additive (new tables, columns, functions, cron jobs); unschedule the cron job (`cron.unschedule`) and switch jobs off rather than dropping objects; restore from `.dbclone/prod-before-golive-20261202-1309.dump` only as last resort | A restore loses every PROD write after the dump time |
| Mailbox marking read | Portal marks emails read that n8n still needed | Set `poll_mailbox` off; mark the emails unread in Gmail; re-activate the n8n mailbox flows | Portal looks back 7 days only |
| ingest-confirmation (REL-C, DEF-009) | Unexpected confirmation outcome after deploy | Revert the 3-line change and redeploy the previous `ingest-confirmation` build to the affected project | No data rewrite involved; rows written while the fix was live keep their original `ryder_submitted_at` |

### Configuration validation (names only — no values)

| Item | Expected on PROD | Expected on DEV | Validation method | Status |
| --- | --- | --- | --- | --- |
| Function secrets `SMTP_USER`, `SMTP_PASS`, `COMPOSIO_API_KEY`, `COMPOSIO_USER_ID`, `COMPOSIO_GMAIL_ACCOUNT_ID`, `COMPOSIO_DRIVE_ACCOUNT_ID`, `COMPOSIO_SHEETS_ACCOUNT_ID`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `DOC_CONVERT_URL`, `DOC_DOWNLOADER_URL`, `INTERNAL_SECRET` | present (12) | present | `supabase secrets list --project-ref fhmdtbvpjqftwsbdihcu` (names and digests only); RG-03 | met 2026-12-02 |
| `INTERNAL_SECRET` | PROD-specific value, different from DEV; equal to Vault `internal_secret` | DEV value | Hash comparison by developer; cron calls succeed (RG-03 cron card) | met 2026-12-02 |
| DEV-only secrets `EMAIL_ALLOWED_DOMAINS`, `EMAIL_REDIRECT_TO`, `DISABLE_N8N_WEBHOOKS` | absent | present | `supabase secrets list` on PROD must not list them | met 2026-12-02; re-check after any secret change |
| Vault `project_url`, `internal_secret` | present | present | `select name from vault.secrets` (names only) | met 2026-12-02 |
| `app_settings` DEV-only keys `mailbox_never_mark_read_from`, `ryder_only_invoices` | absent | present | `select key from public.app_settings where key in ('mailbox_never_mark_read_from','ryder_only_invoices')` returns 0 rows on PROD | open (runbook steps 5 and 6) |
| `app_settings.ryder_confirmation_senders` | Docufree workflow address only | Docufree + test addresses | Automation → Settings | open (step 5) |
| `app_settings.payment_request_subject` | "Payment Request for" | "DEV Advance Approval for" (so live n8n never reacts to DEV mail) | Automation → Settings | PROD value set by migration default; DEV value confirmed by charter |
| `app_settings.automation` | `send_emails` live; others off until their step | per test plan | Automation tab | partially evidenced (migration default); current PROD value to be recorded |
| Frontend env | `VITE_SUPABASE_URL` + anon key only, per environment (Vercel Production → PROD, Preview → DEV) | local `.env` → DEV | Vercel project settings | pending verification by developer |

### Data validation

| Check | Expected | Evidence | Status |
| --- | --- | --- | --- |
| PO letter-O fix (`20261124000007_fix_po_letter_o.sql`, 249 rows on PROD) | 0 POs starting with letter "O" | runbook: "0 O POs left" on 2026-12-02 | met |
| `20260617000005_needs_attention_check_only.sql` applied to PROD (enum value first, alone) | cheque-only `needs_attention` rows allowed | runbook step 2 done | met |
| `deleted_invoices` backfill from `audit_logs` | earlier deletes restorable in Deleted Invoices | migration applied in step 2 | met at schema level; spot-check pending (owner developer) |
| Cheque matching (`matchLinesToInvoices`, amount-based, no approval step) | matched invoices to Paid, unmatched lines never Paid, warnings as `needs_attention` + admin notification | DEV e2e run 2026-11-24 (memory note); CR-001 backend unit tests for extraction validators per backbone | DEV evidenced; first PROD cheque uploads to be reviewed in Cheques + Alerts after step 4 |
| The 8 overdue Advance Paid invoices | Explicit decision before `submit_to_ryder` live | DEP-D05 | pending |
| Drive to Storage copy (`import-drive-files`) | `remaining` = 0 for invoices and cheques; file links resolve via `FileLink` | none yet | open (step 7) |
| Profiles / customer ownership | every auth user has a `profiles` row; RZR customer owns its `clients` row | known fixes `BACKFILL_PROFILES.sql`, `owner_id` update in charter | re-check after any auth user creation |

### Signoff

| Role | Name | Signoff item | Status |
| --- | --- | --- | --- |
| Business owner | Brian (Levisa) | Preview testing, DEP-D05, n8n deactivations, quiet-time window | pending |
| Release owner | Developer | Steps 3e to 8, RG-01 to RG-05, key rotation | pending |
| QA | qa-architect | RG-06 CR-001 exit evidence | recorded — `conditional-pass` with accepted risks (refreshed 2026-12-14) |
| QA | qa-engineer | REL-C: TS-04-api-contract retest of DEF-009 on DEV | pending (after DEV deploy) |
| Deploy agent | release-readiness-agent | This readiness record | recorded 2026-12-14 (record only; not a release approval) |

## Overlay Obligations

| Overlay | Obligation | Evidence | Status |
| --- | --- | --- | --- |
| Quality | CR-001 quality gate (RG-06) must be green before the next merge to `main`; DEV-first and dry-run gates (RG-02, RG-05) before each PROD switch | `stages/build/build-quality-gate.md`, `stages/test/test-exit-report.md`; runbook | partially met — gate evidence recorded, gate red on DEF-004 under EXC-01 (refreshed 2026-12-14) |
| Automation | Every automated job has an `off / dry_run / live` switch and is moved one at a time, each paired with deactivating its n8n twin; pg_cron timers depend on Vault secrets | `app_settings.automation`; `supabase/functions/_shared/settings.ts`; cron migrations | partially met (steps 1 to 3) |
| Security | DEV-only secrets absent on PROD; rotate service_role and Composio API keys that appeared in n8n exports / chat; secrets only in function secrets / Vault (NFR-008); anon key only in frontend | runbook step 1 and pre-step; `.env.example` | partially met — key rotation open |
| Risk | Double processing while n8n and portal overlap; first live `submit_to_ryder` emails 8 old invoices; PROD not on Pro (no PITR) | DEP-D01, DEP-D05, RG-01 | open, mitigated by staged switches and manual backups |
| Compliance | Every state change audited (`audit_logs`, `invoice_timeline`, NFR-007); email outbox keeps a record of every email; deletes archived first and restorable | audit triggers; `email_outbox`; `deleted_invoices` | met at design level |

## Open Items

| Item | Owner | Due | Resolution |
| --- | --- | --- | --- |
| Preview testing signoff (runbook pre-step) | Brian with developer | before step 4 | pending |
| Rotate Supabase service_role key and Composio API key; update n8n credentials if still used | Developer | before step 4 | pending |
| Confirm Vercel Production deployed `main` at 8f2818b (or later) and tick runbook step 3 merge box | Developer | next working day | pending |
| Deactivate the two n8n webhook flows (step 3d) | Brian | with step 4 | pending |
| Decision on the 8 never-sent Advance Paid invoices (DEP-D05) | Brian | before `submit_to_ryder` live | pending (decision checkpoint) |
| Record current PROD `app_settings.automation` value | Developer | next working day | pending |
| Steps 4 to 8 of `docs/GO_LIVE.md` | Developer + Brian | after signoff, in a quiet window | pending |
| CR-001 gate evidence (RG-06) | qa-architect / full-stack-feature-implementer | this run | recorded — both artifacts exist (refreshed 2026-12-14); DEF-009 DEV retest still pending |
| Align `deploy-functions.ps1` (uses `--project-ref`) with the Supabase CLI 3.x form used on 2026-12-02 (`--remote=REF --yes`) | Developer | before next PROD function deploy | proposed (see `stages/monitor/continuous-improvement-log.md` CI-008) |
| Pending deployment (DEF-009 / CR-004 / REM-009): commit the ingest-confirmation change, deploy `ingest-confirmation` to DEV with `deploy-functions.ps1` (default DEV), run the TS-04-api-contract retest via 05.05, then deploy to PROD with `-Target prod` only after approval. Mind the CLI-flag drift item above for the PROD deploy | Developer (deploy); qa-engineer (retest); client (PROD approval) | before the n8n cutover retires the ingest-* functions (step 8) | pending — change exists in the working tree only; DEF-009 `fixed-pending-retest` |
