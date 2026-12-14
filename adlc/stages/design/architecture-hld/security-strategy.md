# Security Strategy

Use this file as the canonical project-level security assurance strategy artifact.

## Source Context

- Source artifacts: `docs/levisa-adlc-run-backbone.md` (REQ-001, REQ-002, REQ-003, REQ-011, REQ-029, REQ-030, REQ-033; NFR-001, NFR-004, NFR-007, NFR-008); `stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md` (Authentication, RLS, Auth bearer for ingest-*, Environments); `levisa-GO_LIVE-2026-12-14.md` (key rotation item); repo code `supabase/functions/_shared/auth.ts`, `supabase/functions/ingest-invoice/index.ts`, `supabase/functions/_shared/mailer.ts`, `supabase/config.toml`, `supabase/migrations/20260616000001_initial_schema.sql`, `20261124000002_cron_send_emails.sql`, `20261124000004_documents_storage.sql`, `src/lib/supabase.js`, `src/lib/files.js`, `src/pages/Login.jsx`, `supabase/functions/.env.example` (names only).
- Governing architecture: `stages/design/architecture-hld/high-level-design.md` (ARCH-DEC-004, ARCH-DEC-011, ARCH-DEC-014; RISK-01 to RISK-06).
- Governing guidelines: `engineering-guidelines/core-engineering-guidelines.md`; `shared/adlc-tech-stack-decision-contract.md`.
- Last updated: 2026-12-14T14:39:46+05:30
- Maintained by: `agents/security-agent.md`

## Purpose

Define the approved security assurance strategy for the current project, including security scope, trust boundaries, application RBAC, enterprise IAM/RBAC governance when in scope, product-specific IAM implementation expectations such as Azure Entra when in scope, SAST, secrets scanning, dependency/SCA scanning, security code review, evidence requirements, defect handling, accepted-risk handling, and release-readiness guidance.

Approval basis: the policies below describe the as-built Supabase Auth configuration. The user delegated ADLC decision answers to this run, so as-built policies are recorded `approved` (user-confirmed, delegated). Improvements are recorded as recommendations with owner and trigger, not as silent changes.

## Security Decision Status

Use this section to summarize material security policy decisions that implementation slices must consume. Do not leave implementation-significant security policy as a generic `TBD`.

| Decision Area | Decision Status | Approved / Recommended Default | Source / Rationale | Downstream Consumers |
|---|---|---|---|---|
| Identity and authentication policy | approved | Supabase Auth email+password only; no custom auth, no signup UI | Charter Authentication; `Login.jsx` | F01 / S01, 05 Test TS-05 |
| Credential and password policy | approved | Supabase GoTrue bcrypt hashing; platform minimum length; admin-managed accounts | Supabase platform; charter (users created in dashboard) | S01, 07 Operate |
| Session and cookie policy | approved | supabase-js session in browser localStorage, 1 h access JWT, refresh-token rotation, no app cookies | `src/lib/supabase.js`, `config.toml` `jwt_expiry = 3600` | S00, S01 |
| Account lockout and recovery policy | approved | No app-level lockout; Supabase auth rate limits; admin resets via dashboard | No reset flow in `src` | 07 Operate, accepted risk SEC-AR-01 |
| Authorization and RBAC policy | approved | `profiles.role` admin or customer; RLS on every table; edge functions `requireRole()`; cron `isInternalCall()` | `_shared/auth.ts`, initial schema policies | all slices; security-validation |
| Security audit and event logging policy | approved | `audit_logs` via trigger plus function rows with real actor; `invoice_timeline`; job, outbox, mailbox logs | Charter audit_logs; NFR-007 | S10, 09 Govern |
| Error disclosure and account-state leakage policy | approved | Generic invalid-credential message; unverified-email message shown; function errors as short JSON messages | `Login.jsx`, `_shared/http.ts` | S01, api-contract-validation |
| Secrets and configuration policy | approved | Secrets only in function secrets and Vault; anon key only in frontend; DEV-only email safety secrets never on PROD | NFR-004, NFR-008, `.env.example` | 06 Deploy, GO_LIVE |

## Identity And Authentication Policy

| Policy Item | Approved / Recommended Default | Status | Notes / Source Trace |
|---|---|---|---|
| Login identifier | Email address | approved | `signInWithPassword({ email, password })` in `src/pages/Login.jsx` |
| Identifier normalization | Lowercase, trimmed, handled by Supabase Auth | approved | GoTrue normalises email case |
| Authentication provider / mode | Supabase Auth (GoTrue) email+password; JWT bearer to PostgREST and functions | approved | Charter: no custom auth, no portal selector |
| Account enablement / disabled-account behavior | Accounts created by admin in Supabase dashboard; disable by banning or deleting the auth user; a user without a `profiles` row sees an error screen | approved | Charter Known data fixes (PGRST116); `App.jsx` |
| MFA posture | Not enabled; recommended TOTP MFA for admin accounts | approved (no MFA) | Recommendation SEC-REC-03; owner security-agent; resolution trigger: next security CR |

