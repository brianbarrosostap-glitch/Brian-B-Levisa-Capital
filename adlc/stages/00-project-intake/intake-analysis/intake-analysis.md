# Intake Classification

Use this template to create or refresh the governed Project Intake classification artifact under `stages/00-project-intake/intake-analysis/intake-analysis.md`.

This artifact is a source-routing map, not a summarized substitute for the raw Project Intake sources. Downstream activities must read the relevant raw sources identified here before authoring Requirements, Flow, HLD, Experience Design, or QA Strategy outputs.

- Project: Levisa Capital invoice factoring portal (brownfield as-built baseline plus governed change CR-001).
- Classification date: 2026-12-14 (run `2026-12-14T14-40-00+05-30`).
- Owner: `business-analyst`.
- Intake root: `stages/00-project-intake/` (paths relative to `adlc/`). Repo-relative code paths such as `src/App.jsx` refer to the repository root, one level above `adlc/`.
- Codebase snapshot used to check source freshness: branch `main`, HEAD `8f2818b` (2026-12-14). `develop` has no commits that are not on `main`.
- Classification notes in this file are routing notes only. Source-stated facts are quoted by locator; they are not rewritten here as requirements, flows, architecture, or design rules.

## Source Inventory

| Source ID | Source Path | Source Type | Received Or Updated | Authority | Freshness | Status | Notes |
| --------- | ----------- | ----------- | ------------------: | --------- | --------- | ------ | ----- |
| `SRC-001` | `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` | document | 2026-12-14 (byte-identical copy of repo `CLAUDE.md`; newest internal dated note 2026-11-25) | binding | current (with internally superseded sections) | conflicting | Authoritative project charter. Dated sections were appended over time; later sections supersede earlier ones in several places (see INTAKE-GAP-001 to 009). Read the newest dated section first when two sections disagree. |
| `SRC-002` | `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md` | document | 2026-12-14 copy; content prepared 2026-11-24, progress block dated 2026-12-02 | supporting | stale (progress checklist) | conflicting | PROD cutover runbook from n8n to portal automation. Step list is current; the progress checklist lags the repo (see INTAKE-GAP-010). Contains no secret values; it names secret keys only. |
| `SRC-003` | `stages/00-project-intake/sources/uploads/documents/levisa-README-2026-12-14.md` | document | 2026-12-14 copy | reference | stale | excluded | Unmodified React plus Vite starter README. Carries no project-specific content. Only signal: React plus Vite scaffold origin. |
| `SRC-004` | `stages/00-project-intake/sources/uploads/documents/levisa-SUPABASE_SETUP-2026-12-14.md` | document | 2026-12-14 copy; content predates 2026-06-17 | reference | superseded | conflicting | Original greenfield setup guide (4 edge functions, placeholder demo users, `v_kpi`). Superseded by SRC-001 and the 20 deployed functions. Useful only for original table reference and the auth-user bootstrap concept. |
| `SRC-005` | `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt` | reference | 2026-12-14 (byte-identical to repo `src/pages/admin/HowItWorks.jsx` at HEAD `8f2818b`) | supporting | current | active | Plain-language admin guide shipped in the product. Best single statement of the as-built end-to-end lifecycle, email in/out, timings, statuses, and customer view. SRC-001 requires it to be updated whenever a flow, email, timing rule, or screen changes. |
| `SRC-006` | `stages/00-project-intake/codebase/README.md` | codebase | 2026-12-14 (snapshot HEAD `8f2818b`) | supporting | current | active | Codebase intake pointer and manifest. The live codebase is the repository root and is evidence of current behaviour, not of approved intent. Secrets are excluded. |
| `SRC-007` | `stages/00-project-intake/README.md` | other | 2026-12-14 | reference | current | excluded | Methodology placeholder describing intake folders. No project content. |
| `SRC-008` | `stages/00-project-intake/sources/uploads/data/` | data | not applicable (empty folder) | unknown | unknown | excluded | Empty. No data extracts, sample invoices, or sample cheques supplied. |
| `SRC-009` | `stages/00-project-intake/sources/uploads/design/` | design | not applicable (empty folder) | unknown | unknown | excluded | Empty. No `design.md`, global shell file, wireframe, mock, or visual handoff supplied. |
| `SRC-010` | `stages/00-project-intake/sources/uploads/integrations/` | integration | not applicable (empty folder) | unknown | unknown | excluded | Empty. No API specs for Composio, Gemini, Docufree, the PDF converter, SMTP, or n8n supplied; integration facts exist only inside SRC-001, SRC-002, SRC-005 and the code. |

