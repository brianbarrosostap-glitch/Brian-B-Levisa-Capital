# Traceability

## Run Summary

- Run id: `2026-12-14T14-39-46+05-30`
- Owner: `solution-architect`
- Stage: `Design - Architecture HLD (02.02 Architecture Decisioning)`
- Scope target: `Levisa Capital invoice factoring portal (brownfield baseline)`
- Primary artifact: `stages/design/architecture-hld/high-level-design.md`
- Dialog session id: `not-applicable`
- Active action key: `02.02-architecture-decisioning`
- Scope lanes used:
  - `stage-local: stages/design/architecture-hld/ (HLD, integration, data, security, latest-run)`
- Source artifacts:
  - `docs/levisa-adlc-run-backbone.md`
  - `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md`
  - `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md`
  - `shared/adlc-tech-stack-decision-contract.md`
- Upstream handoffs reviewed:
  - `none available at run time`
- Status: `complete`
- Last updated: `2026-12-14T14:45:30+05:30`

## Decision Ledger

| Source Artifact | Decision / Checkpoint ID | Decision Summary | Disposition | Target Artifact Or Section | Rationale / Notes | Follow-Up |
| --------------- | ------------------------ | ---------------- | ----------- | -------------------------- | ----------------- | --------- |
| charter; backbone section 7 | ARCH-CP-001 | As-built stack confirmed as binding baseline | user-confirmed | HLD Stack Decision Checkpoint | Delegated confirmation | none |
| charter; `package.json` | ARCH-DEC-001 | React 19 + Vite 8 SPA, PWA | user-confirmed | HLD Stack Decision Matrix | As-built | 02.05 |
| charter; `supabase/functions/` | ARCH-DEC-002 | backend-node-typescript (Deno variant); python, dotnet, java not-applicable | user-confirmed | HLD Stack Decision Matrix | As-built | 02.05 |
| migrations | ARCH-DEC-003 | datastore-postgres; mongodb, mssql not-applicable | user-confirmed | HLD; mongodb-data-architecture.md | As-built | 02.05 |
| charter Authentication | ARCH-DEC-004, SEC-CP-001 | Supabase Auth email+password, RLS, role from profiles | user-confirmed | security-strategy.md | As-built; recommendations deferred | security CR, client approval |
| charter Environments | ARCH-DEC-005 | Vercel + Supabase Cloud DEV/PROD | user-confirmed | HLD | As-built | 06 Deploy |
| charter Key Patterns | ARCH-DEC-006 | Edge function per command | adopted | HLD Architecture Style | | none |
| charter 2026-11-24 | ARCH-DEC-007, ARCH-DEC-008 | Portal automation, SMTP outbox | adopted | integration-architecture.md | | go-live steps 4 to 8 |
| `ingest-invoice/index.ts` | ARCH-DEC-011 / RISK-01 | Unsigned service_role claim accepted | deferred | HLD risks; security-strategy.md | Portal live; report and plan only | DEF/REM in 05 Test |
| `20261124000004_documents_storage.sql` | ARCH-DEC-014 / RISK-02 | Owner-rights views, anon grant | deferred | HLD; data architecture | Needs DEV probe | DEF/REM |
| backbone section 8 + coordinator update | ARCH-DEC-012 | Isolated QA harness `adlc/qa-harness/`, portal read-only | user-confirmed | HLD Testability posture | Portal live | 02.03 |
| repo (no CI config) | ARCH-DEC-013 | Hosted CI deferred | deferred | HLD Decision Log | | qa-architect |

## Dialog Proposal Ledger

| Proposal ID     | Finding ID     | Scope Lane    | Operation          | Target Artifact Or Path | Approval Required | Decision | Evidence |
| --------------- | -------------- | ------------- | ------------------ | ----------------------- | ----------------- | -------- | -------- |
| not-applicable | not-applicable | not-applicable | not-applicable | not-applicable | no | not-applicable | direct run |

## Notes

- Requirements and flow folders were empty; REQ/FLOW/NFR IDs from the backbone are used as primary trace keys.
- No portal file was modified (portal live constraint).

## Govern Rollup Signals

- Requirement IDs touched:
  - REQ-001 to REQ-033; NFR-001 to NFR-008
- Flow IDs touched:
  - FLOW-001 to FLOW-011
- Feature IDs touched:
  - F01 to F13
- Screen mock IDs touched:
  - not-applicable
- Slice IDs touched:
  - S00 to S13 (stack mapping only); CS-001-automated-quality-gate (testability posture)
- Evidence paths for Govern:
  - `stages/design/architecture-hld/high-level-design.md`
  - `stages/design/architecture-hld/security-strategy.md`
  - `stages/design/architecture-hld/integration-architecture.md`
  - `stages/design/architecture-hld/mongodb-data-architecture.md`
