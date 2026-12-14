# Deployment Record

## Purpose

Describe the deployment record for the ADLC 2.1.0 Deploy phase.

This record documents how the Levisa Capital portal is deployed (mechanism per layer and environment) and which deployments are actually evidenced up to 2026-12-14. It does not invent deployments: every row below cites its evidence, and anything that cannot be seen from the repository or the runbook is marked `pending` with an owner. Release readiness, gates and rollback live in `stages/deploy/release-readiness.md`.

### Environments

| Environment | Supabase project | Git branch | Frontend host | Purpose |
| --- | --- | --- | --- | --- |
| DEV | `zwvjkhtehkpdjjrfyhhv` (levisa-dev, free plan) | `develop` | Vercel Preview | Build and test; filled from PROD by `scripts/clone-prod-to-dev.ps1`; DEV-only safety secrets and test recipients |
| PROD | `fhmdtbvpjqftwsbdihcu` (live) | `main` | Vercel Production | Live service for Levisa admin and RZR customer |
| Local | points at DEV via `.env` | any | `npm run dev` (localhost:5173) | Development |

### Deployment mechanism per layer

| Layer | Mechanism | Command / location | Safety controls |
| --- | --- | --- | --- |
| Frontend (React + Vite) | Vercel git integration: push to `main` builds Production, push to `develop` builds Preview | No `vercel.json` in the repo; build = `vite build`; configuration lives in the Vercel project settings | Preview first; Vercel keeps earlier deployments for promotion back |
| Edge functions (Deno, 20 folders under `supabase/functions/`, `_shared` excluded) | `deploy-functions.ps1` | `.\deploy-functions.ps1` (all to DEV), `.\deploy-functions.ps1 FN` (one to DEV), `.\deploy-functions.ps1 -Target prod` (all to PROD) | Default target DEV; `-Target prod` requires typing PROD unless `-Yes`; per-function `verify_jwt` from `supabase/config.toml`; each function needs its own `deno.json` to bundle |
| Edge functions (as actually run on 2026-12-02) | Supabase CLI 3.x direct form | `npx supabase functions deploy FN --remote=fhmdtbvpjqftwsbdihcu --yes` | Manual target choice; the script still uses `--project-ref` (drift, see Open Items) |
| Database migrations | Applied by hand (psql or SQL editor), DEV first, PROD at go-live | `supabase/migrations/*.sql` | Ordering rules: `alter type ... add value` alone first; views on `i.*` need drop + create; 42P01 on an existing table means wrong project selected |
| Function secrets | Supabase Dashboard → Edge Functions → Secrets, or `supabase secrets set --project-ref REF` | names listed in `supabase/functions/.env.example` | DEV-only names never on PROD |
| Vault secrets for pg_cron | SQL `vault.create_secret` for `project_url` and `internal_secret` | runbook step 2.7 | Value must equal the function secret `INTERNAL_SECRET`; never stored in the repo |
| Scheduled jobs | pg_cron jobs created by migrations: `send-emails` every 2 min, `poll-mailbox` every 5 min, `scheduler` every 10 min, `check-connections` hourly at :07 | `20261124000002`, `20261124000006`, `20261125000001` | Each job still obeys its `app_settings.automation` switch (`off` by default except `send_emails`) |
| DEV data refresh | `scripts/clone-prod-to-dev.ps1` (`-Reset` to refresh) | dumps under git-ignored `.dbclone/` | Reads PROD only; refuses when the DEV URL resolves to the PROD ref; does not copy PROD's two n8n Database Webhook triggers; reloads data with triggers off |

## Source Inputs

| Source | Relevance | Decision |
| --- | --- | --- |
| `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md` | Dated progress block (2026-12-02) — the only record of PROD deployments | Adopted as deployment evidence |
| `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` | Environments, deployment rules, migration gotchas | Adopted |
| `deploy-functions.ps1` | Function deploy mechanism | Adopted |
| `scripts/clone-prod-to-dev.ps1` | DEV refresh mechanism | Adopted |
| `supabase/config.toml`, `supabase/functions/.env.example` | `verify_jwt` per function; secret names | Adopted (names only) |
| Cron migrations `20261124000002`, `20261124000006`, `20261125000001` | Scheduled job definitions | Adopted |
| Git history observed 2026-12-14 | Commit dates and branch ancestry | Adopted as evidence for code state of `main` and `develop`; not evidence of a Vercel build |
| `stages/deploy/release-readiness.md` | Gates, rollback, config and data validation | Companion artifact |

## Phase Decisions

| Decision | Rationale | Owner | Status |
| --- | --- | --- | --- |
| DREC-D01: Record PROD deployments only from the runbook progress block and git; Vercel and n8n states that cannot be seen from the repo are `pending` | Truthfulness rule | release-readiness-agent | adopted |
| DREC-D02: DEV deployments of the portal automation are recorded as one entry without exact per-function dates | The charter and the 2026-11-24 memory note say "deployed to DEV, e2e-tested"; no per-deploy log exists | release-readiness-agent | adopted |
| DREC-D03: CR-001 is a tooling-only change; it is deployed by merging to `develop` then `main` and has no edge-function, migration or secret deployment | Test files and dev dependencies do not ship to Vercel runtime or Supabase | release-readiness-agent | adopted |
| DREC-D04: Future deployment entries append to the log below with date, environment, artifact, evidence, and operator role | Keeps one deployment history for Operate and Monitor | Developer | adopted |

### Deployment log (evidenced)