## Classification Rules Applied

- Classification is limited to source relevance for Requirements Definition, Process And Experience Flow Design, Architecture Decisioning/HLD, Experience Design System, and lightweight QA Strategy routing.
- Classification does not approve, rewrite, summarize, or replace raw source content.
- Downstream agents must read the classified raw sources and cite the raw source paths for authored requirements, flows, HLD decisions, and experience design decisions.
- Sources marked `excluded`, `superseded`, `stale`, `conflicting`, or `unclear` require rationale before downstream use.
- Project-specific rules applied in this run:
  - Authority: SRC-001 is `binding` because it is the maintained project charter. Inside SRC-001, a later dated section (for example "Portal automation (added 2026-11-24)") outranks an earlier dated section on the same topic; this precedence is a routing hint and each case is logged as a conflict, not silently resolved.
  - Freshness: a source is `current` when it matches the codebase snapshot at HEAD `8f2818b`; `stale` when parts lag the repo; `superseded` when a newer binding source replaces it.
  - Confidence: `high` when the source agrees with the code, `medium` when it is partially contradicted or internally inconsistent, `low` when it is generic or superseded.
  - Codebase evidence (SRC-006 and the repo it points to) is evidence of as-built behaviour. Because this is a brownfield retro-application, downstream activities may document as-built behaviour, but must flag where code and SRC-001 disagree.
  - Secrets: no secret values were read or copied. `.env` and function secrets are out of intake by design (SRC-006).

## Downstream Relevance Matrix

| Source ID | Requirements | Flow | Architecture HLD | Experience Design | QA Strategy | Reason / Routing Notes |
| --------- | ------------ | ---- | ---------------- | ----------------- | ----------- | ---------------------- |
| `SRC-001` | yes | yes | yes | yes | yes | Binding charter: actors, lifecycle, statuses, functions, schema, RLS, UI conventions, design tokens, environments, operational gotchas. Internally inconsistent in places; read the newest dated section first. |
| `SRC-002` | partial | yes | yes | no | yes | Cutover sequence, job switches, DEV-only settings, rollback, environment separation, backup step. Not a requirements source except for operational constraints. |
| `SRC-003` | no | no | partial | no | no | Generic template; only confirms React plus Vite scaffold origin. |
| `SRC-004` | partial | no | partial | no | no | Superseded setup guide; read only for the original table reference and auth bootstrap concept, and only after SRC-001. |
| `SRC-005` | yes | yes | partial | yes | yes | As-built lifecycle steps 1 to 7, email in/out tables, statuses table, timings, customer view, admin screens. Shipped UI copy. |
| `SRC-006` | partial | partial | yes | partial | yes | Code map for evidence of current behaviour; use to verify SRC-001 claims. |
| `SRC-007` | no | no | no | no | no | Methodology placeholder. |
| `SRC-008` | no | no | no | no | no | Empty folder; record absence of test data in QA Strategy. |
| `SRC-009` | no | no | no | no | no | Empty folder; Experience Design must reconstruct from as-built UI and SRC-001 tokens. |
| `SRC-010` | no | no | no | no | no | Empty folder; integration contracts must be read from code and SRC-001. |

## Requirements-Relevant Sources

