# Skill: Implementation Handoff Criteria

## Purpose

Verify that the authored prompt and its handoff are ready to be executed by the intended implementation agent or delivery owner.

## Rules

- Confirm the prompt defines required outcome, scope boundaries, route/page/API/data pattern as applicable, implementation shape, deliverables, and verification expectations.
- Confirm workflow prompts define validation, warnings, confirmation, persistence, and transaction behavior when applicable.
- Confirm any approved screen mock is explicitly named and classified as required parity, close reference, inspiration only, or architecture already adopted into `stages/design/solution/solution.md`.
- Confirm the slice-local handoff captures unresolved gaps, stricter interpretations, and any mock-usage notes the implementer must not miss.
- Confirm unresolved items are explicit `TBD` notes rather than hidden assumptions.
- Reject prompts that would force the implementer to invent key business, workflow, or visual-parity behavior.
- Keep the contract specific enough for implementation but do not write production code in the prompt.
- Confirm the execution target is explicit when the slice is not handled by the default stack-local implementer for that prompt.

## Success Criteria

- prompts are executable, not aspirational
- implementation ambiguity is reduced
- missing behavior is caught before handoff
- prompt and handoff work together as a lightweight execution package
