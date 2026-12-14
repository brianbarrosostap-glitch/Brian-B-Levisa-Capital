# Core Engineering Guidelines

## Highlights

These guidelines are the stack-agnostic engineering baseline for Code Studio. They apply to all generated and modified implementation work regardless of framework, runtime, database, or future delivery stack.

Recommended durable artifact:

```text
engineering-guidelines/core-engineering-guidelines.md
```

What this document builds from the ChatGPT recommendations:

- Preserves the recommended separate `engineering-guidelines/` folder instead of burying cross-stack rules under `techstack-guidelines/`.
- Treats the guideline as an authority layer, not a generic advice document.
- Uses explicit `MUST`, `SHOULD`, and `MAY` language so agents can distinguish mandatory rules from judgment calls.
- Integrates Stage 00 Project Intake: raw intake is provenance, not implementation authority unless promoted by an owning stage.
- Separates engineering principles, enforceable rules, and evidence expectations.
- Connects the guideline to Code Studio artifacts such as `solution.md`, low-level design, feature prompts, agent run records, handoffs, traceability, and verification evidence.
- Clarifies that stack-specific guidelines extend this document but MUST NOT weaken it.
- Adds AI-agent implementation discipline as a first-class engineering rule.
- Adds explicit exception and deviation handling so agents know when to stop, record a blocker, or proceed with a governed deviation.

## 1. Purpose

The Core Engineering Guidelines define Code Studio's stack-agnostic engineering expectations.

They apply to:

- generated code
- modified code
- tests
- configuration
- scripts
- data setup artifacts
- integration adapters
- UI implementation
- verification evidence
- agent-authored implementation work

## 2. Authority And Relationship To Stack Guidelines

Authority flows in this order unless a narrower project prompt defines a stricter local rule:

1. `solution.md`
2. `engineering-guidelines/core-engineering-guidelines.md`
3. applicable stack guidelines under `techstack-guidelines/`
4. `stages/design/architecture-hld/high-level-design.md` when present
5. approved generated stage artifacts
6. latest relevant upstream handoffs
7. raw project intake material under `stages/00-project-intake/` for provenance, gap resolution, or approved promotion
8. agent specs and skills

`solution.md` MAY define stricter project-specific rules.

Stack-specific guidelines MAY add implementation detail, but they MUST NOT weaken this document.

When rules conflict, agents MUST stop, surface the conflict, or record a governed deviation. They MUST NOT silently choose convenience over the governing source hierarchy.

## 3. Universal Engineering Principles

- Prefer maintainability over cleverness.
- Prefer explicit boundaries over implicit coupling.
- Prefer small cohesive units over broad shared utilities.
- Make behavior observable.
- Fail clearly and safely.
- Validate data at trust boundaries.
- Keep configuration environment-aware.
- Preserve traceability for material decisions.
- Keep implementation aligned to approved architecture and slice scope.

## 4. Source Hierarchy And Conflict Handling

- Agents MUST honor the source hierarchy in this document and the methodology.
- Raw intake files MUST NOT override approved generated stage artifacts unless an owning stage promotes or reconciles them.
- Missing behavior MUST be recorded as `TBD`, blocked, or escalated rather than invented locally.
- Conflicting sources MUST be surfaced in the relevant handoff or traceability artifact.
- Downstream agents SHOULD use the narrowest authoritative source set that can execute safely.

## 5. Stage 00 Intake And Source Promotion

- `stages/00-project-intake/` stores human-authored, client-provided, and externally generated source material.
- Intake files are provenance, not ordinary generated stage outputs.
- Agents MAY read, cite, classify, summarize, or promote approved intake material.
- Agents MUST NOT rewrite raw intake files as generated stage artifacts.
- Promoted intake-derived artifacts MUST cite the intake source path.
- Once intake material is distilled into approved requirements, flows, UI-design artifacts, screen-mock classifications, architecture, or solution artifacts, downstream stages SHOULD use the approved generated artifact as the working source.

## 6. Code Organization And Boundaries

