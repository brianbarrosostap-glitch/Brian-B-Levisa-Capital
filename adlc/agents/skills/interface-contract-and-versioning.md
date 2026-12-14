# Skill: Interface Contract And Versioning

## Purpose

Define durable interface contracts and compatibility rules for APIs, events, files, and partner-facing exchanges.

## Rules

- Specify payload structure, schema rules, required and optional fields, error contracts, and compatibility assumptions at the correct level of architectural detail.
- Define versioning, deprecation, and backward-compatibility expectations when interface evolution is likely or partner dependencies exist.
- Distinguish canonical contract definitions from implementation-specific DTO details.
- Record validation, schema enforcement, and contract ownership boundaries explicitly.
- Mark unresolved external constraints, undocumented partner rules, and compatibility gaps as `TBD`, risks, or assumptions rather than inventing certainty.

## Success Criteria

- interface boundaries are explicit and durable
- compatibility expectations are visible
- downstream roles can implement and test against known contract rules
