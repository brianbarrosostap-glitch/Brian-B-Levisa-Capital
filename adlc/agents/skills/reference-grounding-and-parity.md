# Skill: Reference Grounding And Parity

## Purpose

Use named references to preserve approved interaction or composition intent without letting them overrule project architecture.

## Rules

- Name each required reference explicitly in the prompt.
- Distinguish whether each reference is:
  - architecture input already adopted into `stages/design/solution/solution.md`
  - required parity
  - close reference
  - inspiration only
- Preserve information hierarchy and interaction intent from approved references when implementation parity is required.
- Normalize reference-driven requirements so they comply with `stages/design/solution/solution.md` and `techstack-guidelines/angular-guidelines.md`.
- Do not let visual references redefine shell ownership, routing architecture, storage mechanisms, or design-token policy.
- Record where a governing rule forced a stricter interpretation than a reference suggested.
- When a screen mock remains slice-local, keep it in the prompt and handoff instead of pushing it into architecture docs.

## Success Criteria

- references influence the right parts of the prompt
- parity requirements are clear
- architectural drift from visual references is prevented
- implementers can tell what is binding versus approximate
