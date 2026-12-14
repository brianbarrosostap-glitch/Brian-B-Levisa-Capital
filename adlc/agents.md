# ADLC 2.1.0 Agent Catalog

ADLC 2.1.0 reuses the existing ADLC agent family and adds lightweight phase/overlay agents where the SDLC spine needs explicit ownership.

## Phase Owners

- Plan: `business-analyst`
- Design: `enterprise-architect`
- Develop: `full-stack-feature-implementer`
- Build: `full-stack-feature-implementer`
- Test: `qa-architect`
- Deploy: `release-readiness-agent`
- Operate: `operations-support-agent`
- Monitor: `monitoring-improvement-agent`
- Govern: `governance-agent`

## Overlay Participants

- Quality: `qa-architect`
- Automation: `automation-architect`
- Security: `security-agent`
- Risk: `risk-compliance-analyst`
- Compliance: `risk-compliance-analyst`
- Traceability Governance: `governance-agent`

## Design Participants

- Architecture Coherence: `enterprise-architect`
- Architecture Decisioning: `solution-architect`
- Solution Design: `solution-architect`
- Integration Architecture: `integration-architect`
- Data Architecture: `data-architect`
- Global UX Design: `frontend-ui-designer`

## Stack Specialist Contributors

- Node / TypeScript / MEAN / MERN: `node-solution-architect`, `mean-mern-solution-architect`, `angular-solution-architect`
- Python: `python-solution-architect`
- .NET: `dotnet-solution-architect`
- Java: `java-solution-architect`
- MongoDB: `mongodb-data-architect`
- PostgreSQL: `postgres-data-architect`
- Microsoft SQL: `mssql-data-architect`

Specialist architects contribute after a stack is selected or materially considered. They do not own ADLC lifecycle activities unless a project methodology binding explicitly overrides the generalist owner model.

## Run Record And Traceability Expectations

- Every artifact-producing or blocker-producing activity run must leave a complete triplet: worklog, traceability, handoff, and a current `latest-run.md` pointer.
- Triplets must follow `templates/agent-run-record/agent-run-record-contract.md`.
- Handoffs and traceability records must preserve requirement, flow, feature, screen, slice, evidence, and downstream-owner links needed by Govern.
- Govern consolidates and audits traceability; it reports gaps and proposals without taking ownership of another stage's artifacts.
