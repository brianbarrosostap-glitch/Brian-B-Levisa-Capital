(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
    return;
  }

  root.CodeStudioAdlcBackbone = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const backbone = Object.freeze({
    process: Object.freeze({
      id: 'code-studio-adlc',
      name: 'Code Studio ADLC',
      version: '2.1.0',
      methodologyPath: 'code-studio-adlc-methodology.md',
      configPath: 'adlc-config.json',
      backbonePath: 'shared/adlc-backbone.js',
      supportsNestedStages: false,
      supportsParallelBranches: false,
      orientation: 'greenfield',
    }),
    artifacts: Object.freeze({
      projectIntake: 'stages/00-project-intake',
      planBrief: 'stages/plan/plan-brief.md',
      requirements: 'stages/plan/requirements.md',
      flowDesign: 'stages/design/flow-design.md',
      highLevelDesign: 'stages/design/high-level-design.md',
      integrationArchitecture: 'stages/design/integration-architecture.md',
      dataArchitecture: 'stages/design/data-architecture.md',
      qaStrategy: 'stages/design/qa-strategy.md',
      securityStrategy: 'stages/design/security-strategy.md',
      solutionDesign: 'stages/design/solution-design.md',
      featureEndToEndArchitecture: 'stages/design/feature-end-to-end-architecture.md',
      globalUxDesign: 'stages/design/global-ux-design.md',
      developPlan: 'stages/develop/develop-plan.md',
    }),
    stages: Object.freeze([
      {
            "id": "00-project-intake",
            "number": "00",
            "title": "Project Intake",
            "directory": "stages/00-project-intake",
            "prompt": null,
            "owners": [],
            "stageType": "source-intake"
      },
      {
            "id": "01-plan",
            "number": "01",
            "title": "Plan",
            "directory": "stages/plan",
            "prompt": null,
            "owners": [
                  "business-analyst",
                  "qa-architect",
                  "risk-compliance-analyst"
            ],
            "stageType": "stage"
      },
      {
            "id": "02-design",
            "number": "02",
            "title": "Design",
            "directory": "stages/design",
            "prompt": null,
            "owners": [
                  "mean-mern-solution-architect",
                  "integration-architect",
                  "data-architect",
                  "frontend-ui-designer",
                  "qa-architect",
                  "security-agent",
                  "risk-compliance-analyst"
            ],
            "stageType": "stage"
      },
      {
            "id": "03-develop",
            "number": "03",
            "title": "Develop",
            "directory": "stages/develop",
            "prompt": null,
            "owners": [
                  "full-stack-feature-implementer",
                  "full-stack-feature-prompt-author",
                  "frontend-ui-designer",
                  "qa-architect",
                  "security-agent",
                  "automation-architect"
            ],
            "stageType": "stage"
      },
      {
            "id": "04-build",
            "number": "04",
            "title": "Build",
            "directory": "stages/build",
            "prompt": "activity-prompts/04-01-build-activity-prompt.md",
            "owners": [
                  "full-stack-feature-implementer",
                  "qa-architect",
                  "security-agent",
                  "automation-architect"
            ],
            "stageType": "stage"
      },
      {
            "id": "05-test",
            "number": "05",
            "title": "Test",
            "directory": "stages/test",
            "prompt": "activity-prompts/05-test-activity-prompt.md",
            "owners": [
                  "qa-architect",
                  "security-agent",
                  "automation-architect",
                  "risk-compliance-analyst"
            ],
            "stageType": "stage"
      },
      {
            "id": "06-deploy",
            "number": "06",
            "title": "Deploy",
            "directory": "stages/deploy",
            "prompt": "activity-prompts/06-01-deploy-activity-prompt.md",
            "owners": [
                  "release-readiness-agent",
                  "qa-architect",
                  "security-agent",
                  "risk-compliance-analyst"
            ],
            "stageType": "stage"
      },
      {
            "id": "07-operate",
            "number": "07",
            "title": "Operate",
            "directory": "stages/operate",
            "prompt": "activity-prompts/07-01-operate-activity-prompt.md",
            "owners": [
                  "operations-support-agent",
                  "security-agent",
                  "risk-compliance-analyst"
            ],
            "stageType": "stage"
      },
      {
            "id": "08-monitor",
            "number": "08",
            "title": "Monitor",
            "directory": "stages/monitor",
            "prompt": "activity-prompts/08-01-monitor-activity-prompt.md",
            "owners": [
                  "monitoring-improvement-agent",
                  "qa-architect",
                  "security-agent",
                  "risk-compliance-analyst",
                  "automation-architect"
            ],
            "stageType": "stage"
      },
      {
            "id": "09-govern",
            "number": "09",
            "title": "Govern",
            "directory": "stages/govern",
            "prompt": "activity-prompts/09-01-traceability-consolidation-activity-prompt.md",
            "owners": [
                  "governance-agent",
                  "risk-compliance-analyst",
                  "qa-architect",
                  "security-agent"
            ],
            "stageType": "stage"
      }
]),
  });

  function getOrderedStages() {
    return backbone.stages.slice();
  }

  function getDisplayStages() {
    return backbone.stages.slice();
  }

  function getStageById(stageId) {
    return backbone.stages.find((stage) => stage.id === stageId) ?? null;
  }

  function getStageByNumber(stageNumber) {
    return backbone.stages.find((stage) => stage.number === stageNumber) ?? null;
  }

  function getStageCount() {
    return backbone.stages.length;
  }

  function getTopLevelStageCount() {
    return backbone.stages.length;
  }

  return {
    backbone,
    getOrderedStages,
    getDisplayStages,
    getStageById,
    getStageByNumber,
    getStageCount,
    getTopLevelStageCount,
  };
});
