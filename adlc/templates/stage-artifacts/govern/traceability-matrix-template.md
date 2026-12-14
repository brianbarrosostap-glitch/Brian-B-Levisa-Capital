# Traceability Matrix

## Executive Coverage Summary

- Project:
- Govern run id:
- Coverage status: `<ready | ready-with-gaps | blocked>`
- Requirements traced:
- Requirements with gaps:
- Slices traced:
- Capability obligations traced:
- Test cases traced:
- Test slices traced:
- Open defects:
- Open blockers:
- Active waivers:
- Release-blocking items:
- Stack decisions traced:
- Stack evidence gaps:
- Run-record triplets audited:
- Open critical gaps:
- Last updated:

## Source Inventory

| Source Type | Source Path | Status | Notes |
| ----------- | ----------- | ------ | ----- |
| Requirements | `stages/plan/requirements/requirements.md` | `<present | missing | not-applicable>` |  |
| Flow | `stages/design/flow/flow.md` | `<present | missing | not-applicable>` |  |
| Feature Architecture | `stages/design/solution/feature-end-to-end-architecture.md` | `<present | missing | not-applicable>` |  |
| Screen Mock Inventory | `stages/design/ui-design/screen-mocks/screen-mock-inventory.md` | `<present | missing | not-applicable>` |  |
| Implementation Plan | `stages/develop/implementation-plan/implementation-plan.md` | `<present | missing | not-applicable>` |  |
| Slice Execution Records | `stages/develop/prompt-library/prompt-index.md` | `<present | missing | not-applicable>` |  |
| Test Plan | `stages/test/test-planning/test-plan.md` | `<present | missing | not-applicable>` |  |
| Test Case Catalog | `stages/test/test-case-design/test-case-catalog.md` | `<present | missing | not-applicable>` |  |
| Test Slice Index | `stages/test/test-slices/test-slice-index.md` | `<present | missing | not-applicable>` |  |
| QA Status Dashboard | `stages/test/qa-status-dashboard.md` | `<present | missing | not-applicable>` |  |
| Defect Register | `stages/test/defect-register.md` | `<present | missing | not-applicable>` |  |
| Test Exit Report | `stages/test/test-exit-report.md` | `<present | missing | not-applicable>` |  |

## Stack Decision Trace

| Component / Capability | Decision Class | Selected / Recommended Option | Tool / Technology Names | Selection Status | Source Evidence | Downstream Consumers | Specialist Contributors | Release Impact | Gaps |
| ---------------------- | -------------- | ----------------------------- | ----------------------- | ---------------- | --------------- | -------------------- | ----------------------- | -------------- | ---- |
| `<component>` | `<frontend | backend-runtime | datastore | identity-access | hosting-deployment | integration | qa-testability | other>` | `<option>` | `<tools>` | `<selected | selection-pending | deferred | externally-blocked | not-applicable>` | `<HLD / solution / QA strategy path>` | `<02.05 / 03 / 05 / Govern / dashboard>` | `<agents or not-recorded>` | `<none | risk | blocks release>` | `<gap ids>` |

## Specialist Coverage Trace

| Specialist / Role | Activation Trigger | Selected Stack / Surface | Contribution Evidence | Status | Downstream Impact | Gaps |
| ----------------- | ------------------ | ------------------------ | --------------------- | ------ | ----------------- | ---- |
| `<solution-architect | data-architect | python-solution-architect | dotnet-solution-architect | java-solution-architect | postgres-data-architect | mssql-data-architect | mongodb-data-architect | integration-architect | security-agent | qa-architect | frontend-ui-designer>` | `<trigger>` | `<stack/surface>` | `<artifact/run-record path>` | `<covered | partial | missing | not-applicable>` | `<impact>` | `<gap ids>` |

## QA Overlay Truth View

| Trace Surface | Total | Covered / Satisfied | Partial / Pending | Blocked | Waived / Accepted | Missing | Release Impact | Evidence |
| ------------- | ----- | ------------------- | ----------------- | ------- | ----------------- | ------- | -------------- | -------- |
| Requirements to evidence | `0` | `0` | `0` | `0` | `0` | `0` | `<none | risk | blocks release>` | `<paths>` |
| Flows to evidence | `0` | `0` | `0` | `0` | `0` | `0` | `<none | risk | blocks release>` | `<paths>` |
| Slice capability obligations | `0` | `0` | `0` | `0` | `0` | `0` | `<none | risk | blocks release>` | `<paths>` |
| Mock visual parity | `0` | `0` | `0` | `0` | `0` | `0` | `<none | risk | blocks release>` | `<paths>` |
| Test cases to execution | `0` | `0` | `0` | `0` | `0` | `0` | `<none | risk | blocks release>` | `<paths>` |
| Test slices to execution | `0` | `0` | `0` | `0` | `0` | `0` | `<none | risk | blocks release>` | `<paths>` |

