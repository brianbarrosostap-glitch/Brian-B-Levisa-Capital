# Decision Checkpoint

## Source Context

- Register: `stages/change-control/change-register.md`.
- Impact analysis: `stages/change-control/impact-analysis/change-impact-analysis.md`.
- Binding backbone: `docs/levisa-adlc-run-backbone.md` sections 9 and 14 (client decision 2026-12-14).
- Contract: `shared/change-decision-checkpoint-contract.md`, `activity-contracts/01-03-change-decision-checkpoint.contract.json`.
- Path note: the prompt suggests per-CR folders; the executable contract fixes the singleton path `stages/change-control/decisions/decision-checkpoint.md`, so all three CR decisions are recorded here.
- Owner: governance-agent. Date: 2026-12-14 (+05:30).

## Change Request Summary

| CR ID | Title | Type | Priority |
|---|---|---|---|
| CR-001 | Isolated automated quality gate in `adlc/qa-harness/` | enhancement | high |
| CR-002 | Security remediation DEF-006, DEF-007 | security-hardening | critical |
| CR-003 | Functional and accessibility remediation DEF-001 to DEF-005, DEF-008 | defect-driven-change | high |
| CR-004 | Keep an existing `ryder_submitted_at` in ingest-confirmation (DEF-009) | defect-driven-change | medium |

## Impact Analysis Summary

- CR-001: no runtime change; new validation scope across TS-01 to TS-08; release risk low; recommended replay depth `test-replay`; open observation HARNESS-OBS-01 (e2e allows Supabase GET requests while root `.env` targets PROD).
- CR-002: release risk critical (confirmed anon read exposure on PROD of `v_invoices` 361 rows, `v_cheques` 211, `v_audit_logs` 5631; unsigned token accepted by ingest-*); fix would be `develop-replay`.
- CR-003: release risk medium (DEF-003 empty reply may approve an advance; DEF-004 accessibility critical; DEF-008 high advisory in an unused dependency); fix would be `develop-replay`.
- CR-004: release risk low; one file in S13 (`supabase/functions/ingest-confirmation/index.ts`, 3 insertions, 2 deletions); replay depth `slice-local`; retest TS-04-api-contract on DEV after deploy.

## Decision Required

1. Accept CR-001 and fix its replay depth and isolation constraint.
2. Decide CR-002 and CR-003: remediate on the live portal, or not.
3. Decide CR-004: apply the DEF-009 fix to the live portal's ingest-confirmation function, or not.

## Options Considered

| CR ID | Option | Summary | Trade-off |
|---|---|---|---|
| CR-001 | A. Add tests inside the portal (root `package.json`, `src/__tests__`) | Conventional layout | Changes portal files and lockfile on a live system; rejected by the user constraint |
| CR-001 | B. Isolated harness under `adlc/qa-harness/` importing portal code read-only | Zero portal change; own package.json and node_modules | Selected. Cost: alias plumbing, one React copy resolved from the root |
| CR-001 | C. Manual testing only | No tooling | Not repeatable; no gate for later changes |
| CR-002 | A. Accept and remediate DEV first, then PROD | Closes critical exposure | Needs a code and database change on the live portal |
| CR-002 | B. Defer pending further review | Keeps the option open | Leaves exposure open without an owner decision |
| CR-002 | C. Reject and accept the risk | No change | Exposure stays live; owner must carry the risk |
| CR-003 | A. Accept and fix | Removes functional and a11y defects | Code change on the live portal |
| CR-003 | B. Reject and accept the risk | No change | Defects remain; quality gate stays red on DEF-004 |
| CR-004 | A. Approve the 3-line fix, deploy DEV first | Days-out anchor kept | Small code change on a live legacy endpoint |
| CR-004 | B. Reject and accept the risk | No change | Days-out and overdue keep resetting at confirmation |

## Recommendation

- CR-001: Option B, accepted with replay depth `test-replay`.
- CR-002: the governance-agent and security-agent recommendation was Option A (remediate, DEV first), because DEF-006 is confirmed on PROD.
- CR-003: recommendation was Option A for DEF-003 and DEF-004 at minimum; the others are low.
- CR-004: Option A (approve, DEV first, then PROD after retest).
- The recommendation does not replace the owner decision; the recorded decision below is the client's.

## Recorded Decision