## Credential And Password Policy

| Policy Item | Approved / Recommended Default | Status | Notes / Source Trace |
|---|---|---|---|
| Password hashing algorithm | bcrypt (Supabase GoTrue) | approved | Platform-managed; app never sees hashes |
| Hashing cost / work factor | GoTrue default cost | approved | Platform-managed |
| Minimum password length | Supabase project setting (platform default 6); recommended 12 for admin users | approved | Hosted setting not visible from repo; recommendation SEC-REC-04 |
| Password complexity | Platform setting; no extra app rule | approved | |
| Password reset model | Admin-initiated through Supabase dashboard (no in-app reset flow) | approved | No `resetPasswordForEmail` in `src` |
| Account recovery model | Admin re-creates or resets the user in the dashboard | approved | Two admins exist |

## Session And Cookie Policy

| Policy Item | Approved / Recommended Default | Status | Notes / Source Trace |
|---|---|---|---|
| Session type | Stateless JWT access token plus refresh token (Supabase) | approved | `src/lib/supabase.js` |
| Session storage | Browser localStorage (`persistSession: true`, `autoRefreshToken: true`) | approved | XSS exposure mitigated by React escaping and no third-party scripts besides the SheetJS chunk |
| Idle timeout | None at app level; access token expires after 1 hour and is refreshed silently | approved | REQ-003 requires no reload on refresh |
| Absolute session maximum | None (refresh tokens rotate, `refresh_token_reuse_interval = 10`) | approved | Recommendation SEC-REC-05: set a time-box in Supabase Auth settings |
| Remember-me behavior | Always remembered until Sign Out | approved | Sign Out at the bottom of the sidebar |
| Cookie attributes | not-applicable: the app sets no auth cookies | not-applicable | Tokens are in localStorage |

## Account Lockout And Recovery Policy

| Policy Item | Approved / Recommended Default | Status | Notes / Source Trace |
|---|---|---|---|
| Failed login threshold | No app lockout; Supabase auth endpoint rate limiting applies | approved | Accepted risk SEC-AR-01 (three named users, admin-created accounts) |
| Lockout duration | not-applicable (no lockout) | not-applicable | |
| Failed-attempt reset rule | not-applicable (no lockout) | not-applicable | |
| Unlock / reset authority | Levisa admin via Supabase dashboard | approved | |

## Security Audit And Event Logging

| Event / Evidence Obligation | Approved / Recommended Default | Status | Notes / Source Trace |
|---|---|---|---|
| Login success | Supabase Auth audit log (platform) | approved | Not mirrored into `audit_logs` |
| Login failure | Supabase Auth logs (platform) | approved | |
| Logout | Supabase Auth logs (platform) | approved | |
| Lockout | not-applicable (no lockout) | not-applicable | |
| Unlock / reset | Supabase dashboard action history | approved | |
| Privilege or role change | `profiles` changes are made by SQL or dashboard; recommended: add `profiles` to the generic audit trigger | approved | Recommendation SEC-REC-06; audit trigger currently covers invoices, batches, clients, needs_attention, cheques |

Business events: every status change is written to `invoice_timeline` (trigger) and `audit_logs` (trigger plus function row with the real actor and note). Deletes are archived first to `deleted_invoices`.

## Error Disclosure And Account-State Leakage

| Policy Item | Approved / Recommended Default | Status | Notes / Source Trace |
|---|---|---|---|
| Invalid credential message | "Incorrect email or password. Please try again." (does not reveal which part was wrong) | approved | `Login.jsx` |
| Disabled / locked account message | Unverified email shows a verification hint; other platform messages are surfaced as-is | approved | Low leakage risk; admin-created accounts only |
| API error detail exposure | Functions return short `{ error }` JSON with HTTP status; stack traces not returned | approved | `_shared/http.ts` `HttpError` |

## Suggested Coverage

