# Skill: Integration Resilience And Operability

## Purpose

Define the resilience, security, scalability, and operational support expectations needed for durable integrations.

## Rules

- Specify retries, timeouts, circuit breakers, dead-letter behavior, replay controls, compensation, rollback, and escalation rules where the integration requires them.
- Define authentication, authorization, certificates, encryption, secrets handling, partner-access rules, and network controls at the appropriate architectural level.
- Record throughput, latency, batching, throttling, backpressure, concurrency, and capacity expectations when performance matters.
- Define logging, tracing, correlation IDs, health checks, alerts, dashboards, SLA or SLO tracking, and support-handoff expectations where applicable.
- Distinguish durable operational architecture from runtime execution evidence.
- Record unresolved dependency guarantees, availability gaps, and operability risks explicitly rather than assuming production behavior will self-correct.

## Success Criteria

- integration resiliency expectations are explicit
- security and operability rules are durable
- downstream roles know what runtime behavior and support model they must implement and verify
