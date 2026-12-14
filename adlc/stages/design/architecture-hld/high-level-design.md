# High-Level Design

## Purpose

Use this document to capture the authoritative architecture baseline for the engagement before detailed solutioning begins.

This artifact exists to converge major architectural decisions across the applicable solution architect, QA, integration, and data perspectives so downstream `stages/design/solution/solution.md`, planning, prompting, and implementation do not invent foundational structure locally.

Project: Levisa Capital invoice factoring portal (client Levisa Capital, customer RZR Inc, debtor Ryder System via Docufree). Delivery mode: brownfield as-built baseline plus governed change (CR-001 automated quality gate). This HLD documents the architecture that already runs on PROD `fhmdtbvpjqftwsbdihcu` (`main`) and DEV `zwvjkhtehkpdjjrfyhhv` (`develop`), and fixes it as the binding baseline for Solution Design, Develop, Test and Govern.

## Ownership

- Canonical owner: `solution-architect`
- Required specialist inputs when relevant:
  - `qa-architect`
  - `integration-architect`
  - `data-architect`
  - selected datastore specialist, such as `mongodb-data-architect`, `postgres-data-architect`, or `mssql-data-architect`

Contributors used in this run: `enterprise-architect` (engagement and environment posture), `integration-architect` (see `integration-architecture.md`), `data-architect` with `postgres-data-architect` specialist (see `mongodb-data-architecture.md`, which documents PostgreSQL), `security-agent` (see `security-strategy.md`), `qa-architect` (testability posture only; QA Strategy is produced separately by 02.03).

## What Belongs Here

- engagement type and scope posture
- primary architecture owner for the engagement
- stack selection and approved technology set
- application architecture style
- workspace or repository topology
- major runtime roles
- major system, integration, and data boundaries
- major security, QA, deployment, and toolchain decisions
- key constraints, assumptions, risks, and rejected alternatives

## What Does Not Belong Here

- detailed route trees
- detailed component structure
- detailed service or repository layouts
- slice decomposition
- feature-prompt implementation detail
- detailed test execution planning

## Required Coverage

Each completed HLD should cover:

1. engagement context
2. scope and capability summary
3. stack and technology decisions
4. architecture style
5. workspace topology
6. runtime roles and deployment shape
7. major frontend, backend, data, and integration boundaries
8. quality and security posture
9. key tooling decisions
10. risks, assumptions, constraints, and rejected alternatives

### 1. Engagement Context

- Engagement type: brownfield retro-application of ADLC 2.1.0 to a live, single-tenant B2B portal, plus one governed change (CR-001, change slice `CS-001-automated-quality-gate`).
- Business: Levisa Capital advances 97% of RZR Inc invoices (factoring) and collects from Ryder System. Levisa margin is `fn_factoring_rate()` = 3%.
- Actors: ACT-ADMIN (Brian, admin portal), ACT-CUSTOMER (RZR user, customer portal), ACT-RZR-MAILBOX (RZR approver replying by email), ACT-RYDER (Ryder via Docufree, email only), ACT-SYSTEM (pg_cron plus edge functions), ACT-N8N (legacy n8n until cutover).
- Current state (2026-12-14): PROD go-live steps 1 to 3 done on 2026-12-02 (secrets, 9 automation migrations, 20 functions deployed, Connections 8 of 8 green); n8n deactivation, `develop` to `main` merge and steps 4 to 8 are still open per `levisa-GO_LIVE-2026-12-14.md`.

### 2. Scope And Capability Summary

Thirteen features F01 to F13 (backbone section 5) covering REQ-001 to REQ-033 and NFR-001 to NFR-008: authentication and role routing; document upload and AI extraction; customer advance request; admin Master invoice management; dashboard and audit to-dos; cheques and payment matching; Upload Review; lifecycle automation engine (email outbox, scheduler, mailbox polling); alerts, connections and notifications; audit logs; past and deleted invoices; How It Works guide; legacy ingest API. Shared foundation slice S00. Invoice lifecycle enum is kept as-is: Uploaded, Eligible, Payment Requested, Ready for Payment, Advance Confirmed, Advance Agreed, Advance Paid, Submitted to Ryder, Acknowledged, Resubmitted, Paid, Void, Cancelled.