- Generated code MUST follow the project structure approved in `solution.md`.
- Feature code MUST stay inside approved feature or slice boundaries unless cross-cutting wiring is explicitly in scope.
- Transport, orchestration, domain logic, data access, UI state, and integration concerns SHOULD remain separated.
- Feature code MUST NOT reach directly into another feature's internals.
- Shared utilities MUST be genuinely reusable, stable, and runtime-appropriate.
- Circular dependencies MUST be avoided.
- New cross-cutting architecture MUST NOT be introduced inside a feature slice unless `solution.md` or the governing LLD explicitly allows it.

## 7. Naming, Terminology, And Canonical IDs

- Names SHOULD be meaningful, stable, and aligned to approved requirements, flows, and `solution.md`.
- Domain terms MUST remain consistent across requirements, flows, contracts, UI labels, routes, APIs, collections, and prompts unless a change is approved.
- Unexplained abbreviations SHOULD be avoided.
- Canonical slice IDs such as `S0`, `S1`, and `S2` MUST be preserved once assigned.
- Agents MUST NOT invent alternate IDs or names for approved slices, route families, APIs, collections, contracts, or generated artifacts.

## 8. Configuration And Environment Handling

- Secrets MUST NOT be hardcoded.
- Environment-specific URLs, credentials, tenant IDs, feature flags, and endpoints MUST NOT be hardcoded unless explicitly approved.
- Configuration SHOULD be environment-aware and validated at startup or use boundary.
- Missing required configuration SHOULD fail fast with a safe diagnostic.
- Defaults MUST be safe.
- Local, test, staging, and production differences MUST be explicit.
- Sensitive values MUST NOT be logged.

## 9. Security Baseline

- Use least privilege by default.
- Validate inputs at trust boundaries.
- Authentication and authorization MUST be explicit when access control is in scope.
- Authorization MUST NOT be UI-only.
- Sensitive data MUST be protected in storage and transit according to project requirements.
- User-facing errors MUST NOT expose secrets, stack traces, internal implementation details, or sensitive identifiers.
- Unsafe dynamic execution MUST be avoided unless explicitly approved and constrained.
- Dependency risk MUST be considered before adding packages.

## 10. Data Handling And Privacy

- External data MUST be validated or normalized before deeper use.
- DTOs, domain models, view models, persistence models, and integration payloads SHOULD be distinguished.
- Data exposure through logs, errors, fixtures, browser state, exported files, or generated evidence MUST be avoided.
- Test data MUST NOT contain real sensitive data unless explicitly approved and controlled.
- Retention, deletion, lifecycle, and data minimization expectations SHOULD be explicit when relevant.
- Data lineage and freshness SHOULD be preserved when user trust or auditability depends on it.

## 11. Error Handling

- Errors SHOULD be normalized at approved boundaries.
- User-facing messages MUST be safe and understandable.
- Internal diagnostics belong in controlled logs, not user-visible surfaces.
- Recoverable and non-recoverable errors SHOULD be distinguishable.
- Validation errors SHOULD be actionable.
- Correlation context SHOULD be preserved across UI, API, job, integration, and persistence boundaries where applicable.
- Failed external calls SHOULD not leave state ambiguous without recorded handling.

## 12. Logging, Observability, And Correlation

- Structured logging SHOULD be used where practical.
- Logs SHOULD include request, operation, job, feature, or correlation identifiers when applicable.
- Important state transitions, failures, retries, degraded states, and security-relevant events SHOULD be observable.
- Logs SHOULD avoid noise that hides useful signals.
- Secrets, tokens, PII, credentials, and sensitive payloads MUST NOT be logged.
- Verification evidence SHOULD record which commands, gates, or checks were attempted and their outcome.

## 13. API, Contract, And Integration Discipline

- Contracts MUST be explicit at API, event, file, integration, and persistence boundaries.
- Request and response shapes SHOULD be version-aware when compatibility matters.
- Validation rules SHOULD be documented or encoded in shared schemas where the project uses them.
- Retries, timeouts, idempotency, replay, and failure behavior MUST be intentional for integration-heavy work.
- Integrations MUST NOT be called from arbitrary layers.
- Mapping logic SHOULD live at approved adapter, service, repository, or mapper boundaries.
- Backward compatibility SHOULD be considered before changing externally consumed contracts.

## 14. UI, Accessibility, And User-State Baseline

