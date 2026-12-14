(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
    return;
  }

  root.CodeStudioSaaDashboardCore = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const overlayIds = ['quality', 'automation', 'security', 'risk', 'compliance'];
  const overlayLabels = {
    quality: 'Quality',
    automation: 'Automation',
    security: 'Security',
    risk: 'Risk',
    compliance: 'Compliance',
  };

  function createSaaDashboard(input) {
    const stages = input.stages.map((stage, index) => buildPhase(stage, index, input));
    const activePhase = stages.find((stage) => stage.status !== 'approved') ?? stages[0];
    const slices = input.slices;
    const blockedSlices = slices.filter((slice) => slice.readiness === 'blocked').length;
    const readySlices = slices.filter((slice) => slice.readiness === 'ready').length;
    const approvedPhases = stages.filter((stage) => stage.status === 'approved').length;
    const blockedPhases = stages.filter((stage) => stage.status === 'blocked').length;
    const missingRequiredArtifacts = input.artifacts.filter(
      (artifact) => artifact.required && artifact.status !== 'present',
    ).length;
    const coverage = buildCoverage(input, stages);
    const risks = buildRisks(input, stages, coverage);
    const nextActions = buildNextActions(stages, slices, coverage, risks);
    const score = readinessScore({ stages, blockedSlices, coverage });
    const decision = buildDecision(score, blockedPhases, blockedSlices, nextActions);

    return {
      summary: {
        title: `${input.projectName} SAA Dashboard`,
        description:
          'Standalone HTML snapshot for the Code Studio ADLC 2.1.0 SAA workbench.',
        snapshotDate: input.snapshotDate,
        snapshotGeneratedAt: input.snapshotGeneratedAt,
        target: input.projectName,
        decision,
        activePhase: activePhase?.name ?? 'Project Intake',
        activeTranche: activeTrancheForSlices(slices),
        sourceOfTruth:
          'codestudioSAA/adlc-config.json, codestudioSAA/shared/adlc-backbone.js, local stage artifacts, slices, handoffs, worklogs, and evidence records.',
      },
      metrics: [
        { label: 'SAA phases tracked', value: String(stages.length) },
        { label: 'approved phases', value: String(approvedPhases) },
        { label: 'open blockers', value: String(blockedPhases + blockedSlices + missingRequiredArtifacts) },
        { label: 'ready slices', value: String(readySlices) },
        { label: 'handoffs populated', value: String(input.handoffs.length) },
        { label: 'traceability records', value: String(input.traceabilities.length) },
        { label: 'worklogs with metrics', value: String(input.worklogsWithMetrics) },
      ],
      phases: stages,
      overlays: buildOverlayMatrix(stages, input),
      nextActions,
      slices,
      stackVisibility: input.stackVisibility ?? {
        summary: {},
        stackDecisions: [],
        qaTooling: [],
        capabilityObligations: [],
      },
      coverage,
      risks,
      workspaces: input.stageWorkspaces ?? {},
    };
  }

  function buildPhase(stage, index, input) {
    const artifacts = input.artifacts.filter((artifact) => artifact.stageId === stage.id);
    const populatedArtifacts = artifacts.filter((artifact) => artifact.status === 'present');
    const requiredArtifacts = artifacts.filter((artifact) => artifact.required);
    const missingRequired = requiredArtifacts.filter((artifact) => artifact.status !== 'present');
    const handoffs = input.handoffs.filter((handoff) => handoff.stageId === stage.id);
    const worklogs = input.worklogs.filter((worklog) => worklog.stageId === stage.id);
    const traceabilities = input.traceabilities.filter(
      (traceability) => traceability.stageId === stage.id,
    );
    const blockers = [...missingRequired.map((artifact) => artifact.fileName)];
    const previousIncomplete = index > 0 && input.stopAtFirstGap && input.hasPriorGap(stage.id);
    const hasRequiredArtifacts = requiredArtifacts.length > 0;
    const status =
      missingRequired.length > 0
        ? 'blocked'
        : (hasRequiredArtifacts && populatedArtifacts.length >= requiredArtifacts.length) ||
            handoffs.length > 0 ||
            worklogs.length > 0 ||
            traceabilities.length > 0
          ? 'approved'
          : previousIncomplete
            ? 'pending'
            : index === 0
              ? 'active'
              : 'pending';

    return {
      id: stage.id,
      number: stage.number,
      name: stage.title,
      directory: stage.directory,
      status,
      readiness:
        status === 'approved'
          ? 'Ready'
          : status === 'blocked'
            ? 'Blocked'
            : status === 'active'
              ? 'In Progress'
              : 'Pending',
      blockerCount: blockers.length,
      approvedArtifactCount: populatedArtifacts.length,
      expectedArtifactCount: artifacts.length,
      handoffCount: handoffs.length,
      worklogCount: worklogs.length,
      traceabilityCount: traceabilities.length,
      owners: stage.owners,
      nextAction: phaseNextAction(stage, status, missingRequired, handoffs),
      workspaceHref: `./stage-workspace.html?stage=${encodeURIComponent(stage.id)}`,
    };
  }

  function phaseNextAction(stage, status, missingRequired, handoffs) {
    if (status === 'approved') {
      return handoffs.length > 0
        ? 'Use populated artifacts and handoffs as downstream inputs.'
        : 'Review artifacts and publish handoff evidence when downstream work starts.';
    }
    if (missingRequired.length > 0) {
      return `Populate required artifact: ${missingRequired[0].fileName}.`;
    }
    if (status === 'active') {
      return `Run or reconcile ${stage.title} activity outputs.`;
    }
    return `Wait for upstream readiness before advancing ${stage.title}.`;
  }

  function buildOverlayMatrix(stages, input) {
    return stages.map((stage) => ({
      stageId: stage.id,
      stageName: stage.name,
      cells: overlayIds.map((overlayId) => {
        const directSignals = input.overlaySignals.filter(
          (signal) => signal.stageId === stage.id && signal.overlayId === overlayId,
        );
        const status = overlayStatus(stage, overlayId, directSignals);
        return {
          overlayId,
          label: overlayLabels[overlayId],
          status,
          detail: overlayDetail(stage, overlayId, directSignals, status),
        };
      }),
    }));
  }

  function overlayStatus(stage, overlayId, directSignals) {
    if (directSignals.some((signal) => signal.status === 'blocked')) {
      return 'blocked';
    }
    if (directSignals.some((signal) => signal.status === 'present')) {
      return 'pass';
    }
    if (stage.status === 'blocked' && ['quality', 'security', 'risk', 'compliance'].includes(overlayId)) {
      return 'blocked';
    }
    if (stage.status === 'approved') {
      return overlayId === 'automation' ? 'pending' : 'pass';
    }
    return 'pending';
  }

  function overlayDetail(stage, overlayId, directSignals, status) {
    if (directSignals.length > 0) {
      return directSignals.map((signal) => signal.fileName).join(', ');
    }
    if (status === 'blocked') {
      return `${overlayLabels[overlayId]} posture is blocked by ${stage.name} readiness.`;
    }
    if (status === 'pass') {
      return `${overlayLabels[overlayId]} has no open blocker for this phase.`;
    }
    return `${overlayLabels[overlayId]} evidence is pending for this phase.`;
  }

  function buildCoverage(input, stages) {
    const totalArtifacts = input.artifacts.length;
    const populatedArtifacts = input.artifacts.filter((artifact) => artifact.status === 'present').length;
    const totalRequired = input.artifacts.filter((artifact) => artifact.required).length;
    const missingRequired = input.artifacts.filter(
      (artifact) => artifact.required && artifact.status !== 'present',
    ).length;

    return [
      {
        name: 'Required artifacts',
        status: missingRequired === 0 ? 'pass' : 'blocked',
        value: `${totalRequired - missingRequired}/${totalRequired}`,
        detail:
          missingRequired === 0
            ? 'All required SAA stage artifacts detected.'
            : `${missingRequired} required stage artifact(s) are missing or template-only.`,
      },
      {
        name: 'Artifact population',
        status: populatedArtifacts > 0 ? 'pass' : 'pending',
        value: `${populatedArtifacts}/${totalArtifacts}`,
        detail: 'Counts populated stage artifacts from local SAA folders.',
      },
      {
        name: 'Handoffs',
        status: input.handoffs.length > 0 ? 'pass' : 'pending',
        value: String(input.handoffs.length),
        detail: 'Counts populated handoff files under stage and slice run records.',
      },
      {
        name: 'Worklogs',
        status: input.worklogs.length > 0 ? 'pass' : 'pending',
        value: String(input.worklogs.length),
        detail: 'Counts populated worklogs and run metrics.',
      },
      {
        name: 'Traceability records',
        status: input.traceabilities.length > 0 ? 'pass' : 'pending',
        value: String(input.traceabilities.length),
        detail: 'Counts populated run traceability files under stage and slice run records.',
      },
      {
        name: 'Slice registry',
        status: input.slices.length > 0 ? 'pass' : 'pending',
        value: String(input.slices.length),
        detail: 'Counts slices registered under codestudioSAA/slices.',
      },
      {
        name: 'Phase backbone',
        status: stages.length >= 9 ? 'pass' : 'blocked',
        value: String(stages.length),
        detail: 'Derived from codestudioSAA/shared/adlc-backbone.js.',
      },
    ];
  }

  function buildRisks(input, stages, coverage) {
    const risks = [];
    const missingCoverage = coverage.find((item) => item.name === 'Required artifacts');
    if (missingCoverage?.status === 'blocked') {
      risks.push(missingCoverage.detail);
    }
    for (const stage of stages.filter((candidate) => candidate.status === 'blocked')) {
      risks.push(`${stage.name} is blocked: ${stage.nextAction}`);
    }
    for (const slice of input.slices.filter((candidate) => candidate.readiness === 'blocked')) {
      risks.push(`${slice.sliceId} is blocked: ${slice.nextAction}`);
    }
    if (input.slices.length === 0) {
      risks.push('No SAA slices are registered yet, so tranche and implementation readiness are thin.');
    }
    if (input.handoffs.length === 0) {
      risks.push('No populated handoff files were detected, so downstream phase transitions may lack explicit evidence.');
    }
    return risks.slice(0, 12);
  }

  function buildNextActions(stages, slices, coverage, risks) {
    const actions = [];
    for (const stage of stages.filter((candidate) => candidate.status === 'blocked')) {
      actions.push({
        priority: 'High',
        area: stage.name,
        item: stage.nextAction,
        route: stage.directory,
        status: 'Blocked',
      });
    }
    for (const slice of slices.filter((candidate) => candidate.readiness === 'ready').slice(0, 5)) {
      actions.push({
        priority: 'Medium',
        area: slice.sliceId,
        item: slice.nextAction,
        route: slice.path,
        status: 'Ready',
      });
    }
    for (const item of coverage.filter((candidate) => candidate.status !== 'pass')) {
      actions.push({
        priority: item.status === 'blocked' ? 'High' : 'Low',
        area: item.name,
        item: item.detail,
        route: 'codestudioSAA',
        status: item.status === 'blocked' ? 'Blocked' : 'Pending',
      });
    }
    if (actions.length === 0 && risks.length === 0) {
      actions.push({
        priority: 'Low',
        area: 'Dashboard',
        item: 'No immediate blockers detected. Continue the next SAA phase activity.',
        route: 'stages',
        status: 'Ready',
      });
    }
    return actions.slice(0, 10);
  }

  function readinessScore(input) {
    if (input.stages.length === 0) {
      return 0;
    }
    const stagePoints = input.stages.reduce((total, stage) => {
      if (stage.status === 'approved') {
        return total + 10;
      }
      if (stage.status === 'active') {
        return total + 6;
      }
      if (stage.status === 'pending') {
        return total + 3;
      }
      return total;
    }, 0);
    const maxStagePoints = input.stages.length * 10;
    const coveragePenalty = input.coverage.filter((item) => item.status === 'blocked').length * 8;
    const slicePenalty = input.blockedSlices * 4;
    return Math.max(0, Math.min(100, Math.round((stagePoints / maxStagePoints) * 100 - coveragePenalty - slicePenalty)));
  }

  function buildDecision(score, blockedPhases, blockedSlices, nextActions) {
    if (blockedPhases > 0 || blockedSlices > 0) {
      return {
        status: 'Not Ready',
        reason: nextActions[0]?.item ?? 'Open blockers must be resolved before downstream execution.',
        score,
      };
    }
    if (score >= 75) {
      return {
        status: 'Ready',
        reason: 'No blocking phase or slice readiness issues were detected.',
        score,
      };
    }
    return {
      status: 'Ready With Conditions',
      reason: 'No hard blockers detected, but evidence coverage is still incomplete.',
      score,
    };
  }

  function activeTrancheForSlices(slices) {
    return (
      slices.find((slice) => slice.tranche && slice.status !== 'verified')?.tranche ??
      slices.find((slice) => slice.tranche)?.tranche ??
      'No active tranche'
    );
  }

  return {
    createSaaDashboard,
  };
});