### 3. Stack And Technology Decisions

See `## Stack Decision Checkpoint` below. Summary: React 19 plus Vite 8 SPA (plain JS/JSX, inline styles with `src/tokens.js`, lucide-react, recharts, vite-plugin-pwa); Supabase Edge Functions on Deno TypeScript plus Postgres functions/triggers plus pg_cron; Supabase Postgres 15 with Storage and Vault; Supabase Auth email+password with `profiles.role` and RLS; Vercel for the frontend and Supabase Cloud for DEV and PROD.

### 4. Architecture Style

- Backend-as-a-Service, database-centric architecture. Postgres is the system of record and also carries business rules that must hold regardless of caller: generated columns (`advance_amount`, `factoring_fee`), status timeline trigger, generic audit trigger, advance-number trigger, audit to-do triggers, dashboard SQL functions.
- Thin serverless command layer: every privileged write goes through a Deno edge function (one function per command, shared modules in `supabase/functions/_shared/`), which verifies the caller and then writes with the service-role client.
- Reads from the SPA go straight to PostgREST with the anon key and the user JWT; RLS is the read authorization boundary.
- Asynchronous automation is an outbox plus polling design: pg_cron calls edge functions through `invoke_edge_function()` (pg_net plus Vault); `email_outbox` with a unique `dedupe_key` makes sends idempotent; status changes that depend on email delivery happen in after-send hooks (`_shared/emailHooks.ts`). Each job has an `app_settings.automation` switch: off, dry_run, live.

### 5. Workspace Topology

Single git repository (`main` = PROD, `develop` = DEV/Vercel Preview): `src/` (SPA), `supabase/functions/` (20 functions plus `_shared/`), `supabase/migrations/` (hand-applied SQL, DEV first then PROD), `scripts/clone-prod-to-dev.ps1`, `deploy-functions.ps1`/`.sh`, `docs/GO_LIVE.md`, `adlc/` (this workbench). No monorepo tooling; one `package.json` for the frontend; each edge function has its own `deno.json` import map.

### 6. Runtime Roles And Deployment Shape

| Runtime role | Where it runs | Trigger |
|---|---|---|
| SPA (admin + customer portals, PWA) | Vercel (Production from `main`, Preview from `develop`) | Browser |
| User command functions (process-document, review-document, submit-advance-request, delete-invoice, admin-delete-invoices, restore-invoice, mark-invoice-status, send-to-ryder, toggle-audit-todo, fix-cheque-lines, approve-batch, match-confirmation) | Supabase Edge Runtime (Deno) | User JWT; `verify_jwt = true` plus `requireRole()` |
| Scheduled machine functions (send-emails every 2 min, poll-mailbox every 5 min, scheduler every 10 min, check-connections hourly at :07) | Supabase Edge Runtime | pg_cron via `invoke_edge_function()` with `x-internal-secret`; admins may also trigger them with a JWT |
| One-time / legacy machine functions (import-drive-files; ingest-invoice, ingest-check, ingest-confirmation) | Supabase Edge Runtime | Internal secret or admin JWT; service-role bearer from n8n |
| Database rules | Supabase Postgres 15 | Triggers, SQL functions, RLS |
| External services | Gmail SMTP, Composio, Gemini, Docufree downloader, converter, n8n | Outbound HTTPS/SMTP from functions; n8n inbound until cutover |

### 7. Major Boundaries

- Frontend boundary: the SPA only holds the anon key and the user session; it never writes privileged rows directly; all file links go through `src/lib/files.js` (signed Storage URLs, 1 hour TTL, Drive link fallback). Customer UI is Ryder-free (`customerStatus()` in `src/tokens.js`).
- Backend boundary: edge functions are the only mutation path that bypasses RLS; shared guard `supabase/functions/_shared/auth.ts` (`requireRole`, `isInternalCall`).
- Data boundary: Postgres tables with RLS on every table; customer scope = `clients.owner_id = auth.uid()`; admin scope = `current_user_role() = 'admin'`; Storage buckets `invoices` (path `client_id/uploads/...`) and `cheques` (admin only).
- Integration boundary: all third-party calls originate in `_shared/` adapters (`mailer.ts`, `composio.ts`, `gemini.ts`, `files.ts`); see `integration-architecture.md`.

