# Skill: Azure Entra RBAC Implementation

## Purpose

Define Microsoft Azure Entra-specific identity, application-role, token-claim, group-assignment, delegated-permission, application-permission, and enterprise-app access-control implementation expectations for an application or platform.

## Rules

- Use this skill when approved sources name Microsoft Entra ID, Azure AD, Azure identity platform, Microsoft Graph, Azure app registrations, enterprise applications, Entra groups, Entra roles, app roles, scopes, claims, conditional access, PIM, or custom security attributes.
- Distinguish Microsoft Entra directory roles, Azure resource RBAC roles, enterprise application assignments, application app roles, OAuth scopes, delegated permissions, application permissions, security groups, and custom security attributes.
- Define the intended Entra tenant boundary, app registration model, enterprise application/service principal model, redirect URI expectations, audience/API boundaries, and single-tenant or multi-tenant assumptions.
- Prefer app roles for application authorization when stable application permissions need to appear as `roles` claims; define app-role names, values, allowed member types, descriptions, owners, assignment sources, and token-claim expectations.
- Define when Entra security groups are assigned directly to app roles, when group claims are acceptable, and when group overage or token-size risk requires app roles, Graph lookup, or another authorization model.
- Define delegated user flows separately from application-to-application or daemon flows. Record required OAuth scopes, application permissions, admin-consent expectations, and service-principal ownership.
- Map Entra groups, users, service principals, managed identities, app roles, OAuth scopes, token claims, API authorization checks, frontend route behavior, and protected resources with traceable source evidence.
- Define privileged administration expectations, including owner assignment, least-privilege Entra roles, app-registration-scoped administration where applicable, Privileged Identity Management expectations when applicable, and break-glass handling.
- Define lifecycle governance for app role assignment, group ownership, access requests, approval, recertification, deprovisioning, emergency access, tenant migration, and stale service-principal review.
- Define claim validation expectations, including issuer, audience, tenant, signature, expiration, scopes, roles, group claims, optional claims, and downstream API trust boundaries.
- Define logging and audit expectations for sign-in activity, token validation failures, authorization denials, app role assignment changes, consent changes, privileged role activation, and security-relevant Microsoft Graph operations.
- Record Entra configuration that must be performed by an IAM, cloud platform, tenant administrator, or application owner. Do not imply that `security-agent` can perform production tenant changes or grant admin consent unless explicitly authorized through a governed operational process.
- Check current Microsoft Learn guidance before producing detailed Entra configuration steps, Graph permissions, portal navigation, or tenant policy recommendations.
- Record unresolved tenant details, licensing assumptions, conditional-access dependencies, admin-consent owners, Graph permission approvals, and platform-owner decisions as `TBD` or blocked governance gaps.

## Success Criteria

- Entra tenant, app registration, enterprise application, and service-principal boundaries are explicit
- app roles, groups, scopes, permissions, and claims are mapped to protected application resources
- delegated and application-permission flows are separated
- token validation and backend authorization enforcement expectations are clear
- group-claim, role-claim, and overage risks are addressed
- admin consent, privileged access, ownership, PIM, and break-glass expectations are documented when relevant
- lifecycle, audit, and recertification expectations are visible to platform owners, implementers, QA, and release decision makers