## End-To-End Traceability

| Requirement ID | Requirement Summary | Flow ID / Step | Feature | Screen / State | Slice ID | Implementation Evidence | QA Evidence | Security Evidence | Status | Gaps |
| -------------- | ------------------- | -------------- | ------- | -------------- | -------- | ----------------------- | ----------- | ----------------- | ------ | ---- |
| `<id>` | `<summary>` | `<flow>` | `<feature>` | `<screen>` | `<slice>` | `<path>` | `<path | not-applicable | missing>` | `<path | not-applicable | missing>` | `<covered | partial | missing | blocked>` | `<gap ids>` |

## Requirement To Evidence Trace

| Requirement ID | Coverage IDs | Flow IDs | Slice IDs | Test Case IDs | Test Slice Keys | Evidence Paths | Defects / Waivers / Blockers | Release Impact | Status |
| -------------- | ------------ | -------- | --------- | ------------- | --------------- | -------------- | ---------------------------- | -------------- | ------ |
| `<req-id>` | `<coverage ids>` | `<flow ids>` | `<slice ids>` | `<test case ids>` | `<test slice keys>` | `<paths>` | `<ids or none>` | `<none | risk | blocks release>` | `<covered | partial | pending | blocked | waived | missing>` |

## Flow To Evidence Trace

| Flow ID / Step | Requirement IDs | Mock IDs | Slice IDs | Test Case IDs | Test Slice Keys | Execution Evidence | Defects / Waivers / Blockers | Release Impact | Status |
| -------------- | --------------- | -------- | --------- | ------------- | --------------- | ------------------ | ---------------------------- | -------------- | ------ |
| `<flow>` | `<req ids>` | `<mock ids>` | `<slice ids>` | `<test case ids>` | `<test slice keys>` | `<paths>` | `<ids or none>` | `<none | risk | blocks release>` | `<covered | partial | pending | blocked | waived | missing>` |

## Screen Mock Coverage

| Mock ID | Screen / State | Persona / Role | Requirement IDs | Flow IDs | Feature | Slice IDs | Mock Path | Authority | Status | Gaps |
| ------- | -------------- | -------------- | --------------- | -------- | ------- | --------- | --------- | --------- | ------ | ---- |
| `<mock-id>` | `<screen>` | `<role>` | `<ids>` | `<ids>` | `<feature>` | `<ids>` | `<path>` | `<authoritative | supporting | draft>` | `<ready | planned | blocked | missing>` | `<gap ids>` |

## Slice Coverage

| Slice ID | Slice Name | Status | Requirements | Flows | Screens | Implementation Evidence | Verification Evidence | Gap Status |
| -------- | ---------- | ------ | ------------ | ----- | ------- | ----------------------- | --------------------- | ---------- |
| `<slice-id>` | `<name>` | `<planned | ready | in-progress | implemented | verified | blocked>` | `<ids>` | `<ids>` | `<mock ids>` | `<path | missing>` | `<path | missing | not-applicable>` | `<covered | partial | blocked>` |

## Slice Capability Obligation Trace

| Slice ID | Capability | Selected Stack / Tool Family | Applicability | Required Evidence | Develop Evidence | Test Case IDs | Test Slice Keys | Execution Evidence | Disposition | Release Impact |
| -------- | ---------- | ---------------------------- | ------------- | ----------------- | ---------------- | ------------- | --------------- | ------------------ | ----------- | -------------- |
| `<slice-id>` | `<unit-validation | component-validation | api-contract-validation | browser-e2e-validation | visual-parity-validation | accessibility-validation | security-validation | data-quality-validation | performance-validation | manual-uat-validation>` | `<Angular | React | Node | Python | .NET | Java | MongoDB | PostgreSQL | Microsoft SQL | browser | security | performance | mixed | not-applicable | selection-pending>` | `<required | selection-pending | deferred | not-applicable>` | `<evidence expectation>` | `<path | pending | missing | not-applicable>` | `<ids>` | `<keys>` | `<path | pending | missing | not-applicable>` | `<satisfied | pending | blocked | waived | not-applicable | missing>` | `<none | risk | blocks release>` |

## Stack-Specific Evidence Gap Trace

| Gap ID | Stack / Tool Family | Affected Capability | Affected Slice / Test Slice / Change / Remediation | Expected Evidence | Actual Evidence | Disposition | Owner | Release Impact | Recommended Action |
| ------ | ------------------- | ------------------- | -------------------------------------------------- | ----------------- | --------------- | ----------- | ----- | -------------- | ------------------ |
| `<STACK-GAP-001>` | `<stack/tool family>` | `<capability>` | `<refs>` | `<expected evidence>` | `<path | missing | pending>` | `<pending | blocked | waived | not-applicable | missing>` | `<owner>` | `<none | risk | blocks release>` | `<action>` |

