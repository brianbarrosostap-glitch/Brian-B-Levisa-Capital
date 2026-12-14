window.CS_SAA_DASHBOARD_DATA = {
  "summary": {
    "title": "Levisa Capital SAA Dashboard",
    "description": "Standalone HTML snapshot for the Code Studio ADLC 2.1.0 SAA workbench.",
    "snapshotDate": "2026-12-14",
    "snapshotGeneratedAt": "2026-12-14T10:42:45.225Z",
    "target": "Levisa Capital",
    "decision": {
      "status": "Ready",
      "reason": "No blocking phase or slice readiness issues were detected.",
      "score": 100
    },
    "activePhase": "Project Intake",
    "activeTranche": "T1",
    "sourceOfTruth": "codestudioSAA/adlc-config.json, codestudioSAA/shared/adlc-backbone.js, local stage artifacts, slices, handoffs, worklogs, and evidence records."
  },
  "metrics": [
    {
      "label": "SAA phases tracked",
      "value": "10"
    },
    {
      "label": "approved phases",
      "value": "10"
    },
    {
      "label": "open blockers",
      "value": "0"
    },
    {
      "label": "ready slices",
      "value": "15"
    },
    {
      "label": "handoffs populated",
      "value": "62"
    },
    {
      "label": "traceability records",
      "value": "62"
    },
    {
      "label": "worklogs with metrics",
      "value": "62"
    }
  ],
  "phases": [
    {
      "id": "00-project-intake",
      "number": "00",
      "name": "Project Intake",
      "directory": "stages/00-project-intake",
      "status": "approved",
      "readiness": "Ready",
      "blockerCount": 0,
      "approvedArtifactCount": 10,
      "expectedArtifactCount": 10,
      "handoffCount": 1,
      "worklogCount": 1,
      "traceabilityCount": 1,
      "owners": [],
      "nextAction": "Use populated artifacts and handoffs as downstream inputs.",
      "workspaceHref": "./stage-workspace.html?stage=00-project-intake"
    },
    {
      "id": "01-plan",
      "number": "01",
      "name": "Plan",
      "directory": "stages/plan",
      "status": "approved",
      "readiness": "Ready",
      "blockerCount": 0,
      "approvedArtifactCount": 4,
      "expectedArtifactCount": 4,
      "handoffCount": 1,
      "worklogCount": 1,
      "traceabilityCount": 1,
      "owners": [
        "business-analyst",
        "qa-architect",
        "risk-compliance-analyst"
      ],
      "nextAction": "Use populated artifacts and handoffs as downstream inputs.",
      "workspaceHref": "./stage-workspace.html?stage=01-plan"
    },
    {
      "id": "02-design",
      "number": "02",
      "name": "Design",
      "directory": "stages/design",
      "status": "approved",
      "readiness": "Ready",
      "blockerCount": 0,
      "approvedArtifactCount": 35,
      "expectedArtifactCount": 35,
      "handoffCount": 9,
      "worklogCount": 9,
      "traceabilityCount": 9,
      "owners": [
        "mean-mern-solution-architect",
        "integration-architect",
        "data-architect",
        "frontend-ui-designer",
        "qa-architect",
        "security-agent",
        "risk-compliance-analyst"
      ],
      "nextAction": "Use populated artifacts and handoffs as downstream inputs.",
      "workspaceHref": "./stage-workspace.html?stage=02-design"
    },
    {
      "id": "03-develop",
      "number": "03",
      "name": "Develop",
      "directory": "stages/develop",
      "status": "approved",
      "readiness": "Ready",
      "blockerCount": 0,
      "approvedArtifactCount": 10,
      "expectedArtifactCount": 10,
      "handoffCount": 8,
      "worklogCount": 8,
      "traceabilityCount": 8,
      "owners": [
        "full-stack-feature-implementer",
        "full-stack-feature-prompt-author",
        "frontend-ui-designer",
        "qa-architect",
        "security-agent",
        "automation-architect"
      ],
      "nextAction": "Use populated artifacts and handoffs as downstream inputs.",
      "workspaceHref": "./stage-workspace.html?stage=03-develop"
    },
    {
      "id": "04-build",
      "number": "04",
      "name": "Build",
      "directory": "stages/build",
      "status": "approved",
      "readiness": "Ready",
      "blockerCount": 0,
      "approvedArtifactCount": 3,
      "expectedArtifactCount": 3,
      "handoffCount": 1,
      "worklogCount": 1,
      "traceabilityCount": 1,
      "owners": [
        "full-stack-feature-implementer",
        "qa-architect",
        "security-agent",
        "automation-architect"
      ],
      "nextAction": "Use populated artifacts and handoffs as downstream inputs.",
      "workspaceHref": "./stage-workspace.html?stage=04-build"
    },
    {
      "id": "05-test",
      "number": "05",
      "name": "Test",
      "directory": "stages/test",
      "status": "approved",
      "readiness": "Ready",
      "blockerCount": 0,
      "approvedArtifactCount": 41,
      "expectedArtifactCount": 41,
      "handoffCount": 8,
      "worklogCount": 8,
      "traceabilityCount": 8,
      "owners": [
        "qa-architect",
        "security-agent",
        "automation-architect",
        "risk-compliance-analyst"
      ],
      "nextAction": "Use populated artifacts and handoffs as downstream inputs.",
      "workspaceHref": "./stage-workspace.html?stage=05-test"
    },
    {
      "id": "06-deploy",
      "number": "06",
      "name": "Deploy",
      "directory": "stages/deploy",
      "status": "approved",
      "readiness": "Ready",
      "blockerCount": 0,
      "approvedArtifactCount": 3,
      "expectedArtifactCount": 3,
      "handoffCount": 1,
      "worklogCount": 1,
      "traceabilityCount": 1,
      "owners": [
        "release-readiness-agent",
        "qa-architect",
        "security-agent",
        "risk-compliance-analyst"
      ],
      "nextAction": "Use populated artifacts and handoffs as downstream inputs.",
      "workspaceHref": "./stage-workspace.html?stage=06-deploy"
    },
    {
      "id": "07-operate",
      "number": "07",
      "name": "Operate",
      "directory": "stages/operate",
      "status": "approved",
      "readiness": "Ready",
      "blockerCount": 0,
      "approvedArtifactCount": 3,
      "expectedArtifactCount": 3,
      "handoffCount": 1,
      "worklogCount": 1,
      "traceabilityCount": 1,
      "owners": [
        "operations-support-agent",
        "security-agent",
        "risk-compliance-analyst"
      ],
      "nextAction": "Use populated artifacts and handoffs as downstream inputs.",
      "workspaceHref": "./stage-workspace.html?stage=07-operate"
    },
    {
      "id": "08-monitor",
      "number": "08",
      "name": "Monitor",
      "directory": "stages/monitor",
      "status": "approved",
      "readiness": "Ready",
      "blockerCount": 0,
      "approvedArtifactCount": 3,
      "expectedArtifactCount": 3,
      "handoffCount": 1,
      "worklogCount": 1,
      "traceabilityCount": 1,
      "owners": [
        "monitoring-improvement-agent",
        "qa-architect",
        "security-agent",
        "risk-compliance-analyst",
        "automation-architect"
      ],
      "nextAction": "Use populated artifacts and handoffs as downstream inputs.",
      "workspaceHref": "./stage-workspace.html?stage=08-monitor"
    },
    {
      "id": "09-govern",
      "number": "09",
      "name": "Govern",
      "directory": "stages/govern",
      "status": "approved",
      "readiness": "Ready",
      "blockerCount": 0,
      "approvedArtifactCount": 5,
      "expectedArtifactCount": 5,
      "handoffCount": 2,
      "worklogCount": 2,
      "traceabilityCount": 2,
      "owners": [
        "governance-agent",
        "risk-compliance-analyst",
        "qa-architect",
        "security-agent"
      ],
      "nextAction": "Use populated artifacts and handoffs as downstream inputs.",
      "workspaceHref": "./stage-workspace.html?stage=09-govern"
    }
  ],
  "overlays": [
    {
      "stageId": "00-project-intake",
      "stageName": "Project Intake",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "pass",
          "detail": "Quality has no open blocker for this phase."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "pass",
          "detail": "Security has no open blocker for this phase."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "pass",
          "detail": "Risk has no open blocker for this phase."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "pass",
          "detail": "Compliance has no open blocker for this phase."
        }
      ]
    },
    {
      "stageId": "01-plan",
      "stageName": "Plan",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "pass",
          "detail": "Quality has no open blocker for this phase."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "pass",
          "detail": "Security has no open blocker for this phase."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "pass",
          "detail": "Risk has no open blocker for this phase."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "pass",
          "detail": "Compliance has no open blocker for this phase."
        }
      ]
    },
    {
      "stageId": "02-design",
      "stageName": "Design",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "pass",
          "detail": "Quality has no open blocker for this phase."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pass",
          "detail": "SM-007-automation.ui-contract.md"
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "pass",
          "detail": "security-strategy.md"
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "pass",
          "detail": "Risk has no open blocker for this phase."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "pass",
          "detail": "Compliance has no open blocker for this phase."
        }
      ]
    },
    {
      "stageId": "03-develop",
      "stageName": "Develop",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "pass",
          "detail": "Quality has no open blocker for this phase."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "pass",
          "detail": "Security has no open blocker for this phase."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "pass",
          "detail": "Risk has no open blocker for this phase."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "pass",
          "detail": "Compliance has no open blocker for this phase."
        }
      ]
    },
    {
      "stageId": "04-build",
      "stageName": "Build",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "pass",
          "detail": "build-quality-gate.md"
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "pass",
          "detail": "Security has no open blocker for this phase."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "pass",
          "detail": "Risk has no open blocker for this phase."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "pass",
          "detail": "Compliance has no open blocker for this phase."
        }
      ]
    },
    {
      "stageId": "05-test",
      "stageName": "Test",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "pass",
          "detail": "Quality has no open blocker for this phase."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pass",
          "detail": "qa-automation-engineer-handoff.md, qa-automation-engineer-traceability.md, qa-automation-engineer-worklog.md, latest-run.md, test-automation-record.md, test-automation-record.md, test-automation-record.md, test-automation-record.md, test-automation-record.md, test-automation-record.md, test-automation-record.md, test-automation-record.md"
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "pass",
          "detail": "Security has no open blocker for this phase."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "pass",
          "detail": "Risk has no open blocker for this phase."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "pass",
          "detail": "Compliance has no open blocker for this phase."
        }
      ]
    },
    {
      "stageId": "06-deploy",
      "stageName": "Deploy",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "pass",
          "detail": "Quality has no open blocker for this phase."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "pass",
          "detail": "Security has no open blocker for this phase."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "pass",
          "detail": "Risk has no open blocker for this phase."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "pass",
          "detail": "Compliance has no open blocker for this phase."
        }
      ]
    },
    {
      "stageId": "07-operate",
      "stageName": "Operate",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "pass",
          "detail": "Quality has no open blocker for this phase."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "pass",
          "detail": "Security has no open blocker for this phase."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "pass",
          "detail": "Risk has no open blocker for this phase."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "pass",
          "detail": "Compliance has no open blocker for this phase."
        }
      ]
    },
    {
      "stageId": "08-monitor",
      "stageName": "Monitor",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "pass",
          "detail": "Quality has no open blocker for this phase."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "pass",
          "detail": "Security has no open blocker for this phase."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "pass",
          "detail": "Risk has no open blocker for this phase."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "pass",
          "detail": "Compliance has no open blocker for this phase."
        }
      ]
    },
    {
      "stageId": "09-govern",
      "stageName": "Govern",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "pass",
          "detail": "Quality has no open blocker for this phase."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "pass",
          "detail": "Security has no open blocker for this phase."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "pass",
          "detail": "Risk has no open blocker for this phase."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "pass",
          "detail": "Compliance has no open blocker for this phase."
        }
      ]
    }
  ],
  "nextActions": [
    {
      "priority": "Medium",
      "area": "S00",
      "item": "Use as completed downstream capability.",
      "route": "slices/S00-platform-foundation",
      "status": "Ready"
    },
    {
      "priority": "Medium",
      "area": "S01",
      "item": "Use as completed downstream capability.",
      "route": "slices/S01-auth-role-routing",
      "status": "Ready"
    },
    {
      "priority": "Medium",
      "area": "S02",
      "item": "Use as completed downstream capability.",
      "route": "slices/S02-document-upload-extraction",
      "status": "Ready"
    },
    {
      "priority": "Medium",
      "area": "S03",
      "item": "Use as completed downstream capability.",
      "route": "slices/S03-customer-advance-request",
      "status": "Ready"
    },
    {
      "priority": "Medium",
      "area": "S04",
      "item": "Use as completed downstream capability.",
      "route": "slices/S04-admin-master-invoices",
      "status": "Ready"
    }
  ],
  "slices": [
    {
      "sliceId": "S00",
      "name": "Platform foundation",
      "tranche": "P1 (P1 Foundation)",
      "surface": "full-stack",
      "status": "verified",
      "readiness": "ready",
      "mockIds": "n/a — not-applicable for a single screen mock: shell contract is stages/design/ui-design/global-shell.html + stages/design/ui-design/DESIGN.md (consumed by SM-001..SM-011)",
      "mockPaths": "n/a",
      "mockAuthority": "close reference (global shell)",
      "qaCapabilityStatus": "selection-pending",
      "stackToolFamilyStatus": "mixed (React + Deno TypeScript); React; Node (Deno TypeScript variant, deno test); ...",
      "owner": "full-stack-feature-implementer",
      "nextAction": "Use as completed downstream capability.",
      "path": "slices/S00-platform-foundation"
    },
    {
      "sliceId": "S01",
      "name": "Authentication and role routing",
      "tranche": "P1 (P1 Foundation)",
      "surface": "full-stack",
      "status": "verified",
      "readiness": "ready",
      "mockIds": "SM-001",
      "mockPaths": "stages/design/ui-design/screen-mocks/SM-001-login.html",
      "mockAuthority": "close reference",
      "qaCapabilityStatus": "blocked",
      "stackToolFamilyStatus": "mixed (React + Deno TypeScript); React; Node (Deno TypeScript variant, deno test); ...",
      "owner": "full-stack-feature-implementer",
      "nextAction": "Use as completed downstream capability.",
      "path": "slices/S01-auth-role-routing"
    },
    {
      "sliceId": "S02",
      "name": "Document upload and extraction",
      "tranche": "P2 (P2 Customer intake and advance)",
      "surface": "full-stack",
      "status": "verified",
      "readiness": "ready",
      "mockIds": "SM-011",
      "mockPaths": "stages/design/ui-design/screen-mocks/SM-011-customer-my-uploads.html",
      "mockAuthority": "close reference",
      "qaCapabilityStatus": "blocked",
      "stackToolFamilyStatus": "mixed (React + Deno TypeScript); React; Node (Deno TypeScript variant, deno test); ...",
      "owner": "full-stack-feature-implementer",
      "nextAction": "Use as completed downstream capability.",
      "path": "slices/S02-document-upload-extraction"
    },
    {
      "sliceId": "S03",
      "name": "Customer advance request",
      "tranche": "P2 (P2 Customer intake and advance)",
      "surface": "full-stack",
      "status": "verified",
      "readiness": "ready",
      "mockIds": "SM-009, SM-010",
      "mockPaths": "stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.html, stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.html",
      "mockAuthority": "close reference",
      "qaCapabilityStatus": "blocked",
      "stackToolFamilyStatus": "mixed (React + Deno TypeScript); React; Node (Deno TypeScript variant, deno test); ...",
      "owner": "full-stack-feature-implementer",
      "nextAction": "Use as completed downstream capability.",
      "path": "slices/S03-customer-advance-request"
    },
    {
      "sliceId": "S04",
      "name": "Admin Master invoice management",
      "tranche": "P3 (P3 Admin operations)",
      "surface": "full-stack",
      "status": "verified",
      "readiness": "ready",
      "mockIds": "SM-003, SM-004",
      "mockPaths": "stages/design/ui-design/screen-mocks/SM-003-admin-master.html, stages/design/ui-design/screen-mocks/SM-004-invoice-detail.html",
      "mockAuthority": "close reference",
      "qaCapabilityStatus": "blocked",
      "stackToolFamilyStatus": "mixed (React + Deno TypeScript); React; Node (Deno TypeScript variant, deno test); ...",
      "owner": "full-stack-feature-implementer",
      "nextAction": "Use as completed downstream capability.",
      "path": "slices/S04-admin-master-invoices"
    },
    {
      "sliceId": "S05",
      "name": "Dashboard and audit to-dos",
      "tranche": "P3 (P3 Admin operations)",
      "surface": "full-stack",
      "status": "verified",
      "readiness": "ready",
      "mockIds": "SM-002",
      "mockPaths": "stages/design/ui-design/screen-mocks/SM-002-admin-dashboard.html",
      "mockAuthority": "close reference",
      "qaCapabilityStatus": "blocked",
      "stackToolFamilyStatus": "mixed (React + Deno TypeScript); React; Node (Deno TypeScript variant, deno test); ...",
      "owner": "full-stack-feature-implementer",
      "nextAction": "Use as completed downstream capability.",
      "path": "slices/S05-dashboard-audit-todos"
    },
    {
      "sliceId": "S06",
      "name": "Cheques and payment matching",
      "tranche": "P3 (P3 Admin operations)",
      "surface": "full-stack",
      "status": "verified",
      "readiness": "ready",
      "mockIds": "SM-005",
      "mockPaths": "stages/design/ui-design/screen-mocks/SM-005-cheques.html",
      "mockAuthority": "close reference",
      "qaCapabilityStatus": "blocked",
      "stackToolFamilyStatus": "mixed (React + Deno TypeScript); React; Node (Deno TypeScript variant, deno test); ...",
      "owner": "full-stack-feature-implementer",
      "nextAction": "Use as completed downstream capability.",
      "path": "slices/S06-cheques-payment-matching"
    },
    {
      "sliceId": "S07",
      "name": "Upload Review",
      "tranche": "P3 (Admin operations)",
      "surface": "full-stack",
      "status": "verified",
      "readiness": "ready",
      "mockIds": "SM-006",
      "mockPaths": "stages/design/ui-design/screen-mocks/SM-006-upload-review.html",
      "mockAuthority": "close reference",
      "qaCapabilityStatus": "blocked",
      "stackToolFamilyStatus": "mixed (React + Deno TypeScript); React; Node (Deno TypeScript variant, deno test); ...",
      "owner": "full-stack-feature-implementer",
      "nextAction": "Use as completed downstream capability.",
      "path": "slices/S07-upload-review"
    },
    {
      "sliceId": "S08",
      "name": "Lifecycle automation engine",
      "tranche": "P4 (Automation and monitoring)",
      "surface": "full-stack",
      "status": "verified",
      "readiness": "ready",
      "mockIds": "SM-007",
      "mockPaths": "stages/design/ui-design/screen-mocks/SM-007-automation.html",
      "mockAuthority": "close reference",
      "qaCapabilityStatus": "blocked",
      "stackToolFamilyStatus": "mixed (React + Deno TypeScript); React; Node (Deno TypeScript variant, deno test); ...",
      "owner": "full-stack-feature-implementer",
      "nextAction": "Use as completed downstream capability.",
      "path": "slices/S08-lifecycle-automation"
    },
    {
      "sliceId": "S09",
      "name": "Alerts, connections, notifications",
      "tranche": "P4 (Automation and monitoring)",
      "surface": "full-stack",
      "status": "verified",
      "readiness": "ready",
      "mockIds": "SM-008",
      "mockPaths": "stages/design/ui-design/screen-mocks/SM-008-alerts-connections.html",
      "mockAuthority": "close reference",
      "qaCapabilityStatus": "blocked",
      "stackToolFamilyStatus": "mixed (React + Deno TypeScript); React; Node (Deno TypeScript variant, deno test); ...",
      "owner": "full-stack-feature-implementer",
      "nextAction": "Use as completed downstream capability.",
      "path": "slices/S09-alerts-connections-notifications"
    },
    {
      "sliceId": "S10",
      "name": "Audit logs",
      "tranche": "P4 (Automation and monitoring)",
      "surface": "full-stack",
      "status": "verified",
      "readiness": "ready",
      "mockIds": "n/a — no screen mock generated for Audit Logs (gap recorded; as-built UI is the reference)",
      "mockPaths": "n/a",
      "mockAuthority": "not-applicable",
      "qaCapabilityStatus": "blocked",
      "stackToolFamilyStatus": "mixed (React + Deno TypeScript); React; browser; ...",
      "owner": "full-stack-feature-implementer",
      "nextAction": "Use as completed downstream capability.",
      "path": "slices/S10-audit-logs"
    },
    {
      "sliceId": "S11",
      "name": "Past and deleted invoices",
      "tranche": "P3 (Admin operations)",
      "surface": "full-stack",
      "status": "verified",
      "readiness": "ready",
      "mockIds": "n/a — no screen mock generated for Past / Deleted Invoices (gap recorded; as-built UI is the reference)",
      "mockPaths": "n/a",
      "mockAuthority": "not-applicable",
      "qaCapabilityStatus": "blocked",
      "stackToolFamilyStatus": "mixed (React + Deno TypeScript); React; Node (Deno TypeScript variant, deno test); ...",
      "owner": "full-stack-feature-implementer",
      "nextAction": "Use as completed downstream capability.",
      "path": "slices/S11-past-deleted-invoices"
    },
    {
      "sliceId": "S12",
      "name": "How It Works guide",
      "tranche": "P5 (Guide and legacy)",
      "surface": "frontend",
      "status": "verified",
      "readiness": "ready",
      "mockIds": "n/a — no screen mock generated for How It Works (gap recorded; as-built UI is the reference)",
      "mockPaths": "n/a",
      "mockAuthority": "not-applicable",
      "qaCapabilityStatus": "blocked",
      "stackToolFamilyStatus": "React; browser; selection-pending; ...",
      "owner": "frontend-ui-designer",
      "nextAction": "Use as completed downstream capability.",
      "path": "slices/S12-how-it-works-guide"
    },
    {
      "sliceId": "S13",
      "name": "Legacy ingest API",
      "tranche": "P5 (Guide and legacy)",
      "surface": "backend",
      "status": "verified",
      "readiness": "ready",
      "mockIds": "n/a — not-applicable: machine-to-machine API, no UI",
      "mockPaths": "n/a",
      "mockAuthority": "not-applicable",
      "qaCapabilityStatus": "blocked",
      "stackToolFamilyStatus": "Node (Deno TypeScript variant, deno test); selection-pending; security; ...",
      "owner": "node-feature-implementer",
      "nextAction": "Use as completed downstream capability.",
      "path": "slices/S13-legacy-ingest-api"
    },
    {
      "sliceId": "saa-cs-dashboard",
      "name": "Standalone SAA cs-dashboard",
      "tranche": "T1",
      "surface": "documentation-tooling",
      "status": "implemented",
      "readiness": "ready",
      "owner": "full-stack-feature-implementer",
      "nextAction": "Complete verification and evidence reconciliation.",
      "path": "slices/saa-cs-dashboard"
    }
  ],
  "stackVisibility": {
    "summary": {
      "selectedDecisions": 7,
      "pendingDecisions": 0,
      "blockedDecisions": 0,
      "specialistCoverage": 7,
      "sliceObligations": 308,
      "slicesWithStackSignals": 15
    },
    "stackDecisions": [
      {
        "component": "Frontend / user experience surface",
        "decisionClass": "frontend",
        "recommendedOption": "frontend-react: React SPA, plain JS/JSX, inline styles from src/tokens.js",
        "optionsConsidered": "React SPA (as-built); Angular; server-rendered",
        "toolNames": "React 19.2, Vite 8, react-router-dom 7, lucide-react, recharts 3, vite-plugin-pwa, xlsx 0.20.3 (CDN tarball)",
        "selectionStatus": "selected",
        "downstreamImpact": "02.05 UI architecture, 02.07 mocks, Vitest/RTL in 02.03, all UI slices",
        "specialistContributors": "frontend-ui-designer"
      },
      {
        "component": "Backend / service layer",
        "decisionClass": "backend-runtime",
        "recommendedOption": "backend-node-typescript (Deno TypeScript runtime variant on Supabase Edge Functions) plus PL/pgSQL",
        "optionsConsidered": "backend-node-typescript; backend-python; backend-dotnet; backend-java; backend-selection-pending",
        "toolNames": "Supabase Edge Functions (Deno), @supabase/supabase-js 2 via npm specifier, PL/pgSQL, pg_cron",
        "selectionStatus": "selected",
        "downstreamImpact": "deno test in adlc/qa-harness/tests/deno/ importing _shared/ read-only; 03.01 slice mapping",
        "specialistContributors": "node-solution-architect (Deno variant), integration-architect"
      },
      {
        "component": "Datastore / persistence",
        "decisionClass": "datastore",
        "recommendedOption": "datastore-postgres (Supabase Postgres 15) with Storage and Vault",
        "optionsConsidered": "datastore-mongodb; datastore-postgres; datastore-mssql; datastore-selection-pending",
        "toolNames": "Supabase Postgres 15, RLS, triggers, views, pg_cron, pg_net, Supabase Storage, Supabase Vault",
        "selectionStatus": "selected",
        "downstreamImpact": "Migrations hand-applied DEV then PROD; data-quality tests on validators; DEV clone for test data",
        "specialistContributors": "postgres-data-architect"
      },
      {
        "component": "Identity and access management",
        "decisionClass": "identity-access",
        "recommendedOption": "Supabase Auth email+password; role from profiles.role; RLS; service-role in functions; internal secret for cron",
        "optionsConsidered": "Supabase Auth (as-built); external IdP; custom auth",
        "toolNames": "Supabase Auth (GoTrue), on_auth_user_created, current_user_role(), _shared/auth.ts",
        "selectionStatus": "selected",
        "downstreamImpact": "security-strategy.md policies; RLS and guard tests",
        "specialistContributors": "security-agent"
      },
      {
        "component": "Hosting / runtime deployment",
        "decisionClass": "hosting-deployment",
        "recommendedOption": "Vercel for the SPA; Supabase Cloud DEV and PROD projects",
        "optionsConsidered": "Vercel plus Supabase Cloud (as-built); self-hosted",
        "toolNames": "Vercel (Production, Preview), Supabase Cloud zwvjkhtehkpdjjrfyhhv (DEV), fhmdtbvpjqftwsbdihcu (PROD)",
        "selectionStatus": "selected",
        "downstreamImpact": "06 Deploy release readiness, GO_LIVE runbook",
        "specialistContributors": "release-readiness-agent"
      },
      {
        "component": "Integration / interoperability",
        "decisionClass": "integration",
        "recommendedOption": "Shared adapter modules; outbox for email; polling for inbound mail; legacy n8n until cutover",
        "optionsConsidered": "n8n-centred (legacy); portal-centred (as-built)",
        "toolNames": "SMTP Gmail 465, Composio v3 API, Gemini API, Docufree downloader, converter service, n8n",
        "selectionStatus": "selected",
        "downstreamImpact": "integration-architecture.md contracts; mocked adapter tests",
        "specialistContributors": "integration-architect"
      },
      {
        "component": "Testing and quality architecture posture",
        "decisionClass": "qa-testability",
        "recommendedOption": "Isolated quality harness adlc/qa-harness/ (CR-001, portal read-only) plus manual UAT on DEV",
        "optionsConsidered": "none; local gate; hosted CI",
        "toolNames": "Detailed in 02.03 qa-strategy.md (Vitest, Testing Library, deno test, playwright-core, axe-core)",
        "selectionStatus": "selected",
        "downstreamImpact": "03.01 test obligations, 05 Test slices TS-01 to TS-08",
        "specialistContributors": "qa-architect"
      }
    ],
    "qaTooling": [
      {
        "selectedStackOrSurface": "Frontend: React 19 + Vite 8 SPA (frontend-react)",
        "sourceDecision": "HLD ARCH-DEC-001",
        "capabilities": "unit-validation; component-validation; browser-e2e-validation; accessibility-validation; visual-parity-validation",
        "recommendedToolFamily": "Vitest 3 + jsdom; @testing-library/react; playwright-core + local Chromium; axe-core; screenshots + review",
        "selectionStatus": "selected",
        "downstreamImpact": "TS-01, TS-02, TS-05, TS-06, TS-07"
      },
      {
        "selectedStackOrSurface": "Backend: Supabase Edge Functions on Deno TypeScript (backend-node-typescript, Deno variant)",
        "sourceDecision": "HLD ARCH-DEC-002",
        "capabilities": "unit-validation; api-contract-validation; security-validation; data-quality-validation",
        "recommendedToolFamily": "deno test (harness tests/deno/, imports _shared/ read-only)",
        "selectionStatus": "selected",
        "downstreamImpact": "TS-03, TS-04"
      },
      {
        "selectedStackOrSurface": "Backend runtime alternatives backend-python, backend-dotnet, backend-java",
        "sourceDecision": "HLD ARCH-DEC-016",
        "capabilities": "none",
        "recommendedToolFamily": "none",
        "selectionStatus": "not-applicable",
        "downstreamImpact": "none"
      },
      {
        "selectedStackOrSurface": "Datastore: Supabase Postgres 15 (datastore-postgres)",
        "sourceDecision": "HLD ARCH-DEC-003",
        "capabilities": "security-validation (RLS); test-data-management; data-quality-validation",
        "recommendedToolFamily": "Manual RLS probes on DEV; DEV clone; validator unit tests",
        "selectionStatus": "selected-(pgtap-selection-pending,-owner-qa-architect,-resolution-trigger:-hosted-ci)",
        "downstreamImpact": "Security rollup, 09 Govern"
      },
      {
        "selectedStackOrSurface": "Datastore alternatives datastore-mongodb, datastore-mssql",
        "sourceDecision": "HLD ARCH-DEC-016",
        "capabilities": "none",
        "recommendedToolFamily": "none",
        "selectionStatus": "not-applicable",
        "downstreamImpact": "none"
      },
      {
        "selectedStackOrSurface": "Integrations (SMTP, Composio, Gemini, Docufree, converter)",
        "sourceDecision": "integration-architecture.md",
        "capabilities": "api-contract-validation; unit-validation",
        "recommendedToolFamily": "deno test with mocked fetch where module is pure; Connections \"Check now\" on DEV for live",
        "selectionStatus": "selected-(mocked);-live-manual",
        "downstreamImpact": "TS-03, TS-04"
      },
      {
        "selectedStackOrSurface": "Security / dependency surface",
        "sourceDecision": "security-strategy.md",
        "capabilities": "security-validation",
        "recommendedToolFamily": "npm audit review; guard tests",
        "selectionStatus": "selected-(sast,-secrets-scanning-selection-pending-until-hosted-ci)",
        "downstreamImpact": "09 Govern"
      },
      {
        "selectedStackOrSurface": "Build / static surface",
        "sourceDecision": "Backbone section 8",
        "capabilities": "build/static gate",
        "recommendedToolFamily": "npm run build, npm run lint on portal (read-only run), deno check",
        "selectionStatus": "selected",
        "downstreamImpact": "TS-08"
      }
    ],
    "capabilityObligations": [
      {
        "sliceId": "S00",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S00",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S00",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S00",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S00",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S00",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S00",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S01",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S01",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S01",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S01",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S01",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S01",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S01",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S02",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S02",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "data-quality-validation",
        "selectedTool": "deno test on validators",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S02",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S02",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "data-quality-validation",
        "selectedTool": "deno test on validators",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S02",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S03",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S03",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S03",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S03",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S03",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S03",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S03",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S04",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S04",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S04",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S04",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S04",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S04",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S04",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S05",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S05",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S05",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S05",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S05",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S05",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S05",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S05",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "recommended"
      },
      {
        "sliceId": "S05",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S05",
        "capability": "data-quality-validation",
        "selectedTool": "pgTAP (selection-pending) or DEV SQL check",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "blocked",
        "applicability": "recommended"
      },
      {
        "sliceId": "S05",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S05",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S05",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S05",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S05",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S05",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S05",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S05",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S05",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "recommended"
      },
      {
        "sliceId": "S05",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S05",
        "capability": "data-quality-validation",
        "selectedTool": "pgTAP (selection-pending) or DEV SQL check",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "blocked",
        "applicability": "recommended"
      },
      {
        "sliceId": "S05",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S06",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S06",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "data-quality-validation",
        "selectedTool": "deno test on validators",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S06",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S06",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "data-quality-validation",
        "selectedTool": "deno test on validators",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S06",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S07",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S07",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S07",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S07",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S07",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S07",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S07",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S07",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "recommended"
      },
      {
        "sliceId": "S07",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S07",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S07",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S07",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S07",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S07",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S07",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S07",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S07",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S07",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S07",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "recommended"
      },
      {
        "sliceId": "S07",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S07",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S07",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S08",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S08",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "recommended"
      },
      {
        "sliceId": "S08",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "data-quality-validation",
        "selectedTool": "deno test on validators",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S08",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S08",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "recommended"
      },
      {
        "sliceId": "S08",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "data-quality-validation",
        "selectedTool": "deno test on validators",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S08",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S09",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S09",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S09",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S09",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S09",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S09",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S09",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S09",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "recommended"
      },
      {
        "sliceId": "S09",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S09",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S09",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S09",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S09",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S09",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S09",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S09",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S09",
        "capability": "visual-parity-validation",
        "selectedTool": "playwright-core screenshots + human review",
        "selectedStackOrToolFamily": "browser",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S09",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S09",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "recommended"
      },
      {
        "sliceId": "S09",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S09",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S09",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S10",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S10",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S10",
        "capability": "api-contract-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S10",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S10",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S10",
        "capability": "visual-parity-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S10",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S10",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S10",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S10",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S10",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S10",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S10",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S10",
        "capability": "api-contract-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S10",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S10",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S10",
        "capability": "visual-parity-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S10",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S10",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S10",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S10",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S10",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S11",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S11",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S11",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S11",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S11",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S11",
        "capability": "visual-parity-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S11",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S11",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "recommended"
      },
      {
        "sliceId": "S11",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S11",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S11",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S11",
        "capability": "unit-validation",
        "selectedTool": "Vitest 3 + jsdom (frontend); deno test (backend)",
        "selectedStackOrToolFamily": "mixed (React + Deno TypeScript)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S11",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S11",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S11",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S11",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S11",
        "capability": "visual-parity-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S11",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S11",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "recommended"
      },
      {
        "sliceId": "S11",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S11",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S11",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S12",
        "capability": "unit-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S12",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S12",
        "capability": "api-contract-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S12",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S12",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S12",
        "capability": "visual-parity-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S12",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S12",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "recommended"
      },
      {
        "sliceId": "S12",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S12",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S12",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S12",
        "capability": "unit-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S12",
        "capability": "component-validation",
        "selectedTool": "Vitest + @testing-library/react",
        "selectedStackOrToolFamily": "React",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S12",
        "capability": "api-contract-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S12",
        "capability": "browser-e2e-validation",
        "selectedTool": "playwright-core + local Chromium",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S12",
        "capability": "accessibility-validation",
        "selectedTool": "axe-core via playwright-core",
        "selectedStackOrToolFamily": "browser",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S12",
        "capability": "visual-parity-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S12",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S12",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "recommended"
      },
      {
        "sliceId": "S12",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S12",
        "capability": "data-quality-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S12",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S13",
        "capability": "unit-validation",
        "selectedTool": "deno test",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S13",
        "capability": "component-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S13",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S13",
        "capability": "browser-e2e-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S13",
        "capability": "accessibility-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S13",
        "capability": "visual-parity-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S13",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S13",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S13",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S13",
        "capability": "data-quality-validation",
        "selectedTool": "pgTAP (selection-pending) or DEV SQL check",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "blocked",
        "applicability": "recommended"
      },
      {
        "sliceId": "S13",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S13",
        "capability": "unit-validation",
        "selectedTool": "deno test",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S13",
        "capability": "component-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S13",
        "capability": "api-contract-validation",
        "selectedTool": "deno test (guard level)",
        "selectedStackOrToolFamily": "Node (Deno TypeScript variant, deno test)",
        "status": "blocked",
        "applicability": "required"
      },
      {
        "sliceId": "S13",
        "capability": "browser-e2e-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S13",
        "capability": "accessibility-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S13",
        "capability": "visual-parity-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "not-applicable",
        "status": "not-applicable",
        "applicability": "not-applicable"
      },
      {
        "sliceId": "S13",
        "capability": "security-static-analysis",
        "selectedTool": "TBD (selection-pending)",
        "selectedStackOrToolFamily": "selection-pending",
        "status": "selection-pending",
        "applicability": "recommended"
      },
      {
        "sliceId": "S13",
        "capability": "security-validation",
        "selectedTool": "deno guard tests + npm audit + manual DEV RLS probes",
        "selectedStackOrToolFamily": "security",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S13",
        "capability": "test-data-management",
        "selectedTool": "harness fixtures + scripts/clone-prod-to-dev.ps1",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "ready",
        "applicability": "required"
      },
      {
        "sliceId": "S13",
        "capability": "data-quality-validation",
        "selectedTool": "pgTAP (selection-pending) or DEV SQL check",
        "selectedStackOrToolFamily": "PostgreSQL",
        "status": "blocked",
        "applicability": "recommended"
      },
      {
        "sliceId": "S13",
        "capability": "performance-validation",
        "selectedTool": "not-applicable",
        "selectedStackOrToolFamily": "performance",
        "status": "waived",
        "applicability": "not-applicable"
      }
    ]
  },
  "coverage": [
    {
      "name": "Required artifacts",
      "status": "pass",
      "value": "34/34",
      "detail": "All required SAA stage artifacts detected."
    },
    {
      "name": "Artifact population",
      "status": "pass",
      "value": "117/117",
      "detail": "Counts populated stage artifacts from local SAA folders."
    },
    {
      "name": "Handoffs",
      "status": "pass",
      "value": "62",
      "detail": "Counts populated handoff files under stage and slice run records."
    },
    {
      "name": "Worklogs",
      "status": "pass",
      "value": "62",
      "detail": "Counts populated worklogs and run metrics."
    },
    {
      "name": "Traceability records",
      "status": "pass",
      "value": "62",
      "detail": "Counts populated run traceability files under stage and slice run records."
    },
    {
      "name": "Slice registry",
      "status": "pass",
      "value": "15",
      "detail": "Counts slices registered under codestudioSAA/slices."
    },
    {
      "name": "Phase backbone",
      "status": "pass",
      "value": "10",
      "detail": "Derived from codestudioSAA/shared/adlc-backbone.js."
    }
  ],
  "risks": [],
  "workspaces": {
    "00-project-intake": {
      "id": "00-project-intake",
      "name": "Project Intake",
      "displayId": "00",
      "purpose": "Initiate the Code Studio project, register intake sources, classify downstream relevance, bind the methodology version, and make the project ready for SDLC execution.",
      "status": "approved",
      "artifacts": [
        {
          "stageId": "00-project-intake",
          "artifactKey": "README",
          "fileName": "README.md",
          "path": "stages/00-project-intake/README.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "README",
          "fileName": "README.md",
          "path": "stages/00-project-intake/codebase/README.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "initial-requirements",
          "fileName": "initial-requirements.txt",
          "path": "stages/00-project-intake/documents/initial-requirements.txt",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "intake-analysis",
          "fileName": "intake-analysis.md",
          "path": "stages/00-project-intake/intake-analysis/intake-analysis.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/00-project-intake/intake-analysis/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "levisa-CLAUDE-project-charter-2026-12-14",
          "fileName": "levisa-CLAUDE-project-charter-2026-12-14.md",
          "path": "stages/00-project-intake/sources/uploads/documents/levisa-CLAUDE-project-charter-2026-12-14.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "levisa-GO_LIVE-2026-12-14",
          "fileName": "levisa-GO_LIVE-2026-12-14.md",
          "path": "stages/00-project-intake/sources/uploads/documents/levisa-GO_LIVE-2026-12-14.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "levisa-README-2026-12-14",
          "fileName": "levisa-README-2026-12-14.md",
          "path": "stages/00-project-intake/sources/uploads/documents/levisa-README-2026-12-14.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "levisa-SUPABASE_SETUP-2026-12-14",
          "fileName": "levisa-SUPABASE_SETUP-2026-12-14.md",
          "path": "stages/00-project-intake/sources/uploads/documents/levisa-SUPABASE_SETUP-2026-12-14.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "change-register",
          "fileName": "change-register.md",
          "path": "stages/change-control/change-register.md",
          "required": true,
          "status": "present"
        }
      ],
      "handoffs": [
        {
          "stageId": "00-project-intake",
          "fileName": "business-analyst-handoff.md",
          "path": "stages/00-project-intake/intake-analysis/agent-run-record/2026-12-14T14-40-00+05-30/business-analyst-handoff.md",
          "status": "present"
        }
      ],
      "worklogs": [
        {
          "stageId": "00-project-intake",
          "fileName": "business-analyst-worklog.md",
          "path": "stages/00-project-intake/intake-analysis/agent-run-record/2026-12-14T14-40-00+05-30/business-analyst-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:38:00+05:30",
            "endTime": "2026-12-14T14:52:00+05:30",
            "elapsed": "about 14 minutes",
            "totalTokens": "not exposed by runtime"
          }
        }
      ],
      "traceabilities": [
        {
          "stageId": "00-project-intake",
          "fileName": "business-analyst-traceability.md",
          "path": "stages/00-project-intake/intake-analysis/agent-run-record/2026-12-14T14-40-00+05-30/business-analyst-traceability.md",
          "status": "present"
        }
      ],
      "gates": [
        {
          "key": "00-project-intake-draft-ready",
          "label": "Intake source exists",
          "required": true,
          "status": "pass",
          "evidence": "initial-requirements"
        },
        {
          "key": "00-01-intake-classification-draft-ready",
          "label": "Intake classification baseline approved",
          "required": true,
          "status": "pass",
          "evidence": "intake-analysis"
        }
      ],
      "activities": [
        {
          "id": "01-intake-analysis",
          "displayId": "00.01",
          "name": "Intake Classification",
          "purpose": "Classify raw Project Intake sources by downstream relevance for Requirements Definition, Process And Experience Flow Design, Architecture Decisioning/HLD, and Experience Design System without replacing raw sources with a summarized interpretation.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "intake-analysis",
              "fileName": "intake-analysis.md",
              "path": "stages/00-project-intake/intake-analysis/intake-analysis.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "00-project-intake",
              "fileName": "business-analyst-handoff.md",
              "path": "stages/00-project-intake/intake-analysis/agent-run-record/2026-12-14T14-40-00+05-30/business-analyst-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "00-project-intake",
              "fileName": "business-analyst-worklog.md",
              "path": "stages/00-project-intake/intake-analysis/agent-run-record/2026-12-14T14-40-00+05-30/business-analyst-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T14:38:00+05:30",
                "endTime": "2026-12-14T14:52:00+05:30",
                "elapsed": "about 14 minutes",
                "totalTokens": "not exposed by runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "00-project-intake",
              "fileName": "business-analyst-traceability.md",
              "path": "stages/00-project-intake/intake-analysis/agent-run-record/2026-12-14T14-40-00+05-30/business-analyst-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/00-project-intake/intake-analysis/agent-run-record/2026-12-14T14-40-00+05-30/business-analyst-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/00-project-intake/intake-analysis/agent-run-record/2026-12-14T14-40-00+05-30/business-analyst-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "00-01-intake-classification-draft-ready",
              "label": "Intake classification baseline exists",
              "required": true,
              "status": "pass",
              "evidence": "intake-analysis"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "change-intake",
          "displayId": "00.02",
          "name": "Change Intake",
          "purpose": "Capture post-baseline enhancements and CRs in the Change Request Register.",
          "status": "pending",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "change-register",
              "fileName": "change-register.md",
              "path": "stages/change-control/change-register.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.02-ready",
              "label": "Change Intake output exists",
              "required": true,
              "status": "pass",
              "evidence": "change-register"
            }
          ],
          "nextAction": "Complete the activity run and publish latest-run plus worklog, traceability, and handoff records."
        }
      ],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "2"
        },
        {
          "label": "ready activities",
          "value": "1"
        },
        {
          "label": "artifacts present",
          "value": "10/10"
        },
        {
          "label": "handoffs",
          "value": "1"
        },
        {
          "label": "worklogs",
          "value": "1"
        },
        {
          "label": "traceability records",
          "value": "1"
        },
        {
          "label": "complete triplets",
          "value": "1"
        }
      ]
    },
    "01-plan": {
      "id": "01-plan",
      "name": "Plan",
      "displayId": "01",
      "purpose": "Define the approved requirements baseline inside the ADLC Plan phase.",
      "status": "approved",
      "artifacts": [
        {
          "stageId": "01-plan",
          "artifactKey": "decision-checkpoint",
          "fileName": "decision-checkpoint.md",
          "path": "stages/change-control/decisions/decision-checkpoint.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "01-plan",
          "artifactKey": "change-impact-analysis",
          "fileName": "change-impact-analysis.md",
          "path": "stages/change-control/impact-analysis/change-impact-analysis.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "01-plan",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/plan/requirements/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "01-plan",
          "artifactKey": "requirements",
          "fileName": "requirements.md",
          "path": "stages/plan/requirements/requirements.md",
          "required": true,
          "status": "present"
        }
      ],
      "handoffs": [
        {
          "stageId": "01-plan",
          "fileName": "business-analyst-handoff.md",
          "path": "stages/plan/requirements/agent-run-record/2026-12-14T14-55-00+05-30/business-analyst-handoff.md",
          "status": "present"
        }
      ],
      "worklogs": [
        {
          "stageId": "01-plan",
          "fileName": "business-analyst-worklog.md",
          "path": "stages/plan/requirements/agent-run-record/2026-12-14T14-55-00+05-30/business-analyst-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:55:00+05:30",
            "endTime": "2026-12-14T15:20:00+05:30",
            "elapsed": "about 25 minutes",
            "totalTokens": "not exposed by runtime"
          }
        }
      ],
      "traceabilities": [
        {
          "stageId": "01-plan",
          "fileName": "business-analyst-traceability.md",
          "path": "stages/plan/requirements/agent-run-record/2026-12-14T14-55-00+05-30/business-analyst-traceability.md",
          "status": "present"
        }
      ],
      "gates": [
        {
          "key": "01-plan-activity-baselines-approved",
          "label": "Plan activity baselines approved",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [
        {
          "id": "01-requirements",
          "displayId": "01.01",
          "name": "Requirements Definition",
          "purpose": "Define and govern the approved requirements baseline using intake classification, source traceability, acceptance criteria, constraints, and open questions.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "01-plan",
              "artifactKey": "requirements",
              "fileName": "requirements.md",
              "path": "stages/plan/requirements/requirements.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "01-plan",
              "fileName": "business-analyst-handoff.md",
              "path": "stages/plan/requirements/agent-run-record/2026-12-14T14-55-00+05-30/business-analyst-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "01-plan",
              "fileName": "business-analyst-worklog.md",
              "path": "stages/plan/requirements/agent-run-record/2026-12-14T14-55-00+05-30/business-analyst-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T14:55:00+05:30",
                "endTime": "2026-12-14T15:20:00+05:30",
                "elapsed": "about 25 minutes",
                "totalTokens": "not exposed by runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "01-plan",
              "fileName": "business-analyst-traceability.md",
              "path": "stages/plan/requirements/agent-run-record/2026-12-14T14-55-00+05-30/business-analyst-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/plan/requirements/agent-run-record/2026-12-14T14-55-00+05-30/business-analyst-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/plan/requirements/agent-run-record/2026-12-14T14-55-00+05-30/business-analyst-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "01-requirements-draft-ready",
              "label": "Requirements baseline approved",
              "required": true,
              "status": "pass",
              "evidence": "requirements"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "change-impact-analysis",
          "displayId": "01.02",
          "name": "Change Impact Analysis",
          "purpose": "Map a CR to impacted lifecycle surfaces and recommended replay depth.",
          "status": "pending",
          "artifacts": [
            {
              "stageId": "01-plan",
              "artifactKey": "change-impact-analysis",
              "fileName": "change-impact-analysis.md",
              "path": "stages/change-control/impact-analysis/change-impact-analysis.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "01.02-ready",
              "label": "Change Impact Analysis output exists",
              "required": true,
              "status": "pass",
              "evidence": "change-impact-analysis"
            }
          ],
          "nextAction": "Complete the activity run and publish latest-run plus worklog, traceability, and handoff records."
        },
        {
          "id": "change-decision-checkpoint",
          "displayId": "01.03",
          "name": "Change Decision Checkpoint",
          "purpose": "Record material CR disposition, replay-depth, waiver, and accepted-risk decisions.",
          "status": "pending",
          "artifacts": [
            {
              "stageId": "01-plan",
              "artifactKey": "decision-checkpoint",
              "fileName": "decision-checkpoint.md",
              "path": "stages/change-control/decisions/decision-checkpoint.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "01.03-ready",
              "label": "Change Decision Checkpoint output exists",
              "required": true,
              "status": "pass",
              "evidence": "decision-checkpoint"
            }
          ],
          "nextAction": "Complete the activity run and publish latest-run plus worklog, traceability, and handoff records."
        }
      ],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "3"
        },
        {
          "label": "ready activities",
          "value": "1"
        },
        {
          "label": "artifacts present",
          "value": "4/4"
        },
        {
          "label": "handoffs",
          "value": "1"
        },
        {
          "label": "worklogs",
          "value": "1"
        },
        {
          "label": "traceability records",
          "value": "1"
        },
        {
          "label": "complete triplets",
          "value": "1"
        }
      ]
    },
    "02-design": {
      "id": "02-design",
      "name": "Design",
      "displayId": "02",
      "purpose": "Execute flow design, architecture decisioning, experience design, solution design, feature end-to-end, screen mocks, and data scripts activities inside the ADLC Design phase.",
      "status": "approved",
      "artifacts": [
        {
          "stageId": "02-design",
          "artifactKey": "high-level-design",
          "fileName": "high-level-design.md",
          "path": "stages/design/architecture-hld/high-level-design.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "integration-architecture",
          "fileName": "integration-architecture.md",
          "path": "stages/design/architecture-hld/integration-architecture.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/design/architecture-hld/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "mongodb-data-architecture",
          "fileName": "mongodb-data-architecture.md",
          "path": "stages/design/architecture-hld/mongodb-data-architecture.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "qa-strategy",
          "fileName": "qa-strategy.md",
          "path": "stages/design/architecture-hld/qa-strategy.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/design/architecture-hld/qa-strategy/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "security-strategy",
          "fileName": "security-strategy.md",
          "path": "stages/design/architecture-hld/security-strategy.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "flow",
          "fileName": "flow.md",
          "path": "stages/design/flow/flow.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/design/flow/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "data-scripts",
          "fileName": "data-scripts",
          "path": "stages/design/solution/data-scripts/",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "data-script-manifest",
          "fileName": "data-script-manifest.md",
          "path": "stages/design/solution/data-scripts/data-script-manifest.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/design/solution/data-scripts/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "feature-end-to-end-architecture",
          "fileName": "feature-end-to-end-architecture.md",
          "path": "stages/design/solution/feature-end-to-end-architecture.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/design/solution/feature-end-to-end/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/design/solution/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "solution",
          "fileName": "solution.md",
          "path": "stages/design/solution/solution.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "target-state-delta",
          "fileName": "target-state-delta.md",
          "path": "stages/design/solution/target-state-delta.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "design-system",
          "fileName": "DESIGN.md",
          "path": "stages/design/ui-design/DESIGN.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "global-shell",
          "fileName": "global-shell.html",
          "path": "stages/design/ui-design/global-shell.html",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/design/ui-design/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "screen-mocks",
          "fileName": "screen-mocks",
          "path": "stages/design/ui-design/screen-mocks/",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "SM-001-login.ui-contract",
          "fileName": "SM-001-login.ui-contract.md",
          "path": "stages/design/ui-design/screen-mocks/SM-001-login.ui-contract.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "SM-002-admin-dashboard.ui-contract",
          "fileName": "SM-002-admin-dashboard.ui-contract.md",
          "path": "stages/design/ui-design/screen-mocks/SM-002-admin-dashboard.ui-contract.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "SM-003-admin-master.ui-contract",
          "fileName": "SM-003-admin-master.ui-contract.md",
          "path": "stages/design/ui-design/screen-mocks/SM-003-admin-master.ui-contract.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "SM-004-invoice-detail.ui-contract",
          "fileName": "SM-004-invoice-detail.ui-contract.md",
          "path": "stages/design/ui-design/screen-mocks/SM-004-invoice-detail.ui-contract.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "SM-005-cheques.ui-contract",
          "fileName": "SM-005-cheques.ui-contract.md",
          "path": "stages/design/ui-design/screen-mocks/SM-005-cheques.ui-contract.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "SM-006-upload-review.ui-contract",
          "fileName": "SM-006-upload-review.ui-contract.md",
          "path": "stages/design/ui-design/screen-mocks/SM-006-upload-review.ui-contract.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "SM-007-automation.ui-contract",
          "fileName": "SM-007-automation.ui-contract.md",
          "path": "stages/design/ui-design/screen-mocks/SM-007-automation.ui-contract.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "SM-008-alerts-connections.ui-contract",
          "fileName": "SM-008-alerts-connections.ui-contract.md",
          "path": "stages/design/ui-design/screen-mocks/SM-008-alerts-connections.ui-contract.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "SM-009-customer-invoices-to-advance.ui-contract",
          "fileName": "SM-009-customer-invoices-to-advance.ui-contract.md",
          "path": "stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.ui-contract.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "SM-010-customer-advanced-invoices.ui-contract",
          "fileName": "SM-010-customer-advanced-invoices.ui-contract.md",
          "path": "stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.ui-contract.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "SM-011-customer-my-uploads.ui-contract",
          "fileName": "SM-011-customer-my-uploads.ui-contract.md",
          "path": "stages/design/ui-design/screen-mocks/SM-011-customer-my-uploads.ui-contract.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/design/ui-design/screen-mocks/generate-screen-mock/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/design/ui-design/screen-mocks/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "screen-mock-inventory",
          "fileName": "screen-mock-inventory.md",
          "path": "stages/design/ui-design/screen-mocks/screen-mock-inventory.md",
          "required": true,
          "status": "present"
        }
      ],
      "handoffs": [
        {
          "stageId": "02-design",
          "fileName": "solution-architect-handoff.md",
          "path": "stages/design/architecture-hld/agent-run-record/2026-12-14T14-39-46+05-30/solution-architect-handoff.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "qa-architect-handoff.md",
          "path": "stages/design/architecture-hld/qa-strategy/agent-run-record/2026-12-14T14-46-44+05-30/qa-architect-handoff.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "business-analyst-handoff.md",
          "path": "stages/design/flow/agent-run-record/2026-12-14T14-40-26+05-30/business-analyst-handoff.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "solution-architect-handoff.md",
          "path": "stages/design/solution/agent-run-record/2026-12-14T14-42-52+05-30/solution-architect-handoff.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "data-architect-handoff.md",
          "path": "stages/design/solution/data-scripts/agent-run-record/2026-12-14T14-48-48+05-30/data-architect-handoff.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "solution-architect-handoff.md",
          "path": "stages/design/solution/feature-end-to-end/agent-run-record/2026-12-14T14-46-10+05-30/solution-architect-handoff.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "frontend-ui-designer-handoff.md",
          "path": "stages/design/ui-design/agent-run-record/2026-12-14T14-40-00+05-30/frontend-ui-designer-handoff.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "frontend-ui-designer-handoff.md",
          "path": "stages/design/ui-design/screen-mocks/agent-run-record/2026-12-14T14-58-00+05-30/frontend-ui-designer-handoff.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "frontend-ui-designer-handoff.md",
          "path": "stages/design/ui-design/screen-mocks/generate-screen-mock/agent-run-record/2026-12-14T15-08-00+05-30/frontend-ui-designer-handoff.md",
          "status": "present"
        }
      ],
      "worklogs": [
        {
          "stageId": "02-design",
          "fileName": "solution-architect-worklog.md",
          "path": "stages/design/architecture-hld/agent-run-record/2026-12-14T14-39-46+05-30/solution-architect-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:39:46+05:30",
            "endTime": "2026-12-14T14:45:30+05:30",
            "elapsed": "about 6 minutes of artifact writing after source review",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "02-design",
          "fileName": "qa-architect-worklog.md",
          "path": "stages/design/architecture-hld/qa-strategy/agent-run-record/2026-12-14T14-46-44+05-30/qa-architect-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:46:44+05:30",
            "endTime": "2026-12-14T14:49:32+05:30",
            "elapsed": "about 3 minutes of writing after source review",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "02-design",
          "fileName": "business-analyst-worklog.md",
          "path": "stages/design/flow/agent-run-record/2026-12-14T14-40-26+05-30/business-analyst-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:40:26+05:30",
            "endTime": "2026-12-14T14:50:32+05:30",
            "elapsed": "measured from run folder timestamp to end time (minutes, shared session with the other three design activities)",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "02-design",
          "fileName": "solution-architect-worklog.md",
          "path": "stages/design/solution/agent-run-record/2026-12-14T14-42-52+05-30/solution-architect-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:42:52+05:30",
            "endTime": "2026-12-14T14:50:32+05:30",
            "elapsed": "measured from run folder timestamp to end time (minutes, shared session with the other three design activities)",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "02-design",
          "fileName": "data-architect-worklog.md",
          "path": "stages/design/solution/data-scripts/agent-run-record/2026-12-14T14-48-48+05-30/data-architect-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:48:48+05:30",
            "endTime": "2026-12-14T14:50:32+05:30",
            "elapsed": "measured from run folder timestamp to end time (minutes, shared session with the other three design activities)",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "02-design",
          "fileName": "solution-architect-worklog.md",
          "path": "stages/design/solution/feature-end-to-end/agent-run-record/2026-12-14T14-46-10+05-30/solution-architect-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:46:10+05:30",
            "endTime": "2026-12-14T14:50:32+05:30",
            "elapsed": "measured from run folder timestamp to end time (minutes, shared session with the other three design activities)",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "02-design",
          "fileName": "frontend-ui-designer-worklog.md",
          "path": "stages/design/ui-design/agent-run-record/2026-12-14T14-40-00+05-30/frontend-ui-designer-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:40:00+05:30",
            "endTime": "2026-12-14T14:58:00+05:30",
            "elapsed": "measured from start to end time above (shared session with the other UI design activities)",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "02-design",
          "fileName": "frontend-ui-designer-worklog.md",
          "path": "stages/design/ui-design/screen-mocks/agent-run-record/2026-12-14T14-58-00+05-30/frontend-ui-designer-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:58:00+05:30",
            "endTime": "2026-12-14T15:08:00+05:30",
            "elapsed": "measured from start to end time above (shared session with the other UI design activities)",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "02-design",
          "fileName": "frontend-ui-designer-worklog.md",
          "path": "stages/design/ui-design/screen-mocks/generate-screen-mock/agent-run-record/2026-12-14T15-08-00+05-30/frontend-ui-designer-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T15:08:00+05:30",
            "endTime": "2026-12-14T15:25:00+05:30",
            "elapsed": "measured from start to end time above (shared session with the other UI design activities)",
            "totalTokens": "not exposed by the runtime"
          }
        }
      ],
      "traceabilities": [
        {
          "stageId": "02-design",
          "fileName": "solution-architect-traceability.md",
          "path": "stages/design/architecture-hld/agent-run-record/2026-12-14T14-39-46+05-30/solution-architect-traceability.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "qa-architect-traceability.md",
          "path": "stages/design/architecture-hld/qa-strategy/agent-run-record/2026-12-14T14-46-44+05-30/qa-architect-traceability.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "business-analyst-traceability.md",
          "path": "stages/design/flow/agent-run-record/2026-12-14T14-40-26+05-30/business-analyst-traceability.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "solution-architect-traceability.md",
          "path": "stages/design/solution/agent-run-record/2026-12-14T14-42-52+05-30/solution-architect-traceability.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "data-architect-traceability.md",
          "path": "stages/design/solution/data-scripts/agent-run-record/2026-12-14T14-48-48+05-30/data-architect-traceability.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "solution-architect-traceability.md",
          "path": "stages/design/solution/feature-end-to-end/agent-run-record/2026-12-14T14-46-10+05-30/solution-architect-traceability.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "frontend-ui-designer-traceability.md",
          "path": "stages/design/ui-design/agent-run-record/2026-12-14T14-40-00+05-30/frontend-ui-designer-traceability.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "frontend-ui-designer-traceability.md",
          "path": "stages/design/ui-design/screen-mocks/agent-run-record/2026-12-14T14-58-00+05-30/frontend-ui-designer-traceability.md",
          "status": "present"
        },
        {
          "stageId": "02-design",
          "fileName": "frontend-ui-designer-traceability.md",
          "path": "stages/design/ui-design/screen-mocks/generate-screen-mock/agent-run-record/2026-12-14T15-08-00+05-30/frontend-ui-designer-traceability.md",
          "status": "present"
        }
      ],
      "gates": [
        {
          "key": "02-design-activity-baselines-approved",
          "label": "Design activity baselines approved",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [
        {
          "id": "02-flow",
          "displayId": "02.01",
          "name": "Process And Experience Flow Design",
          "purpose": "Design the approved business, user, system, alternate, and exception flows that guide downstream architecture, UX, solution, and slice work.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "02-design",
              "artifactKey": "flow",
              "fileName": "flow.md",
              "path": "stages/design/flow/flow.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "02-design",
              "fileName": "business-analyst-handoff.md",
              "path": "stages/design/flow/agent-run-record/2026-12-14T14-40-26+05-30/business-analyst-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "02-design",
              "fileName": "business-analyst-worklog.md",
              "path": "stages/design/flow/agent-run-record/2026-12-14T14-40-26+05-30/business-analyst-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T14:40:26+05:30",
                "endTime": "2026-12-14T14:50:32+05:30",
                "elapsed": "measured from run folder timestamp to end time (minutes, shared session with the other three design activities)",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "02-design",
              "fileName": "business-analyst-traceability.md",
              "path": "stages/design/flow/agent-run-record/2026-12-14T14-40-26+05-30/business-analyst-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/design/flow/agent-run-record/2026-12-14T14-40-26+05-30/business-analyst-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/design/flow/agent-run-record/2026-12-14T14-40-26+05-30/business-analyst-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "02-flow-draft-ready",
              "label": "Flow baseline approved",
              "required": true,
              "status": "pass",
              "evidence": "flow"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "03-architecture",
          "displayId": "02.02",
          "name": "Architecture Decisioning",
          "purpose": "Capture high-level architecture decisions, integration strategy, quality strategy, security strategy, and key cross-cutting design rationale for the solution.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "02-design",
              "artifactKey": "high-level-design",
              "fileName": "high-level-design.md",
              "path": "stages/design/architecture-hld/high-level-design.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "02-design",
              "artifactKey": "integration-architecture",
              "fileName": "integration-architecture.md",
              "path": "stages/design/architecture-hld/integration-architecture.md",
              "required": false,
              "status": "present"
            },
            {
              "stageId": "02-design",
              "artifactKey": "mongodb-data-architecture",
              "fileName": "mongodb-data-architecture.md",
              "path": "stages/design/architecture-hld/mongodb-data-architecture.md",
              "required": false,
              "status": "present"
            },
            {
              "stageId": "02-design",
              "artifactKey": "security-strategy",
              "fileName": "security-strategy.md",
              "path": "stages/design/architecture-hld/security-strategy.md",
              "required": false,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "02-design",
              "fileName": "solution-architect-handoff.md",
              "path": "stages/design/architecture-hld/agent-run-record/2026-12-14T14-39-46+05-30/solution-architect-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "02-design",
              "fileName": "solution-architect-worklog.md",
              "path": "stages/design/architecture-hld/agent-run-record/2026-12-14T14-39-46+05-30/solution-architect-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T14:39:46+05:30",
                "endTime": "2026-12-14T14:45:30+05:30",
                "elapsed": "about 6 minutes of artifact writing after source review",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "02-design",
              "fileName": "solution-architect-traceability.md",
              "path": "stages/design/architecture-hld/agent-run-record/2026-12-14T14-39-46+05-30/solution-architect-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "checkpoint:ARCH-CP-001",
              "label": "Decision Checkpoint",
              "status": "user-confirmed",
              "path": "stages/design/architecture-hld/agent-run-record/2026-12-14T14-39-46+05-30/solution-architect-worklog.md"
            },
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/design/architecture-hld/agent-run-record/2026-12-14T14-39-46+05-30/solution-architect-handoff.md"
            },
            {
              "key": "checkpoint:SEC-CP-001",
              "label": "Decision Checkpoint",
              "status": "user-confirmed",
              "path": "stages/design/architecture-hld/agent-run-record/2026-12-14T14-39-46+05-30/solution-architect-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "03-architecture-draft-ready",
              "label": "Architecture baseline approved",
              "required": true,
              "status": "pass",
              "evidence": "high-level-design"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "qa-strategy",
          "displayId": "02.03",
          "name": "QA Strategy",
          "purpose": "Define the project-level QA strategy, quality gates, coverage model, evidence expectations, and project tool capability needs before screen mock planning and downstream slice work.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "02-design",
              "artifactKey": "qa-strategy",
              "fileName": "qa-strategy.md",
              "path": "stages/design/architecture-hld/qa-strategy.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "02-design",
              "fileName": "qa-architect-handoff.md",
              "path": "stages/design/architecture-hld/qa-strategy/agent-run-record/2026-12-14T14-46-44+05-30/qa-architect-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "02-design",
              "fileName": "qa-architect-worklog.md",
              "path": "stages/design/architecture-hld/qa-strategy/agent-run-record/2026-12-14T14-46-44+05-30/qa-architect-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T14:46:44+05:30",
                "endTime": "2026-12-14T14:49:32+05:30",
                "elapsed": "about 3 minutes of writing after source review",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "02-design",
              "fileName": "qa-architect-traceability.md",
              "path": "stages/design/architecture-hld/qa-strategy/agent-run-record/2026-12-14T14-46-44+05-30/qa-architect-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "checkpoint:QA-CP-001",
              "label": "Decision Checkpoint",
              "status": "user-confirmed",
              "path": "stages/design/architecture-hld/qa-strategy/agent-run-record/2026-12-14T14-46-44+05-30/qa-architect-worklog.md"
            },
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/design/architecture-hld/qa-strategy/agent-run-record/2026-12-14T14-46-44+05-30/qa-architect-handoff.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "qa-strategy-draft-ready",
              "label": "QA Strategy generated",
              "required": true,
              "status": "pass",
              "evidence": "qa-strategy"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "04-ui-design",
          "displayId": "02.04",
          "name": "Experience Design System",
          "purpose": "Convert or generate the governed product experience baseline, design system, interaction model, accessibility stance, and global shell guidance.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "02-design",
              "artifactKey": "design-system",
              "fileName": "DESIGN.md",
              "path": "stages/design/ui-design/DESIGN.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "02-design",
              "artifactKey": "global-shell",
              "fileName": "global-shell.html",
              "path": "stages/design/ui-design/global-shell.html",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "02-design",
              "fileName": "frontend-ui-designer-handoff.md",
              "path": "stages/design/ui-design/agent-run-record/2026-12-14T14-40-00+05-30/frontend-ui-designer-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "02-design",
              "fileName": "frontend-ui-designer-worklog.md",
              "path": "stages/design/ui-design/agent-run-record/2026-12-14T14-40-00+05-30/frontend-ui-designer-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T14:40:00+05:30",
                "endTime": "2026-12-14T14:58:00+05:30",
                "elapsed": "measured from start to end time above (shared session with the other UI design activities)",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "02-design",
              "fileName": "frontend-ui-designer-traceability.md",
              "path": "stages/design/ui-design/agent-run-record/2026-12-14T14-40-00+05-30/frontend-ui-designer-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/design/ui-design/agent-run-record/2026-12-14T14-40-00+05-30/frontend-ui-designer-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/design/ui-design/agent-run-record/2026-12-14T14-40-00+05-30/frontend-ui-designer-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "04-ui-design-draft-ready",
              "label": "UI authority approved",
              "required": true,
              "status": "pass",
              "evidence": "design-system"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "06-solution",
          "displayId": "02.05",
          "name": "Solution Design",
          "purpose": "Translate approved requirements, flows, architecture decisions, data design, and experience design into the solution design baseline.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "02-design",
              "artifactKey": "solution",
              "fileName": "solution.md",
              "path": "stages/design/solution/solution.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "02-design",
              "fileName": "solution-architect-handoff.md",
              "path": "stages/design/solution/agent-run-record/2026-12-14T14-42-52+05-30/solution-architect-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "02-design",
              "fileName": "solution-architect-worklog.md",
              "path": "stages/design/solution/agent-run-record/2026-12-14T14-42-52+05-30/solution-architect-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T14:42:52+05:30",
                "endTime": "2026-12-14T14:50:32+05:30",
                "elapsed": "measured from run folder timestamp to end time (minutes, shared session with the other three design activities)",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "02-design",
              "fileName": "solution-architect-traceability.md",
              "path": "stages/design/solution/agent-run-record/2026-12-14T14-42-52+05-30/solution-architect-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/design/solution/agent-run-record/2026-12-14T14-42-52+05-30/solution-architect-traceability.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/design/solution/agent-run-record/2026-12-14T14-42-52+05-30/solution-architect-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "06-solution-draft-ready",
              "label": "Solution approved",
              "required": true,
              "status": "pass",
              "evidence": "solution"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "feature-end-to-end",
          "displayId": "02.06",
          "name": "Feature End To End",
          "purpose": "Define the approved feature-by-feature end-to-end delivery blueprint after Solution Design is available.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "02-design",
              "artifactKey": "feature-end-to-end-architecture",
              "fileName": "feature-end-to-end-architecture.md",
              "path": "stages/design/solution/feature-end-to-end-architecture.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "02-design",
              "fileName": "solution-architect-handoff.md",
              "path": "stages/design/solution/feature-end-to-end/agent-run-record/2026-12-14T14-46-10+05-30/solution-architect-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "02-design",
              "fileName": "solution-architect-worklog.md",
              "path": "stages/design/solution/feature-end-to-end/agent-run-record/2026-12-14T14-46-10+05-30/solution-architect-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T14:46:10+05:30",
                "endTime": "2026-12-14T14:50:32+05:30",
                "elapsed": "measured from run folder timestamp to end time (minutes, shared session with the other three design activities)",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "02-design",
              "fileName": "solution-architect-traceability.md",
              "path": "stages/design/solution/feature-end-to-end/agent-run-record/2026-12-14T14-46-10+05-30/solution-architect-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/design/solution/feature-end-to-end/agent-run-record/2026-12-14T14-46-10+05-30/solution-architect-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/design/solution/feature-end-to-end/agent-run-record/2026-12-14T14-46-10+05-30/solution-architect-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "feature-end-to-end-draft-ready",
              "label": "Feature End To End approved",
              "required": true,
              "status": "pass",
              "evidence": "feature-end-to-end-architecture"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "screen-mocks",
          "displayId": "02.07",
          "name": "Screen Mock Planning",
          "purpose": "Create the comprehensive screen-mock inventory and activity-instance plan from Feature End To End Architecture, Experience Design System, Flow, and Requirements before individual screen mocks are generated.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "02-design",
              "artifactKey": "screen-mock-inventory",
              "fileName": "screen-mock-inventory.md",
              "path": "stages/design/ui-design/screen-mocks/screen-mock-inventory.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "02-design",
              "fileName": "frontend-ui-designer-handoff.md",
              "path": "stages/design/ui-design/screen-mocks/agent-run-record/2026-12-14T14-58-00+05-30/frontend-ui-designer-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "02-design",
              "fileName": "frontend-ui-designer-worklog.md",
              "path": "stages/design/ui-design/screen-mocks/agent-run-record/2026-12-14T14-58-00+05-30/frontend-ui-designer-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T14:58:00+05:30",
                "endTime": "2026-12-14T15:08:00+05:30",
                "elapsed": "measured from start to end time above (shared session with the other UI design activities)",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "02-design",
              "fileName": "frontend-ui-designer-traceability.md",
              "path": "stages/design/ui-design/screen-mocks/agent-run-record/2026-12-14T14-58-00+05-30/frontend-ui-designer-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/design/ui-design/screen-mocks/agent-run-record/2026-12-14T14-58-00+05-30/frontend-ui-designer-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/design/ui-design/screen-mocks/agent-run-record/2026-12-14T14-58-00+05-30/frontend-ui-designer-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "screen-mock-inventory-ready",
              "label": "Screen Mock Inventory generated",
              "required": true,
              "status": "pass",
              "evidence": "screen-mock-inventory"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "generate-screen-mock",
          "displayId": "02.08",
          "name": "Generate Screen Mock Slices",
          "purpose": "Define repeatable screen-mock generation slices and generate or revise exactly one selected authoritative HTML screen mock from the Screen Mock Inventory per activity instance.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "02-design",
              "artifactKey": "screen-mocks",
              "fileName": "screen-mocks",
              "path": "stages/design/ui-design/screen-mocks/",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "02-design",
              "fileName": "frontend-ui-designer-handoff.md",
              "path": "stages/design/ui-design/screen-mocks/generate-screen-mock/agent-run-record/2026-12-14T15-08-00+05-30/frontend-ui-designer-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "02-design",
              "fileName": "frontend-ui-designer-worklog.md",
              "path": "stages/design/ui-design/screen-mocks/generate-screen-mock/agent-run-record/2026-12-14T15-08-00+05-30/frontend-ui-designer-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T15:08:00+05:30",
                "endTime": "2026-12-14T15:25:00+05:30",
                "elapsed": "measured from start to end time above (shared session with the other UI design activities)",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "02-design",
              "fileName": "frontend-ui-designer-traceability.md",
              "path": "stages/design/ui-design/screen-mocks/generate-screen-mock/agent-run-record/2026-12-14T15-08-00+05-30/frontend-ui-designer-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/design/ui-design/screen-mocks/generate-screen-mock/agent-run-record/2026-12-14T15-08-00+05-30/frontend-ui-designer-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/design/ui-design/screen-mocks/generate-screen-mock/agent-run-record/2026-12-14T15-08-00+05-30/frontend-ui-designer-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "generate-screen-mock-ready",
              "label": "Selected screen mock generated",
              "required": true,
              "status": "pass",
              "evidence": "screen-mocks"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "data-scripts",
          "displayId": "02.09",
          "name": "Data Scripts",
          "purpose": "Generate and govern executable-ready database setup, seed, and read-model scripts after Solution Design and data architecture are available.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "02-design",
              "artifactKey": "data-scripts",
              "fileName": "data-scripts",
              "path": "stages/design/solution/data-scripts/",
              "required": false,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "02-design",
              "fileName": "data-architect-handoff.md",
              "path": "stages/design/solution/data-scripts/agent-run-record/2026-12-14T14-48-48+05-30/data-architect-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "02-design",
              "fileName": "data-architect-worklog.md",
              "path": "stages/design/solution/data-scripts/agent-run-record/2026-12-14T14-48-48+05-30/data-architect-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T14:48:48+05:30",
                "endTime": "2026-12-14T14:50:32+05:30",
                "elapsed": "measured from run folder timestamp to end time (minutes, shared session with the other three design activities)",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "02-design",
              "fileName": "data-architect-traceability.md",
              "path": "stages/design/solution/data-scripts/agent-run-record/2026-12-14T14-48-48+05-30/data-architect-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/design/solution/data-scripts/agent-run-record/2026-12-14T14-48-48+05-30/data-architect-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/design/solution/data-scripts/agent-run-record/2026-12-14T14-48-48+05-30/data-architect-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "data-scripts-draft-ready",
              "label": "Data Scripts generated",
              "required": true,
              "status": "pass",
              "evidence": "data-scripts"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        }
      ],
      "generatedWorkItems": [
        {
          "id": "generate-screen-mock:SM-001",
          "displayId": "02.08.SM-001",
          "name": "Generate Screen Mock Slice Sign-in",
          "mockId": "SM-001",
          "screenOrState": "Sign-in",
          "feature": "F01 Sign-in and role routing (src/pages/Login.jsx)",
          "role": "ACT-ADMIN, ACT-CUSTOMER",
          "routeWorkspace": "public login",
          "stateCoverage": "default, wrong-password error, email-not-verified error",
          "authorityLevel": "close reference",
          "readiness": "generated",
          "status": "pending",
          "path": "stages/design/ui-design/screen-mocks/SM-001-login.html",
          "renderedElementsSummary": "Levisa Capital lockup, Invoice Factoring Portal, Welcome back, Email Address, Password with show toggle, Sign In, error banners, access contact line",
          "downstreamSliceRelevance": "TBD",
          "nextAction": "Review generated mock and reconcile approval status."
        },
        {
          "id": "generate-screen-mock:SM-011",
          "displayId": "02.08.SM-011",
          "name": "Generate Screen Mock Slice Customer My Uploads plus upload window",
          "mockId": "SM-011",
          "screenOrState": "Customer My Uploads plus upload window",
          "feature": "F02 Invoice upload and extraction (MyUploads.jsx, UploadDocumentModal.jsx)",
          "role": "ACT-CUSTOMER",
          "routeWorkspace": "customer uploads",
          "stateCoverage": "processing row, mixed results, upload window",
          "authorityLevel": "close reference",
          "readiness": "generated",
          "status": "pending",
          "path": "stages/design/ui-design/screen-mocks/SM-011-customer-my-uploads.html",
          "renderedElementsSummary": "auto-refresh banner, columns File to Status with notes, View and View existing invoice, upload window with dropzone, Google Sheets link field, per-file results, Upload more and Done",
          "downstreamSliceRelevance": "TBD",
          "nextAction": "Review generated mock and reconcile approval status."
        },
        {
          "id": "generate-screen-mock:SM-010",
          "displayId": "02.08.SM-010",
          "name": "Generate Screen Mock Slice Customer Advanced Invoices",
          "mockId": "SM-010",
          "screenOrState": "Customer Advanced Invoices",
          "feature": "F03 Customer advance request (AdvancedInvoices.jsx)",
          "role": "ACT-CUSTOMER",
          "routeWorkspace": "customer advanced",
          "stateCoverage": "default list, action-needed row, advance hidden before approval",
          "authorityLevel": "close reference",
          "readiness": "generated",
          "status": "pending",
          "path": "stages/design/ui-design/screen-mocks/SM-010-customer-advanced-invoices.html",
          "renderedElementsSummary": "search, Status and Submitted filters, columns Invoice # to Invoice, friendly statuses Submitted, Pending Your Confirmation, Advance Approved, Paid, Cancelled, Action needed note, pager",
          "downstreamSliceRelevance": "TBD",
          "nextAction": "Review generated mock and reconcile approval status."
        },
        {
          "id": "generate-screen-mock:SM-009",
          "displayId": "02.08.SM-009",
          "name": "Generate Screen Mock Slice Customer Invoices to Advance",
          "mockId": "SM-009",
          "screenOrState": "Customer Invoices to Advance",
          "feature": "F03 Customer advance request (InvoicesToAdvance.jsx)",
          "role": "ACT-CUSTOMER",
          "routeWorkspace": "customer invoices",
          "stateCoverage": "selection, sticky submit bar, confirm dialog",
          "authorityLevel": "close reference",
          "readiness": "generated",
          "status": "pending",
          "path": "stages/design/ui-design/screen-mocks/SM-009-customer-invoices-to-advance.html",
          "renderedElementsSummary": "Updated time, Upload invoice, columns Invoice Date to Invoice, remove control, sticky bar Selected and Invoice Total with Submit Advance Request, Confirm Advance Request dialog with Go back",
          "downstreamSliceRelevance": "TBD",
          "nextAction": "Review generated mock and reconcile approval status."
        },
        {
          "id": "generate-screen-mock:SM-004",
          "displayId": "02.08.SM-004",
          "name": "Generate Screen Mock Slice Invoice detail modal",
          "mockId": "SM-004",
          "screenOrState": "Invoice detail modal",
          "feature": "F04 Admin invoice management (InvoiceDetailModal.jsx)",
          "role": "ACT-ADMIN",
          "routeWorkspace": "admin master modal",
          "stateCoverage": "open modal over Master",
          "authorityLevel": "close reference",
          "readiness": "generated",
          "status": "pending",
          "path": "stages/design/ui-design/screen-mocks/SM-004-invoice-detail.html",
          "renderedElementsSummary": "Status Timeline, Customer panel, Invoice Details, Advance Breakdown, Files and Payment Proof, Ryder Tracking, Confirmations, Admin status select with Next",
          "downstreamSliceRelevance": "TBD",
          "nextAction": "Review generated mock and reconcile approval status."
        },
        {
          "id": "generate-screen-mock:SM-003",
          "displayId": "02.08.SM-003",
          "name": "Generate Screen Mock Slice Master invoice table",
          "mockId": "SM-003",
          "screenOrState": "Master invoice table",
          "feature": "F04 Admin invoice management (Master.jsx, masterFilters.js)",
          "role": "ACT-ADMIN",
          "routeWorkspace": "admin master",
          "stateCoverage": "default with selection, open row menu, busy row, toast",
          "authorityLevel": "close reference",
          "readiness": "generated",
          "status": "pending",
          "path": "stages/design/ui-design/screen-mocks/SM-003-admin-master.html",
          "renderedElementsSummary": "search, Status filter, Clear filters, Upload invoice, Active and Cancelled tabs, selection bar with Delete selected, columns Invoice Date to Status, row menu actions, totals footer, pager",
          "downstreamSliceRelevance": "TBD",
          "nextAction": "Review generated mock and reconcile approval status."
        },
        {
          "id": "generate-screen-mock:SM-002",
          "displayId": "02.08.SM-002",
          "name": "Generate Screen Mock Slice Admin Dashboard with Audit To-Dos",
          "mockId": "SM-002",
          "screenOrState": "Admin Dashboard with Audit To-Dos",
          "feature": "F05 Dashboard and audit to-dos (Dashboard.jsx, AuditTodos.jsx, DashboardCharts.jsx)",
          "role": "ACT-ADMIN",
          "routeWorkspace": "admin dashboard",
          "stateCoverage": "default with selections, overdue alert tiles",
          "authorityLevel": "close reference",
          "readiness": "generated",
          "status": "pending",
          "path": "stages/design/ui-design/screen-mocks/SM-002-admin-dashboard.html",
          "renderedElementsSummary": "Audit To-Do with To verify and Verified, three columns (Cheques to bank deposit, Advances to bank transfer, Ryder no confirmation), Select all, sticky action bar, date range presets, RZR and Ryder KPI sections, Financial Summary, Volume chart, Needs Attention",
          "downstreamSliceRelevance": "TBD",
          "nextAction": "Review generated mock and reconcile approval status."
        },
        {
          "id": "generate-screen-mock:SM-005",
          "displayId": "02.08.SM-005",
          "name": "Generate Screen Mock Slice Cheques list plus upload window",
          "mockId": "SM-005",
          "screenOrState": "Cheques list plus upload window",
          "feature": "F06 Cheque intake and matching (Checks.jsx, UploadDocumentModal.jsx)",
          "role": "ACT-ADMIN",
          "routeWorkspace": "admin cheques",
          "stateCoverage": "list default, upload window reading and result rows",
          "authorityLevel": "close reference",
          "readiness": "generated",
          "status": "pending",
          "path": "stages/design/ui-design/screen-mocks/SM-005-cheques.html",
          "renderedElementsSummary": "search, Upload cheques, columns Received to File, Matched, Unmatched and Unreadable statuses, upload window with dropzone, per-file states and result details",
          "downstreamSliceRelevance": "TBD",
          "nextAction": "Review generated mock and reconcile approval status."
        },
        {
          "id": "generate-screen-mock:SM-006",
          "displayId": "02.08.SM-006",
          "name": "Generate Screen Mock Slice Upload Review queue",
          "mockId": "SM-006",
          "screenOrState": "Upload Review queue",
          "feature": "F07 Upload Review (UploadReview.jsx, documentJobs.js)",
          "role": "ACT-ADMIN",
          "routeWorkspace": "admin review",
          "stateCoverage": "needs-review list with invoice and cheque cards",
          "authorityLevel": "close reference",
          "readiness": "generated",
          "status": "pending",
          "path": "stages/design/ui-design/screen-mocks/SM-006-upload-review.html",
          "renderedElementsSummary": "Needs review and All uploads tabs, Kind and Status filters, search, review cards with status reason, check results, editable fields, cheque lines with Add line, Approve and save, Retry reading, Reject",
          "downstreamSliceRelevance": "TBD",
          "nextAction": "Review generated mock and reconcile approval status."
        },
        {
          "id": "generate-screen-mock:SM-007",
          "displayId": "02.08.SM-007",
          "name": "Generate Screen Mock Slice Automation",
          "mockId": "SM-007",
          "screenOrState": "Automation",
          "feature": "F08 Email and scheduling automation (Automation.jsx)",
          "role": "ACT-ADMIN",
          "routeWorkspace": "admin automation",
          "stateCoverage": "default with data, collapsed switches",
          "authorityLevel": "close reference",
          "readiness": "generated",
          "status": "pending",
          "path": "stages/design/ui-design/screen-mocks/SM-007-automation.html",
          "renderedElementsSummary": "Settings form with Save settings, Emails table with Send queued now, Scheduled job runs, Mailbox log, Advanced automation switches collapsed",
          "downstreamSliceRelevance": "TBD",
          "nextAction": "Review generated mock and reconcile approval status."
        },
        {
          "id": "generate-screen-mock:SM-008",
          "displayId": "02.08.SM-008",
          "name": "Generate Screen Mock Slice Alerts feed plus Connections health",
          "mockId": "SM-008",
          "screenOrState": "Alerts feed plus Connections health",
          "feature": "F09 Alerts, connections, notifications (Alerts.jsx, Connections.jsx, src/lib/alerts.js)",
          "role": "ACT-ADMIN",
          "routeWorkspace": "admin alerts and connections",
          "stateCoverage": "alerts with errors and warnings, connections mixed states",
          "authorityLevel": "close reference",
          "readiness": "generated",
          "status": "pending",
          "path": "stages/design/ui-design/screen-mocks/SM-008-alerts-connections.html",
          "renderedElementsSummary": "summary tiles, source chips, severity segment, Refresh, alert items with What to do and Technical details, connection summary with Check now, connection cards Connected, Needs attention, Broken, Not checked yet",
          "downstreamSliceRelevance": "TBD",
          "nextAction": "Review generated mock and reconcile approval status."
        }
      ],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "9"
        },
        {
          "label": "generated work items",
          "value": "11"
        },
        {
          "label": "ready activities",
          "value": "9"
        },
        {
          "label": "artifacts present",
          "value": "35/35"
        },
        {
          "label": "handoffs",
          "value": "9"
        },
        {
          "label": "worklogs",
          "value": "9"
        },
        {
          "label": "traceability records",
          "value": "9"
        },
        {
          "label": "complete triplets",
          "value": "9"
        }
      ]
    },
    "03-develop": {
      "id": "03-develop",
      "name": "Develop",
      "displayId": "03",
      "purpose": "Execute slice execution planning, slice execution records, and governed slice implementation inside the ADLC Develop phase.",
      "status": "approved",
      "artifacts": [
        {
          "stageId": "03-develop",
          "artifactKey": "change-slice-index",
          "fileName": "change-slice-index.md",
          "path": "stages/change-control/change-slice-index.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "artifactKey": "change-slice-plan",
          "fileName": "change-slice-plan.md",
          "path": "stages/change-control/change-slice-plan.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/develop/implement-slice/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "artifactKey": "implementation-plan",
          "fileName": "implementation-plan.md",
          "path": "stages/develop/implementation-plan/implementation-plan.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/develop/implementation-plan/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/develop/prompt-library/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "artifactKey": "prompt-index",
          "fileName": "prompt-index.md",
          "path": "stages/develop/prompt-library/prompt-index.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/develop/remediate-defect/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/develop/remediation-records/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "artifactKey": "remediation-index",
          "fileName": "remediation-index.md",
          "path": "stages/develop/remediation-records/remediation-index.md",
          "required": true,
          "status": "present"
        }
      ],
      "handoffs": [
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-handoff.md",
          "path": "stages/develop/implement-slice/agent-run-record/2026-12-14T15-10-00+05-30/full-stack-feature-implementer-handoff.md",
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-handoff.md",
          "path": "stages/develop/implement-slice/agent-run-record/2026-12-14T16-12-30+05-30/full-stack-feature-implementer-handoff.md",
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "fileName": "application-implementation-planner-handoff.md",
          "path": "stages/develop/implementation-plan/agent-run-record/2026-12-14T14-58-00+05-30/application-implementation-planner-handoff.md",
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "fileName": "application-prompt-librarian-handoff.md",
          "path": "stages/develop/prompt-library/agent-run-record/2026-12-14T15-04-00+05-30/application-prompt-librarian-handoff.md",
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "fileName": "application-prompt-librarian-handoff.md",
          "path": "stages/develop/prompt-library/agent-run-record/2026-12-14T15-12-00+05-30/application-prompt-librarian-handoff.md",
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-handoff.md",
          "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T15-20-00+05-30/full-stack-feature-implementer-handoff.md",
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-handoff.md",
          "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T16-30-00+05-30/full-stack-feature-implementer-handoff.md",
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-handoff.md",
          "path": "stages/develop/remediation-records/agent-run-record/2026-12-14T15-10-00+05-30/full-stack-feature-implementer-handoff.md",
          "status": "present"
        }
      ],
      "worklogs": [
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-worklog.md",
          "path": "stages/develop/implement-slice/agent-run-record/2026-12-14T15-10-00+05-30/full-stack-feature-implementer-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T15:10:00+05:30",
            "endTime": "2026-12-14T15:11:00+05:30",
            "elapsed": "code reading 15:00 to 15:10 then about 1 minute of generation",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-worklog.md",
          "path": "stages/develop/implement-slice/agent-run-record/2026-12-14T16-12-30+05-30/full-stack-feature-implementer-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:48:00+05:30",
            "endTime": "2026-12-14T15:08:59+05:30",
            "elapsed": "about 21 minutes",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "03-develop",
          "fileName": "application-implementation-planner-worklog.md",
          "path": "stages/develop/implementation-plan/agent-run-record/2026-12-14T14-58-00+05-30/application-implementation-planner-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:58:00+05:30",
            "endTime": "2026-12-14T15:03:00+05:30",
            "elapsed": "about 5 minutes after source review",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "03-develop",
          "fileName": "application-prompt-librarian-worklog.md",
          "path": "stages/develop/prompt-library/agent-run-record/2026-12-14T15-04-00+05-30/application-prompt-librarian-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T15:04:00+05:30",
            "endTime": "2026-12-14T15:08:00+05:30",
            "elapsed": "about 4 minutes",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "03-develop",
          "fileName": "application-prompt-librarian-worklog.md",
          "path": "stages/develop/prompt-library/agent-run-record/2026-12-14T15-12-00+05-30/application-prompt-librarian-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T15:12:00+05:30",
            "endTime": "2026-12-14T15:14:00+05:30",
            "elapsed": "about 4 minutes",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-worklog.md",
          "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T15-20-00+05-30/full-stack-feature-implementer-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T15:20:00+05:30",
            "endTime": "2026-12-14T15:28:00+05:30",
            "elapsed": "about 8 minutes (document authoring; no code execution against the portal)",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-worklog.md",
          "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T16-30-00+05-30/full-stack-feature-implementer-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T16:30:00+05:30",
            "endTime": "2026-12-14T16:55:00+05:30",
            "elapsed": "about 25 minutes (ADLC record authoring plus git diff --stat, git status --short and deno check --no-lock from the repo root)",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-worklog.md",
          "path": "stages/develop/remediation-records/agent-run-record/2026-12-14T15-10-00+05-30/full-stack-feature-implementer-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T15:10:00+05:30",
            "endTime": "2026-12-14T15:18:00+05:30",
            "elapsed": "about 8 minutes (document authoring; no code execution against the portal)",
            "totalTokens": "not exposed by the runtime"
          }
        }
      ],
      "traceabilities": [
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-traceability.md",
          "path": "stages/develop/implement-slice/agent-run-record/2026-12-14T15-10-00+05-30/full-stack-feature-implementer-traceability.md",
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-traceability.md",
          "path": "stages/develop/implement-slice/agent-run-record/2026-12-14T16-12-30+05-30/full-stack-feature-implementer-traceability.md",
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "fileName": "application-implementation-planner-traceability.md",
          "path": "stages/develop/implementation-plan/agent-run-record/2026-12-14T14-58-00+05-30/application-implementation-planner-traceability.md",
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "fileName": "application-prompt-librarian-traceability.md",
          "path": "stages/develop/prompt-library/agent-run-record/2026-12-14T15-04-00+05-30/application-prompt-librarian-traceability.md",
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "fileName": "application-prompt-librarian-traceability.md",
          "path": "stages/develop/prompt-library/agent-run-record/2026-12-14T15-12-00+05-30/application-prompt-librarian-traceability.md",
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-traceability.md",
          "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T15-20-00+05-30/full-stack-feature-implementer-traceability.md",
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-traceability.md",
          "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T16-30-00+05-30/full-stack-feature-implementer-traceability.md",
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "fileName": "full-stack-feature-implementer-traceability.md",
          "path": "stages/develop/remediation-records/agent-run-record/2026-12-14T15-10-00+05-30/full-stack-feature-implementer-traceability.md",
          "status": "present"
        }
      ],
      "gates": [
        {
          "key": "03-develop-activity-baselines-approved",
          "label": "Develop activity baselines approved",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [
        {
          "id": "09-plan",
          "displayId": "03.01",
          "name": "Develop Slice Execution Plan",
          "purpose": "Define the governed slice execution plan, feature sequencing, slice boundaries, dependencies, readiness path, and ownership model for delivery execution.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "03-develop",
              "artifactKey": "implementation-plan",
              "fileName": "implementation-plan.md",
              "path": "stages/develop/implementation-plan/implementation-plan.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "03-develop",
              "fileName": "application-implementation-planner-handoff.md",
              "path": "stages/develop/implementation-plan/agent-run-record/2026-12-14T14-58-00+05-30/application-implementation-planner-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "03-develop",
              "fileName": "application-implementation-planner-worklog.md",
              "path": "stages/develop/implementation-plan/agent-run-record/2026-12-14T14-58-00+05-30/application-implementation-planner-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T14:58:00+05:30",
                "endTime": "2026-12-14T15:03:00+05:30",
                "elapsed": "about 5 minutes after source review",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "03-develop",
              "fileName": "application-implementation-planner-traceability.md",
              "path": "stages/develop/implementation-plan/agent-run-record/2026-12-14T14-58-00+05-30/application-implementation-planner-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/develop/implementation-plan/agent-run-record/2026-12-14T14-58-00+05-30/application-implementation-planner-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/develop/implementation-plan/agent-run-record/2026-12-14T14-58-00+05-30/application-implementation-planner-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "09-plan-draft-ready",
              "label": "Implementation plan approved",
              "required": true,
              "status": "pass",
              "evidence": "implementation-plan"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "10-prompt-library",
          "displayId": "03.02",
          "name": "Slice Execution Records",
          "purpose": "Create and govern slice execution records, prompt packages, implementation handoffs, and evidence expectations for delivery slices.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "03-develop",
              "artifactKey": "prompt-index",
              "fileName": "prompt-index.md",
              "path": "stages/develop/prompt-library/prompt-index.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "03-develop",
              "fileName": "application-prompt-librarian-handoff.md",
              "path": "stages/develop/prompt-library/agent-run-record/2026-12-14T15-04-00+05-30/application-prompt-librarian-handoff.md",
              "status": "present"
            },
            {
              "stageId": "03-develop",
              "fileName": "application-prompt-librarian-handoff.md",
              "path": "stages/develop/prompt-library/agent-run-record/2026-12-14T15-12-00+05-30/application-prompt-librarian-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "03-develop",
              "fileName": "application-prompt-librarian-worklog.md",
              "path": "stages/develop/prompt-library/agent-run-record/2026-12-14T15-04-00+05-30/application-prompt-librarian-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T15:04:00+05:30",
                "endTime": "2026-12-14T15:08:00+05:30",
                "elapsed": "about 4 minutes",
                "totalTokens": "not exposed by the runtime"
              }
            },
            {
              "stageId": "03-develop",
              "fileName": "application-prompt-librarian-worklog.md",
              "path": "stages/develop/prompt-library/agent-run-record/2026-12-14T15-12-00+05-30/application-prompt-librarian-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T15:12:00+05:30",
                "endTime": "2026-12-14T15:14:00+05:30",
                "elapsed": "about 4 minutes",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "03-develop",
              "fileName": "application-prompt-librarian-traceability.md",
              "path": "stages/develop/prompt-library/agent-run-record/2026-12-14T15-04-00+05-30/application-prompt-librarian-traceability.md",
              "status": "present"
            },
            {
              "stageId": "03-develop",
              "fileName": "application-prompt-librarian-traceability.md",
              "path": "stages/develop/prompt-library/agent-run-record/2026-12-14T15-12-00+05-30/application-prompt-librarian-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/develop/prompt-library/agent-run-record/2026-12-14T15-12-00+05-30/application-prompt-librarian-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/develop/prompt-library/agent-run-record/2026-12-14T15-12-00+05-30/application-prompt-librarian-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 2,
          "gates": [
            {
              "key": "10-prompt-library-draft-ready",
              "label": "Prompt library reconciled",
              "required": true,
              "status": "pass",
              "evidence": "prompt-index"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "implement-slice",
          "displayId": "03.03",
          "name": "Implement Slice",
          "purpose": "Execute one selected ready slice through low-level design, prompt authoring, implementation, verification evidence, and slice record reconciliation using governed package boundaries.",
          "status": "approved",
          "artifacts": [],
          "handoffs": [
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-handoff.md",
              "path": "stages/develop/implement-slice/agent-run-record/2026-12-14T15-10-00+05-30/full-stack-feature-implementer-handoff.md",
              "status": "present"
            },
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-handoff.md",
              "path": "stages/develop/implement-slice/agent-run-record/2026-12-14T16-12-30+05-30/full-stack-feature-implementer-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-worklog.md",
              "path": "stages/develop/implement-slice/agent-run-record/2026-12-14T15-10-00+05-30/full-stack-feature-implementer-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T15:10:00+05:30",
                "endTime": "2026-12-14T15:11:00+05:30",
                "elapsed": "code reading 15:00 to 15:10 then about 1 minute of generation",
                "totalTokens": "not exposed by the runtime"
              }
            },
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-worklog.md",
              "path": "stages/develop/implement-slice/agent-run-record/2026-12-14T16-12-30+05-30/full-stack-feature-implementer-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T14:48:00+05:30",
                "endTime": "2026-12-14T15:08:59+05:30",
                "elapsed": "about 21 minutes",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-traceability.md",
              "path": "stages/develop/implement-slice/agent-run-record/2026-12-14T15-10-00+05-30/full-stack-feature-implementer-traceability.md",
              "status": "present"
            },
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-traceability.md",
              "path": "stages/develop/implement-slice/agent-run-record/2026-12-14T16-12-30+05-30/full-stack-feature-implementer-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/develop/implement-slice/agent-run-record/2026-12-14T16-12-30+05-30/full-stack-feature-implementer-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/develop/implement-slice/agent-run-record/2026-12-14T16-12-30+05-30/full-stack-feature-implementer-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 2,
          "gates": [
            {
              "key": "implement-slice-ready",
              "label": "Selected slice implementation evidence recorded",
              "required": true,
              "status": "blocked",
              "evidence": "slice-implementation-evidence"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "03-4-remediation-execution-records",
          "displayId": "03.04",
          "name": "Remediation Execution Records",
          "purpose": "Materialize executable defect remediation records from the approved Test remediation plan.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "03-develop",
              "artifactKey": "remediation-index",
              "fileName": "remediation-index.md",
              "path": "stages/develop/remediation-records/remediation-index.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-handoff.md",
              "path": "stages/develop/remediation-records/agent-run-record/2026-12-14T15-10-00+05-30/full-stack-feature-implementer-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-worklog.md",
              "path": "stages/develop/remediation-records/agent-run-record/2026-12-14T15-10-00+05-30/full-stack-feature-implementer-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T15:10:00+05:30",
                "endTime": "2026-12-14T15:18:00+05:30",
                "elapsed": "about 8 minutes (document authoring; no code execution against the portal)",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-traceability.md",
              "path": "stages/develop/remediation-records/agent-run-record/2026-12-14T15-10-00+05-30/full-stack-feature-implementer-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/develop/remediation-records/agent-run-record/2026-12-14T15-10-00+05-30/full-stack-feature-implementer-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/develop/remediation-records/agent-run-record/2026-12-14T15-10-00+05-30/full-stack-feature-implementer-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "03-4-remediation-records-ready",
              "label": "Remediation execution records ready",
              "required": true,
              "status": "pass",
              "evidence": "remediation-index"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "03-5-remediate-defect",
          "displayId": "03.05",
          "name": "Remediate Defect",
          "purpose": "Execute one selected defect remediation item and hand it back to Test for retest.",
          "status": "approved",
          "artifacts": [],
          "handoffs": [
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-handoff.md",
              "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T15-20-00+05-30/full-stack-feature-implementer-handoff.md",
              "status": "present"
            },
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-handoff.md",
              "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T16-30-00+05-30/full-stack-feature-implementer-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-worklog.md",
              "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T15-20-00+05-30/full-stack-feature-implementer-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T15:20:00+05:30",
                "endTime": "2026-12-14T15:28:00+05:30",
                "elapsed": "about 8 minutes (document authoring; no code execution against the portal)",
                "totalTokens": "not exposed by the runtime"
              }
            },
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-worklog.md",
              "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T16-30-00+05-30/full-stack-feature-implementer-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T16:30:00+05:30",
                "endTime": "2026-12-14T16:55:00+05:30",
                "elapsed": "about 25 minutes (ADLC record authoring plus git diff --stat, git status --short and deno check --no-lock from the repo root)",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-traceability.md",
              "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T15-20-00+05-30/full-stack-feature-implementer-traceability.md",
              "status": "present"
            },
            {
              "stageId": "03-develop",
              "fileName": "full-stack-feature-implementer-traceability.md",
              "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T16-30-00+05-30/full-stack-feature-implementer-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T16-30-00+05-30/full-stack-feature-implementer-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T15-20-00+05-30/full-stack-feature-implementer-worklog.md"
            },
            {
              "key": "checkpoint:CR-004",
              "label": "Decision Checkpoint",
              "status": "user-confirmed",
              "path": "stages/develop/remediate-defect/agent-run-record/2026-12-14T16-30-00+05-30/full-stack-feature-implementer-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 2,
          "gates": [
            {
              "key": "remediate-defect-ready",
              "label": "Selected defect remediation evidence recorded",
              "required": true,
              "status": "blocked",
              "evidence": "remediation-evidence"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "change-slice-planning",
          "displayId": "03.06",
          "name": "Change Slice Planning",
          "purpose": "Create executable change slices from accepted CRs and impact analysis.",
          "status": "pending",
          "artifacts": [
            {
              "stageId": "03-develop",
              "artifactKey": "change-slice-plan",
              "fileName": "change-slice-plan.md",
              "path": "stages/change-control/change-slice-plan.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "03-develop",
              "artifactKey": "change-slice-index",
              "fileName": "change-slice-index.md",
              "path": "stages/change-control/change-slice-index.md",
              "required": false,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "03.06-ready",
              "label": "Change Slice Planning output exists",
              "required": true,
              "status": "pass",
              "evidence": "change-slice-plan"
            }
          ],
          "nextAction": "Complete the activity run and publish latest-run plus worklog, traceability, and handoff records."
        },
        {
          "id": "implement-change-slice",
          "displayId": "03.07",
          "name": "Implement Change Slice",
          "purpose": "Implement exactly one approved change slice with source trace and evidence.",
          "status": "pending",
          "artifacts": [],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "03.07-ready",
              "label": "Implement Change Slice output exists",
              "required": true,
              "status": "blocked",
              "evidence": "change-slice-implementation-evidence"
            }
          ],
          "nextAction": "Complete the activity run and publish latest-run plus worklog, traceability, and handoff records."
        }
      ],
      "generatedWorkItems": [
        {
          "id": "change-slice:CS-001-automated-quality-gate",
          "displayId": "03.07.CS-001-automated-quality-gate",
          "name": "Isolated automated quality gate",
          "changeSliceKey": "CS-001-automated-quality-gate",
          "changeRequestKey": "CR-001",
          "replayDepth": "test-replay",
          "feature": "stages/change-control/change-register.md CR-001; stages/change-control/decisions/decision-checkpoint.md (accepted, user-confirmed); stages/design/architecture-hld/qa-strategy.md QA-DEC-001 to QA-DEC-015; backbone sections 8, 9, 13",
          "role": "No portal change; no sign-in, email, edge-function call or non-GET Supabase request; defects kept as expected failures, never adjusted to the bug; no secrets in tests; HARNESS-OBS-01 follow-up",
          "readiness": "implemented",
          "status": "implemented",
          "path": "change-slices/CS-001-automated-quality-gate/",
          "implementationScope": "Only adlc/qa-harness/** (package.json, lockfile, .npmrc, .gitignore, vitest.config.js, README.md, tests/setup.js, tests/unit, tests/component, tests/deno, tests/e2e/smoke.mjs). Portal files read-only; must stay byte-identical to HEAD 8f2818b",
          "validationScope": "Direct: npm test, npm run test:deno, npm run test:e2e in adlc/qa-harness; impacted regression: git status --short and git diff --stat at repo root, root npm run build, root npm run lint (84-error baseline); test slices TS-01 to TS-08",
          "selectedStackOrToolFamily": "Frontend React 19 + Vite 8 (JS/JSX) tested with Vitest 5.1.2 + jsdom 31.3.0 + @testing-library/react 16.3.3; backend Supabase Edge Functions (Deno TypeScript) tested with Deno 2.9.7 deno test + jsr:@std/assert@1; browser smoke with playwright-core 1.62.1 (local Chromium revision 1234) + axe-core 4.14.1",
          "owner": "full-stack-feature-implementer (build); qa-architect (validation)",
          "nextAction": "05.08 change validation, then 09.02 Govern rollup"
        },
        {
          "id": "change-slice:CS-002-ingest-confirmation-submitted-at",
          "displayId": "03.07.CS-002-ingest-confirmation-submitted-at",
          "name": "Keep existing ryder_submitted_at in ingest-confirmation (DEF-009)",
          "changeSliceKey": "CS-002-ingest-confirmation-submitted-at",
          "changeRequestKey": "CR-004",
          "replayDepth": "slice-local",
          "feature": "stages/change-control/change-register.md CR-004; stages/change-control/decisions/decision-checkpoint.md (approved, user-confirmed 2026-12-14); DEF-009 in stages/test/defect-register.md; remediations/REM-009/; backbone section 15",
          "role": "No other behaviour change; isServiceRole untouched (DEF-007 accepted risk); unit-validation not-applicable (Deno.serve at import); no deploy, commit or Supabase request in the activity; DEV before PROD",
          "readiness": "implemented-pending-deploy",
          "status": "implemented-pending-deploy",
          "path": "change-slices/CS-002-ingest-confirmation-submitted-at/",
          "implementationScope": "Only supabase/functions/ingest-confirmation/index.ts (select adds ryder_submitted_at; ryder_submitted_at set only when empty). ADLC records under adlc/",
          "validationScope": "Direct: deno check --no-lock supabase/functions/ingest-confirmation/index.ts (passes); TS-04-api-contract manual DEV check after deploy (pending); impacted regression: git status --short / git diff --stat show only this portal file",
          "selectedStackOrToolFamily": "Supabase Edge Functions Deno TypeScript (backend-node-typescript, Deno variant); Deno 2.9.7 deno check; manual DEV HTTP check",
          "owner": "full-stack-feature-implementer (change); developer (deploy); qa-engineer (retest)",
          "nextAction": "Deploy to DEV; 05.05 retest TS-04-api-contract; PROD with -Target prod after approval; 05.08 then 09.02"
        }
      ],
      "remediationWorkItems": [
        {
          "id": "remediation:REM-001",
          "displayId": "03.05.REM-001",
          "remediationId": "REM-001",
          "defectIds": "DEF-001",
          "affectedSlice": "S03",
          "failedTestSlices": "TS-01",
          "capabilities": "unit-validation",
          "selectedStackOrToolFamily": "frontend-react; Vitest 3 + jsdom",
          "decision": "accepted-risk (fix path if reopened: fix-existing-slice)",
          "readiness": "waived",
          "status": "waived",
          "path": "remediations/REM-001/",
          "lowLevelDesignPath": "remediations/REM-001/low-level-design.md",
          "promptPath": "remediations/REM-001/prompt.md",
          "evidencePath": "remediations/REM-001/remediation-evidence.md",
          "retestTestSlices": "TS-01",
          "notes": "src/tokens.js add Ready for Payment label",
          "nextAction": "Confirm governance disposition remains valid."
        },
        {
          "id": "remediation:REM-002",
          "displayId": "03.05.REM-002",
          "remediationId": "REM-002",
          "defectIds": "DEF-002",
          "affectedSlice": "S05",
          "failedTestSlices": "TS-01",
          "capabilities": "unit-validation",
          "selectedStackOrToolFamily": "frontend-react; Vitest 3 + jsdom",
          "decision": "accepted-risk (fix-existing-slice if reopened)",
          "readiness": "waived",
          "status": "waived",
          "path": "remediations/REM-002/",
          "lowLevelDesignPath": "remediations/REM-002/low-level-design.md",
          "promptPath": "remediations/REM-002/prompt.md",
          "evidencePath": "remediations/REM-002/remediation-evidence.md",
          "retestTestSlices": "TS-01",
          "notes": "src/hooks/useDateRange.js:19 local date format",
          "nextAction": "Confirm governance disposition remains valid."
        },
        {
          "id": "remediation:REM-003",
          "displayId": "03.05.REM-003",
          "remediationId": "REM-003",
          "defectIds": "DEF-003",
          "affectedSlice": "S08",
          "failedTestSlices": "TS-03",
          "capabilities": "unit-validation, data-quality-validation",
          "selectedStackOrToolFamily": "backend Deno TypeScript (backend-node-typescript, Deno variant); deno test",
          "decision": "accepted-risk (fix-existing-slice if reopened)",
          "readiness": "waived",
          "status": "waived",
          "path": "remediations/REM-003/",
          "lowLevelDesignPath": "remediations/REM-003/low-level-design.md",
          "promptPath": "remediations/REM-003/prompt.md",
          "evidencePath": "remediations/REM-003/remediation-evidence.md",
          "retestTestSlices": "TS-03",
          "notes": "_shared/mailParse.ts quote marker at index 0",
          "nextAction": "Confirm governance disposition remains valid."
        },
        {
          "id": "remediation:REM-004",
          "displayId": "03.05.REM-004",
          "remediationId": "REM-004",
          "defectIds": "DEF-004",
          "affectedSlice": "S01",
          "failedTestSlices": "TS-06, TS-05",
          "capabilities": "accessibility-validation, browser-e2e-validation",
          "selectedStackOrToolFamily": "frontend-react; axe-core via playwright-core, local Chromium",
          "decision": "accepted-risk (fix-existing-slice if reopened)",
          "readiness": "waived",
          "status": "waived",
          "path": "remediations/REM-004/",
          "lowLevelDesignPath": "remediations/REM-004/low-level-design.md",
          "promptPath": "remediations/REM-004/prompt.md",
          "evidencePath": "remediations/REM-004/remediation-evidence.md",
          "retestTestSlices": "TS-06, TS-05, TS-07",
          "notes": "src/pages/Login.jsx accessible name, labels, contrast",
          "nextAction": "Confirm governance disposition remains valid."
        },
        {
          "id": "remediation:REM-005",
          "displayId": "03.05.REM-005",
          "remediationId": "REM-005",
          "defectIds": "DEF-005",
          "affectedSlice": "S08",
          "failedTestSlices": "TS-03",
          "capabilities": "unit-validation",
          "selectedStackOrToolFamily": "backend Deno TypeScript; deno test",
          "decision": "accepted-risk (fix-existing-slice if reopened)",
          "readiness": "waived",
          "status": "waived",
          "path": "remediations/REM-005/",
          "lowLevelDesignPath": "remediations/REM-005/low-level-design.md",
          "promptPath": "remediations/REM-005/prompt.md",
          "evidencePath": "remediations/REM-005/remediation-evidence.md",
          "retestTestSlices": "TS-03",
          "notes": "_shared/mailParse.ts:4 decode order",
          "nextAction": "Confirm governance disposition remains valid."
        },
        {
          "id": "remediation:REM-006",
          "displayId": "03.05.REM-006",
          "remediationId": "REM-006",
          "defectIds": "DEF-006",
          "affectedSlice": "S00 (consumers S04, S06, S10)",
          "failedTestSlices": "TS-04",
          "capabilities": "security-validation, api-contract-validation",
          "selectedStackOrToolFamily": "datastore-postgres (Supabase Postgres migration SQL); manual anon-key probe",
          "decision": "accepted-risk (fix-existing-slice if reopened)",
          "readiness": "waived",
          "status": "waived",
          "path": "remediations/REM-006/",
          "lowLevelDesignPath": "remediations/REM-006/low-level-design.md",
          "promptPath": "remediations/REM-006/prompt.md",
          "evidencePath": "remediations/REM-006/remediation-evidence.md",
          "retestTestSlices": "TS-04, TS-05",
          "notes": "Critical; security_invoker + revoke anon on four views, DEV first",
          "nextAction": "Confirm governance disposition remains valid."
        },
        {
          "id": "remediation:REM-007",
          "displayId": "03.05.REM-007",
          "remediationId": "REM-007",
          "defectIds": "DEF-007",
          "affectedSlice": "S13",
          "failedTestSlices": "TS-04",
          "capabilities": "security-validation, api-contract-validation",
          "selectedStackOrToolFamily": "backend Deno TypeScript; deno test guard + DEV probe",
          "decision": "accepted-risk (fix-existing-slice if reopened)",
          "readiness": "waived",
          "status": "waived",
          "path": "remediations/REM-007/",
          "lowLevelDesignPath": "remediations/REM-007/low-level-design.md",
          "promptPath": "remediations/REM-007/prompt.md",
          "evidencePath": "remediations/REM-007/remediation-evidence.md",
          "retestTestSlices": "TS-04",
          "notes": "High; ingest-* unsigned role claim",
          "nextAction": "Confirm governance disposition remains valid."
        },
        {
          "id": "remediation:REM-008",
          "displayId": "03.05.REM-008",
          "remediationId": "REM-008",
          "defectIds": "DEF-008",
          "affectedSlice": "S00",
          "failedTestSlices": "TS-04, TS-08",
          "capabilities": "security-validation, build/static gate",
          "selectedStackOrToolFamily": "npm dependency set (frontend-react); npm audit, vite build",
          "decision": "accepted-risk (fix-existing-slice if reopened)",
          "readiness": "waived",
          "status": "waived",
          "path": "remediations/REM-008/",
          "lowLevelDesignPath": "remediations/REM-008/low-level-design.md",
          "promptPath": "remediations/REM-008/prompt.md",
          "evidencePath": "remediations/REM-008/remediation-evidence.md",
          "retestTestSlices": "TS-04, TS-08",
          "notes": "Unused react-router-dom",
          "nextAction": "Confirm governance disposition remains valid."
        },
        {
          "id": "remediation:REM-009",
          "displayId": "03.05.REM-009",
          "remediationId": "REM-009",
          "defectIds": "DEF-009",
          "affectedSlice": "S13",
          "failedTestSlices": "none (found by S13 LLD review GAP-S13-02)",
          "capabilities": "api-contract-validation, data-quality-validation",
          "selectedStackOrToolFamily": "backend Deno TypeScript (backend-node-typescript, Deno variant); deno check; manual DEV HTTP check",
          "decision": "fix-existing-slice (client-approved 2026-12-14; CR-004 / CS-002)",
          "readiness": "fixed-pending-retest",
          "status": "fixed-pending-retest",
          "path": "remediations/REM-009/",
          "lowLevelDesignPath": "remediations/REM-009/low-level-design.md",
          "promptPath": "remediations/REM-009/prompt.md",
          "evidencePath": "remediations/REM-009/remediation-evidence.md",
          "retestTestSlices": "TS-04-api-contract",
          "notes": "ingest-confirmation/index.ts: keep an existing ryder_submitted_at; deploy pending (DEV first)",
          "nextAction": "Run 05.05 Execute Test Slice for impacted retest slices."
        }
      ],
      "metrics": [
        {
          "label": "activities",
          "value": "7"
        },
        {
          "label": "generated work items",
          "value": "2"
        },
        {
          "label": "remediations",
          "value": "9"
        },
        {
          "label": "ready activities",
          "value": "5"
        },
        {
          "label": "artifacts present",
          "value": "10/10"
        },
        {
          "label": "handoffs",
          "value": "8"
        },
        {
          "label": "worklogs",
          "value": "8"
        },
        {
          "label": "traceability records",
          "value": "8"
        },
        {
          "label": "complete triplets",
          "value": "7"
        }
      ]
    },
    "04-build": {
      "id": "04-build",
      "name": "Build",
      "displayId": "04",
      "purpose": "Verify build, package, CI/CD, dependency, static-analysis, smoke, and environment readiness gates.",
      "status": "approved",
      "artifacts": [
        {
          "stageId": "04-build",
          "artifactKey": "build-quality-gate",
          "fileName": "build-quality-gate.md",
          "path": "stages/build/build-quality-gate.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "04-build",
          "artifactKey": "build-readiness",
          "fileName": "build-readiness.md",
          "path": "stages/build/build-readiness.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "04-build",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/build/latest-run.md",
          "required": false,
          "status": "present"
        }
      ],
      "handoffs": [
        {
          "stageId": "04-build",
          "fileName": "full-stack-feature-implementer-handoff.md",
          "path": "stages/build/agent-run-record/2026-12-14T15-26-00+05-30/full-stack-feature-implementer-handoff.md",
          "status": "present"
        }
      ],
      "worklogs": [
        {
          "stageId": "04-build",
          "fileName": "full-stack-feature-implementer-worklog.md",
          "path": "stages/build/agent-run-record/2026-12-14T15-26-00+05-30/full-stack-feature-implementer-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T15:26:00+05:30",
            "endTime": "2026-12-14T15:32:00+05:30",
            "elapsed": "6m",
            "totalTokens": "not exposed by the runtime"
          }
        }
      ],
      "traceabilities": [
        {
          "stageId": "04-build",
          "fileName": "full-stack-feature-implementer-traceability.md",
          "path": "stages/build/agent-run-record/2026-12-14T15-26-00+05-30/full-stack-feature-implementer-traceability.md",
          "status": "present"
        }
      ],
      "gates": [
        {
          "key": "04-build-draft-ready",
          "label": "Build baseline exists",
          "required": true,
          "status": "pass",
          "evidence": "build-readiness"
        },
        {
          "key": "04-build-overlay-review",
          "label": "Build overlay obligations reviewed",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "0"
        },
        {
          "label": "ready activities",
          "value": "0"
        },
        {
          "label": "artifacts present",
          "value": "3/3"
        },
        {
          "label": "handoffs",
          "value": "1"
        },
        {
          "label": "worklogs",
          "value": "1"
        },
        {
          "label": "traceability records",
          "value": "1"
        },
        {
          "label": "complete triplets",
          "value": "1"
        }
      ]
    },
    "05-test": {
      "id": "05-test",
      "name": "Test",
      "displayId": "05",
      "purpose": "Execute the ADLC Test phase through QA planning, test case design, data/environment readiness, repeatable test-slice planning, automation implementation, test-slice execution, and defect triage, remediation handoff, and evidence/exit reporting.",
      "status": "approved",
      "artifacts": [
        {
          "stageId": "05-test",
          "artifactKey": "change-validation-rollup",
          "fileName": "change-validation-rollup.md",
          "path": "stages/test/change-validation/change-validation-rollup.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/test/change-validation/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "defect-register",
          "fileName": "defect-register.md",
          "path": "stages/test/defect-register.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/test/defect-triage/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "remediation-plan",
          "fileName": "remediation-plan.md",
          "path": "stages/test/defect-triage/remediation-plan.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/test/qa-evidence-exit/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "qa-status-dashboard",
          "fileName": "qa-status-dashboard.md",
          "path": "stages/test/qa-status-dashboard.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/test/test-case-design/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-case-catalog",
          "fileName": "test-case-catalog.md",
          "path": "stages/test/test-case-design/test-case-catalog.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/test/test-data-environment/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-data-environment-readiness",
          "fileName": "test-data-environment-readiness.md",
          "path": "stages/test/test-data-environment/test-data-environment-readiness.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-exit-report",
          "fileName": "test-exit-report.md",
          "path": "stages/test/test-exit-report.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/test/test-planning/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-plan",
          "fileName": "test-plan.md",
          "path": "stages/test/test-planning/test-plan.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-automation-record",
          "fileName": "test-automation-record.md",
          "path": "stages/test/test-slices/TS-01-frontend-unit/test-automation-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-execution-record",
          "fileName": "test-execution-record.md",
          "path": "stages/test/test-slices/TS-01-frontend-unit/test-execution-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-slice-plan",
          "fileName": "test-slice-plan.md",
          "path": "stages/test/test-slices/TS-01-frontend-unit/test-slice-plan.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-automation-record",
          "fileName": "test-automation-record.md",
          "path": "stages/test/test-slices/TS-02-frontend-component/test-automation-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-execution-record",
          "fileName": "test-execution-record.md",
          "path": "stages/test/test-slices/TS-02-frontend-component/test-execution-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-slice-plan",
          "fileName": "test-slice-plan.md",
          "path": "stages/test/test-slices/TS-02-frontend-component/test-slice-plan.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-automation-record",
          "fileName": "test-automation-record.md",
          "path": "stages/test/test-slices/TS-03-backend-unit/test-automation-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-execution-record",
          "fileName": "test-execution-record.md",
          "path": "stages/test/test-slices/TS-03-backend-unit/test-execution-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-slice-plan",
          "fileName": "test-slice-plan.md",
          "path": "stages/test/test-slices/TS-03-backend-unit/test-slice-plan.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-automation-record",
          "fileName": "test-automation-record.md",
          "path": "stages/test/test-slices/TS-04-api-contract/test-automation-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-execution-record",
          "fileName": "test-execution-record.md",
          "path": "stages/test/test-slices/TS-04-api-contract/test-execution-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-slice-plan",
          "fileName": "test-slice-plan.md",
          "path": "stages/test/test-slices/TS-04-api-contract/test-slice-plan.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-automation-record",
          "fileName": "test-automation-record.md",
          "path": "stages/test/test-slices/TS-05-browser-e2e-smoke/test-automation-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-execution-record",
          "fileName": "test-execution-record.md",
          "path": "stages/test/test-slices/TS-05-browser-e2e-smoke/test-execution-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-slice-plan",
          "fileName": "test-slice-plan.md",
          "path": "stages/test/test-slices/TS-05-browser-e2e-smoke/test-slice-plan.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-automation-record",
          "fileName": "test-automation-record.md",
          "path": "stages/test/test-slices/TS-06-accessibility/test-automation-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-execution-record",
          "fileName": "test-execution-record.md",
          "path": "stages/test/test-slices/TS-06-accessibility/test-execution-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-slice-plan",
          "fileName": "test-slice-plan.md",
          "path": "stages/test/test-slices/TS-06-accessibility/test-slice-plan.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-automation-record",
          "fileName": "test-automation-record.md",
          "path": "stages/test/test-slices/TS-07-visual-parity/test-automation-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-execution-record",
          "fileName": "test-execution-record.md",
          "path": "stages/test/test-slices/TS-07-visual-parity/test-execution-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-slice-plan",
          "fileName": "test-slice-plan.md",
          "path": "stages/test/test-slices/TS-07-visual-parity/test-slice-plan.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-automation-record",
          "fileName": "test-automation-record.md",
          "path": "stages/test/test-slices/TS-08-build-static-gate/test-automation-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-execution-record",
          "fileName": "test-execution-record.md",
          "path": "stages/test/test-slices/TS-08-build-static-gate/test-execution-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-slice-plan",
          "fileName": "test-slice-plan.md",
          "path": "stages/test/test-slices/TS-08-build-static-gate/test-slice-plan.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/test/test-slices/automation/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/test/test-slices/execution/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-slice-index",
          "fileName": "test-slice-index.md",
          "path": "stages/test/test-slices/test-slice-index.md",
          "required": true,
          "status": "present"
        }
      ],
      "handoffs": [
        {
          "stageId": "05-test",
          "fileName": "qa-architect-handoff.md",
          "path": "stages/test/change-validation/agent-run-record/2026-12-14T15-18-00+05-30/qa-architect-handoff.md",
          "status": "present"
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-handoff.md",
          "path": "stages/test/defect-triage/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-handoff.md",
          "status": "present"
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-handoff.md",
          "path": "stages/test/qa-evidence-exit/agent-run-record/2026-12-14T16-40-00+05-30/qa-architect-handoff.md",
          "status": "present"
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-handoff.md",
          "path": "stages/test/test-case-design/agent-run-record/2026-12-14T15-05-00+05-30/qa-architect-handoff.md",
          "status": "present"
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-handoff.md",
          "path": "stages/test/test-data-environment/agent-run-record/2026-12-14T15-10-00+05-30/qa-architect-handoff.md",
          "status": "present"
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-handoff.md",
          "path": "stages/test/test-planning/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-handoff.md",
          "status": "present"
        },
        {
          "stageId": "05-test",
          "fileName": "qa-automation-engineer-handoff.md",
          "path": "stages/test/test-slices/automation/agent-run-record/2026-12-14T15-15-00+05-30/qa-automation-engineer-handoff.md",
          "status": "present"
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-handoff.md",
          "path": "stages/test/test-slices/execution/agent-run-record/2026-12-14T15-20-00+05-30/qa-architect-handoff.md",
          "status": "present"
        }
      ],
      "worklogs": [
        {
          "stageId": "05-test",
          "fileName": "qa-architect-worklog.md",
          "path": "stages/test/change-validation/agent-run-record/2026-12-14T15-18-00+05-30/qa-architect-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T15:18:00+05:30",
            "endTime": "2026-12-14T15:21:30+05:30",
            "elapsed": "3m 30s",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-worklog.md",
          "path": "stages/test/defect-triage/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T15:00:00+05:30",
            "endTime": "2026-12-14T15:08:00+05:30",
            "elapsed": "about 8 minutes (document authoring; no code execution against the portal)",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-worklog.md",
          "path": "stages/test/qa-evidence-exit/agent-run-record/2026-12-14T16-40-00+05-30/qa-architect-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T15:05:00+05:30",
            "endTime": "2026-12-14T15:16:00+05:30 (wall clock)",
            "elapsed": "about 11 minutes wall clock. The run id and the Last updated stamps (16:40) are sequence labels placed after the 05.05 (15-20), change-validation (15-18) and DEF-009 register (16-30) labels, not wall-clock times; the harness rerun happened at 15:09 wall clock",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-worklog.md",
          "path": "stages/test/test-case-design/agent-run-record/2026-12-14T15-05-00+05-30/qa-architect-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T15:00:00+05:30",
            "endTime": "2026-12-14T15:05:00+05:30",
            "elapsed": "about 5 to 8 minutes",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-worklog.md",
          "path": "stages/test/test-data-environment/agent-run-record/2026-12-14T15-10-00+05-30/qa-architect-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T15:05:00+05:30",
            "endTime": "2026-12-14T15:10:00+05:30",
            "elapsed": "about 5 to 8 minutes",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-worklog.md",
          "path": "stages/test/test-planning/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:52:00+05:30",
            "endTime": "2026-12-14T15:00:00+05:30",
            "elapsed": "about 5 to 8 minutes",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "05-test",
          "fileName": "qa-automation-engineer-worklog.md",
          "path": "stages/test/test-slices/automation/agent-run-record/2026-12-14T15-15-00+05-30/qa-automation-engineer-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T15:10:00+05:30",
            "endTime": "2026-12-14T15:15:00+05:30",
            "elapsed": "about 5 to 8 minutes",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-worklog.md",
          "path": "stages/test/test-slices/execution/agent-run-record/2026-12-14T15-20-00+05-30/qa-architect-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:55:57+05:30",
            "endTime": "2026-12-14T15:20:00+05:30",
            "elapsed": "about 24 minutes including harness runs",
            "totalTokens": "not exposed by the runtime"
          }
        }
      ],
      "traceabilities": [
        {
          "stageId": "05-test",
          "fileName": "qa-architect-traceability.md",
          "path": "stages/test/change-validation/agent-run-record/2026-12-14T15-18-00+05-30/qa-architect-traceability.md",
          "status": "present"
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-traceability.md",
          "path": "stages/test/defect-triage/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-traceability.md",
          "status": "present"
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-traceability.md",
          "path": "stages/test/qa-evidence-exit/agent-run-record/2026-12-14T16-40-00+05-30/qa-architect-traceability.md",
          "status": "present"
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-traceability.md",
          "path": "stages/test/test-case-design/agent-run-record/2026-12-14T15-05-00+05-30/qa-architect-traceability.md",
          "status": "present"
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-traceability.md",
          "path": "stages/test/test-data-environment/agent-run-record/2026-12-14T15-10-00+05-30/qa-architect-traceability.md",
          "status": "present"
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-traceability.md",
          "path": "stages/test/test-planning/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-traceability.md",
          "status": "present"
        },
        {
          "stageId": "05-test",
          "fileName": "qa-automation-engineer-traceability.md",
          "path": "stages/test/test-slices/automation/agent-run-record/2026-12-14T15-15-00+05-30/qa-automation-engineer-traceability.md",
          "status": "present"
        },
        {
          "stageId": "05-test",
          "fileName": "qa-architect-traceability.md",
          "path": "stages/test/test-slices/execution/agent-run-record/2026-12-14T15-20-00+05-30/qa-architect-traceability.md",
          "status": "present"
        }
      ],
      "gates": [
        {
          "key": "05-test-plan-ready",
          "label": "Test plan exists",
          "required": true,
          "status": "pass",
          "evidence": "test-plan"
        },
        {
          "key": "05-test-case-catalog-ready",
          "label": "Test case catalog exists",
          "required": true,
          "status": "pass",
          "evidence": "test-case-catalog"
        },
        {
          "key": "05-test-data-environment-ready",
          "label": "Test data and environment readiness exists",
          "required": true,
          "status": "pass",
          "evidence": "test-data-environment-readiness"
        },
        {
          "key": "05-test-slice-index-ready",
          "label": "Test slice index exists",
          "required": true,
          "status": "pass",
          "evidence": "test-slice-index"
        },
        {
          "key": "05-test-qa-status-ready",
          "label": "QA status dashboard exists",
          "required": true,
          "status": "pass",
          "evidence": "qa-status-dashboard"
        },
        {
          "key": "05-test-exit-ready",
          "label": "Test exit report exists",
          "required": true,
          "status": "pass",
          "evidence": "test-exit-report"
        },
        {
          "key": "05-test-overlay-review",
          "label": "QA evidence and defect disposition reviewed",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [
        {
          "id": "05-1-test-planning",
          "displayId": "05.01",
          "name": "Test Planning",
          "purpose": "Plan independent QA validation scope, entry/exit criteria, risk priorities, capability coverage, and evidence expectations.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "test-plan",
              "fileName": "test-plan.md",
              "path": "stages/test/test-planning/test-plan.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-handoff.md",
              "path": "stages/test/test-planning/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-worklog.md",
              "path": "stages/test/test-planning/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T14:52:00+05:30",
                "endTime": "2026-12-14T15:00:00+05:30",
                "elapsed": "about 5 to 8 minutes",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-traceability.md",
              "path": "stages/test/test-planning/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/test/test-planning/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/test/test-planning/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "05-05-1-test-planning-test-plan-ready",
              "label": "test-plan exists",
              "required": true,
              "status": "pass",
              "evidence": "test-plan"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "05-2-test-case-and-slice-planning",
          "displayId": "05.02",
          "name": "Test Case And Slice Planning",
          "purpose": "Create the independent QA test case catalog and package test cases into stable executable test slices.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "test-case-catalog",
              "fileName": "test-case-catalog.md",
              "path": "stages/test/test-case-design/test-case-catalog.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "05-test",
              "artifactKey": "defect-register",
              "fileName": "defect-register.md",
              "path": "stages/test/defect-register.md",
              "required": false,
              "status": "present"
            },
            {
              "stageId": "05-test",
              "artifactKey": "qa-status-dashboard",
              "fileName": "qa-status-dashboard.md",
              "path": "stages/test/qa-status-dashboard.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "05-test",
              "artifactKey": "test-slice-index",
              "fileName": "test-slice-index.md",
              "path": "stages/test/test-slices/test-slice-index.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-handoff.md",
              "path": "stages/test/test-case-design/agent-run-record/2026-12-14T15-05-00+05-30/qa-architect-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-worklog.md",
              "path": "stages/test/test-case-design/agent-run-record/2026-12-14T15-05-00+05-30/qa-architect-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T15:00:00+05:30",
                "endTime": "2026-12-14T15:05:00+05:30",
                "elapsed": "about 5 to 8 minutes",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-traceability.md",
              "path": "stages/test/test-case-design/agent-run-record/2026-12-14T15-05-00+05-30/qa-architect-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/test/test-case-design/agent-run-record/2026-12-14T15-05-00+05-30/qa-architect-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/test/test-case-design/agent-run-record/2026-12-14T15-05-00+05-30/qa-architect-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "05-2-test-case-catalog-ready",
              "label": "Test Case Catalog exists",
              "required": true,
              "status": "pass",
              "evidence": "test-case-catalog"
            },
            {
              "key": "05-2-test-slice-index-ready",
              "label": "Test Slice Index exists",
              "required": true,
              "status": "pass",
              "evidence": "test-slice-index"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "05-3-test-data-environment-readiness",
          "displayId": "05.03",
          "name": "Test Data And Environment Readiness",
          "purpose": "Confirm QA data, personas, browser/tool setup, environments, dependency access, and evidence capture readiness.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "test-data-environment-readiness",
              "fileName": "test-data-environment-readiness.md",
              "path": "stages/test/test-data-environment/test-data-environment-readiness.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-handoff.md",
              "path": "stages/test/test-data-environment/agent-run-record/2026-12-14T15-10-00+05-30/qa-architect-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-worklog.md",
              "path": "stages/test/test-data-environment/agent-run-record/2026-12-14T15-10-00+05-30/qa-architect-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T15:05:00+05:30",
                "endTime": "2026-12-14T15:10:00+05:30",
                "elapsed": "about 5 to 8 minutes",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-traceability.md",
              "path": "stages/test/test-data-environment/agent-run-record/2026-12-14T15-10-00+05-30/qa-architect-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/test/test-data-environment/agent-run-record/2026-12-14T15-10-00+05-30/qa-architect-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/test/test-data-environment/agent-run-record/2026-12-14T15-10-00+05-30/qa-architect-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "05-05-3-test-data-environment-readiness-test-data-environment-readiness-ready",
              "label": "test-data-environment-readiness exists",
              "required": true,
              "status": "pass",
              "evidence": "test-data-environment-readiness"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "05-4-implement-test-slice-automation",
          "displayId": "05.04",
          "name": "Implement Test Slice Automation",
          "purpose": "Create or refresh automation assets for one selected test slice without claiming formal execution evidence.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "test-slice-index",
              "fileName": "test-slice-index.md",
              "path": "stages/test/test-slices/test-slice-index.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "05-test",
              "artifactKey": "defect-register",
              "fileName": "defect-register.md",
              "path": "stages/test/defect-register.md",
              "required": false,
              "status": "present"
            },
            {
              "stageId": "05-test",
              "artifactKey": "qa-status-dashboard",
              "fileName": "qa-status-dashboard.md",
              "path": "stages/test/qa-status-dashboard.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "05-test",
              "fileName": "qa-automation-engineer-handoff.md",
              "path": "stages/test/test-slices/automation/agent-run-record/2026-12-14T15-15-00+05-30/qa-automation-engineer-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "05-test",
              "fileName": "qa-automation-engineer-worklog.md",
              "path": "stages/test/test-slices/automation/agent-run-record/2026-12-14T15-15-00+05-30/qa-automation-engineer-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T15:10:00+05:30",
                "endTime": "2026-12-14T15:15:00+05:30",
                "elapsed": "about 5 to 8 minutes",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "05-test",
              "fileName": "qa-automation-engineer-traceability.md",
              "path": "stages/test/test-slices/automation/agent-run-record/2026-12-14T15-15-00+05-30/qa-automation-engineer-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/test/test-slices/automation/agent-run-record/2026-12-14T15-15-00+05-30/qa-automation-engineer-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/test/test-slices/automation/agent-run-record/2026-12-14T15-15-00+05-30/qa-automation-engineer-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "05-4-test-slice-automation-ready",
              "label": "Implement Test Slice Automation artifact exists",
              "required": true,
              "status": "blocked",
              "evidence": "test-automation-record"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "05-5-execute-test-slice",
          "displayId": "05.05",
          "name": "Execute Test Slice",
          "purpose": "Execute or reconcile one selected test slice and update evidence, defects, retest status, and QA rollups.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "test-slice-index",
              "fileName": "test-slice-index.md",
              "path": "stages/test/test-slices/test-slice-index.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "05-test",
              "artifactKey": "defect-register",
              "fileName": "defect-register.md",
              "path": "stages/test/defect-register.md",
              "required": false,
              "status": "present"
            },
            {
              "stageId": "05-test",
              "artifactKey": "qa-status-dashboard",
              "fileName": "qa-status-dashboard.md",
              "path": "stages/test/qa-status-dashboard.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-handoff.md",
              "path": "stages/test/test-slices/execution/agent-run-record/2026-12-14T15-20-00+05-30/qa-architect-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-worklog.md",
              "path": "stages/test/test-slices/execution/agent-run-record/2026-12-14T15-20-00+05-30/qa-architect-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T14:55:57+05:30",
                "endTime": "2026-12-14T15:20:00+05:30",
                "elapsed": "about 24 minutes including harness runs",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-traceability.md",
              "path": "stages/test/test-slices/execution/agent-run-record/2026-12-14T15-20-00+05-30/qa-architect-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/test/test-slices/execution/agent-run-record/2026-12-14T15-20-00+05-30/qa-architect-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/test/test-slices/execution/agent-run-record/2026-12-14T15-20-00+05-30/qa-architect-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "05-5-test-slice-execution-ready",
              "label": "Execute Test Slice artifact exists",
              "required": true,
              "status": "blocked",
              "evidence": "test-execution-record"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "05-6-defect-triage-remediation-planning",
          "displayId": "05.06",
          "name": "Defect Triage And Remediation Planning",
          "purpose": "Group test failures by affected implementation slice, decide remediation disposition, and define retest handoff.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "remediation-plan",
              "fileName": "remediation-plan.md",
              "path": "stages/test/defect-triage/remediation-plan.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "05-test",
              "artifactKey": "defect-register",
              "fileName": "defect-register.md",
              "path": "stages/test/defect-register.md",
              "required": false,
              "status": "present"
            },
            {
              "stageId": "05-test",
              "artifactKey": "qa-status-dashboard",
              "fileName": "qa-status-dashboard.md",
              "path": "stages/test/qa-status-dashboard.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-handoff.md",
              "path": "stages/test/defect-triage/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-worklog.md",
              "path": "stages/test/defect-triage/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T15:00:00+05:30",
                "endTime": "2026-12-14T15:08:00+05:30",
                "elapsed": "about 8 minutes (document authoring; no code execution against the portal)",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-traceability.md",
              "path": "stages/test/defect-triage/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/test/defect-triage/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/test/defect-triage/agent-run-record/2026-12-14T15-00-00+05-30/qa-architect-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "05-6-defect-triage-ready",
              "label": "Defect triage and remediation plan ready",
              "required": true,
              "status": "pass",
              "evidence": "remediation-plan"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "05-7-qa-evidence-exit",
          "displayId": "05.07",
          "name": "QA Evidence And Exit Report",
          "purpose": "Consolidate test execution, defect triage, remediation, retest evidence, defect posture, waivers, and QA exit recommendation.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "qa-status-dashboard",
              "fileName": "qa-status-dashboard.md",
              "path": "stages/test/qa-status-dashboard.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "05-test",
              "artifactKey": "test-exit-report",
              "fileName": "test-exit-report.md",
              "path": "stages/test/test-exit-report.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "05-test",
              "artifactKey": "defect-register",
              "fileName": "defect-register.md",
              "path": "stages/test/defect-register.md",
              "required": false,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-handoff.md",
              "path": "stages/test/qa-evidence-exit/agent-run-record/2026-12-14T16-40-00+05-30/qa-architect-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-worklog.md",
              "path": "stages/test/qa-evidence-exit/agent-run-record/2026-12-14T16-40-00+05-30/qa-architect-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T15:05:00+05:30",
                "endTime": "2026-12-14T15:16:00+05:30 (wall clock)",
                "elapsed": "about 11 minutes wall clock. The run id and the Last updated stamps (16:40) are sequence labels placed after the 05.05 (15-20), change-validation (15-18) and DEF-009 register (16-30) labels, not wall-clock times; the harness rerun happened at 15:09 wall clock",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-traceability.md",
              "path": "stages/test/qa-evidence-exit/agent-run-record/2026-12-14T16-40-00+05-30/qa-architect-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/test/qa-evidence-exit/agent-run-record/2026-12-14T16-40-00+05-30/qa-architect-handoff.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/test/qa-evidence-exit/agent-run-record/2026-12-14T16-40-00+05-30/qa-architect-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "05-7-qa-evidence-exit-ready",
              "label": "QA evidence and exit report ready",
              "required": true,
              "status": "pass",
              "evidence": "test-exit-report"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "change-validation",
          "displayId": "05.08",
          "name": "Change Validation",
          "purpose": "Reconcile direct validation and impacted regression for implemented change slices.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "change-validation-rollup",
              "fileName": "change-validation-rollup.md",
              "path": "stages/test/change-validation/change-validation-rollup.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-handoff.md",
              "path": "stages/test/change-validation/agent-run-record/2026-12-14T15-18-00+05-30/qa-architect-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-worklog.md",
              "path": "stages/test/change-validation/agent-run-record/2026-12-14T15-18-00+05-30/qa-architect-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T15:18:00+05:30",
                "endTime": "2026-12-14T15:21:30+05:30",
                "elapsed": "3m 30s",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "05-test",
              "fileName": "qa-architect-traceability.md",
              "path": "stages/test/change-validation/agent-run-record/2026-12-14T15-18-00+05-30/qa-architect-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/test/change-validation/agent-run-record/2026-12-14T15-18-00+05-30/qa-architect-worklog.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/test/change-validation/agent-run-record/2026-12-14T15-18-00+05-30/qa-architect-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "05.08-ready",
              "label": "Change Validation output exists",
              "required": true,
              "status": "pass",
              "evidence": "change-validation-rollup"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        }
      ],
      "generatedWorkItems": [
        {
          "id": "test-slice:TS-01-frontend-unit",
          "displayId": "05.04-05.05.TS-01-frontend-unit",
          "name": "Frontend pure-logic unit tests",
          "testSliceKey": "TS-01-frontend-unit",
          "screenOrState": "Frontend pure-logic unit tests",
          "feature": "COV-003, COV-004, COV-006, COV-010, COV-012, COV-018; REQ-003 to REQ-027 subset",
          "role": "unit-validation",
          "selectedStackOrToolFamily": "React / Vitest 5.1.2 + jsdom",
          "readiness": "ready",
          "status": "ready",
          "path": "stages/test/test-slices/TS-01-frontend-unit/test-slice-plan.md",
          "sliceKeys": "S00, S02, S03, S04, S05, S07, S09",
          "testCaseIds": "TC-001 to TC-014",
          "environment": "local Node 22, jsdom, offline",
          "automationStatus": "ready",
          "executionStatus": "failed",
          "defectIds": "DEF-001, DEF-002",
          "retestStatus": "waived",
          "nextAction": "Run 05.04 Implement Test Slice Automation for this test slice."
        },
        {
          "id": "test-slice:TS-02-frontend-component",
          "displayId": "05.04-05.05.TS-02-frontend-component",
          "name": "Shared UI component tests",
          "testSliceKey": "TS-02-frontend-component",
          "screenOrState": "Shared UI component tests",
          "feature": "REQ-001, REQ-007, REQ-011, REQ-013, REQ-014, NFR-003",
          "role": "component-validation",
          "selectedStackOrToolFamily": "React / Vitest + @testing-library/react 16.3.3",
          "readiness": "ready",
          "status": "ready",
          "path": "stages/test/test-slices/TS-02-frontend-component/test-slice-plan.md",
          "sliceKeys": "S00, S01, S04",
          "testCaseIds": "TC-015 to TC-024",
          "environment": "local Node 22, jsdom, offline",
          "automationStatus": "ready",
          "executionStatus": "passed",
          "defectIds": "none",
          "retestStatus": "not-required",
          "nextAction": "Run 05.04 Implement Test Slice Automation for this test slice."
        },
        {
          "id": "test-slice:TS-03-backend-unit",
          "displayId": "05.04-05.05.TS-03-backend-unit",
          "name": "Edge-function shared module unit + data-quality tests",
          "testSliceKey": "TS-03-backend-unit",
          "screenOrState": "Edge-function shared module unit + data-quality tests",
          "feature": "COV-004, COV-005, COV-008, COV-013, COV-016, COV-017; REQ-004, REQ-005, REQ-010, REQ-020, REQ-024, REQ-025, NFR-004",
          "role": "unit-validation; data-quality-validation; security-validation",
          "selectedStackOrToolFamily": "Deno TypeScript / deno test 2.9.7",
          "readiness": "ready",
          "status": "ready",
          "path": "stages/test/test-slices/TS-03-backend-unit/test-slice-plan.md",
          "sliceKeys": "S02, S06, S08",
          "testCaseIds": "TC-025 to TC-035",
          "environment": "local Deno, offline",
          "automationStatus": "ready",
          "executionStatus": "failed",
          "defectIds": "DEF-003, DEF-005",
          "retestStatus": "waived",
          "nextAction": "Run 05.04 Implement Test Slice Automation for this test slice."
        },
        {
          "id": "test-slice:TS-04-api-contract",
          "displayId": "05.04-05.05.TS-04-api-contract",
          "name": "Auth guard and request contract checks + reconciled security probes",
          "testSliceKey": "TS-04-api-contract",
          "screenOrState": "Auth guard and request contract checks + reconciled security probes",
          "feature": "COV-011, COV-021, COV-022; REQ-023 to REQ-028, REQ-033, NFR-001, NFR-008",
          "role": "api-contract-validation; security-validation",
          "selectedStackOrToolFamily": "Deno TypeScript / deno test; reconciled review and probe",
          "readiness": "ready",
          "status": "ready",
          "path": "stages/test/test-slices/TS-04-api-contract/test-slice-plan.md",
          "sliceKeys": "S00, S01, S08, S09, S13",
          "testCaseIds": "TC-036 to TC-041",
          "environment": "local Deno, offline; DEV for TC-041",
          "automationStatus": "ready",
          "executionStatus": "failed",
          "defectIds": "DEF-006, DEF-007",
          "retestStatus": "waived",
          "nextAction": "Run 05.04 Implement Test Slice Automation for this test slice."
        },
        {
          "id": "test-slice:TS-05-browser-e2e-smoke",
          "displayId": "05.04-05.05.TS-05-browser-e2e-smoke",
          "name": "Unauthenticated login smoke in Chromium",
          "testSliceKey": "TS-05-browser-e2e-smoke",
          "screenOrState": "Unauthenticated login smoke in Chromium",
          "feature": "COV-001, COV-002; REQ-001, REQ-002, NFR-001, NFR-002; FLOW-001",
          "role": "browser-e2e-validation",
          "selectedStackOrToolFamily": "browser / playwright-core 1.62.1 + Chromium rev 1234",
          "readiness": "ready",
          "status": "ready",
          "path": "stages/test/test-slices/TS-05-browser-e2e-smoke/test-slice-plan.md",
          "sliceKeys": "S01",
          "testCaseIds": "TC-042 to TC-046",
          "environment": "local temp-dir portal build, 127.0.0.1 static server, Supabase writes aborted",
          "automationStatus": "ready",
          "executionStatus": "passed",
          "defectIds": "none",
          "retestStatus": "not-required",
          "nextAction": "Run 05.04 Implement Test Slice Automation for this test slice."
        },
        {
          "id": "test-slice:TS-06-accessibility",
          "displayId": "05.04-05.05.TS-06-accessibility",
          "name": "axe-core on the login screen",
          "testSliceKey": "TS-06-accessibility",
          "screenOrState": "axe-core on the login screen",
          "feature": "COV-001; SM-001; REQ-001",
          "role": "accessibility-validation",
          "selectedStackOrToolFamily": "browser / axe-core 4.14.1 via playwright-core",
          "readiness": "ready",
          "status": "ready",
          "path": "stages/test/test-slices/TS-06-accessibility/test-slice-plan.md",
          "sliceKeys": "S01",
          "testCaseIds": "TC-047 to TC-049",
          "environment": "same run as TS-05",
          "automationStatus": "ready",
          "executionStatus": "failed",
          "defectIds": "DEF-004",
          "retestStatus": "waived",
          "nextAction": "Run 05.04 Implement Test Slice Automation for this test slice."
        },
        {
          "id": "test-slice:TS-07-visual-parity",
          "displayId": "05.04-05.05.TS-07-visual-parity",
          "name": "Screen mock parity review",
          "testSliceKey": "TS-07-visual-parity",
          "screenOrState": "Screen mock parity review",
          "feature": "SM-001 to SM-011; NFR-002, NFR-003",
          "role": "visual-parity-validation",
          "selectedStackOrToolFamily": "browser / playwright-core screenshots + human review",
          "readiness": "ready",
          "status": "ready",
          "path": "stages/test/test-slices/TS-07-visual-parity/test-slice-plan.md",
          "sliceKeys": "S01 to S09 UI",
          "testCaseIds": "TC-050 to TC-061",
          "environment": "local screenshots; DEV for SM-002 to SM-011",
          "automationStatus": "ready",
          "executionStatus": "passed",
          "defectIds": "none",
          "retestStatus": "not-required",
          "nextAction": "Run 05.04 Implement Test Slice Automation for this test slice."
        },
        {
          "id": "test-slice:TS-08-build-static-gate",
          "displayId": "05.04-05.05.TS-08-build-static-gate",
          "name": "Build, lint baseline, deno check, dependency audit, fixture hygiene, portal-unchanged guard",
          "testSliceKey": "TS-08-build-static-gate",
          "screenOrState": "Build, lint baseline, deno check, dependency audit, fixture hygiene, portal-unchanged guard",
          "feature": "COV-024; NFR-004, NFR-008; CR-001",
          "role": "build/static gate; security-validation; test-data-management",
          "selectedStackOrToolFamily": "Vite 8, ESLint, deno check, npm audit, grep, git",
          "readiness": "ready",
          "status": "ready",
          "path": "stages/test/test-slices/TS-08-build-static-gate/test-slice-plan.md",
          "sliceKeys": "S00, S02, S06, S08, S09, CS-001",
          "testCaseIds": "TC-062 to TC-067",
          "environment": "local repo root (read-only commands)",
          "automationStatus": "ready",
          "executionStatus": "failed",
          "defectIds": "DEF-008",
          "retestStatus": "waived",
          "nextAction": "Run 05.04 Implement Test Slice Automation for this test slice."
        }
      ],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "8"
        },
        {
          "label": "generated work items",
          "value": "8"
        },
        {
          "label": "ready activities",
          "value": "8"
        },
        {
          "label": "artifacts present",
          "value": "41/41"
        },
        {
          "label": "handoffs",
          "value": "8"
        },
        {
          "label": "worklogs",
          "value": "8"
        },
        {
          "label": "traceability records",
          "value": "8"
        },
        {
          "label": "complete triplets",
          "value": "7"
        }
      ]
    },
    "06-deploy": {
      "id": "06-deploy",
      "name": "Deploy",
      "displayId": "06",
      "purpose": "Govern release readiness, deployment execution, rollback, configuration validation, data validation, and signoff.",
      "status": "approved",
      "artifacts": [
        {
          "stageId": "06-deploy",
          "artifactKey": "deployment-record",
          "fileName": "deployment-record.md",
          "path": "stages/deploy/deployment-record.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "06-deploy",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/deploy/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "06-deploy",
          "artifactKey": "release-readiness",
          "fileName": "release-readiness.md",
          "path": "stages/deploy/release-readiness.md",
          "required": true,
          "status": "present"
        }
      ],
      "handoffs": [
        {
          "stageId": "06-deploy",
          "fileName": "release-readiness-agent-handoff.md",
          "path": "stages/deploy/agent-run-record/2026-12-14T14-41-00+05-30/release-readiness-agent-handoff.md",
          "status": "present"
        }
      ],
      "worklogs": [
        {
          "stageId": "06-deploy",
          "fileName": "release-readiness-agent-worklog.md",
          "path": "stages/deploy/agent-run-record/2026-12-14T14-41-00+05-30/release-readiness-agent-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:36:00+05:30",
            "endTime": "2026-12-14T14:50:00+05:30",
            "elapsed": "about 14 minutes for the combined Deploy, Operate and Monitor run (shared session)",
            "totalTokens": "not exposed by the runtime"
          }
        }
      ],
      "traceabilities": [
        {
          "stageId": "06-deploy",
          "fileName": "release-readiness-agent-traceability.md",
          "path": "stages/deploy/agent-run-record/2026-12-14T14-41-00+05-30/release-readiness-agent-traceability.md",
          "status": "present"
        }
      ],
      "gates": [
        {
          "key": "06-deploy-draft-ready",
          "label": "Deploy baseline exists",
          "required": true,
          "status": "pass",
          "evidence": "release-readiness"
        },
        {
          "key": "06-deploy-overlay-review",
          "label": "Deploy overlay obligations reviewed",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "0"
        },
        {
          "label": "ready activities",
          "value": "0"
        },
        {
          "label": "artifacts present",
          "value": "3/3"
        },
        {
          "label": "handoffs",
          "value": "1"
        },
        {
          "label": "worklogs",
          "value": "1"
        },
        {
          "label": "traceability records",
          "value": "1"
        },
        {
          "label": "complete triplets",
          "value": "1"
        }
      ]
    },
    "07-operate": {
      "id": "07-operate",
      "name": "Operate",
      "displayId": "07",
      "purpose": "Govern production verification, support, incident handling, patching, maintenance, recovery, and SLA checks.",
      "status": "approved",
      "artifacts": [
        {
          "stageId": "07-operate",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/operate/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "07-operate",
          "artifactKey": "operating-model",
          "fileName": "operating-model.md",
          "path": "stages/operate/operating-model.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "07-operate",
          "artifactKey": "support-readiness",
          "fileName": "support-readiness.md",
          "path": "stages/operate/support-readiness.md",
          "required": false,
          "status": "present"
        }
      ],
      "handoffs": [
        {
          "stageId": "07-operate",
          "fileName": "operations-support-agent-handoff.md",
          "path": "stages/operate/agent-run-record/2026-12-14T14-41-00+05-30/operations-support-agent-handoff.md",
          "status": "present"
        }
      ],
      "worklogs": [
        {
          "stageId": "07-operate",
          "fileName": "operations-support-agent-worklog.md",
          "path": "stages/operate/agent-run-record/2026-12-14T14-41-00+05-30/operations-support-agent-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:36:00+05:30",
            "endTime": "2026-12-14T14:50:00+05:30",
            "elapsed": "about 14 minutes for the combined Deploy, Operate and Monitor run (shared session)",
            "totalTokens": "not exposed by the runtime"
          }
        }
      ],
      "traceabilities": [
        {
          "stageId": "07-operate",
          "fileName": "operations-support-agent-traceability.md",
          "path": "stages/operate/agent-run-record/2026-12-14T14-41-00+05-30/operations-support-agent-traceability.md",
          "status": "present"
        }
      ],
      "gates": [
        {
          "key": "07-operate-draft-ready",
          "label": "Operate baseline exists",
          "required": true,
          "status": "pass",
          "evidence": "operating-model"
        },
        {
          "key": "07-operate-overlay-review",
          "label": "Operate overlay obligations reviewed",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "0"
        },
        {
          "label": "ready activities",
          "value": "0"
        },
        {
          "label": "artifacts present",
          "value": "3/3"
        },
        {
          "label": "handoffs",
          "value": "1"
        },
        {
          "label": "worklogs",
          "value": "1"
        },
        {
          "label": "traceability records",
          "value": "1"
        },
        {
          "label": "complete triplets",
          "value": "1"
        }
      ]
    },
    "08-monitor": {
      "id": "08-monitor",
      "name": "Monitor",
      "displayId": "08",
      "purpose": "Govern metrics, dashboards, trend analysis, coverage analysis, compliance monitoring, and continuous improvement.",
      "status": "approved",
      "artifacts": [
        {
          "stageId": "08-monitor",
          "artifactKey": "continuous-improvement-log",
          "fileName": "continuous-improvement-log.md",
          "path": "stages/monitor/continuous-improvement-log.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "08-monitor",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/monitor/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "08-monitor",
          "artifactKey": "monitoring-model",
          "fileName": "monitoring-model.md",
          "path": "stages/monitor/monitoring-model.md",
          "required": true,
          "status": "present"
        }
      ],
      "handoffs": [
        {
          "stageId": "08-monitor",
          "fileName": "monitoring-improvement-agent-handoff.md",
          "path": "stages/monitor/agent-run-record/2026-12-14T14-41-00+05-30/monitoring-improvement-agent-handoff.md",
          "status": "present"
        }
      ],
      "worklogs": [
        {
          "stageId": "08-monitor",
          "fileName": "monitoring-improvement-agent-worklog.md",
          "path": "stages/monitor/agent-run-record/2026-12-14T14-41-00+05-30/monitoring-improvement-agent-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T14:36:00+05:30",
            "endTime": "2026-12-14T14:50:00+05:30",
            "elapsed": "about 14 minutes for the combined Deploy, Operate and Monitor run (shared session)",
            "totalTokens": "not exposed by the runtime"
          }
        }
      ],
      "traceabilities": [
        {
          "stageId": "08-monitor",
          "fileName": "monitoring-improvement-agent-traceability.md",
          "path": "stages/monitor/agent-run-record/2026-12-14T14-41-00+05-30/monitoring-improvement-agent-traceability.md",
          "status": "present"
        }
      ],
      "gates": [
        {
          "key": "08-monitor-draft-ready",
          "label": "Monitor baseline exists",
          "required": true,
          "status": "pass",
          "evidence": "monitoring-model"
        },
        {
          "key": "08-monitor-overlay-review",
          "label": "Monitor overlay obligations reviewed",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "0"
        },
        {
          "label": "ready activities",
          "value": "0"
        },
        {
          "label": "artifacts present",
          "value": "3/3"
        },
        {
          "label": "handoffs",
          "value": "1"
        },
        {
          "label": "worklogs",
          "value": "1"
        },
        {
          "label": "traceability records",
          "value": "1"
        },
        {
          "label": "complete triplets",
          "value": "1"
        }
      ]
    },
    "09-govern": {
      "id": "09-govern",
      "name": "Govern",
      "displayId": "09",
      "purpose": "Govern end-to-end traceability, agent run-record triplet integrity, lifecycle evidence, and audit readiness across ADLC stages and implementation slices.",
      "status": "approved",
      "artifacts": [
        {
          "stageId": "09-govern",
          "artifactKey": "change-traceability",
          "fileName": "change-traceability.md",
          "path": "stages/govern/change-control/change-traceability.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "09-govern",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/govern/change-control/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "09-govern",
          "artifactKey": "latest-run",
          "fileName": "latest-run.md",
          "path": "stages/govern/traceability/latest-run.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "09-govern",
          "artifactKey": "traceability-index",
          "fileName": "traceability-index.json",
          "path": "stages/govern/traceability/traceability-index.json",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "09-govern",
          "artifactKey": "traceability-matrix",
          "fileName": "traceability-matrix.md",
          "path": "stages/govern/traceability/traceability-matrix.md",
          "required": true,
          "status": "present"
        }
      ],
      "handoffs": [
        {
          "stageId": "09-govern",
          "fileName": "governance-agent-handoff.md",
          "path": "stages/govern/change-control/agent-run-record/2026-12-14T15-22-00+05-30/governance-agent-handoff.md",
          "status": "present"
        },
        {
          "stageId": "09-govern",
          "fileName": "governance-agent-handoff.md",
          "path": "stages/govern/traceability/agent-run-record/2026-12-14T17-00-00+05-30/governance-agent-handoff.md",
          "status": "present"
        }
      ],
      "worklogs": [
        {
          "stageId": "09-govern",
          "fileName": "governance-agent-worklog.md",
          "path": "stages/govern/change-control/agent-run-record/2026-12-14T15-22-00+05-30/governance-agent-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T15:22:00+05:30",
            "endTime": "2026-12-14T15:25:30+05:30",
            "elapsed": "3m 30s",
            "totalTokens": "not exposed by the runtime"
          }
        },
        {
          "stageId": "09-govern",
          "fileName": "governance-agent-worklog.md",
          "path": "stages/govern/traceability/agent-run-record/2026-12-14T17-00-00+05-30/governance-agent-worklog.md",
          "status": "present",
          "metrics": {
            "startTime": "2026-12-14T17:00:00+05:30",
            "endTime": "2026-12-14T17:20:00+05:30",
            "elapsed": "about 20m",
            "totalTokens": "not exposed by the runtime"
          }
        }
      ],
      "traceabilities": [
        {
          "stageId": "09-govern",
          "fileName": "governance-agent-traceability.md",
          "path": "stages/govern/change-control/agent-run-record/2026-12-14T15-22-00+05-30/governance-agent-traceability.md",
          "status": "present"
        },
        {
          "stageId": "09-govern",
          "fileName": "governance-agent-traceability.md",
          "path": "stages/govern/traceability/agent-run-record/2026-12-14T17-00-00+05-30/governance-agent-traceability.md",
          "status": "present"
        }
      ],
      "gates": [
        {
          "key": "09-govern-traceability-ready",
          "label": "Traceability matrix exists",
          "required": true,
          "status": "pass",
          "evidence": "traceability-matrix"
        },
        {
          "key": "09-govern-run-record-audit-ready",
          "label": "Run-record triplet audit included",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [
        {
          "id": "traceability-consolidation",
          "displayId": "09.01",
          "name": "Traceability Consolidation",
          "purpose": "Consolidate requirement-to-evidence traceability and audit run-record triplets across stages and slices.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "09-govern",
              "artifactKey": "traceability-matrix",
              "fileName": "traceability-matrix.md",
              "path": "stages/govern/traceability/traceability-matrix.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "09-govern",
              "artifactKey": "traceability-index",
              "fileName": "traceability-index.json",
              "path": "stages/govern/traceability/traceability-index.json",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "09-govern",
              "fileName": "governance-agent-handoff.md",
              "path": "stages/govern/traceability/agent-run-record/2026-12-14T17-00-00+05-30/governance-agent-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "09-govern",
              "fileName": "governance-agent-worklog.md",
              "path": "stages/govern/traceability/agent-run-record/2026-12-14T17-00-00+05-30/governance-agent-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T17:00:00+05:30",
                "endTime": "2026-12-14T17:20:00+05:30",
                "elapsed": "about 20m",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "09-govern",
              "fileName": "governance-agent-traceability.md",
              "path": "stages/govern/traceability/agent-run-record/2026-12-14T17-00-00+05-30/governance-agent-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/govern/traceability/agent-run-record/2026-12-14T17-00-00+05-30/governance-agent-worklog.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/govern/traceability/agent-run-record/2026-12-14T17-00-00+05-30/governance-agent-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "09-govern-traceability-ready",
              "label": "Traceability matrix exists",
              "required": true,
              "status": "pass",
              "evidence": "traceability-matrix"
            },
            {
              "key": "09-govern-run-record-audit-ready",
              "label": "Run-record triplet audit included",
              "required": true,
              "status": "pending",
              "evidence": "manual-review"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        },
        {
          "id": "change-govern-rollup",
          "displayId": "09.02",
          "name": "Change Govern Rollup",
          "purpose": "Consolidate Change Control evidence for Govern and release readiness.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "09-govern",
              "artifactKey": "change-traceability",
              "fileName": "change-traceability.md",
              "path": "stages/govern/change-control/change-traceability.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [
            {
              "stageId": "09-govern",
              "fileName": "governance-agent-handoff.md",
              "path": "stages/govern/change-control/agent-run-record/2026-12-14T15-22-00+05-30/governance-agent-handoff.md",
              "status": "present"
            }
          ],
          "worklogs": [
            {
              "stageId": "09-govern",
              "fileName": "governance-agent-worklog.md",
              "path": "stages/govern/change-control/agent-run-record/2026-12-14T15-22-00+05-30/governance-agent-worklog.md",
              "status": "present",
              "metrics": {
                "startTime": "2026-12-14T15:22:00+05:30",
                "endTime": "2026-12-14T15:25:30+05:30",
                "elapsed": "3m 30s",
                "totalTokens": "not exposed by the runtime"
              }
            }
          ],
          "traceabilities": [
            {
              "stageId": "09-govern",
              "fileName": "governance-agent-traceability.md",
              "path": "stages/govern/change-control/agent-run-record/2026-12-14T15-22-00+05-30/governance-agent-traceability.md",
              "status": "present"
            }
          ],
          "adcSignals": [
            {
              "key": "review-focus",
              "label": "Review Focus",
              "status": "review-focus",
              "path": "stages/govern/change-control/agent-run-record/2026-12-14T15-22-00+05-30/governance-agent-worklog.md"
            },
            {
              "key": "checkpoint:none",
              "label": "Decision Checkpoint",
              "status": "not-applicable",
              "path": "stages/govern/change-control/agent-run-record/2026-12-14T15-22-00+05-30/governance-agent-worklog.md"
            }
          ],
          "decisionCheckpoint": null,
          "completeTriplets": 1,
          "gates": [
            {
              "key": "09.02-ready",
              "label": "Change Govern Rollup output exists",
              "required": true,
              "status": "pass",
              "evidence": "change-traceability"
            }
          ],
          "nextAction": "Use populated artifacts and run records as downstream inputs."
        }
      ],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "2"
        },
        {
          "label": "ready activities",
          "value": "2"
        },
        {
          "label": "artifacts present",
          "value": "5/5"
        },
        {
          "label": "handoffs",
          "value": "2"
        },
        {
          "label": "worklogs",
          "value": "2"
        },
        {
          "label": "traceability records",
          "value": "2"
        },
        {
          "label": "complete triplets",
          "value": "2"
        }
      ]
    }
  }
};