1. security context and source set
2. security scope and out-of-scope areas
3. application trust boundaries and sensitive data paths
4. authentication, authorization, RBAC, and session/security-token expectations
5. enterprise IAM/RBAC governance expectations when in scope
6. product-specific IAM implementation expectations, such as Azure Entra, when in scope
7. input validation, output encoding, and injection-risk expectations
8. secrets handling and configuration expectations
9. dependency/SCA expectations
10. SAST expectations
11. secrets scanning expectations
12. dependency scanning/SCA expectations
13. security code review expectations
14. security evidence and scan report expectations
15. critical/high finding handling and release-blocking rules
16. accepted-risk approval expectations
17. downstream implementation and verification guidance
18. risks, constraints, assumptions, and `TBD` gaps

### Scope And Trust Boundaries

In scope: SPA, edge functions, Postgres RLS, Storage, Vault, function secrets, external adapters. Out of scope: Supabase and Vercel platform internals, Gmail, Composio, Gemini and client-owned document services beyond their interfaces. Enterprise IAM (Azure Entra or similar) is not-applicable.

| Boundary | Callers | Control |
|---|---|---|
| Browser to PostgREST | admin, customer | anon key plus user JWT; RLS (`current_user_role()`, `clients.owner_id = auth.uid()`) |
| Browser to edge functions | admin, customer | `verify_jwt = true` plus `requireRole(req, admin, roles)` resolving `profiles.role` |
| pg_cron to edge functions | ACT-SYSTEM | `x-internal-secret` compared in constant time; secret at least 16 chars; value in function secrets and Vault `internal_secret` |
| n8n to ingest-* | ACT-N8N | service-role bearer; `verify_jwt = false` (RISK-01) |
| Browser to Storage | admin, customer | private buckets; signed URLs with 1 hour TTL (`src/lib/files.js`); customers read/upload only under their `client_id/uploads/` folder; `cheques` admin only |
| Functions to third parties | ACT-SYSTEM | HTTPS for SMTP, Composio, Gemini; plain HTTP for document services (RISK-04) |

Sensitive data: invoice amounts, RZR and Ryder business data, cheque images, email content. No card data, no consumer PII beyond staff names and emails. Customer UI must never show Ryder data or internal statuses (REQ-011).

### Authorization And RBAC

Two roles: `admin` (full access; all admin screens and functions) and `customer` (own client rows only; customer functions submit-advance-request, delete-invoice, process-document). Privileged SQL helpers (`claim_email_outbox`, `cron_status`, `restore_deleted_invoice`, `invoke_edge_function`) have execute revoked from anon and authenticated. Notifications are role-targeted by `audience` plus RLS.

### Input Validation And Injection

PostgREST parameterises queries; functions use supabase-js query builders (no string-built SQL). Uploaded files are size-limited (25 MB buckets) and parsed server-side; Gemini output is validated arithmetically before persistence. RZR reply parsing strips quoted text and requires an allow-listed sender.

### Secrets And Configuration

- Frontend: only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- Function secrets (names only): INTERNAL_SECRET, SMTP_USER, SMTP_PASS, COMPOSIO_API_KEY, COMPOSIO_USER_ID, COMPOSIO_GMAIL_ACCOUNT_ID, COMPOSIO_DRIVE_ACCOUNT_ID, COMPOSIO_SHEETS_ACCOUNT_ID, GEMINI_API_KEY, GEMINI_MODEL, DOC_DOWNLOADER_URL, DOC_CONVERT_URL.
- Vault: `project_url`, `internal_secret`.
- DEV-only safety secrets: `EMAIL_ALLOWED_DOMAINS`, `EMAIL_REDIRECT_TO`, `DISABLE_N8N_WEBHOOKS` and DEV-only `app_settings` rows (`ryder_only_invoices`, `mailbox_never_mark_read_from`) must never exist on PROD; the mailer refuses to send outside allowed domains when no redirect is set.
- Open action from GO_LIVE: rotate the service_role key and the Composio API key that appeared in n8n exports (owner Levisa admin; resolution trigger: before n8n shutdown).

### Dependency, SAST, Secrets Scanning And Code Review

- Dependency/SCA: `npm audit` review per release (selected in 02.03 security-validation, partial). Deno dependencies pinned via npm specifiers in each `deno.json`.
- SAST: ESLint only (no security ruleset); dedicated SAST (Semgrep or CodeQL) deferred, owner qa-architect, resolution trigger: hosted CI adoption.
- Secrets scanning: `.env` and `.dbclone/` are git-ignored; gitleaks deferred with SAST.
- Security code review: every change to `_shared/auth.ts`, RLS policies, views, grants or `config.toml` `verify_jwt` requires a security-agent review note in the slice record.

### Evidence, Finding Handling And Accepted Risk