### 8. Quality And Security Posture

- Security: see `security-strategy.md`. Supabase Auth email+password, RLS role isolation (NFR-001), service-role and internal-secret machine auth, secrets only in function secrets and Vault (NFR-008), DEV-only email safety secrets (NFR-004), append-only audit (NFR-007).
- Testability posture for 02.03: pure logic is concentrated in `_shared/*.ts` (extraction validators, mail parsing, line matching, auth guards) and in `src/lib/`, `src/hooks/`, `src/tokens.js`, which makes Deno and Vitest unit tests cheap. Browser journeys that need credentials and send live email stay manual UAT on DEV. The portal repo has no test runner, no test files and no `test` script (`package.json` has only dev, build, lint, preview), and it stays that way: because the portal is live, CR-001 places the whole quality harness in the isolated project `adlc/qa-harness/` (own `package.json`; tests in `tests/unit/`, `tests/component/`, `tests/deno/*_test.ts`, `tests/e2e/`; commands `npm test`, `npm run test:deno`, `npm run test:e2e`, `npm run quality` run inside `adlc/qa-harness`), which imports portal modules read-only.

### 9. Key Tooling Decisions

Build: Vite 8 (`npm run build`), ESLint 10 with react-hooks plugin (`npm run lint`, 84 pre-existing react-hooks errors recorded as baseline debt), Supabase CLI for function deploy (`deploy-functions.ps1`, default target DEV, `-Target prod` asks for confirmation), psql/SQL editor for migrations. QA tooling is decided by 02.03 and aligned with backbone section 8.

### 10. Risks, Assumptions, Constraints And Rejected Alternatives

Risks (solution-architect and security-agent review of the as-built code).

Constraint (user, 2026-12-14): the portal is LIVE; no change to portal code or config is made in this run. Portal files stay byte-identical to HEAD `8f2818b`. Every risk below is reported and planned only (DEF-0NN, REM-0NN with status blocked pending client approval, optional CR-002 and up with disposition deferred); none is fixed in this run.

- RISK-01 (high, security): `ingest-invoice`, `ingest-check`, `ingest-confirmation` run with `verify_jwt = false` and accept any token whose decoded `role` claim is `service_role` without verifying the JWT signature. A forged unsigned token could create invoices or mark cheque-matched invoices Paid. Mitigation candidate: verify the signature (or require the exact injected key or the internal secret), or delete the ingest functions at the planned n8n cutover (go-live step 8). Owner: security-agent; resolution trigger: client approval of a code change (planned as REM, possible CR-002) or retirement of ingest-* at go-live step 8.
- RISK-02 (high, security, to verify on DEV): views `v_invoices`, `v_kpi`, `v_audit_logs`, `v_cheques` are created without `security_invoker`, and `v_invoices` is granted `all` to `anon` and `authenticated`. Owner-rights views bypass table RLS, so customer or anon reads (and possibly writes through the auto-updatable `v_invoices`) may escape NFR-001. Only `v_audit_todos` uses `security_invoker = true`. Owner: postgres-data-architect plus security-agent; resolution trigger: DEV probe with the anon key, then a migration.
- RISK-03 (medium): legacy RLS policies `invoices: cust insert` and `batches: cust insert` let a customer insert rows directly through PostgREST, bypassing edge-function validation (status, amounts, batch numbering). Owner: security-agent.
- RISK-04 (medium, integration): Docufree downloader and converter are plain HTTP on raw IP addresses with no authentication; invoice PDFs transit unencrypted. Owner: integration-architect; client-owned services.
- RISK-05 (medium, operational): PROD cutover is half-done (n8n and portal both live for some flows); double-send or double-status risk is controlled only by `app_settings` switches and n8n deactivation order in `GO_LIVE.md`.
- RISK-06 (low): `supabase/config.toml` still lists `agree-advance` (no function folder exists; replaced by the RZR email reply) and local `enable_signup = true`; hosted signup setting must be checked so self-registered users cannot obtain a profile (default role `customer`, no client row, so data exposure is limited by RLS).
- RISK-07 (low, quality): no automated tests inside the portal repo; CR-001 adds them only in the isolated `adlc/qa-harness/`; portal lint baseline has 84 pre-existing react-hooks errors that are recorded, not fixed.

