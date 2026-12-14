# Tech Stack Extension Verification Checklist

## Purpose

Use this checklist to verify that ADLC 2.1.0 can carry a non-MEAN/MERN stack decision through Design, Develop, Test, dashboard, and Govern without drifting back to Node, MongoDB, Angular, Playwright, or any other methodology-supported default.

This checklist is a verification rubric. It is not a project stack requirement and must not force a project to select Python, .NET, Java, PostgreSQL, or Microsoft SQL.

## Verification Scenario

For stack-extension regression, validate at least one scenario that selects or materially considers:

| Stack Surface | Required Coverage |
| --- | --- |
| Backend/runtime | One of `backend-python`, `backend-dotnet`, or `backend-java` |
| Datastore | One of `datastore-postgres` or `datastore-mssql` |
| Frontend | Any approved frontend posture, including selection-pending when intentionally deferred |
| QA tooling | Tool families selected or explicitly pending by capability |
| Specialist contribution | Generalist ownership plus applicable selected or materially considered specialists |

MongoDB, Node, MEAN, or MERN may remain selected only when a project decision explicitly selects them.

## Lifecycle Verification

| Check ID | Lifecycle Surface | Required Evidence | Pass / Gap / Blocked | Evidence Path | Notes |
| --- | --- | --- | --- | --- | --- |
| `TSE-V-001` | Intake and Requirements | Enterprise stack constraints, preferences, exclusions, browser support, CI limits, regulated evidence needs, and source provenance are carried forward without becoming unapproved defaults. |  |  |  |
| `TSE-V-002` | `02.02 Architecture Decisioning` | Stack Decision Checkpoint uses canonical backend/runtime and datastore IDs from `shared/adlc-tech-stack-decision-contract.md`; backend/runtime considers Node, Python, .NET, and Java; datastore considers MongoDB, PostgreSQL, and Microsoft SQL. |  |  |  |
| `TSE-V-003` | `02.02 Architecture Decisioning` | HLD includes Stack Decision Matrix, Specialist Contributor Plan, and Downstream Stack Consumption with selection status, rationale, owner, downstream impact, and specialist contributors. |  |  |  |
| `TSE-V-004` | `02.05 Solution Design` | Solution Design preserves selected stack and specialist architecture decisions, uses stack-neutral ownership, and does not infer MEAN/MERN, MongoDB, or Node from agent/template names. |  |  |  |
| `TSE-V-005` | `02.03 QA Strategy` | Required Stack-Aware QA Tooling Matrix records validation capabilities, selected stack/tool family, selected tool or selection-pending status, and evidence expectations. |  |  |  |
| `TSE-V-006` | `03.01 Develop Slice Execution Plan` | Every applicable slice preserves selected stack/tool-family context in capability rows and does not substitute unsupported default commands or tools. |  |  |  |
| `TSE-V-007` | `03.02 Slice Execution Records` | Prompt index/backlog preserves selected stack/tool-family context, specialist routing, capability obligations, blockers, waivers, and evidence expectations. |  |  |  |
| `TSE-V-008` | `03.03 Implement Slice` | Slice-local LLD, prompt, implementation evidence, latest run, and run records use selected stack/tool-family commands, tests, and evidence expectations. |  |  |  |
| `TSE-V-009` | `05.01 Test Planning` | Test plan consumes QA Strategy and Develop evidence while preserving selected stack/tool-family commands, test data needs, capability independence, and selection-pending items. |  |  |  |
| `TSE-V-010` | `05.02-05.07 Test Lifecycle` | Test case catalog, test slices, automation, execution, triage, remediation retest, QA dashboard, and exit report preserve selected stack/tool-family context and do not close one capability with another capability's evidence. |  |  |  |
| `TSE-V-011` | Dashboard | Stack Visibility and workload columns show selected, pending, blocked, waived, or not-applicable stack/tool-family status when source artifacts provide it. |  |  |  |
| `TSE-V-012` | `09.01 Govern` | Govern includes Stack Decision Trace, Specialist Coverage Trace, Stack-Specific Evidence Gap Trace, and Tech Stack Extension Verification with source paths, status, gaps, owners, and release impact. |  |  |  |

## Anti-Regression Checks

| Check | Failure Signal | Expected Handling |
| --- | --- | --- |
| Unapproved technology default | Node, MongoDB, MEAN, MERN, Angular, Playwright, Vitest, or any other tool appears as selected without source evidence. | Record a gap and route to the owning activity for correction. |
| Specialist as lifecycle owner | A stack specialist replaces `solution-architect` or `data-architect` as the owning lifecycle agent without explicit methodology binding. | Record a governance gap; keep specialist as contributor unless methodology says otherwise. |
| Lost stack context | Capability obligation, test case, test slice, remediation, change, or Govern row omits selected stack/tool family when upstream selected it. | Record gap with affected slice/test/change and required refresh. |
| Capability collapse | API, browser E2E, visual, manual, accessibility, security, or performance evidence is used to close unit/component evidence. | Record QA overlay gap and release impact. |
| Template filename bias | `mongodb-data-architecture.md` or other backward-compatible filename is treated as stack approval. | Preserve filename compatibility but require explicit stack decision evidence. |

## Verification Output Expectations

Govern should summarize this checklist using:

| Check ID | Lifecycle Surface | Selected Stack / Tool Family | Required Evidence | Actual Evidence | Status | Gap / Recommendation |
| --- | --- | --- | --- | --- | --- | --- |
| `TSE-V-001` | `<surface>` | `<stack/tool family>` | `<expectation>` | `<path | missing | not-applicable>` | `<passed | gap | blocked | not-applicable>` | `<action>` |

When a project has no non-MEAN/MERN stack in scope, mark this verification `not-applicable` with rationale rather than inventing stack-extension evidence.

## Next Stack Addition Recommendations

At the end of stack-extension verification, record:

| Recommendation Area | Finding | Recommended Next Addition | Priority | Rationale |
| --- | --- | --- | --- | --- |
| Backend/runtime |  |  | `<high | medium | low>` |  |
| Datastore |  |  | `<high | medium | low>` |  |
| QA tooling |  |  | `<high | medium | low>` |  |
| Specialist coverage |  |  | `<high | medium | low>` |  |
| Dashboard/Govern evidence |  |  | `<high | medium | low>` |  |