| Field | CR-001 | CR-002 | CR-003 | CR-004 |
|---|---|---|---|---|
| Change Request ID | CR-001 | CR-002 | CR-003 | CR-004 |
| Decision | accepted | rejected — accepted risk | rejected — accepted risk | approved |
| Recommended Option | B (isolated harness) | A (remediate DEV first) | A (fix DEF-003, DEF-004 first) | A (approve, DEV first) |
| Options Considered | A, B, C | A, B, C | A, B | A, B |
| Rationale | User directed the ADLC run and confirmed "no portal code change"; that is why CR-001 is isolated in `adlc/qa-harness/` | Client (user, 2026-12-14): "ignore these known risks, we can avoid it". The portal is live and no code or database change is approved. | Same client decision | User, 2026-12-14: "okay you can fix this" (backbone section 15). Small, reversible change in one legacy function; corrects days-out math |
| Approved Replay Depth | test-replay | not-applicable (rejected) | not-applicable (rejected) | slice-local |
| Waiver / Accepted Risk | none for the change itself; HARNESS-OBS-01 recorded as a follow-up | Accepted risk: DEF-006, DEF-007; REM-006, REM-007 waived | Accepted risk: DEF-001 to DEF-005, DEF-008; REM-001 to REM-005, REM-008 waived | none; no backfill of already-overwritten rows (out of scope) |
| Decision Owner | User (delivery lead), user-confirmed | Client (Brian Barroso), relayed by the user | Client (Brian Barroso), relayed by the user | User (delivery lead) relaying the client, user-confirmed |
| Decision Date | 2026-12-14 | 2026-12-14 | 2026-12-14 | 2026-12-14 |
| User response disposition | user-confirmed | user-confirmed (accept risk) | user-confirmed (accept risk) | user-confirmed |

## Approved Replay Depth

| CR ID | Approved Replay Depth | Notes |
|---|---|---|
| CR-001 | test-replay | One change slice `CS-001-automated-quality-gate`; portal must stay byte-identical to HEAD `8f2818b`; Govern refresh follows |
| CR-002 | not-applicable | Rejected. If reopened, the impact analysis proposes develop-replay |
| CR-003 | not-applicable | Rejected. If reopened, the impact analysis proposes develop-replay |
| CR-004 | slice-local | One change slice `CS-002-ingest-confirmation-submitted-at` (REM-009); only `supabase/functions/ingest-confirmation/index.ts` changes; deploy DEV first, PROD with `-Target prod` after approval; retest TS-04-api-contract |

## Waiver Or Accepted Risk

| Item | Owner | Rationale | Expiry Or Follow-up | Release Impact |
|---|---|---|---|---|
| CR-002 accepted risk (DEF-006 anon read via views; DEF-007 unsigned service_role claim) | Client (Brian Barroso) | Client decision 2026-12-14; live portal, no change approved | Resolution trigger: client reopens the risk. Natural review points: n8n cutover (go-live step 8 retires the ingest-* callers of DEF-007) and the next release | Not a release blocker by client decision; recorded in Govern What Risk Remains; critical severity unchanged |
| CR-003 accepted risk (DEF-001 to DEF-005, DEF-008) | Client (Brian Barroso) | Same decision | Resolution trigger: client reopens the risk; expected-failure tests stay as the retest path | Not a release blocker by client decision; `npm run quality` red on DEF-004 needs a recorded gate exception |
| HARNESS-OBS-01 (e2e smoke lets GET requests reach `*.supabase.co`; bundle uses root `.env` which targets PROD) | full-stack-feature-implementer | Harness hygiene inside CR-001 scope; no portal impact | Follow-up: abort all Supabase requests in `smoke.mjs` or point `.env` at DEV before the next e2e run | none on the portal |
| CR-004 residual: invoices overwritten before the fix keep the confirmation time | Client (Brian Barroso) | Backfill not requested; low impact | Follow-up only if the client asks for a data correction | none |

## Downstream Handoff

- 03.06 Change Slice Planning: plan exactly one slice, `CS-001-automated-quality-gate`, for CR-001. No slice for CR-002 or CR-003.
- 03.06 Change Slice Planning (CR-004, approved 2026-12-14): plan `CS-002-ingest-confirmation-submitted-at`; 03.05 records REM-009; Release Readiness lists the ingest-confirmation deploy as a pending item.
- 05.08 Change Validation and 09.02 Govern Rollup: list CR-002 and CR-003 under What Risk Remains as client-accepted risks (not release blockers), with owner and reopen trigger.
- Build quality gate (`stages/build/build-quality-gate.md`): record the DEF-004 accepted-risk exception against `npm run quality` and the DEF-008 accepted risk against `npm audit`.
