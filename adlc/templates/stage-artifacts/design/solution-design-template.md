# Solution Architecture

Use this template to create the project-specific `stages/design/solution/solution.md` from the approved Architecture Decisioning baseline.

This is the default ADLC 2.1.0 solution template. It is stack-neutral until `02.02 Architecture Decisioning` selects or explicitly defers the frontend, backend/runtime, datastore, identity, hosting, integration, security, and QA/testability posture.

## 1. Solution Context

- Project or scope:
- Engagement type:
- Approved architecture baseline:
- Approved stack decision source:
- Last updated:
- Maintained by: `agents/solution-architect.md`

## 2. Delivery & Engineering Architecture

| Concern | Approved Direction | Selected Stack / Tooling | Status | Source / Rationale |
|---|---|---|---|---|
| Workspace topology |  |  | `selected / selection-pending / deferred / externally-blocked / not-applicable` |  |
| Frontend runtime |  |  | `selected / selection-pending / deferred / externally-blocked / not-applicable` |  |
| Backend/runtime |  |  | `selected / selection-pending / deferred / externally-blocked / not-applicable` |  |
| Datastore/persistence |  |  | `selected / selection-pending / deferred / externally-blocked / not-applicable` |  |
| Integration pattern |  |  | `selected / selection-pending / deferred / externally-blocked / not-applicable` |  |
| QA/tooling posture |  |  | `selected / selection-pending / deferred / externally-blocked / not-applicable` |  |

## 3. Shared Platform Architecture

- Shared contract/package strategy:
- Cross-layer type/schema/DTO rules:
- Configuration and environment model:
- Logging, error, and observability baseline:
- Cross-cutting utilities and boundaries:

## 4. UI / Experience Architecture

- Approved UI source artifacts:
- Global shell and navigation contract:
- Design-system/token contract:
- Accessibility and responsive behavior contract:
- Visual parity obligations:
- UI framework or library status:

## 5. Frontend Feature Architecture

| Feature / Route Family | User-Facing Surface | State / Data Needs | API Dependencies | UI Contract / Mock References | Notes |
|---|---|---|---|---|---|
|  |  |  |  |  |  |

## 6. Backend Service Architecture

| Service / API Area | Responsibility | Runtime / Framework | Contract Inputs | Persistence / Integration Dependencies | Notes |
|---|---|---|---|---|---|
|  |  |  |  |  |  |

## 7. State And Data Flow Architecture

- Read-flow pattern:
- Write-flow pattern:
- Validation and mapping boundaries:
- State ownership:
- Error and recovery flow:

## 8. Data & Persistence Architecture

- Selected datastore posture:
- Logical data ownership:
- Physical persistence model:
- Transaction/consistency posture:
- Query/read-model posture:
- Migration, seed, bootstrap, and reconciliation obligations:
- Data-quality evidence obligations:

| Data Area | Logical Responsibility | Physical Store / Artifact | Read/Write Owner | Setup Or Migration Need | Evidence Need |
|---|---|---|---|---|---|
|  |  |  |  |  |  |

## 9. Integration Architecture

- Integration style:
- External systems:
- API/event/file/batch boundaries:
- Contract versioning:
- Resilience and retry posture:
- Reconciliation and error handling:

## 10. Security Architecture

- Identity and authentication:
- Authorization/RBAC:
- Session/token posture:
- Secrets/configuration:
- Audit logging:
- Security validation obligations:

## 11. Observability, Resilience, And Operational Architecture

- Logging:
- Metrics:
- Tracing:
- Alerting:
- Retry/fallback:
- Operational dashboards:

## 12. Runtime, Deployment, And Performance Architecture

- Runtime topology:
- Hosting/deployment target:
- Build/package model:
- Environment model:
- Performance-sensitive paths:
- Scalability constraints:

## 13. Testing And Verification Architecture

- QA Strategy source:
- Unit validation expectations:
- Component validation expectations:
- API/contract validation expectations:
- Browser E2E expectations:
- Visual/accessibility/security/performance/data-quality expectations:
- Evidence paths:

## 14. Bootstrap Implications

| Bootstrap Area | Required? | Selected Stack / Tool | Artifact / Script Path | Blocking Impact |
|---|---|---|---|---|
| Frontend scaffold |  |  |  |  |
| Backend scaffold |  |  |  |  |
| Datastore setup |  |  |  |  |
| Test tooling |  |  |  |  |
| Environment/config |  |  |  |  |

## 15. Open Decisions, Risks, Constraints, And Deferred Items

| Item ID | Type | Description | Status | Owner / Resolution Trigger | Downstream Impact |
|---|---|---|---|---|---|
| `SOL-OPEN-001` | `decision / risk / constraint / deferred item / blocker` |  | `selected / selection-pending / deferred / externally-blocked / not-applicable` |  |  |

## Decision Log

| Decision ID | Decision Area | Decision | Options Considered | Recommendation | Final Decision | Status | Source / Rationale | Owner / Resolution Trigger | Downstream Impact |
|---|---|---|---|---|---|---|---|---|---|
| `SOL-DEC-001` | `frontend / backend-runtime / datastore / integration / security / QA / deployment / ownership` |  |  |  |  | `selected / user-confirmed / inferred / selection-pending / deferred / externally-blocked / not-applicable` |  |  |  |

## Source Trace Notes

- Add `Source trace:` notes to sections materially shaped by the current solution-design run.
