# Implementation Evidence

Use this template for slice-local implementation evidence under `slices/<slice-key>/`.

## Slice Context

- Slice ID: `<Sx>`
- Prompt: `slices/<slice-key>/prompt.md`
- Implementer:
- Agent run record: `slices/<slice-key>/agent-run-record/<run-timestamp>/` or `stages/<stage>/agent-run-record/<run-timestamp>/`, depending on whether the evidence is slice-local or stage-owned.
- Status: `<implemented | partially-implemented | blocked>`

## Change Summary

- `<change>`

## Delivered Slice Outcome

- Approved prompt outcome:
- Delivered behavior:
- Scope boundaries honored:
- Deviations:
- Unresolved source gaps:

## Delta Implementation Evidence

Use this section for brownfield, modernization, support, or maintenance slices. Record which approved delta IDs were implemented and how preservation rules were honored.

| Delta ID | Target Change Status | Current Behavior Preservation Status | Evidence | Deviations Or Notes |
|---|---|---|---|---|
| `<DELTA-####>` | `<implemented | partially-implemented | deferred | blocked | not-applicable>` | `<preserved | changed-with-approval | divergent | not-applicable>` | `<evidence path>` | `<notes>` |

Delta summary:

- Approved deltas implemented:
- Approved deltas deferred:
- Approved deltas blocked:
- Preservation rules honored:
- Current-state evidence that differed from actual code:
- Unauthorized or accidental behavior changes found:

## Files Changed

| File | Purpose |
|---|---|
| `<path>` | `<purpose>` |

## Verification Performed

| Command Or Check | Result | Evidence |
|---|---|---|
| `<command>` | `<pass | fail | blocked>` | `<notes or agent run record path>` |

## Project Tool Capability Evidence

Record every capability obligation from the slice plan and prompt index. Required capabilities must have pass/fail/blocked/waived evidence before the slice can be considered complete.

Validation Capability Independence Rule:

- Each capability must have evidence specific to that capability, or an explicit `not-applicable`, `waived`, `blocked`, or `pending` disposition.
- Evidence from one capability must not be used to satisfy another capability.
- `unit-validation` and `component-validation` are separate from `browser-e2e-validation`, `api-contract-validation`, and `visual-parity-validation`; browser E2E evidence must not close unit or component obligations.
- Preserve explicit rows for every QA Strategy capability selected, required, selection-pending, deferred, or marked not-applicable by the slice plan. Do not omit a capability row because it appears irrelevant.
- The slice cannot be marked `verified` unless every required capability row has capability-specific pass evidence or an explicit `waived`, `blocked`, `pending`, or `not-applicable` disposition with rationale, owner, and downstream impact.

| Capability | Tool Used | Selected Stack / Tool Family | Command / Check | Test Data Used | Evidence Path | Result | Requirement / Flow / Mock Trace | Failure / Waiver / Blocker |
|---|---|---|---|---|---|---|---|---|
| `<unit-validation | component-validation | api-contract-validation | browser-e2e-validation | accessibility-validation | visual-parity-validation | security-static-analysis | other>` | `<tool | not-applicable>` | `<Angular | React | Node | Python | .NET | Java | MongoDB | PostgreSQL | Microsoft SQL | browser | security | performance | mixed | not-applicable | selection-pending>` | `<command/check>` | `<fixture/seed/data source>` | `<path>` | `<pass | fail | blocked | waived | not-applicable>` | `<REQ/FLOW/MOCK ids>` | `<failure id, waiver id, blocker, or none>` |

## Failed Test Disposition

Any failed check must be classified. Do not hide failures in command output.

| Failure ID | Command / Check | Failed Result | Classification | Defect ID | Blocker | Owner | Required Retest | Disposition |
|---|---|---|---|---|---|---|---|---|
| `<FAIL-####>` | `<command/check>` | `<summary>` | `<product defect | parity gap | regression | data issue | integration issue | tooling/environment blocker | accepted risk | deferred>` | `<DEF-#### or n/a>` | `<blocker or n/a>` | `<owner>` | `<command/check>` | `<open | fixed | waived | deferred | accepted-risk>` |

Failure handling rules:

