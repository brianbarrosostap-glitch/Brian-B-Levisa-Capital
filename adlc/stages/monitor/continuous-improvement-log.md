# Continuous Improvement Log

## Purpose

Describe the continuous improvement log for the ADLC 2.1.0 Monitor phase.

This log records concrete, evidence-based improvement items for the Levisa Capital portal found while documenting Deploy, Operate and Monitor on 2026-12-14. Each item has an ID (CI-0NN), the evidence that raised it, a proposed action, priority, owner and status. Items that change code or other stages are **proposals** (cross-stage) and need the owner's approval before work starts; accepted items should enter change control as CR-002 and up (backbone section 9).

## Source Inputs

| Source | Relevance | Decision |
| --- | --- | --- |
| `stages/monitor/monitoring-model.md` | "Not monitored" gaps and coverage analysis | Adopted |
| `stages/operate/support-readiness.md`, `stages/operate/operating-model.md` | Recovery gaps (failed email requeue, drills, SLA, backups) | Adopted |
| `stages/deploy/release-readiness.md`, `stages/deploy/deployment-record.md` | Open runbook steps, script drift, Vercel evidence gap | Adopted |
| `docs/levisa-adlc-run-backbone.md` section 8 | CR-001 tooling and 84 pre-existing react-hooks lint errors | Adopted |
| ESLint run 2026-12-14 (`npx eslint .`) | 86 problems (84 errors, 2 warnings); for example `react-hooks/set-state-in-effect` | Adopted as baseline |
| `npm audit --omit=dev` run 2026-12-14 | 2 vulnerabilities (1 moderate, 1 high) via `react-router` / `react-router-dom` | Adopted; security-agent to confirm |
| Repository inspection 2026-12-14 | No `.github` workflows; `supabase/config.toml` has a `[functions.agree-advance]` entry but no `supabase/functions/agree-advance` folder; `deploy-functions.ps1` uses `--project-ref` | Adopted |
| Charter (`levisa-CLAUDE-project-charter-2026-12-14.md`) | Still describes the `agree-advance` function and the "Agree to 97%" button; Project Structure lists the older function set | Adopted as documentation debt evidence |

## Phase Decisions

| Decision | Rationale | Owner | Status |
| --- | --- | --- | --- |
| CIL-D01: Prioritise items that reduce the risk of the n8n cutover first (P1), then detection gaps (P2), then debt (P3) | The cutover is the live risk on 2026-12-14 | monitoring-improvement-agent | adopted |
| CIL-D02: Code changes listed here are proposals; they enter change control as new CRs when approved | ADLC rule: cross-phase changes are proposals | Brian + Developer | adopted |
| CIL-D03: Re-review this log at the end of the runbook step 8 watch period and after every CR | Keeps the log current | Developer | adopted |

### Improvement items