- Interactive UI MUST be keyboard accessible where the platform supports keyboard interaction.
- Visible focus states MUST be preserved.
- Color MUST NOT be the only indicator of status, validation, or risk.
- Loading, empty, error, unauthorized, stale, and degraded states SHOULD be handled when the workflow can encounter them.
- Responsive behavior MUST NOT break task completion.
- Approved design-system, shared-shell, navigation, and mock parity obligations MUST NOT be softened into vague inspiration.
- UI implementations SHOULD use project-approved components, tokens, and icon conventions rather than copying external generated markup by default.

## 15. Testing And Verification Baseline

- Every implemented slice SHOULD include meaningful verification.
- Critical business logic MUST be tested or explicitly justified when not testable in the current slice.
- Validation, error, authorization, and degraded paths SHOULD be tested when in scope.
- Integration boundaries SHOULD have contract, adapter, or integration tests when behavior depends on external contracts.
- Accessibility and visual parity MUST be verified when UI obligations exist.
- No slice is `verified` without recorded evidence.
- Failed, skipped, or blocked gates MUST be recorded honestly.
- Generated tests SHOULD be deterministic, maintainable, and aligned to user-visible or contract-visible behavior.

## 16. Performance, Resilience, And Degraded Behavior

- Avoid unnecessary work in hot paths.
- Avoid unbounded loops, payloads, queries, retries, and memory growth.
- Use pagination, batching, streaming, caching, or async processing for large data when appropriate.
- Timeouts and retries MUST be intentional.
- Long-running work SHOULD be isolated from request paths when needed.
- Expensive work SHOULD be observable.
- Degraded behavior SHOULD be explicit when dependencies are stale, unavailable, unauthorized, or partially failed.

## 17. Dependency Management

- Dependencies SHOULD be added only when justified.
- Prefer mature, maintained libraries with clear ownership and compatible licenses.
- Avoid duplicate libraries for the same purpose.
- Avoid abandoned packages.
- Avoid adding dependencies for trivial code.
- Project-significant dependency decisions SHOULD be documented in architecture, handoff, or traceability artifacts.
- Feature slices MUST NOT introduce new framework, platform, storage, or architecture choices unless approved upstream.

## 18. Documentation, Comments, And Traceability

- Material decisions SHOULD include source trace.
- Implementation deviations MUST be recorded in handoff or evidence artifacts.
- `TBD` items MUST NOT be hidden.
- Handoffs MUST separate adopted, rejected, deferred, blocked, and unresolved items.
- Generated artifacts SHOULD cite governing sources where appropriate.
- Code comments SHOULD explain why, tradeoffs, or non-obvious constraints. They SHOULD NOT restate obvious code.

## 19. Agent Implementation Discipline

- Agents MUST implement only the approved slice or stage scope.
- Agents MUST NOT expand scope because adjacent work seems convenient.
- Agents MUST NOT invent missing behavior.
- Agents MUST NOT bypass low-level design or prompt contracts.
- Agents MUST NOT reinterpret authoritative design, shell, navigation, or mock obligations as optional.
- Agents MUST NOT edit another agent's owned coordination artifacts.
- Agents MUST record deviations in handoff or evidence.
- Agents MUST stop on material conflict or blocker when safe completion depends on unresolved upstream decisions.
- Agents MUST NOT self-certify verification without evidence.

## 20. Review And Verification Expectations

- Review should check conformance to `solution.md`, core engineering guidelines, stack guidelines, stage artifacts, and slice prompts.
- Verification should record exact commands, checks, or manual evidence used.
- Review findings should be grounded in file paths, source references, or observable behavior.
- Verified status should reflect evidence, not optimistic narration.
- Open risks should remain visible until reconciled by the owning stage or slice.

## 21. Exceptions, Deviations, And TBD Handling

- Exceptions MUST be explicit.
- Deviations MUST name the governing rule, reason, owner, and downstream impact.
- `TBD` items MUST include what is unknown, who should resolve it, and what work is blocked or allowed meanwhile.
- Temporary workarounds SHOULD include removal or reconciliation guidance.
- If a deviation weakens security, privacy, accessibility, data integrity, or contractual correctness, the agent SHOULD stop unless the governing source explicitly authorizes the deviation.

## 22. Future Extension

This file is intentionally the first core guideline. Future companion files MAY split out secure engineering, observability, testing, accessibility, or data governance when those topics require more detail.

Until then, this document remains the stack-agnostic engineering constitution for Code Studio.