- Product defects, parity gaps, regressions, data issues, and integration issues should create or update `stages/test/defect-register.md`.
- Tooling or environment failures should create a blocker with owner and retest path.
- A failed required check prevents `verified` status unless retested successfully or explicitly waived/accepted as risk.
- Waivers must identify the accepting authority and risk rationale.

## Screen Mock Parity Evidence

Use this section for UI-bearing slices. A UI-bearing slice should not be marked implemented or verified without recording whether the mapped screen mocks were used.

| Mock ID | Mock Path | UI Contract Path | Authority | Used In Implementation | UI Contract Used | Parity Status | Deviations | Evidence |
|---|---|---|---|---|---|---|---|---|
| `<mock-id or not-applicable>` | `<path or n/a>` | `<ui-contract path or n/a>` | `<required parity | close reference | inspiration only | not-applicable>` | `<yes | no | blocked | not-applicable>` | `<yes | no | blocked | not-applicable>` | `<met | partial | deviated-with-approval | blocked | not-applicable>` | `<none or approved deviation>` | `<file/test/screenshot/manual review path>` |

Screen mock parity summary:

- Required-parity mocks used:
- Required-parity gaps:
- Approved deviations:
- Visual parity review needed:

## Mock-To-Flow Implementation Evidence

Use this section for UI-bearing slices. Evidence must prove where each mapped mock was implemented and how a user reaches it. Do not claim parity only because the mock ID was listed in the prompt or evidence.

| Mock ID | UI Contract Path | Placement Type | Route / State / Trigger | Implemented Files | Design-System Mapping Evidence | Field / Label / Action / State Parity | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|---|
| `<mock-id>` | `<ui-contract path or n/a>` | `<route screen | page state | modal/dialog | inline panel | post-submit state | empty/error state | reusable component | reference-only>` | `<route/state/action or n/a>` | `<files/components>` | `<tokens/components/classes/primitives used>` | `<met | partial | missing | not-applicable>` | `<screenshot/test/manual check/path>` | `<met | partial | deviated-with-approval | blocked | not-applicable>` | `<none/deviation/blocker>` |

Mock-to-flow evidence summary:

- Route-level mocks proven:
- State/modal mocks proven:
- Required fields/actions/states missing:
- Prior slice parity preserved:
- Prior slice parity conflicts:

## UI Contract Continuity Evidence

Use this section for UI-bearing slices with required UI contract sidecars. Prove that implementation consumed the design-system and shell contract instead of inventing a separate visual system.

| UI Contract Path | Shell Regions Preserved | Tokens / Classes / Primitives Used | Component Patterns Mapped | Responsive Rules Preserved | Accessibility Rules Preserved | Evidence Path | Status | Deviations / Blockers |
|---|---|---|---|---|---|---|---|---|
| `<ui-contract path>` | `<yes | partial | no | not-applicable>` | `<tokens/classes/primitives>` | `<components>` | `<yes | partial | no | not-applicable>` | `<yes | partial | no | not-applicable>` | `<screenshot/test/code path/manual review>` | `<met | partial | deviated-with-approval | blocked | not-applicable>` | `<none/deviation/blocker>` |

UI contract continuity summary:

- Design-system dependencies honored:
- Global shell dependencies honored:
- Local CSS introduced:
- Local CSS rationale:
- Visual/system drift risks:

## Review And Verification Evidence

Record implementation review, QA verification, security reconciliation, and prompt-library reconciliation separately from the implementer's own build/test attempts. Do not mark a slice verified by assertion; link the evidence that supports each status change.

| Review Area | Owner | Required | Status | Evidence | Findings Or Notes |
|---|---|---|---|---|---|
| Architecture and standards review | `<qa-architect | solution architect | implementer | not-applicable>` | `<yes | no>` | `<passed | failed | blocked | deferred | not-applicable>` | `<evidence path>` | `<notes>` |
| Quality gate verification | `<qa-architect | implementer | not-applicable>` | `<yes | no>` | `<passed | failed | blocked | deferred | not-applicable>` | `<evidence path>` | `<notes>` |
| Security assurance reconciliation | `<security-agent | implementer | not-applicable>` | `<yes | no>` | `<passed | finding | blocked | deferred | not-applicable>` | `<evidence path>` | `<notes>` |
| Prompt-library status reconciliation | `<application-prompt-librarian | not-applicable>` | `<yes | no>` | `<ready-for-reconciliation | reconciled | blocked | deferred | not-applicable>` | `<evidence path>` | `<notes>` |