## Tech Stack Extension Verification

| Check ID | Lifecycle Surface | Selected Stack / Tool Family | Required Evidence | Actual Evidence | Status | Gap / Recommendation |
| -------- | ----------------- | ---------------------------- | ----------------- | --------------- | ------ | -------------------- |
| `<TSE-V-001>` | `<surface>` | `<stack/tool family>` | `<expectation>` | `<path | missing | not-applicable>` | `<passed | gap | blocked | not-applicable>` | `<action>` |

## Mock To Visual Parity Trace

| Mock ID | Screen / State | Slice IDs | UI Contract Path | Mock HTML Path | Implemented Route / Component | Visual Parity Test Case IDs | Test Slice Keys | Evidence | Disposition | Gaps |
| ------- | -------------- | --------- | ---------------- | -------------- | ----------------------------- | --------------------------- | --------------- | -------- | ----------- | ---- |
| `<mock-id>` | `<screen>` | `<slice ids>` | `<path | missing>` | `<path | missing>` | `<route/component | missing>` | `<ids>` | `<keys>` | `<path | pending | missing | not-applicable>` | `<satisfied | pending | blocked | waived | not-applicable | missing>` | `<gap ids>` |

## Test Case And Test Slice Execution Trace

| Test Case ID | Capability | Requirement / Flow / Slice / Mock Trace | Test Slice Key | Automation Record | Latest Execution Record | Latest Result | Defects / Retests | Release Impact |
| ------------ | ---------- | --------------------------------------- | -------------- | ----------------- | ----------------------- | ------------- | ----------------- | -------------- |
| `<TC-id>` | `<capability>` | `<refs>` | `<test-slice-key>` | `<path | manual-only | pending | missing>` | `<path | not-run | missing>` | `<pass | fail | blocked | partial | not-run | not-applicable>` | `<ids or none>` | `<none | risk | blocks release>` |

## QA Readiness And Defect Traceability

| Slice ID | Requirement / Flow / Mock Trace | Capability Obligations | Latest QA Result | Open Defects | Blockers | Waivers / Accepted Risks | Release Impact |
|---|---|---|---|---|---|---|---|
| `<Sx>` | `<REQ/FLOW/MOCK refs>` | `<browser-e2e/API/accessibility/security/etc.>` | `<pass | fail | blocked | partial | not-run | not-applicable>` | `<DEF ids or none>` | `<blockers or none>` | `<waivers or none>` | `<blocks release | release risk | accepted | no impact>` |

## Defect Waiver Blocker Retest Trace

| Item ID | Type | Severity | Source | Requirement / Flow / Slice / Test Trace | Current Status | Owner | Retest Evidence | Release Impact | Next Action |
| ------- | ---- | -------- | ------ | --------------------------------------- | -------------- | ----- | --------------- | -------------- | ----------- |
| `<id>` | `<defect | waiver | blocker | retest>` | `<critical | high | medium | low>` | `<path>` | `<refs>` | `<open | resolved | accepted | pending | blocked>` | `<owner>` | `<path | pending | not-applicable>` | `<none | risk | blocks release>` | `<action>` |

## Lifecycle Evidence Coverage

| Stage | Required Artifact Coverage | Handoff Coverage | Worklog Coverage | Traceability Coverage | Notes |
| ----- | -------------------------- | ---------------- | ---------------- | --------------------- | ----- |
| `<stage>` | `<covered | partial | missing>` | `<covered | partial | missing>` | `<covered | partial | missing>` | `<covered | partial | missing>` | `<notes>` |

## Run-Record Triplet Audit

| Owner Scope | Latest Run Path | Run ID | Worklog | Traceability | Handoff | Contract Status | Findings |
| ----------- | --------------- | ------ | ------- | ------------ | ------- | --------------- | -------- |
| `<stage-or-slice>` | `<latest-run.md path>` | `<run-id>` | `<present | missing | stale | template-only>` | `<present | missing | stale | template-only>` | `<present | missing | stale | template-only>` | `<pass | partial | fail>` | `<gap ids>` |

## Gap Register

| Gap ID | Severity | Owner | Source Path | Description | Impact | Recommended Action | Status |
| ------ | -------- | ----- | ----------- | ----------- | ------ | ------------------ | ------ |
| `<GOV-GAP-001>` | `<critical | high | medium | low>` | `<agent-or-stage>` | `<path>` | `<gap>` | `<impact>` | `<next action>` | `<open | proposed | resolved | accepted-risk>` |

## Recommended Next Actions

- `<owner>: <action>`
