# Traceability

## Run Summary

- Run id: `2026-12-14T14-41-00+05-30`
- Owner: `monitoring-improvement-agent`
- Stage: `monitor`
- Scope target: `Levisa Capital invoice factoring portal — n8n to portal-automation PROD cutover and CR-001 quality gate`
- Primary artifact: `stages/monitor/monitoring-model.md`
- Dialog session id: `not-applicable`
- Active action key: `08.01-monitor`
- Scope lanes used:
  - `stage-local`: `stages/monitor/monitoring-model.md`
  - `stage-local`: `stages/monitor/continuous-improvement-log.md`
  - `cross-stage-proposal`: `improvement proposals recorded in stages/monitor/continuous-improvement-log.md (code, script and charter changes need approval)`
- Source artifacts:
  - `docs/levisa-adlc-run-backbone.md`
  - `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md`
  - `src/lib/alerts.js`
  - `src/pages/admin/Connections.jsx`
  - `supabase/functions/check-connections/index.ts`
  - `supabase/functions/scheduler/index.ts`
  - `supabase/functions/_shared/outbox.ts`
  - `supabase/migrations/20261124000002_cron_send_emails.sql`
  - `supabase/migrations/20261124000006_cron_scheduler_mailbox.sql`
  - `supabase/migrations/20261125000001_connections.sql`
  - `supabase/config.toml`
  - `stages/operate/operating-model.md`
  - `stages/operate/support-readiness.md`
  - `stages/deploy/release-readiness.md`
  - `npx eslint . and npm audit --omit=dev outputs (run 2026-12-14)`
- Upstream handoffs reviewed:
  - `stages/00-project-intake/intake-analysis/agent-run-record/2026-12-14T14-40-00+05-30/business-analyst-handoff.md` (conventions and source routing)
  - `none from stages/build or stages/test — their CR-001 handoffs did not exist at run time; referenced as pending`
  - `stages/deploy/agent-run-record/2026-12-14T14-41-00+05-30/release-readiness-agent-handoff.md`
  - `stages/operate/agent-run-record/2026-12-14T14-41-00+05-30/operations-support-agent-handoff.md`
- Status: `complete`
- Last updated: `2026-12-14T14:50:00+05:30`

## Decision Ledger

| Source Artifact | Decision / Checkpoint ID | Decision Summary | Disposition | Target Artifact Or Section | Rationale / Notes | Follow-Up |
| --- | --- | --- | --- | --- | --- | --- |
| `src/lib/alerts.js` | MON-D01 | Alerts page + badge is the single operational inbox | adopted | monitoring model Phase Decisions | feed already aggregates 6 sources | new sources added to the feed |
| charter Connections rule | MON-D02 | A service is monitored only with a check and a META entry | adopted | monitoring model | charter rule | none |
| charter labelling convention | MON-D03 | Business monitoring on Dashboard / Audit To-Dos with RZR / Ryder / Lavisa labels | adopted | Signal inventory | REQ-018, REQ-019 | none |
| repository inspection | MON-D04 | No external monitoring accepted for now | deferred | Not monitored | low volume; no budget decision | CI-003 |
| backbone section 8 | MON-D05 | Track CR-001 gate result and lint count per release | deferred | Metrics and thresholds | evidence pending | CI-001, CI-002 |
| deploy, operate, monitor findings | CIL-D01 | Prioritise cutover risk (P1), detection (P2), debt (P3) | adopted | continuous improvement log | live risk is the cutover | review at step 8 |
| ADLC rule | CIL-D02 | Code changes are proposals that become CRs | adopted | continuous improvement log | cross-phase rule | owners approve |

## Dialog Proposal Ledger

| Proposal ID | Finding ID | Scope Lane | Operation | Target Artifact Or Path | Approval Required | Decision | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CI-001 | no CI | `cross-stage-proposal` | create | `.github/workflows/` | yes | pending | repo has no `.github` |
| CI-006 | agree-advance mismatch | `cross-stage-proposal` | update | `supabase/config.toml`, `CLAUDE.md`, `HowItWorks.jsx` | yes | pending | config entry without function folder |
| CI-011 | config drift | `cross-stage-proposal` | update | `supabase/functions/check-connections/index.ts` | yes | pending | DEV-only names in `.env.example` and runbook |
| CI-016 | dependency audit | `cross-stage-proposal` | update | `package.json` | yes | pending | `npm audit --omit=dev` 2026-12-14 |

## Notes

- Twenty improvement items logged; four are P1 (CI-001, CI-005, CI-009, CI-010)
- Baselines recorded in the trend log for re-measurement after the runbook step 8 watch period

## Govern Rollup Signals

- Requirement IDs touched:
  - REQ-004, REQ-005, REQ-006, REQ-009, REQ-010, REQ-018, REQ-019, REQ-020, REQ-023, REQ-024, REQ-025, REQ-026, REQ-027, REQ-028, REQ-029, REQ-030, REQ-033; NFR-001, NFR-004, NFR-006, NFR-007, NFR-008
- Flow IDs touched:
  - FLOW-002, FLOW-003, FLOW-004, FLOW-005, FLOW-006, FLOW-009, FLOW-010, FLOW-011
- Feature IDs touched:
  - F02, F03, F05, F06, F08, F09, F10, F13
- Screen mock IDs touched:
  - SM-002, SM-007, SM-008
- Slice IDs touched:
  - S00, S02, S05, S06, S08, S09, S10, S13; CS-001-automated-quality-gate (referenced)
- Evidence paths for Govern:
  - `stages/monitor/monitoring-model.md`
  - `stages/monitor/continuous-improvement-log.md`