| ID | Area | Evidence | Proposed action | Priority | Owner | Status |
| --- | --- | --- | --- | --- | --- | --- |
| CI-001 | Quality / CI | CR-001 adds `npm run quality` (Vitest, `deno test`, Playwright smoke + axe); repo has no `.github` workflows, so nothing runs on push | Add a CI workflow (GitHub Actions) on `develop` and `main` running `npm ci`, `npm run quality`, `npm run build`, and lint in "no new errors" mode; block merge to `main` on failure | P1 | Developer | proposed |
| CI-002 | Lint debt | `npx eslint .` on 2026-12-14: 84 errors, 2 warnings, mostly `react-hooks` rules (for example `set-state-in-effect`) | Burn down per screen while touching it; record the count per release; target 0, then make lint blocking | P3 | Developer | proposed |
| CI-003 | Monitoring | No external uptime / synthetic monitoring of the Vercel URL or Supabase functions | Add a free external monitor (for example a 5-minute HTTP check of the site and a lightweight function endpoint) alerting the developer and Brian | P2 | Developer + Brian | proposed |
| CI-004 | Monitoring | If pg_cron stops entirely, `check-connections` stops too and Connections shows stale results | Show a warning (and count it in the alerts badge) when any `connection_status.checked_at` is older than 2 hours; optionally let the external monitor (CI-003) call the check | P2 | Developer | proposed |
| CI-005 | Cutover | Runbook steps 3d to 8 open; n8n still runs Drive intake, mailbox and timed Ryder jobs | Finish `docs/GO_LIVE.md` steps 4 to 8, then delete `ingest-*` functions (S13 legacy) and shut n8n down; update the charter's legacy sections | P1 | Developer + Brian | open |
| CI-006 | Documentation / config | Charter describes an `agree-advance` edge function and an "Agree to 97%" customer button; the repo has no `supabase/functions/agree-advance` folder and no such button in `src/`, but `supabase/config.toml` still has `[functions.agree-advance]`; agreement now comes from the RZR email reply via `poll-mailbox` (REQ-010) | Decide: either remove the orphan config entry and update the charter and How It Works to the email-reply flow, or restore the function; record as a CR | P2 | Developer | proposed |
| CI-007 | Recovery | `send-emails` processes only `pending` rows; `failed` rows (after 5 attempts, about 81 min) need SQL to requeue; the Connections SMTP fix text says "nothing is lost meanwhile" | Add a "Retry failed" action in Automation → Emails (admin, per row and bulk), with an invoice-status check before resending | P2 | Developer | proposed |
| CI-008 | Deploy | `deploy-functions.ps1` calls `supabase functions deploy FN --project-ref REF`; the PROD deploy on 2026-12-02 used CLI 3.x `npx supabase functions deploy FN --remote=REF --yes` | Update the script to the CLI form in use (keep DEV default and the PROD confirmation) and test it on DEV | P2 | Developer | proposed |
| CI-009 | Deploy evidence | `origin/main` contains `develop` since 2026-12-02, but the runbook merge box is unticked and Vercel Production state is not recorded | Confirm the Vercel deployment, tick the runbook, and add dated progress entries for each later step | P1 | Developer | open |
| CI-010 | Security | Runbook pre-step: service_role key and Composio API key appeared in n8n exports / chat | Rotate both; update n8n credentials if still used during the hybrid period; confirm `ingest-*` still accept the new key | P1 | Developer | open |
| CI-011 | Config drift | DEV-only secrets (`EMAIL_ALLOWED_DOMAINS`, `EMAIL_REDIRECT_TO`, `DISABLE_N8N_WEBHOOKS`) and settings (`mailbox_never_mark_read_from`, `ryder_only_invoices`) must never be on PROD; nothing detects them | Add a "PROD configuration" card to `check-connections` that reports error on PROD when any of them is present (names only) | P2 | Developer | proposed |
| CI-012 | Backup | Supabase PROD is not on Pro (no point-in-time recovery); only manual dumps exist; Storage files not backed up | Weekly scripted `pg_dump` plus a restore drill into DEV; periodic copy of Storage buckets | P2 | Developer | proposed |
| CI-013 | Monitoring | No frontend error tracking; browser errors are invisible to the team | Evaluate a lightweight error tracker or a `client_errors` table written through an edge function and shown in Alerts | P3 | Developer | proposed |
| CI-014 | Monitoring | Gemini usage is only visible when a 429 warning appears | Track extraction calls per day (from `document_jobs`) and add a quota warning threshold | P3 | Developer | proposed |
| CI-015 | Monitoring | No signal for a growing pending-email backlog | Add oldest-pending-email age to Connections or Alerts (warn over 30 min) | P2 | Developer | proposed |
| CI-016 | Security | `npm audit --omit=dev` on 2026-12-14: 2 vulnerabilities (1 moderate, 1 high) via `react-router` / `react-router-dom` | Upgrade `react-router-dom` within its major after a Preview test; record in a CR | P2 | Developer; security-agent | proposed |
| CI-017 | Documentation | Charter "Project Structure", "Edge Functions" table and setup order still describe the pre-automation layout and older function set | Refresh the charter sections and `SUPABASE_SETUP.md` after the cutover | P3 | Developer | proposed |
| CI-018 | Testing | Authenticated E2E journeys (upload, advance, reply, Ryder, restore) are manual UAT on DEV per backbone section 8 | Automate the main journeys against DEV with a test customer and the DEV email redirect | P3 | qa-architect; Developer | proposed |
| CI-019 | Testing | Performance validation waived (1 customer, low volume) | Revisit when a second customer or a volume step-up is planned | P3 | qa-architect | deferred |
| CI-020 | Operations | No agreed SLA, support hours, or backup person (operating model OPS-D02, open items) | Agree targets and coverage before n8n shutdown | P2 | Brian | open |

### Trend and review log

| Date | Review | Observation | Follow-up |
| --- | --- | --- | --- |
| 2026-12-14 | Initial ADLC Monitor run | Baselines: lint 84 errors / 2 warnings; prod-dependency audit 2 findings; Connections 8/8 ok last recorded 2026-12-02; cutover steps 1 to 3 done | Re-measure at the end of the runbook step 8 watch period |

## Overlay Obligations

| Overlay | Obligation | Evidence | Status |
| --- | --- | --- | --- |
| Quality | Quality gate in CI and lint burn-down tracked per release | CI-001, CI-002; `stages/build/build-quality-gate.md`, `stages/test/test-exit-report.md` | proposed |
| Automation | Automate detection gaps (staleness, backlog, config drift) and backups | CI-004, CI-011, CI-012, CI-015 | proposed |
| Security | Key rotation, dependency vulnerabilities, PROD config drift detection | CI-010, CI-011, CI-016 | open / proposed |
| Risk | Finish cutover and remove the n8n overlap risk | CI-005, CI-009 | open |
| Compliance | Documentation matches the as-built system (charter, How It Works) | CI-006, CI-017 | proposed |

## Open Items

| Item | Owner | Due | Resolution |
| --- | --- | --- | --- |
| Approve or reject each proposed CI item and raise CRs for approved ones | Brian + Developer | next planning session | pending |
| P1 items CI-001, CI-005, CI-009, CI-010 | Developer (+ Brian for CI-005) | before n8n shutdown | pending |
| Confirm CI-016 findings and fix plan | security-agent | next change cycle | pending |
| Next log review | monitoring-improvement-agent | end of runbook step 8 watch period | scheduled |