| Source ID | Source Path | Relevance Reason | Raw Evidence Locator | Authority | Confidence | Notes |
| --------- | ----------- | ---------------- | -------------------- | --------- | ---------- | ----- |
| `SRC-001` | `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` | business goal, user groups (admin, customer, RZR, Ryder), capabilities, constraints, non-goals ("Status enum — keep as-is", "Don't add new n8n dependencies") | "What This Is"; "OPERATIONAL NOTES"; "UI conventions added 2026-06-18"; "Two-stage advance flow"; "Notifications are ROLE-TARGETED"; "PO number"; "Dashboard rebuilt"; "Advance numbers"; "Audit to-dos + cheque search"; "Portal automation (added 2026-11-24)" incl. "Edge functions" table and "UI added"; "Authentication"; "Database Schema"; "Invoice Status Lifecycle"; "Key Patterns & Conventions" | binding | medium | Internally superseded sections; see INTAKE-GAP-001 to 009. |
| `SRC-005` | `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt` | as-built capability statements, business rules (97%, 60-day due date, 12h, 7 days, 48h, 3 sends or 7 days), acceptance notes | Sections `s1` to `s7`; `emails`; `you`; `customer`; `statuses`; `settings` (approx. lines 445 to 630) | supporting | high | Matches code at HEAD `8f2818b`. |
| `SRC-002` | `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md` | operational constraints (DEV-only secrets and settings never on PROD, job switches, n8n parity, rollback) | "1. PROD function secrets"; "5. Mailbox"; "6. Timed jobs"; "Rollback" | supporting | medium | Progress checklist is stale. |
| `SRC-006` | `stages/00-project-intake/codebase/README.md` | pointer to current behaviour evidence for brownfield as-built requirements | "Codebase Manifest" | supporting | high | Evidence, not intent. |
| `SRC-004` | `stages/00-project-intake/sources/uploads/documents/levisa-SUPABASE_SETUP-2026-12-14.md` | historical original scope (4 functions) | "Edge Function Summary"; "Table Reference" | reference | low | Superseded; do not derive requirements from it alone. |

## Flow-Relevant Sources

| Source ID | Source Path | Relevance Reason | Raw Evidence Locator | Authority | Confidence | Notes |
| --------- | ----------- | ---------------- | -------------------- | --------- | ---------- | ----- |
| `SRC-005` | `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt` | actor sequence and current behaviour for upload, advance request, RZR reply, auto-paid, Ryder submission and resends, Docufree confirmation, cheques, exception paths | Sections `s1` to `s7`, `emails`, `you`, `statuses` | supporting | high | Primary as-built flow narrative. |
| `SRC-001` | `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` | workflow rules, validations, warnings, exception paths, legacy n8n path | "Portal automation" Edge functions table (send-emails, submit-advance-request, process-document, scheduler, poll-mailbox, check-connections, admin-delete-invoices); "Audit to-dos + cheque search"; "Advance numbers"; "Invoice Status Lifecycle"; "Edge Functions" (ingest-*) | binding | medium | Older lifecycle diagram omits Advance Agreed (INTAKE-GAP-005). |
| `SRC-002` | `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md` | cutover sequence n8n to portal, job switch states off / dry_run / live, rollback path | Steps 3 to 8; "Rollback" | supporting | medium | Operational flow, not user flow. |
| `SRC-006` | `stages/00-project-intake/codebase/README.md` | locate code that implements each flow step | "Codebase Manifest" | supporting | high | |

## Architecture-HLD-Relevant Sources

| Source ID | Source Path | Relevance Reason | Raw Evidence Locator | Authority | Confidence | Notes |
| --------- | ----------- | ---------------- | -------------------- | --------- | ---------- | ----- |
| `SRC-001` | `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` | frontend framework (React plus Vite, no TypeScript, inline styles), backend runtime (Supabase edge functions, Deno), datastore (Postgres, Storage, Vault, pg_cron), identity (Supabase Auth, profiles.role, RLS, service_role), hosting (Vercel Preview / production, Supabase DEV and PROD), integrations (SMTP 465, Composio, Gemini, Docufree downloader, PDF converter, n8n), security (anon key only in frontend) | Header "Stack"; "Live Supabase project"; "Auth bearer for ingest-* functions"; "Migration gotchas"; "Portal automation" Environments, Migrations, Edge functions, Data facts; "Environment Variables"; "Database Schema"; "RLS"; "Edge Functions" | binding | medium | Project refs and service URLs are public facts; no secret values present. |
| `SRC-002` | `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md` | deployment, environment promotion DEV to PROD, secret names, Vault, cron order, backup, rollback | Steps 1 to 8; "Rollback" | supporting | medium | |
| `SRC-006` | `stages/00-project-intake/codebase/README.md` | as-built component inventory (20 functions plus `_shared`, migrations, ops scripts, build config) | "Codebase Manifest" | supporting | high | |
| `SRC-005` | `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt` | operating cadence (mailbox every 5 min, jobs every 10 min, retries up to 5) | `emails` callout; `settings` callout | supporting | high | |
| `SRC-003` | `stages/00-project-intake/sources/uploads/documents/levisa-README-2026-12-14.md` | scaffold origin only | whole file | reference | low | Excluded by default. |
| `SRC-004` | `stages/00-project-intake/sources/uploads/documents/levisa-SUPABASE_SETUP-2026-12-14.md` | original schema reference | "Table Reference" | reference | low | Superseded. |