Assumptions: single customer (RZR) and single debtor (Ryder) for this cycle; Supabase free tier on DEV, no Supabase Pro; the user delegated ADLC decision answers to this run (recorded as user-confirmed, delegated).

Constraints: status enum must not be renamed; no Tailwind, tokens only; no TypeScript in the frontend; Supabase MCP in this environment points at an unrelated project, so database facts come from migration source, not live queries; SMTP ports 25/587 are blocked on Supabase, so port 465 implicit TLS is used.

Rejected alternatives: keeping n8n as the automation engine (replaced by portal automation decision of 2026-11-24); a custom Node/Express API server (no benefit over edge functions for this scale); MongoDB document storage (relational lifecycle, joins, RLS and SQL reporting are core); separate microservices per domain (operational overhead for a one-customer portal).

## Source Context

Record the primary source artifacts and methodology contracts used for the current run.

| Source | Role In HLD | Notes |
|---|---|---|
| `shared/adlc-tech-stack-decision-contract.md` | Stack taxonomy, status vocabulary, specialist contribution model | Canonical IDs backend-node-typescript, backend-python, backend-dotnet, backend-java, datastore-mongodb, datastore-postgres, datastore-mssql used below (Tech Stack Decision Contract). |
| `stages/plan/requirements/` | Primary interpreted project intent | Folder had no generated artifact at run time; requirement IDs REQ-001 to REQ-033 and NFR-001 to NFR-008 taken from the binding run backbone `docs/levisa-adlc-run-backbone.md` section 3. |
| `stages/design/flow/` | Primary process and experience flow intent | Folder had no generated artifact at run time; FLOW-001 to FLOW-011 taken from the backbone section 4. |
| `stages/00-project-intake/intake-analysis/intake-analysis.md` | Raw-source routing map | Not present at run time; raw-source review authorised by the backbone, which names the primary intake sources. |
| `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` | Authoritative project charter | Stack, environments, automation charter, data facts, function inventory. |
| `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md` | Cutover state and rollback | Go-live progress as of 2026-12-02. |
| `stages/00-project-intake/sources/uploads/documents/levisa-SUPABASE_SETUP-2026-12-14.md`, `levisa-README-2026-12-14.md` | Setup and environment context | |
| `stages/00-project-intake/codebase/README.md` and repo code | As-built evidence | `supabase/functions/_shared/auth.ts`, `supabase/config.toml`, `supabase/migrations/*.sql`, `supabase/functions/.env.example` (names only), `src/lib/supabase.js`, `src/lib/files.js`, `package.json`. |

## Stack Decision Checkpoint

Use this section to record the architecture stack decisions that govern Solution Design, Develop, Test, Govern, and dashboard status. Do not infer stack choices from agent names, template names, or prior project convention.

Architecture foundation recommendation table (decision surface; all rows are the as-built stack stated in the charter and resolved as user-confirmed, delegated to this run):

