# High-Level Design

## Purpose

Use this document to capture the authoritative architecture baseline for the engagement before detailed solutioning begins.

This artifact exists to converge major architectural decisions across the applicable solution architect, QA, integration, and data perspectives so downstream `stages/design/solution/solution.md`, planning, prompting, and implementation do not invent foundational structure locally.

## Ownership

- Canonical owner: `solution-architect`
- Required specialist inputs when relevant:
  - `qa-architect`
  - `integration-architect`
  - `data-architect`
  - selected datastore specialist, such as `mongodb-data-architect`, `postgres-data-architect`, or `mssql-data-architect`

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

## Source Context

Record the primary source artifacts and methodology contracts used for the current run.

| Source | Role In HLD | Notes |
|---|---|---|
| `shared/adlc-tech-stack-decision-contract.md` | Stack taxonomy, status vocabulary, specialist contribution model |  |
| `stages/plan/requirements/` | Primary interpreted project intent |  |
| `stages/design/flow/` | Primary process and experience flow intent |  |
| `stages/00-project-intake/intake-analysis/intake-analysis.md` | Raw-source routing map |  |

## Stack Decision Checkpoint

Use this section to record the architecture stack decisions that govern Solution Design, Develop, Test, Govern, and dashboard status. Do not infer stack choices from agent names, template names, or prior project convention.

### Stack Decision Matrix

Use canonical option IDs from `shared/adlc-tech-stack-decision-contract.md`.

| Capability / Component | Decision Class | Recommended Option | Options Considered | Tool / Technology Names | Selection Status | Rationale | Decision Owner | Downstream Impact | Specialist Contributors |
|---|---|---|---|---|---|---|---|---|---|
| Frontend / user experience surface | `frontend` |  |  |  | `selected / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable` |  |  |  |  |
| Backend / service layer | `backend-runtime` |  | `backend-node-typescript`; `backend-python`; `backend-dotnet`; `backend-java`; `backend-selection-pending` |  | `selected / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable` |  |  |  |  |
| Datastore / persistence | `datastore` |  | `datastore-mongodb`; `datastore-postgres`; `datastore-mssql`; `datastore-selection-pending` |  | `selected / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable` |  |  |  |  |
| Identity and access management | `identity-access` |  |  |  | `selected / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable` |  |  |  |  |
| Hosting / runtime deployment | `hosting-deployment` |  |  |  | `selected / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable` |  |  |  |  |
| Integration / interoperability | `integration` |  |  |  | `selected / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable` |  |  |  |  |
| Testing and quality architecture posture | `qa-testability` |  |  |  | `selected / recommended-pending-confirmation / selection-pending / deferred / externally-blocked / not-applicable` |  |  |  |  |

### Specialist Contributor Plan

| Specialist | Activation Trigger | Contribution Expected | Status |
|---|---|---|---|
| `data-architect` | Datastore, logical data, migration, reference data, reporting, or reconciliation concerns are material | Datastore-neutral data posture and downstream data obligations |  |
| `integration-architect` | Integration boundaries, APIs, events, files, batch, adapters, or external systems are material | Integration posture and downstream contract obligations |  |
| `security-agent` | Identity, authorization, session, secrets, audit, compliance, or threat concerns are material | Security posture and implementation-significant policy decisions |  |
| `qa-architect` | Validation capability, tool choice, evidence, or release-readiness implications are material | QA/testability posture and downstream evidence obligations |  |
| Stack specialist | Backend/runtime or datastore stack is selected or materially considered | Stack-specific risks, constraints, and implementation guidance |  |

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

## Decision Log

Record material architecture decisions required to make this HLD authoritative for downstream Solution Design. Do not leave ordinary architecture choices as unexplained `TBD`s.

`Status` must use one of: `resolved`, `inferred`, `user-confirmed`, `selection-pending`, `externally-blocked`, `deferred`, `not-applicable`.

| Decision ID | Decision Area | Decision | Options Considered | Recommendation | Final Decision | Status | Source / Rationale | Owner / Resolution Trigger | Downstream Impact |
|---|---|---|---|---|---|---|---|---|---|
| `ARCH-DEC-001` | `<stack | architecture style | integration | data | security | QA | deployment | ownership>` | `<decision to make>` | `<options>` | `<recommended option>` | `<final decision or unresolved item>` | `<status>` | `<source paths and rationale>` | `<owner or trigger when unresolved>` | `<affected downstream artifacts/stages>` |