## QA-Strategy-Relevant Sources

Keep this lightweight. Capture only source-stated quality and tooling constraints that downstream QA Strategy must consider.

| Source ID | Source Path | Relevance Reason | Raw Evidence Locator | Authority | Confidence | Notes |
| --------- | ----------- | ---------------- | -------------------- | --------- | ---------- | ----- |
| `SRC-001` | `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` | test environment constraint (DEV project cloned from PROD, test recipients, DEV-only safety secrets, distinct DEV subject phrase because live n8n reacts to any "Payment Request for" email) | "Portal automation" Environments; "Known data fixes" | binding | high | No enterprise-mandated test tool, CI system, browser support matrix, or regulated-evidence requirement is stated in any intake source. |
| `SRC-002` | `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md` | quality gate signal (preview testing sign-off list; dry_run before live; Connections 8 of 8 green) | "Progress" checklist; Steps 3, 5, 6, 8 | supporting | medium | Manual UAT scope list: uploads, cheques, advance request, reply, paid, Ryder, resubmit, deleted/restore, Automation tab. |
| `SRC-005` | `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt` | observable expected outcomes per lifecycle step usable as UAT oracles | Sections `s1` to `s7`, `statuses` | supporting | high | |
| `SRC-006` | `stages/00-project-intake/codebase/README.md` | build config (`package.json`, `eslint.config.js`) for static gates | "Codebase Manifest" | supporting | high | At snapshot, `package.json` has no test script; automated test tooling arrives with CR-001. |
| `SRC-008` | `stages/00-project-intake/sources/uploads/data/` | absence of test data | not-applicable | unknown | high | Test data must come from the DEV clone. |

## Experience-Design-Relevant Sources

| Source ID | Source Path | Relevance Reason | Raw Evidence Locator | Intended Use | Authority | Confidence | Notes |
| --------- | ----------- | ---------------- | -------------------- | ------------ | --------- | ---------- | ----- |
| `SRC-001` | `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` | brand and style tokens, global shell (Shell, sidebar groups, Sign Out at bottom, hamburger drawer under 760px), navigation, shared components, customer-friendly labels, interaction rules (no reload on tab switch, persistent filters) | "Design System"; "Shared UI Components"; "UI conventions added 2026-06-18"; "UI added" (sidebar groups `NAV_GROUPS`); "Customer panel is Ryder-free" | normalize | binding | high | Tokens live in repo `src/tokens.js`; shell in `src/components/ui.jsx`. |
| `SRC-005` | `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt` | shipped screen copy, section-card layout pattern, customer status wording examples, admin screens list | `Section` component (approx. lines 73 to 95); sections `screens`, `customer`, `statuses` | reference | supporting | high | Shipped implementation; treat as reference, not as a mock. |
| `SRC-009` | `stages/00-project-intake/sources/uploads/design/` | no design handoff supplied | not-applicable | exclude with rationale | unknown | high | Empty; screen mocks must be reconstructed from the as-built UI. |
| `SRC-006` | `stages/00-project-intake/codebase/README.md` | locates admin and customer page files for reconstruction | "Codebase Manifest" rows Admin pages, Customer pages, Shared UI, Design tokens | reference | supporting | high | |

## Conflicts And Ambiguities