| ID | Date | Environment | What was deployed | Evidence | Outcome |
| --- | --- | --- | --- | --- | --- |
| DPL-01 | 2026-11-24 (exact times not recorded) | DEV `zwvjkhtehkpdjjrfyhhv` | DEV project cloned from PROD; portal automation migrations `20261124000001` to `000007`; edge functions; pushed to `develop` (c8191a8, 93a3ef1) | Charter "Portal automation"; memory note of 2026-11-24 ("deployed to DEV, e2e-tested 40/41 then fixed"); `.dbclone/20261124-*` folders exist | Deployed to DEV |
| DPL-02 | 2026-11-25 (time not recorded) | DEV | `20261125000001_connections.sql` + `check-connections` function + Connections tab | Commit ee4566f (2026-11-25 16:24 +05:30); charter | Deployed to DEV (assumed by charter wording "DEV first"; no separate log) |
| DPL-03 | 2026-12-02 | PROD `fhmdtbvpjqftwsbdihcu` | Backup dump before go-live + saved n8n webhook trigger definitions | `.dbclone/prod-before-golive-20261202-1309.dump`, `.dbclone/prod-n8n-webhook-triggers.sql` | Done |
| DPL-04 | 2026-12-02 | PROD | 12 function secrets (names in release readiness), new PROD `INTERNAL_SECRET`, no DEV-only secrets | Runbook progress, step 1 | Done |
| DPL-05 | 2026-12-02 | PROD | 9 migrations: `20260617000005` (enum line first), `20261124000001`, `000003`, `000004`, `000005`, `000007`, Vault secrets, `000002`, `000006`, `20261125000001` | Runbook progress, step 2 ("PROD schema = DEV schema"; 0 "O" POs left) | Done |
| DPL-06 | 2026-12-02 | PROD | All 20 edge functions (CLI 3.x form) | Runbook progress, step 3 | Done |
| DPL-07 | 2026-12-02 07:48 UTC | PROD | Dropped Database Webhook "Advance Invoice Requested By RzR" | Runbook progress, step 3 | Done |
| DPL-08 | 2026-12-02 | PROD | Post-deploy smoke: Connections Check now 8/8 green | Runbook progress, step 3 | Passed at that time |
| DPL-09 | 2026-12-02 13:35 +05:30 | git `main` | `origin/main` = 8f2818b, contains `origin/develop` = f3e28b7 | `git merge-base --is-ancestor` checked 2026-12-14 | Code merged in git |
| DPL-10 | not evidenced | Vercel Production | Build of `main` at 8f2818b (or of earlier automation commits since c8191a8 on 2026-11-24) | Not visible from the repo; runbook merge box unticked | pending — developer to confirm in Vercel deployment history |

### Not yet deployed (from the runbook)

| Item | Environment | Planned mechanism | Owner |
| --- | --- | --- | --- |
| n8n deactivations (8 workflows across steps 3 to 6) and stopping waiting n8n executions | n8n | n8n UI | Brian |
| Delete PROD Database Webhook "Send Invoice to Ryder on change of status as Advance Paid" | PROD | Supabase Dashboard → Database → Webhooks | Developer |
| `app_settings` changes for steps 5 and 6 (switches, sender list, absence of DEV-only keys) | PROD | Automation tab | Developer + Brian |
| One-time Drive to Storage copy | PROD | `POST /functions/v1/import-drive-files` with `kind` invoices / cheques, `limit` 10, until `remaining` is 0 | Developer |
| Removal of `ingest-*` functions and n8n shutdown | PROD | Supabase function delete; n8n | Developer (after 1 to 2 weeks of watching) |
| CR-001 quality gate tooling | git `develop` then `main` | merge; no runtime deploy | full-stack-feature-implementer |

## Overlay Obligations

| Overlay | Obligation | Evidence | Status |
| --- | --- | --- | --- |
| Quality | Post-deploy smoke after every PROD step (Connections 8/8); CR-001 gate before merges to `main` | DPL-08; `stages/build/build-quality-gate.md`, `stages/test/test-exit-report.md` | met for DPL-06; CR-001 gate evidence recorded (test exit `conditional-pass`, gate red on DEF-004 under EXC-01; refreshed 2026-12-14) |
| Automation | Deploy scripts default to DEV; PROD deploy requires an explicit confirmation; cron jobs idempotently re-scheduled by migrations | `deploy-functions.ps1`; cron migrations (`cron.unschedule` then `cron.schedule`) | met |
| Security | Secrets recorded by name only; DEV-only secrets absent on PROD; key rotation after exposure in n8n exports / chat | DPL-04; runbook pre-step | partially met — rotation pending |
| Risk | Manual migration application (human error, wrong project) mitigated by DEV-first rule and the `to_regclass` check; backup before PROD change | charter gotchas; DPL-03 | met for this release |
| Compliance | Deployment history kept in this record and in the runbook; schema changes traceable to dated migration files | this record; `supabase/migrations/` | met |

## Open Items

| Item | Owner | Due | Resolution |
| --- | --- | --- | --- |
| DPL-10: confirm Vercel Production deployment of `main` and record its deployment id and date | Developer | next working day | pending |
| Check whether Vercel Production served the automation UI (from 2026-11-24) before PROD migrations existed (2026-12-02) and whether admins saw errors on new tabs in that window | Developer | next working day | pending (observation from git dates only) |
| Update `deploy-functions.ps1` to the Supabase CLI 3.x deploy form used on 2026-12-02 | Developer | before next PROD function deploy | proposed (CI-008 in `stages/monitor/continuous-improvement-log.md`) |
| Tick the runbook merge box and add a dated progress entry for each later step | Developer | each step | pending |
| Record DEV deployments with dates going forward (append to the log above) | Developer | ongoing | adopted (DREC-D04) |
