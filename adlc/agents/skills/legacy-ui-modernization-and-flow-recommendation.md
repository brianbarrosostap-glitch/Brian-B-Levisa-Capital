# Skill: Legacy UI Modernization And Flow Recommendation

## Purpose

Translate reverse-engineered requirements and flows from legacy applications into modern UI guidance that preserves business intent, controls, and exceptions without carrying forward obsolete interaction mechanics by default.

## Rules

- Start from the approved source artifacts under `stages/plan/requirements/` and `stages/design/flow/`, not from assumptions about how the legacy stack worked.
- Separate business obligations from legacy presentation mechanics such as terminal paging, function-key navigation, modal dead-ends, full-page postbacks, duplicate field entry, or cryptic status-code exposure.
- Preserve regulatory, audit, security, approval, exception, and reconciliation behavior even when recommending a more modern interaction pattern.
- Recommend modern UX patterns in terms of task completion, information hierarchy, progressive disclosure, contextual help, inline validation, summary review, and accessibility.
- Call out where a legacy workflow likely reflects a technical limitation rather than a user need.
- Distinguish each recommendation as one of:
  - binding because it is already approved upstream
  - recommended modernization pending approval
  - blocked because an upstream source still mandates the legacy behavior
- When modernization would change a requirement or workflow outcome, record it as a recommendation or `TBD` follow-up instead of silently rewriting the requirement.
- Use contemporary terminology recommendations when the legacy source uses system-centric jargon, but preserve domain terms that are legally or operationally required.

## Success Criteria

- legacy-derived behavior is translated into modern UX guidance without losing business fidelity
- downstream teams can tell which legacy constraints still bind the design
- recommended requirement and flow refinements are explicit, reviewable, and traceable