| ID | Issue | Affected Downstream Activity | Sources | Classification Impact | Recommended Resolution Path |
| -- | ----- | ---------------------------- | ------- | --------------------- | --------------------------- |
| `INTAKE-GAP-001` | SRC-001 "Two-stage advance flow" describes an `agree-advance` edge function and an "Agree to 97%" customer button. No `agree-advance` folder exists in repo `supabase/functions/`, and repo `src/pages/customer/AdvancedInvoices.jsx` has no agree button. As built, Advance Agreed is set by poll-mailbox when RZR replies Approved/Accepted (SRC-001 "Portal automation"; SRC-005 section `s3`). | multiple | SRC-001, SRC-005, SRC-006 | route with caution | clarify; propose assumption that the email-reply path is the approved current behaviour |
| `INTAKE-GAP-002` | SRC-001 "Two-stage advance flow" and "Edge Functions" table say Brian approves batches via `approve-batch`; SRC-001 "Portal automation" and SRC-005 section `s2` say submit-advance-request moves invoices to Advance Confirmed once the RZR email is sent, with no admin approval. Repo `src/pages/admin/Master.jsx` still contains a batch approval modal calling `approve-batch`. | multiple | SRC-001, SRC-004, SRC-005, SRC-006 | route with caution | clarify whether the admin batch modal is retained for legacy Pending batches only |
| `INTAKE-GAP-003` | SRC-001 "Other UI" says customer "remove" is UI-only in localStorage (`customer.hiddenInvoices`); SRC-001 "Portal automation" says `delete-invoice` archives to `deleted_invoices`. Code: no `hiddenInvoices` key anywhere in repo `src/`; repo `supabase/functions/delete-invoice/index.ts` allows Uploaded or Eligible; SRC-005 callout in `s2` says only Uploaded. | requirements | SRC-001, SRC-005, SRC-006 | route with caution | clarify; propose as-built archive-first delete as current behaviour |
| `INTAKE-GAP-004` | SRC-001 says NotificationBell polls every 20s; repo `src/components/NotificationBell.jsx` uses a 15000 ms interval. | requirements, architecture-hld | SRC-001, SRC-006 | partial relevance | clarify which value is intended |
| `INTAKE-GAP-005` | SRC-001 "Enum Types" and "Invoice Status Lifecycle" omit `Advance Agreed`; SRC-001 "Two-stage advance flow", SRC-005 `statuses`, and repo `src/tokens.js` include it. | multiple | SRC-001, SRC-005 | route with caution | use the newer dated section; flag stale charter sections for owner refresh |
| `INTAKE-GAP-006` | SRC-001 project structure and setup order name `STEP1_drop_and_recreate.sql`, which is absent from repo `supabase/migrations/`; SRC-004 says run `20260616000001_initial_schema.sql`. | architecture-hld | SRC-001, SRC-004, SRC-006 | partial relevance | clarify; record as documentation drift |
| `INTAKE-GAP-007` | SRC-001 "Environment Variables" says `.env` points at PROD; SRC-001 "Portal automation" Environments says local `.env` points at DEV; "Running the App" says fill in `.env.local`. | architecture-hld | SRC-001 | partial relevance | defer; values not read (secrets excluded) |
| `INTAKE-GAP-008` | SRC-001 "Views" says `v_kpi` feeds the dashboard; SRC-001 "Dashboard rebuilt" says it no longer reads `v_kpi`. "Dashboard rebuilt" lists a Pipeline Breakdown chart that "Audit to-dos" later says was removed. | requirements, experience-design | SRC-001 | route with caution | use newer dated sections |
| `INTAKE-GAP-009` | SRC-001 "UI conventions added 2026-06-18" describes a `trg_notify_status` DB trigger; SRC-001 "Notifications are ROLE-TARGETED" says it was dropped. | architecture-hld | SRC-001 | partial relevance | use newer dated section |
| `INTAKE-GAP-010` | SRC-002 progress (2026-12-02) leaves "Merge develop to main" and steps 4 to 8 unchecked, but git shows `develop` fully merged into `main` at HEAD `8f2818b`. Which PROD automation jobs are live, dry_run, or off today is not stated in any source. | multiple | SRC-002, SRC-006 | route with caution | clarify current PROD job switch states with the owner |
| `INTAKE-GAP-011` | Repo `supabase/functions/` contains `send-to-ryder` (admin manual send from Audit To-Do) and `fix-cheque-lines` (admin cheque line correction) that SRC-001 does not describe; SRC-001 project-structure tree lists 7 functions while SRC-006 counts 20. | requirements, architecture-hld | SRC-001, SRC-006 | partial relevance | propose assumption that they are approved as-built additions; owner to confirm |
| `INTAKE-GAP-012` | SRC-001 "Authentication" demo-user list is empty in the copy; SRC-004 lists placeholder users. Real user roster is not stated. | requirements, qa | SRC-001, SRC-004 | partial relevance | defer; QA uses DEV accounts |
| `INTAKE-GAP-013` | Brand spelling: SRC-001 labeling convention uses "Lavisa" while the project name is "Levisa". | experience-design | SRC-001 | partial relevance | clarify UI wording |
| `INTAKE-GAP-014` | No intake document states the installable PWA requirement; evidence exists only in code (repo `vite.config.js` VitePWA, `src/components/InstallPWA.jsx`). | requirements, architecture-hld | SRC-006 | partial relevance | propose assumption; owner to confirm |
| `INTAKE-GAP-015` | No source states browser support, accessibility level, regulated evidence or compliance regime, data retention, enterprise-mandated tools, or CI. | multiple | all | partial relevance | record as TBD in Requirements and QA Strategy |
| `INTAKE-GAP-016` | SRC-001 "Project Structure" says `deploy-functions.ps1` should be set to the PROD ref; SRC-001 "Portal automation" says it defaults to DEV and `-Target prod` asks for confirmation. | architecture-hld | SRC-001 | partial relevance | use newer dated section |