| Architecture Component | Recommended Option | Options Considered | Tool / Platform Names |
| --- | --- | --- | --- |
| Frontend / user experience surface | Browser SPA with two role portals, installable PWA | React SPA; server-rendered app; native app | React 19, Vite 8, lucide-react, recharts, vite-plugin-pwa |
| Backend / service layer | Serverless command functions plus database rules | backend-node-typescript (Deno TypeScript variant); backend-python; backend-dotnet; backend-java | Supabase Edge Functions (Deno), PL/pgSQL triggers, pg_cron |
| Datastore / persistence | Managed PostgreSQL with object storage and secrets vault | datastore-postgres; datastore-mongodb; datastore-mssql | Supabase Postgres 15, Supabase Storage, Supabase Vault |
| Identity and access management | Managed email+password auth, role from profiles, RLS | Supabase Auth; external IdP; custom auth | Supabase Auth (GoTrue), RLS, `current_user_role()` |
| Hosting / runtime deployment | Managed hosting, two environments | Vercel plus Supabase Cloud; self-hosted | Vercel, Supabase Cloud (DEV and PROD) |
| Integration / interoperability | Outbound adapters from shared modules; inbound email via polling | n8n workflows; portal edge functions | SMTP (Gmail), Composio, Gemini API, Docufree downloader, converter |
| Notifications / communications | Email outbox plus in-app role-targeted notifications | n8n Gmail nodes; outbox | `email_outbox`, `notifications`, NotificationBell |
| Workflow / orchestration | pg_cron timers plus status after-send hooks | n8n waits; pg_cron | pg_cron, pg_net, `invoke_edge_function()` |
| AI / automation capabilities | LLM extraction with deterministic validation gate | Gemini; manual entry | Gemini 2.5 flash with pro fallback, SheetJS |
| File/document storage | Private buckets with signed URLs | Google Drive; Supabase Storage | Storage buckets `invoices`, `cheques` |
| Configuration / secrets management | Function secrets plus Vault; runtime settings table | env files; Vault | Supabase function secrets, Vault, `app_settings` |
| Observability / auditability | DB audit trail plus job, outbox, mailbox and connection logs | external APM; in-DB logs | `audit_logs`, `invoice_timeline`, `job_runs`, `connection_status` |
| Reporting / analytics | Native SQL dashboard functions | external BI; native | `dashboard_metrics()`, recharts |
| DevOps / CI/CD posture | Git-branch environments, manual migrations, scripted deploy | CI pipeline; manual | Vercel Git integration, `deploy-functions.ps1`, psql |
| Testing and quality architecture posture | Isolated local quality harness `adlc/qa-harness/` introduced by CR-001, zero portal changes | none; local gate; hosted CI | decided in 02.03 qa-strategy.md |

Checkpoint record (SAA Checkpoint Response Block, resolved):

```text
Decision Checkpoint
- checkpointId: ARCH-CP-001
- activityId: 02.02
- decisionClass: architecture-foundation
- status: user-confirmed
- decisionQuestion: Confirm the as-built stack (React SPA, Supabase Edge Functions on Deno TypeScript, Supabase Postgres, Supabase Auth with RLS, Vercel plus Supabase Cloud) as the binding architecture baseline.
- whyItMatters: Every downstream slice, test tool and governance rollup depends on these choices; the product already runs on them.
- recommendationTable: see the Architecture Component table above.
- optionsConsidered:
  - keep-as-built: retain the running stack - zero migration cost, matches charter
  - re-platform: Node/Express or Python API plus separate DB - no requirement drives it, high risk
- recommendedOption: keep-as-built
- rationale: charter and code state the stack explicitly; brownfield baseline.
- sourceEvidence:
  - stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md
  - docs/levisa-adlc-run-backbone.md section 7
- deferralImpact: none; decision resolved.
- allowedResponses: confirm | override | defer | mark-externally-blocked | not-applicable
- recordingTarget: high-level-design.md Stack Decision Checkpoint and Decision Log; run-record triplet
User response disposition: confirm (delegated: the user instructed the run to answer ADLC questions from project knowledge).
```

### Stack Decision Matrix

Use canonical option IDs from `shared/adlc-tech-stack-decision-contract.md`.

