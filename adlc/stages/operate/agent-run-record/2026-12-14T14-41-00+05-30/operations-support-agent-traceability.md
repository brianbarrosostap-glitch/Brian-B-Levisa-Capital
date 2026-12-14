# Traceability

## Run Summary

- Run id: `2026-12-14T14-41-00+05-30`
- Owner: `operations-support-agent`
- Stage: `operate`
- Scope target: `Levisa Capital invoice factoring portal — n8n to portal-automation PROD cutover and CR-001 quality gate`
- Primary artifact: `stages/operate/operating-model.md`
- Dialog session id: `not-applicable`
- Active action key: `07.01-operate`
- Scope lanes used:
  - `stage-local`: `stages/operate/operating-model.md`
  - `stage-local`: `stages/operate/support-readiness.md`
  - `cross-stage-proposal`: `improvement proposals recorded in stages/monitor/continuous-improvement-log.md (code, script and charter changes need approval)`
- Source artifacts:
  - `docs/levisa-adlc-run-backbone.md`
  - `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md`
  - `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md`
  - `supabase/functions/check-connections/index.ts`
  - `src/pages/admin/Connections.jsx`
  - `src/lib/alerts.js`
  - `supabase/functions/scheduler/index.ts`
  - `supabase/functions/_shared/outbox.ts`
  - `supabase/functions/poll-mailbox/index.ts`
  - `supabase/functions/_shared/settings.ts`
  - `supabase/migrations/20261124000002_cron_send_emails.sql`
  - `supabase/migrations/20261125000001_connections.sql`
  - `stages/deploy/release-readiness.md`
  - `stages/deploy/deployment-record.md`
- Upstream handoffs reviewed:
  - `stages/00-project-intake/intake-analysis/agent-run-record/2026-12-14T14-40-00+05-30/business-analyst-handoff.md` (conventions and source routing)
  - `none from stages/build or stages/test — their CR-001 handoffs did not exist at run time; referenced as pending`
  - `stages/deploy/agent-run-record/2026-12-14T14-41-00+05-30/release-readiness-agent-handoff.md`
- Status: `complete`
- Last updated: `2026-12-14T14:50:00+05:30`

## Decision Ledger

| Source Artifact | Decision / Checkpoint ID | Decision Summary | Disposition | Target Artifact Or Section | Rationale / Notes | Follow-Up |
| --- | --- | --- | --- | --- | --- | --- |
| `src/pages/admin/Connections.jsx` | OPS-D01 / SUP-D01 | Two support tiers: Brian (in-portal fix text) and Developer (secrets, SQL, servers) | adopted | operating model roles; support readiness | fix text already written for a non-technical admin | name backups |
| none (no SLA in sources) | OPS-D02 | Service timings used as de facto SLA | deferred | Service timings | Brian to confirm | agree SLA before n8n shutdown |
| charter environments | OPS-D03 | DEV first, PROD in quiet window with job off | adopted | Patching and maintenance | overlap rule | none |
| memory note (no Supabase Pro) | OPS-D04 | Manual weekly PROD dumps + restore drill | deferred | Backup and recovery | no PITR | developer to start cadence |
| deploy record | OPS-D05 | Verification checklist recorded per deployment | adopted | Production verification checklist | Monitor baseline | none |
| runbook | OPS-D06 | Never run a portal job and its n8n twin together | adopted | Phase Decisions | double processing | none |
| `supabase/functions/_shared/settings.ts` | SUP-D02 | Switch job off first on misbehaviour | adopted | Support runbook FM-16 | no redeploy needed | none |
| `supabase/functions/_shared/outbox.ts` | SUP-D03 | Failed email requeue by SQL until UI exists | adopted | FM-01, FM-11 | send-emails only claims pending rows | CI-007 |
| charter operational notes | SUP-D04 | Data fixes only on confirmed project after `to_regclass` | adopted | FM-07 to FM-09 | 42P01 trap | none |

## Dialog Proposal Ledger

| Proposal ID | Finding ID | Scope Lane | Operation | Target Artifact Or Path | Approval Required | Decision | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CI-007 | failed email requeue | `cross-stage-proposal` | update | `src/pages/admin/Automation.jsx`, `supabase/functions/send-emails` | yes | pending | `_shared/outbox.ts` |
| CI-004 | stale health check | `cross-stage-proposal` | update | `Connections.jsx`, `src/lib/alerts.js` | yes | pending | `check-connections` cron dependency |

## Notes

- Failure modes cover the brief: SMTP down, Gemini quota, Composio disconnected, Docufree unreachable, cron stopped, PGRST116, blank customer UI, 42P01, plus ten others found in code
- No personal contact details recorded; escalation by role

## Govern Rollup Signals

- Requirement IDs touched:
  - REQ-001, REQ-002, REQ-005, REQ-009, REQ-010, REQ-016, REQ-019, REQ-020, REQ-022, REQ-023, REQ-024, REQ-025, REQ-026, REQ-027, REQ-028, REQ-029, REQ-030, REQ-031; NFR-001, NFR-004, NFR-007, NFR-008
- Flow IDs touched:
  - FLOW-001, FLOW-002, FLOW-004, FLOW-005, FLOW-006, FLOW-007, FLOW-008, FLOW-010, FLOW-011
- Feature IDs touched:
  - F01, F02, F04, F06, F07, F08, F09, F10, F11
- Screen mock IDs touched:
  - SM-003, SM-005, SM-006, SM-007, SM-008
- Slice IDs touched:
  - S01, S02, S04, S06, S07, S08, S09, S11
- Evidence paths for Govern:
  - `stages/operate/operating-model.md`
  - `stages/operate/support-readiness.md`
