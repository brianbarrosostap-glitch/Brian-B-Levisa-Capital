# Skill: Integration Architecture Style Selection

## Purpose

Select the integration style or combination of styles that best fits the approved scope, operational constraints, and system-boundary needs.

## Rules

- Identify whether the integration is best served by REST APIs, GraphQL, messaging, events, webhooks, batch jobs, file transfer, CDC, ETL or ELT, or a hybrid model.
- Match the chosen integration style to latency expectations, coupling tolerance, failure behavior, throughput, ordering needs, and operational complexity.
- Distinguish synchronous request-response flows from asynchronous or eventually consistent flows explicitly.
- Record why alternative styles were rejected when the decision materially affects implementation or operations.
- Avoid defaulting to a familiar transport if the approved requirements or system constraints point to a different architectural fit.

## Success Criteria

- integration style decisions are explicit
- transport choices are matched to real requirements and constraints
- downstream roles understand why the chosen pattern was selected