| Capability / Component | Decision Class | Recommended Option | Options Considered | Tool / Technology Names | Selection Status | Rationale | Decision Owner | Downstream Impact | Specialist Contributors |
|---|---|---|---|---|---|---|---|---|---|
| Frontend / user experience surface | `frontend` | frontend-react: React SPA, plain JS/JSX, inline styles from `src/tokens.js` | React SPA (as-built); Angular; server-rendered | React 19.2, Vite 8, react-router-dom 7, lucide-react, recharts 3, vite-plugin-pwa, xlsx 0.20.3 (CDN tarball) | `selected` | As-built per charter and `package.json`; NFR-002, NFR-003, NFR-005 | solution-architect (user-confirmed, delegated) | 02.05 UI architecture, 02.07 mocks, Vitest/RTL in 02.03, all UI slices | frontend-ui-designer |
| Backend / service layer | `backend-runtime` | backend-node-typescript (Deno TypeScript runtime variant on Supabase Edge Functions) plus PL/pgSQL | `backend-node-typescript`; `backend-python`; `backend-dotnet`; `backend-java`; `backend-selection-pending` | Supabase Edge Functions (Deno), `@supabase/supabase-js` 2 via npm specifier, PL/pgSQL, pg_cron | `selected` | As-built; TypeScript on Deno is closest to backend-node-typescript. backend-python: not-applicable; backend-dotnet: not-applicable; backend-java: not-applicable (no source or requirement names them) | solution-architect (user-confirmed, delegated) | `deno test` in `adlc/qa-harness/tests/deno/` importing `_shared/` read-only; 03.01 slice mapping | node-solution-architect (Deno variant), integration-architect |
| Datastore / persistence | `datastore` | datastore-postgres (Supabase Postgres 15) with Storage and Vault | `datastore-mongodb`; `datastore-postgres`; `datastore-mssql`; `datastore-selection-pending` | Supabase Postgres 15, RLS, triggers, views, pg_cron, pg_net, Supabase Storage, Supabase Vault | `selected` | As-built; relational lifecycle, joins, RLS, SQL dashboard. datastore-mongodb: not-applicable; datastore-mssql: not-applicable | data-architect with postgres-data-architect (user-confirmed, delegated) | Migrations hand-applied DEV then PROD; data-quality tests on validators; DEV clone for test data | postgres-data-architect |
| Identity and access management | `identity-access` | Supabase Auth email+password; role from `profiles.role`; RLS; service-role in functions; internal secret for cron | Supabase Auth (as-built); external IdP; custom auth | Supabase Auth (GoTrue), `on_auth_user_created`, `current_user_role()`, `_shared/auth.ts` | `selected` | Charter: native email+password only, no custom auth | security-agent (user-confirmed, delegated) | security-strategy.md policies; RLS and guard tests | security-agent |
| Hosting / runtime deployment | `hosting-deployment` | Vercel for the SPA; Supabase Cloud DEV and PROD projects | Vercel plus Supabase Cloud (as-built); self-hosted | Vercel (Production, Preview), Supabase Cloud `zwvjkhtehkpdjjrfyhhv` (DEV), `fhmdtbvpjqftwsbdihcu` (PROD) | `selected` | As-built; NFR-004 environment separation | enterprise-architect (user-confirmed, delegated) | 06 Deploy release readiness, GO_LIVE runbook | release-readiness-agent |
| Integration / interoperability | `integration` | Shared adapter modules; outbox for email; polling for inbound mail; legacy n8n until cutover | n8n-centred (legacy); portal-centred (as-built) | SMTP Gmail 465, Composio v3 API, Gemini API, Docufree downloader, converter service, n8n | `selected` | Charter 2026-11-24 automation decision | integration-architect (user-confirmed, delegated) | integration-architecture.md contracts; mocked adapter tests | integration-architect |
| Testing and quality architecture posture | `qa-testability` | Isolated quality harness `adlc/qa-harness/` (CR-001, portal read-only) plus manual UAT on DEV | none; local gate; hosted CI | Detailed in 02.03 `qa-strategy.md` (Vitest, Testing Library, deno test, playwright-core, axe-core) | `selected` | Backbone section 8; portal is live so no test files are added to the portal repo | qa-architect (user-confirmed, delegated) | 03.01 test obligations, 05 Test slices TS-01 to TS-08 | qa-architect |

Rejected or not-applicable canonical options, stated explicitly: backend-python not-applicable; backend-dotnet not-applicable; backend-java not-applicable; datastore-mongodb not-applicable; datastore-mssql not-applicable. No option is selection-pending.

### Specialist Contributor Plan