## Change Summary

| Change | Previous Classification | Updated Classification | Source | Downstream Refresh Needed |
| ------ | ----------------------- | ---------------------- | ------ | ------------------------- |
| Initial classification of the charter | none (first run) | binding, current, conflicting | SRC-001 | yes, first population of all downstream activities |
| Initial classification of the go-live runbook | none (first run) | supporting, stale progress, conflicting | SRC-002 | yes |
| Initial classification of the starter README | none (first run) | reference, stale, excluded | SRC-003 | no, excluded |
| Initial classification of the setup guide | none (first run) | reference, superseded, conflicting | SRC-004 | no, superseded |
| Initial classification of the HowItWorks guide | none (first run) | supporting, current, active | SRC-005 | yes |
| Initial classification of the codebase pointer | none (first run) | supporting, current, active | SRC-006 | yes |
| Empty intake folders recorded | none (first run) | excluded (empty) | SRC-008, SRC-009, SRC-010 | no, absence noted in QA and Experience Design |

## Downstream Source Read Plan

- Requirements Definition:
  - Read these raw sources:
    - SRC-001 `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` (whole file; newest dated section wins on conflict, log each conflict)
    - SRC-005 `stages/00-project-intake/sources/uploads/references/levisa-HowItWorks-guide-2026-12-14.jsx.txt` (sections `s1` to `s7`, `emails`, `customer`, `statuses`, `settings`)
    - SRC-002 `stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md` (operational constraints only)
    - SRC-006 `stages/00-project-intake/codebase/README.md` and the code it points to, as as-built evidence
  - Do not read by default:
    - SRC-003 (generic starter README), SRC-004 (superseded setup), SRC-007 (placeholder), SRC-008 to SRC-010 (empty)
- Process And Experience Flow Design:
  - Read these raw sources:
    - SRC-005 (sections `s1` to `s7`, `emails`, `you`, `statuses`)
    - SRC-001 ("Portal automation" Edge functions table, "Advance numbers", "Audit to-dos + cheque search", "Edge Functions" ingest-* rows)
    - SRC-002 (cutover and rollback sequence)
  - Do not read by default:
    - SRC-003, SRC-004 (superseded approve-batch-first flow), SRC-007 to SRC-010
- Architecture Decisioning / HLD:
  - Read these raw sources:
    - SRC-001 (stack header, Live Supabase project, Auth bearer, Migration gotchas, Portal automation, Environment Variables, Database Schema, RLS, Edge Functions)
    - SRC-002 (secrets by name, Vault, cron order, deploy, rollback)
    - SRC-006 (component inventory)
  - Do not read by default:
    - SRC-003 (only scaffold origin), SRC-004 (superseded), SRC-007 to SRC-010
- QA Strategy:
  - Read these raw sources:
    - SRC-001 ("Portal automation" Environments, "Known data fixes")
    - SRC-002 (preview testing sign-off list, dry_run before live, Connections check)
    - SRC-005 (expected outcomes per step as UAT oracles)
    - SRC-006 (build and lint config)
  - Do not read by default:
    - SRC-003, SRC-004, SRC-007; note SRC-008 is empty so test data comes from the DEV clone
- Experience Design System:
  - Read these raw sources:
    - SRC-001 ("Design System", "Shared UI Components", "UI conventions added 2026-06-18", "UI added")
    - SRC-005 (section card pattern, `screens`, `customer`, `statuses`)
    - SRC-006 (page and component file locations)
  - Do not read by default:
    - SRC-002 (operational only), SRC-003, SRC-004, SRC-007, SRC-008, SRC-010; SRC-009 is empty, so mocks are reconstructed from the as-built UI