Review and verification summary:

- Verification evidence produced:
- QA findings:
- Security findings:
- Defects opened or updated:
- Slice status recommendation:
- Evidence supporting status recommendation:
- Central test gate update needed: `stages/test/test-gate-summary.md`
- Central defect register update needed: `stages/test/defect-register.md`

## Reference Parity Rubric Result

Evaluate this slice against `shared/adlc-2.1.0-reference-parity-rubric.md`.

- Result: `<parity-met | better-than-reference | parity-gap | blocked>`
- Source grounding:
- Slice design depth:
- Executable prompt quality:
- Implementation discipline:
- Test and verification evidence:
- QA and security reconciliation:
- Run-record integrity:
- Planning reconciliation:
- Better-than-reference evidence:
- Parity gaps or blockers:

## Test Environment And Tooling Used

Record tools, runtimes, services, data, credentials status, and dependency strategy used or needed for test execution.

| Test Category | Tool | Selected Stack / Tool Family | Command | Execution Environment | Runtime Or Service | Data Setup | Credentials Or Secrets | Dependency Strategy | Readiness | Evidence |
|---|---|---|---|---|---|---|---|---|---|---|
| `<unit | functional | integration | performance | static-analysis | accessibility | visual-parity | security>` | `<tool or n/a>` | `<Angular | React | Node | Python | .NET | Java | MongoDB | PostgreSQL | Microsoft SQL | browser | security | performance | mixed | not-applicable | selection-pending>` | `<command or n/a>` | `<local | CI | shared-env | external-sandbox | manual | not-applicable>` | `<app | browser | backend | database | queue | mock-server | external-service | load-runner | n/a>` | `<seeded | fixture | generated | masked | existing | n/a>` | `<required | not-required | blocked | pending>` | `<mock | stub | local | container | sandbox | real-service | n/a>` | `<ready | missing-tool | missing-env | missing-data | missing-credentials | blocked | not-applicable>` | `<evidence path>` |

Environment and tooling notes:

- Missing tools:
- Missing runtime or services:
- Missing data:
- Missing credentials or secrets:
- External dependencies:
- Central matrix update needed: `stages/test/test-environment-tooling-matrix.md`
- Stack/tool-family substitutions or blockers:

## Unit Test Metrics

- Unit test generation status: `<generated | updated | reused-existing | not-applicable | blocked>`
- Unit tests generated count:
- Unit tests updated count:
- Unit tests deleted count:
- Unit test files added:
  - `<path or none>`
- Unit test files modified:
  - `<path or none>`
- Unit test scope: `<slice | feature | package | app | backend | frontend | full-repo>`
- First run command:
- First run timestamp:
- First run passed count:
- First run failed count:
- First run skipped count:
- First run failure summary:
- Fix iterations after first run:
- Final run command:
- Final run timestamp:
- Final run passed count:
- Final run failed count:
- Final run skipped count:
- Unit test duration seconds:
- Coverage available: `<yes | no>`
- Statement coverage percent:
- Branch coverage percent:
- Function coverage percent:
- Line coverage percent:
- Coverage delta percent:
- Unit test gap reason:
- Unit test risk notes:
- Central rollup update needed: `stages/test/unit-test-metrics.md`

## Functional, Integration, And Performance Test Cases

Record executable tests generated or updated for planned slice test cases. Manual-only, deferred, blocked, and not-applicable cases should still be listed with a reason.

| Test Case ID | Category | Scenario Type | Generated Or Updated | Executed | Result | Command | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|
| `<TC-####>` | `<functional | integration | performance>` | `<scenario type>` | `<generated | updated | reused-existing | manual-only | deferred | blocked | not-applicable>` | `<yes | no | blocked | not-applicable>` | `<pass | fail | blocked | deferred | not-run | not-applicable>` | `<command or n/a>` | `<evidence path>` | `<notes>` |

Test case generation summary:

- Functional test cases generated:
- Functional test cases updated:
- Integration test cases generated:
- Integration test cases updated:
- Performance test cases generated:
- Performance test cases updated:
- Test cases deferred:
- Test cases blocked:
- Central catalog update needed: `stages/test/test-case-catalog.md`

## Acceptance Criteria And UAT Evidence

Record acceptance criteria, acceptance-relevant implementation evidence, and any UAT preparation or execution evidence for this slice. Do not claim stakeholder signoff unless an actual stakeholder approval source exists.

| AC ID | Acceptance Criterion | Validation Method | Executed Or Prepared | Result | Evidence | Signoff Status | Notes |
|---|---|---|---|---|---|---|---|
| `<AC-####>` | `<criterion>` | `<automated test | manual verification | UAT scenario | design review | demo | other>` | `<executed | prepared | blocked | deferred | not-applicable>` | `<pass | fail | blocked | deferred | not-run | not-applicable>` | `<evidence path>` | `<pending | approved | rejected | not-required | blocked>` | `<notes>` |

Acceptance/UAT summary:

- Acceptance criteria evidenced:
- Acceptance criteria passed:
- Acceptance criteria failed:
- Acceptance criteria deferred:
- Acceptance criteria blocked:
- UAT scenarios prepared:
- UAT scenarios executed:
- Stakeholder signoff status:
- Central acceptance/UAT matrix update needed: `stages/test/acceptance-uat-matrix.md`

## Regression Impact And Checks

Record existing behavior that may be affected by this slice and regression checks attempted, deferred, blocked, or not applicable.

| Regression ID | Impact Area | Existing Behavior Protected | Impacted Surface | Regression Scope | Command Or Check | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|---|---|---|
| `<REG-####>` | `<feature | flow | API | route | contract | data path | UI shell | integration | auth | performance | other>` | `<behavior>` | `<frontend | backend | full-stack | data | integration | shared | infrastructure>` | `<smoke | targeted | full-suite | release-regression | not-applicable>` | `<command or check>` | `<yes | no | blocked | not-applicable>` | `<pass | fail | blocked | deferred | not-run | not-applicable>` | `<evidence path>` | `<notes>` |

Regression summary:

- Regression checks executed:
- Regression checks passed:
- Regression checks failed:
- Regression checks deferred:
- Regression checks blocked:
- Existing behavior risk notes:
- Central regression suite update needed: `stages/test/regression-test-suite.md`

## Security Assurance Evidence

Record security-relevant implementation evidence and any security checks attempted during implementation. `security-agent` reconciles central security assurance in `stages/design/architecture-hld/security-assurance-summary.md`.

| Security Area | Applicability | Command Or Review | Executed | Result | Evidence | Notes |
|---|---|---|---|---|---|---|
| SAST | `<required | not applicable | deferred | blocked>` | `<command or n/a>` | `<yes | no | blocked | not-applicable>` | `<pass | fail | blocked | deferred | not-run | not-applicable>` | `<evidence path>` | `<notes>` |
| Secrets scanning | `<required | not applicable | deferred | blocked>` | `<command or n/a>` | `<yes | no | blocked | not-applicable>` | `<pass | fail | blocked | deferred | not-run | not-applicable>` | `<evidence path>` | `<notes>` |
| Dependency/SCA scanning | `<required | not applicable | deferred | blocked>` | `<command or n/a>` | `<yes | no | blocked | not-applicable>` | `<pass | fail | blocked | deferred | not-run | not-applicable>` | `<evidence path>` | `<notes>` |
| Security code review support | `<required | not applicable | deferred | blocked>` | `<summary or n/a>` | `<yes | no | blocked | not-applicable>` | `<ready | finding | blocked | deferred | not-applicable>` | `<evidence path>` | `<notes>` |

Security summary:

- Security-sensitive surfaces changed:
- Auth/authz impact:
- Sensitive data impact:
- Dependency changes:
- Secrets/config changes:
- Security checks executed:
- Security checks blocked or deferred:
- Central security summary update needed: `stages/design/architecture-hld/security-assurance-summary.md`

## Open Issues

- `<issue or none>`

## Downstream Notes

- Planner reconciliation:
- Prompt librarian reconciliation:
- Verification guidance:
