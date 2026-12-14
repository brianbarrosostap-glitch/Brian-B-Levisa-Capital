# Skill: Enterprise RBAC And IAM Governance

## Purpose

Define application-level and enterprise-wide role-based access control governance for identity, roles, permissions, policy ownership, provisioning, auditability, and cross-application access consistency.

## Rules

- Distinguish application-local roles and permissions from enterprise identity provider groups, directory attributes, entitlement systems, and policy sources of truth.
- Define role taxonomy, permission boundaries, data-access scopes, administrative privileges, and least-privilege expectations before downstream implementation begins.
- Map users, personas, business functions, enterprise groups, application roles, permissions, and protected resources with traceable source evidence.
- Define segregation-of-duties, privileged-access, break-glass, delegated-administration, service-account, and machine-to-machine access expectations when applicable.
- Define joiner, mover, leaver, access request, approval, recertification, deprovisioning, and emergency-access lifecycle expectations at the appropriate governance level.
- Identify which controls are enforced by the identity provider, product-specific IAM platform such as Azure Entra, API/backend authorization, frontend route or UI visibility logic, database security, network boundary, or external platform.
- Require backend or policy-decision enforcement for protected actions and data. Frontend route guards and UI hiding may improve usability but must not be the sole authorization control.
- Record unresolved enterprise IAM dependencies, missing approving authorities, source conflicts, and policy gaps explicitly instead of inventing governance decisions.
- Treat enterprise RBAC approval, accepted-risk approval, and production policy administration as stakeholder or platform-owner responsibilities, not security-agent unilateral decisions.

## Success Criteria

- application RBAC behavior is explicit and traceable
- enterprise IAM and RBAC dependencies are named
- roles, permissions, protected resources, and enforcement points are mapped
- provisioning, deprovisioning, recertification, and audit expectations are documented
- segregation-of-duties, privileged-access, and break-glass expectations are addressed when relevant
- unresolved governance gaps are visible to planners, architects, implementers, QA, and release decision makers