| Specialist | Activation Trigger | Contribution Expected | Status |
|---|---|---|---|
| `data-architect` | Datastore, logical data, migration, reference data, reporting, or reconciliation concerns are material | Datastore-neutral data posture and downstream data obligations | contributed: `mongodb-data-architecture.md` (PostgreSQL content) |
| `integration-architect` | Integration boundaries, APIs, events, files, batch, adapters, or external systems are material | Integration posture and downstream contract obligations | contributed: `integration-architecture.md` |
| `security-agent` | Identity, authorization, session, secrets, audit, compliance, or threat concerns are material | Security posture and implementation-significant policy decisions | contributed: `security-strategy.md`, RISK-01 to RISK-03 |
| `qa-architect` | Validation capability, tool choice, evidence, or release-readiness implications are material | QA/testability posture and downstream evidence obligations | testability posture recorded here; full strategy in 02.03 |
| Stack specialist | Backend/runtime or datastore stack is selected or materially considered | Stack-specific risks, constraints, and implementation guidance | postgres-data-architect contributed (RLS, views, migrations); node-solution-architect consulted for Deno variant (per-function `deno.json`, npm specifiers) |
| `enterprise-architect` | Environment, hosting and engagement posture | DEV/PROD separation, cutover posture | contributed via sections 1, 5, 6 |

### Downstream Stack Consumption

| Downstream Consumer | Binding Stack Inputs | Required Handling |
|---|---|---|
| `02.05 Solution Design` | Selected frontend, backend/runtime, datastore, IAM, hosting, integration, QA/testability, and security decisions | Treat selected decisions as binding; do not reopen unless sources conflict or user requests revision. |
| `03.01 Develop Slice Execution Plan` | Selected stack and unresolved stack dispositions | Map each implementation slice to stack-specific constraints, tests, package structure, and evidence obligations. |
| `03.02 Slice Execution Records` | Slice-level stack obligations | Preserve obligations and blockers per slice. |
| `03.03 Implement Slice` | Selected stack conventions and unresolved blockers | Implement only with approved stack choices; do not substitute Node or datastore defaults unless selected. |
| `05 Test` | Stack-specific validation capability and tooling implications | Select and execute stack-appropriate unit, component, API, integration, migration, security, performance, and evidence tooling. |
| `09 Govern` | Stack decision trace and evidence disposition | Roll up selected stack, specialist contribution, evidence, waivers, blockers, and release impact. |
| Dashboard | Selected stack and unresolved decisions | Display selected and pending stack status without implying completion when selection remains open. |

Project-specific handling: 02.05 keeps the edge-function-per-command pattern and `_shared/` adapters; 03.01 maps S00 to S13 and CS-001 to these layers; 05 Test runs everything from the isolated harness `adlc/qa-harness/`: Vitest plus jsdom (`tests/unit/`) and Testing Library (`tests/component/`) importing `src/` read-only, `deno test` (`tests/deno/*_test.ts`) importing `supabase/functions/_shared/` read-only, playwright-core plus axe-core (`tests/e2e/`) against `vite preview` for the login smoke; 03.03 must not modify portal files; 09 Govern rolls up RISK-01 to RISK-07 as open, reported-not-fixed architecture risks.

## Decision Log

Record material architecture decisions required to make this HLD authoritative for downstream Solution Design. Do not leave ordinary architecture choices as unexplained `TBD`s; every open item below names an owner and a resolution trigger.

`Status` must use one of: `resolved`, `inferred`, `user-confirmed`, `selection-pending`, `externally-blocked`, `deferred`, `not-applicable`.