- Evidence: guard unit tests (`deno test` in `adlc/qa-harness/tests/deno/`, importing `supabase/functions/_shared/auth.ts` read-only), RLS probe notes from DEV, `npm audit` output, review notes; stored under `stages/test/` evidence paths defined by 02.03 and 05 Test. The portal is live, so no security test or fix is added to portal code or config in this run.
- Critical or high findings block release of the affected slice unless an accepted-risk entry signed by the Levisa admin exists.
- Accepted risks this cycle: SEC-AR-01 no account lockout or MFA (three admin-created users). RISK-01 and RISK-02 are high and are not accepted: they are reported (DEF-0NN) and planned (REM-0NN, status blocked pending client approval for a code change; optional CR-002 and up, disposition deferred). They are not fixed in this run because the portal is live; the client decides on remediation, or RISK-01 is retired at n8n shutdown (go-live step 8).

### Downstream Implementation And Verification Guidance

- New tables: enable RLS and add admin plus customer-scoped policies in the same migration.
- New views: create with `security_invoker = true` and grant only to `authenticated` when needed.
- New functions: `verify_jwt = true` plus `requireRole()` for people; `isInternalCall()` for cron; never decode a JWT without verifying it.
- New outside services: add to `check-connections` and to this file's boundary table.

### Risks, Constraints And Gaps

- RISK-01 (high): unsigned `service_role` claim accepted by ingest-*.
- RISK-02 (high, to verify): owner-rights views and anon grant on `v_invoices`.
- RISK-03 (medium): customer insert policies on `invoices` and `batches`.
- RISK-04 (medium): plain HTTP document services.
- RISK-06 (low): hosted signup setting unknown; `agree-advance` residue in `config.toml`.
- Recommendations SEC-REC-03 (admin MFA), SEC-REC-04 (min length 12), SEC-REC-05 (session time-box), SEC-REC-06 (audit `profiles`) are explicitly deferred to a security CR; owner security-agent.

## Decision Checkpoint Guidance

When any policy item above is material to an implementation slice and is inferred but not yet user-confirmed, create a Security Strategy Decision Checkpoint. Include a concise table before richer rationale:

| Security Policy Area | Recommended Default | Options Considered | Tool / Mechanism Names |
|---|---|---|---|
| Login identifier | Email only | email; username | Supabase Auth |
| Password hashing | bcrypt, platform default cost | bcrypt; argon2 | Supabase GoTrue |
| Minimum password length | Platform setting, 12 recommended for admins | 6; 8; 12 | Supabase Auth settings |
| Password complexity | Platform setting | none; character classes | Supabase Auth settings |
| Failed login lockout | None; platform rate limit | lockout after N; rate limit | Supabase auth rate limits |
| Lockout duration | not-applicable | | none |
| Failed-attempt reset | not-applicable | | none |
| Session type | JWT plus rotating refresh token | JWT; server session | supabase-js |
| Session duration | 1 hour access token, silent refresh | 1 h; 8 h | `jwt_expiry = 3600` |
| Absolute session max | None now; time-box recommended | none; 7 days; 30 days | Supabase Auth sessions |
| Remember me | Always on | on; off | supabase-js `persistSession` |
| Password reset | Admin via dashboard | self-service email; admin | Supabase dashboard |
| Account recovery | Admin via dashboard | self-service; admin | Supabase dashboard |
| MFA | Off; TOTP for admins recommended | off; TOTP | Supabase MFA |
| Audit logging | DB triggers plus function rows plus platform auth logs | DB; external SIEM | `audit_logs`, `invoice_timeline` |
| Error messages | Generic invalid-credential text | generic; specific | `Login.jsx` |
| Disabled/locked accounts | Ban or delete in dashboard | ban; delete | Supabase dashboard |
| Cookie settings | not-applicable (no cookies) | | none |

Checkpoint SEC-CP-001 (security-strategy-policy) status: user-confirmed (delegated by the user's instruction to answer ADLC questions from project knowledge). All rows above are recorded as approved as-built defaults; deferred recommendations carry owner security-agent.

Use `approved` only after the user confirms or an approved source explicitly decides the policy. Use `recommended-pending-confirmation` for sensible defaults that still require user confirmation before implementation slices treat them as authoritative.

## Source Trace Notes

- Source trace: boundary table from `supabase/functions/_shared/auth.ts`, `supabase/config.toml`, `supabase/migrations/20261124000004_documents_storage.sql`, `src/lib/files.js` (SIGNED_TTL 3600).
- Source trace: session policy from `src/lib/supabase.js` and `supabase/config.toml` `[auth]`.
- Source trace: RISK-01 from `supabase/functions/ingest-invoice/index.ts` (same pattern in ingest-check and ingest-confirmation).
