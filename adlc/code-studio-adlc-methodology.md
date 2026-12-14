# Code Studio ADLC 2.1.0 Methodology

## Purpose

ADLC 2.1.0 is a streamlined application delivery methodology aligned to the SDLC phase spine. Its stage activities carry forward the proven Code Studio delivery contracts inside the ADLC 2.1.0 package.

## Platform Initiation

### 00 Project Intake

Project Intake is retained as the platform initiation stage. It registers source material, stores initial requirements, binds the project to ADLC 2.1.0, and enables the first SDLC phase. Treat it as the trigger for the process, not as a delivery design or planning phase.

## SDLC Phases

### 01 Plan

Establish scope, intake, requirements, acceptance criteria, risks, quality goals, stakeholders, and delivery framing.

### 02 Design

Define workflow, architecture, solution design, logical data architecture and datastore decision, API, integration, quality posture, security posture, and global UX when it affects the solution.

### 03 Develop

Execute feature slices, slice LLD, slice prompts/packages, slice-specific UI/mock work, implementation, unit tests, and implementation evidence.

### 04 Build

Verify build, package, CI/CD, dependency, static-analysis, smoke, environment readiness gates, and project-local QA automation assets required for selected QA Overlay capabilities.

### 05 Test

Execute Test as focused QA workflow activities: test planning, test case design, data/environment readiness, execution planning, repeatable per-test-set execution, defect/retest handling, QA evidence rollup, and exit recommendation. Test invokes prepared automation assets; Build owns implementation of those assets.

### 06 Deploy

Govern release readiness, deployment execution, rollback, configuration validation, data validation, and signoff.

### 07 Operate

Govern production verification, support, incident handling, patching, maintenance, recovery, and SLA checks.

### 08 Monitor

Govern metrics, dashboards, trend analysis, coverage analysis, compliance monitoring, and continuous improvement.

## Overlay Model

Quality, Automation, Security, Risk, and Compliance are phase-aware overlays. They can add obligations, evidence, gates, and reviewers to any phase or slice without creating duplicate stages.

### QA Overlay Evidence Rule

Validation capabilities are independent lifecycle obligations. `unit-validation` and `component-validation` are first-class capabilities and must not be closed by browser E2E, API, visual parity, accessibility, security, manual, or review evidence. Missing capability evidence must be explicitly recorded as `pending`, `blocked`, `waived`, or `not-applicable` with rationale, owner, and downstream impact.

## Activity Mapping Basis

- Project Intake remains stage 00 and feeds Plan.
- Requirements, acceptance criteria, initial scope, quality goals, and initial risk move into Plan.
- Flow, Architecture HLD, integration architecture, data architecture, QA strategy, security strategy, Solution, and feature end-to-end architecture move into Design.
- Data Architecture is datastore-agnostic. For greenfield work, Design decides the database technology through data architecture and solution-design tradeoffs; Develop implements that decision.
- Global UX is an optional first-class Design artifact when it affects app-wide shell, navigation, design system, accessibility posture, or solution architecture.
- Detailed screen mocks, page/component-level UI, slice LLD, prompts/packages, implementation, and unit evidence move into Develop.
- Build, Test, Deploy, Operate, and Monitor make downstream delivery explicit.
- Quality and Security become overlays; Risk and Compliance join as first-class configurable overlays.
- Prompt Library is no longer a standalone ADLC stage; prompt/package assets are slice-local Develop artifacts.

## Operating Rule

Use the smallest phase and overlay set that can govern the work safely. Escalate only when the work changes scope, architecture, risk, compliance, release readiness, or operational posture.