| Decision ID | Decision Area | Decision | Options Considered | Recommendation | Final Decision | Status | Source / Rationale | Owner / Resolution Trigger | Downstream Impact |
|---|---|---|---|---|---|---|---|---|---|
| `ARCH-DEC-001` | stack | Frontend framework | React SPA; Angular; SSR | React 19 + Vite 8 SPA, PWA | React 19 + Vite 8 SPA, PWA | user-confirmed | Charter, `package.json`; delegated confirmation | solution-architect | 02.05, 02.07, 02.03 component tooling |
| `ARCH-DEC-002` | stack | Backend runtime | backend-node-typescript; backend-python; backend-dotnet; backend-java | backend-node-typescript (Deno variant) | Supabase Edge Functions on Deno TypeScript plus PL/pgSQL | user-confirmed | Charter, `supabase/functions/` | solution-architect | `deno test`, deploy scripts |
| `ARCH-DEC-003` | data | Datastore | datastore-postgres; datastore-mongodb; datastore-mssql | datastore-postgres | Supabase Postgres 15 + Storage + Vault | user-confirmed | Charter, `supabase/migrations/` | data-architect | data architecture, migrations, data-quality tests |
| `ARCH-DEC-004` | security | Identity and access | Supabase Auth; external IdP; custom | Supabase Auth email+password, profiles.role, RLS | As recommended | user-confirmed | Charter Authentication section | security-agent | security-strategy.md, F01 |
| `ARCH-DEC-005` | deployment | Hosting and environments | Vercel + Supabase Cloud; self-hosted | Vercel + Supabase Cloud DEV and PROD | As recommended | user-confirmed | Charter Portal automation / Environments | enterprise-architect | 06 Deploy, GO_LIVE |
| `ARCH-DEC-006` | architecture style | Write path | direct PostgREST writes; edge functions | Edge function per command with service role | As recommended | resolved | Charter Key Patterns | solution-architect | all mutation slices |
| `ARCH-DEC-007` | integration | Automation engine | n8n; portal edge functions + pg_cron | Portal automation, n8n legacy until cutover | As recommended | resolved | Charter 2026-11-24 decision; GO_LIVE | integration-architect | F08, F13, go-live |
| `ARCH-DEC-008` | integration | Email delivery | Gmail API via Composio; SMTP | SMTP port 465 via outbox with dedupe_key and after-send hooks | As recommended | resolved | `_shared/mailer.ts`, `20261124000001_email_outbox.sql` | integration-architect | F08 tests |
| `ARCH-DEC-009` | data | Status enum | migrate to new enum; keep | Keep existing enum (plus Advance Agreed) | Keep | resolved | Charter Status enum note | data-architect | all slices |
| `ARCH-DEC-010` | data | Business numbers in DB | app-computed; DB-computed | Generated columns, triggers, SQL dashboard functions | As recommended | resolved | migrations 20260619000001, 20261013000001 | postgres-data-architect | data-quality validation |
| `ARCH-DEC-011` | security | Machine authentication | service-role bearer; internal secret | Internal secret for cron; service-role only for legacy ingest | As recommended; RISK-01 open | resolved | `_shared/auth.ts`, ingest functions | security-agent; resolution trigger: go-live step 8 or client-approved CR (not fixed in this run) | F13, security tests |
| `ARCH-DEC-012` | QA | Testability posture | none; local gate; hosted CI | Isolated harness `adlc/qa-harness/` via CR-001, hosted CI deferred | Isolated local harness, portal read-only | user-confirmed | Backbone section 8 | qa-architect | 02.03, 05 Test |
| `ARCH-DEC-013` | deployment | Hosted CI pipeline | GitHub Actions; none | Defer hosted CI | No hosted CI this cycle | deferred | No CI config in repo; owner qa-architect; resolution trigger: after CR-001 gate is stable | qa-architect | 09 Govern evidence is local command output |
| `ARCH-DEC-014` | security | View RLS posture | keep owner-rights views; security_invoker | Verify on DEV, then switch views to security_invoker and revoke anon | Open finding RISK-02 | deferred | Migration source review; owner postgres-data-architect; resolution trigger: DEV probe | postgres-data-architect, security-agent | planned REM / deferred CR-002+ (portal live, no fix this run), security-validation |
| `ARCH-DEC-015` | stack | Reporting / BI | external BI; native SQL | Native SQL functions + recharts | As recommended | resolved | Charter Dashboard rebuilt | data-architect | F05 |
| `ARCH-DEC-016` | stack | Non-selected canonical options | backend-python, backend-dotnet, backend-java, datastore-mongodb, datastore-mssql | Mark not-applicable | not-applicable | not-applicable | No source names them; brownfield stack fixed | solution-architect | none |
| `ARCH-DEC-017` | ownership | Architecture ownership | specialist-owned; solution-architect-owned | solution-architect owns HLD; specialists contribute | As recommended | resolved | Tech Stack Decision Contract | solution-architect | 02.05 |
