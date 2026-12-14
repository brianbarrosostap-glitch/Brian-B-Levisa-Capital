# Security Strategy

Use this file as the canonical project-level security assurance strategy artifact.

## Source Context

- Source artifacts:
- Governing architecture:
- Governing guidelines:
- Last updated:
- Maintained by: `agents/security-agent.md`

## Purpose

Define the approved security assurance strategy for the current project, including security scope, trust boundaries, application RBAC, enterprise IAM/RBAC governance when in scope, product-specific IAM implementation expectations such as Azure Entra when in scope, SAST, secrets scanning, dependency/SCA scanning, security code review, evidence requirements, defect handling, accepted-risk handling, and release-readiness guidance.

## Security Decision Status

Use this section to summarize material security policy decisions that implementation slices must consume. Do not leave implementation-significant security policy as a generic `TBD`.

| Decision Area | Decision Status | Approved / Recommended Default | Source / Rationale | Downstream Consumers |
|---|---|---|---|---|
| Identity and authentication policy | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |  |  |
| Credential and password policy | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |  |  |
| Session and cookie policy | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |  |  |
| Account lockout and recovery policy | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |  |  |
| Authorization and RBAC policy | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |  |  |
| Security audit and event logging policy | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |  |  |
| Error disclosure and account-state leakage policy | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |  |  |
| Secrets and configuration policy | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |  |  |

## Identity And Authentication Policy

| Policy Item | Approved / Recommended Default | Status | Notes / Source Trace |
|---|---|---|---|
| Login identifier |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Identifier normalization |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Authentication provider / mode |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Account enablement / disabled-account behavior |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| MFA posture |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |

## Credential And Password Policy

| Policy Item | Approved / Recommended Default | Status | Notes / Source Trace |
|---|---|---|---|
| Password hashing algorithm |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Hashing cost / work factor |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Minimum password length |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Password complexity |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Password reset model |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Account recovery model |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |

## Session And Cookie Policy

| Policy Item | Approved / Recommended Default | Status | Notes / Source Trace |
|---|---|---|---|
| Session type |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Session storage |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Idle timeout |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Absolute session maximum |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Remember-me behavior |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Cookie attributes |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |

## Account Lockout And Recovery Policy

| Policy Item | Approved / Recommended Default | Status | Notes / Source Trace |
|---|---|---|---|
| Failed login threshold |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Lockout duration |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Failed-attempt reset rule |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Unlock / reset authority |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |

## Security Audit And Event Logging

| Event / Evidence Obligation | Approved / Recommended Default | Status | Notes / Source Trace |
|---|---|---|---|
| Login success |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Login failure |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Logout |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Lockout |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Unlock / reset |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Privilege or role change |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |

## Error Disclosure And Account-State Leakage

| Policy Item | Approved / Recommended Default | Status | Notes / Source Trace |
|---|---|---|---|
| Invalid credential message |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| Disabled / locked account message |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |
| API error detail exposure |  | approved / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable |  |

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

## Decision Checkpoint Guidance

When any policy item above is material to an implementation slice and is inferred but not yet user-confirmed, create a Security Strategy Decision Checkpoint. Include a concise table before richer rationale:

| Security Policy Area | Recommended Default | Options Considered | Tool / Mechanism Names |
|---|---|---|---|
| Login identifier |  |  |  |
| Password hashing |  |  |  |
| Minimum password length |  |  |  |
| Password complexity |  |  |  |
| Failed login lockout |  |  |  |
| Lockout duration |  |  |  |
| Failed-attempt reset |  |  |  |
| Session type |  |  |  |
| Session duration |  |  |  |
| Absolute session max |  |  |  |
| Remember me |  |  |  |
| Password reset |  |  |  |
| Account recovery |  |  |  |
| MFA |  |  |  |
| Audit logging |  |  |  |
| Error messages |  |  |  |
| Disabled/locked accounts |  |  |  |
| Cookie settings |  |  |  |

Use `approved` only after the user confirms or an approved source explicitly decides the policy. Use `recommended-pending-confirmation` for sensible defaults that still require user confirmation before implementation slices treat them as authoritative.

## Source Trace Notes

- Add `Source trace:` notes to sections materially shaped by the current security-stage run.
