#!/usr/bin/env node

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const templateDetector = require('../shared/template-detector.js');
const dashboardCore = require('../shared/saa-dashboard-core.js');

const dashboardRoot = path.resolve(__dirname, '..');
const saaRoot = path.resolve(dashboardRoot, '..');
const outputJsonPath = path.join(dashboardRoot, 'workflow-dashboard.generated.json');
const outputJsPath = path.join(dashboardRoot, 'workflow-dashboard.generated.js');
const backbone = loadUmdModule(path.join(saaRoot, 'shared', 'adlc-backbone.js'));
const stageIdByFolder = new Map(
  backbone.getDisplayStages().map((stage) => [
    stage.directory.replace(/^stages\//u, '').replace(/\\/gu, '/'),
    stage.id,
  ]),
);

function main() {
  const stages = backbone.getDisplayStages();
  const methodology = readMethodology();
  const artifacts = collectArtifacts(stages, methodology);
  const markdownFiles = listFiles(saaRoot).filter((filePath) => filePath.endsWith('.md'));
  // Run records only live under agent-run-record/<runId>/; this keeps agent skill docs such as
  // agents/skills/prompt-traceability.md from being counted as run evidence.
  const runRecordFiles = markdownFiles.filter((filePath) => filePath.includes('/agent-run-record/'));
  const handoffs = runRecordFiles
    .filter((filePath) => filePath.endsWith('-handoff.md'))
    .map(toRecord)
    .filter((record) => record.status === 'present');
  const worklogs = runRecordFiles
    .filter((filePath) => filePath.endsWith('-worklog.md'))
    .map((relativePath) => ({
      ...toRecord(relativePath),
      metrics: parseRunMetrics(readText(relativePath)),
    }))
    .filter((record) => record.status === 'present');
  const traceabilities = runRecordFiles
    .filter((filePath) => filePath.endsWith('-traceability.md'))
    .map(toRecord)
    .filter((record) => record.status === 'present');
  const slices = collectSlices();
  const stackVisibility = collectStackVisibility(slices);
  const overlaySignals = collectOverlaySignals(markdownFiles);
  const stageIdsWithPriorGap = new Set();
  for (const stage of stages) {
    if (stageIdsWithPriorGap.size > 0) {
      stageIdsWithPriorGap.add(stage.id);
      continue;
    }
    const stageArtifacts = artifacts.filter((artifact) => artifact.stageId === stage.id);
    if (stageArtifacts.some((artifact) => artifact.required && artifact.status !== 'present')) {
      stageIdsWithPriorGap.add(stage.id);
    }
  }

  const dashboard = dashboardCore.createSaaDashboard({
    projectName: 'Levisa Capital',
    snapshotDate: formatDate(new Date()),
    snapshotGeneratedAt: new Date().toISOString(),
    stages,
    artifacts,
    handoffs,
    worklogs,
    traceabilities,
    worklogsWithMetrics: worklogs.filter((worklog) => worklog.metrics !== null).length,
    slices,
    stackVisibility,
    overlaySignals,
    stageWorkspaces: collectStageWorkspaces(
      methodology,
      stages,
      artifacts,
      handoffs,
      worklogs,
      traceabilities,
    ),
    stopAtFirstGap: true,
    hasPriorGap: (stageId) => {
      const stageIndex = stages.findIndex((stage) => stage.id === stageId);
      return stages
        .slice(0, Math.max(0, stageIndex))
        .some((stage) => stageIdsWithPriorGap.has(stage.id));
    },
  });
  dashboard.stackVisibility = stackVisibility;

  fs.writeFileSync(outputJsonPath, `${JSON.stringify(dashboard, null, 2)}\n`, 'utf8');
  fs.writeFileSync(
    outputJsPath,
    `window.CS_SAA_DASHBOARD_DATA = ${JSON.stringify(dashboard, null, 2)};\n`,
    'utf8',
  );

  process.stdout.write(
    `Updated ${path.relative(process.cwd(), outputJsonPath)} and ${path.relative(
      process.cwd(),
      outputJsPath,
    )}\n`,
  );
}

function collectArtifacts(stages, methodology) {
  const stageArtifactPaths = artifactPathsByStage(methodology, stages);
  const intakeSourceFiles = listFiles(path.join(saaRoot, 'stages', '00-project-intake', 'sources'))
    .filter((relativePath) => !relativePath.toLowerCase().endsWith('/readme.md'));

  return stages.flatMap((stage) => {
    const stageDirectory = stage.directory;
    const expectedPaths = stageArtifactPaths.get(stage.id) ?? [];
    const existingPaths = listFiles(path.join(saaRoot, stageDirectory)).filter((relativePath) =>
      relativePath.endsWith('.md'),
    );
    const paths = Array.from(new Set([...expectedPaths.map((item) => item.path), ...existingPaths]))
      .filter((relativePath) => !relativePath.includes('/agent-run-record/'))
      .sort();

    return paths.map((relativePath) => {
      const expected = expectedPaths.find((item) => item.path === relativePath);
      const content = readText(relativePath);
      const status =
        expected?.isCollection === true
          ? collectionRootHasGeneratedFiles(relativePath)
            ? 'present'
            : 'missing'
          : expected?.templateRef && isExactTemplateArtifact(content, expected.templateRef)
            ? 'missing'
          : isSatisfiedByIntakeSources(stage.id, expected, content, intakeSourceFiles) ||
              !templateDetector.isTemplateOnly(content, relativePath)
            ? 'present'
            : 'missing';
      return {
        stageId: stage.id,
        artifactKey: expected?.key ?? path.basename(relativePath, '.md'),
        fileName: fileNameForArtifactPath(relativePath),
        path: relativePath,
        required: expected?.required ?? false,
        status,
      };
    });
  });
}

function collectStageWorkspaces(methodology, stages, artifacts, handoffs, worklogs, traceabilities) {
  const workspaces = {};
  for (const stage of methodology.stages ?? []) {
    if (!stages.some((candidate) => candidate.id === stage.id)) {
      continue;
    }

    const stageSummary = stages.find((candidate) => candidate.id === stage.id);
    const stageArtifacts = artifacts.filter((artifact) => artifact.stageId === stage.id);
    const stageHandoffs = handoffs.filter((handoff) => handoff.stageId === stage.id);
    const stageWorklogs = worklogs.filter((worklog) => worklog.stageId === stage.id);
    const stageTraceabilities = traceabilities.filter(
      (traceability) => traceability.stageId === stage.id,
    );
    const activities = [...(stage.activities ?? []), ...(stage.activityTemplates ?? [])]
      .map((activity) =>
        buildActivityWorkspaceSummary(
          activity,
          stageArtifacts,
          stageHandoffs,
          stageWorklogs,
          stageTraceabilities,
        ),
      )
      .sort(compareActivityWorkspaceOrder);
    const generatedWorkItems = collectGeneratedWorkItems(stage.id);
    const remediationWorkItems = stage.id === '03-develop' ? collectRemediationWorkItems() : [];

    workspaces[stage.id] = {
      id: stage.id,
      name: stage.name ?? stageSummary?.title ?? stage.id,
      displayId: stage.displayId ?? stageSummary?.number ?? '',
      purpose: stage.purpose ?? '',
      status: statusForItems(stageArtifacts, stageHandoffs, stageWorklogs, stageTraceabilities),
      artifacts: stageArtifacts,
      handoffs: stageHandoffs,
      worklogs: stageWorklogs,
      traceabilities: stageTraceabilities,
      gates: (stage.gates ?? []).map((gate) => ({
        key: gate.key,
        label: gate.label,
        required: gate.required === true,
        status: gateStatus(gate, stageArtifacts),
        evidence: gate.artifactKey ?? gate.ruleKind ?? 'manual-review',
      })),
      activities,
      generatedWorkItems,
      remediationWorkItems,
      metrics: [
        { label: 'activities', value: String(activities.length) },
        ...(generatedWorkItems.length === 0
          ? []
          : [{ label: 'generated work items', value: String(generatedWorkItems.length) }]),
        ...(remediationWorkItems.length === 0
          ? []
          : [{ label: 'remediations', value: String(remediationWorkItems.length) }]),
        {
          label: 'ready activities',
          value: String(activities.filter((activity) => activity.status === 'approved').length),
        },
        {
          label: 'artifacts present',
          value: `${stageArtifacts.filter((artifact) => artifact.status === 'present').length}/${stageArtifacts.length}`,
        },
        { label: 'handoffs', value: String(stageHandoffs.length) },
        { label: 'worklogs', value: String(stageWorklogs.length) },
        { label: 'traceability records', value: String(stageTraceabilities.length) },
        {
          label: 'complete triplets',
          value: String(countCompleteTriplets(stageHandoffs, stageWorklogs, stageTraceabilities)),
        },
      ],
    };
  }

  return workspaces;
}

function compareActivityWorkspaceOrder(left, right) {
  return String(left.displayId ?? '').localeCompare(String(right.displayId ?? ''), undefined, {
    numeric: true,
    sensitivity: 'base',
  });
}

function collectGeneratedWorkItems(stageId) {
  if (stageId === '02-design') {
    return collectScreenMockGenerationWorkItems();
  }
  if (stageId === '05-test') {
    return collectTestSliceWorkItems();
  }
  if (stageId === '03-develop') {
    return collectChangeControlWorkItems();
  }

  return [];
}

function collectScreenMockGenerationWorkItems() {
  const relativePath = 'stages/design/ui-design/screen-mocks/screen-mock-inventory.md';
  const rows = parseMarkdownTable(readText(relativePath), 'Mock ID');
  return rows
    .map((row) => {
      const mockId = cleanCell(row['Mock ID']);
      const screenOrState = cleanCell(row['Screen Or State']);
      const mockPath = cleanCell(row['Mock Path']);
      const readiness = normalizeStatus(cleanCell(row['Parity Readiness'])) || 'planned';
      const authorityLevel = cleanCell(row['Authority Level']);
      if (!mockId || !screenOrState || readiness === 'not-applicable') {
        return null;
      }

      return {
        id: `generate-screen-mock:${mockId}`,
        displayId: `02.08.${mockId}`,
        name: `Generate Screen Mock Slice ${screenOrState}`,
        mockId,
        screenOrState,
        feature: cleanCell(row['Feature / Source Reference']),
        role: cleanCell(row['Primary Role']) || 'TBD',
        routeWorkspace: cleanCell(row['Route / Workspace']) || 'TBD',
        stateCoverage: cleanCell(row['State Coverage']) || 'TBD',
        authorityLevel,
        readiness,
        status: statusForScreenMockReadiness(readiness),
        path: mockPath,
        renderedElementsSummary: cleanCell(row['Rendered Elements Summary']),
        downstreamSliceRelevance: cleanCell(row['Downstream Slice Relevance']) || 'TBD',
        nextAction: nextActionForScreenMock(readiness, mockPath),
      };
    })
    .filter(Boolean)
    .sort(compareScreenMockWorkItems);
}

function nextActionForScreenMock(readiness, mockPath) {
  if (readiness === 'approved' || readiness === 'ready') {
    return 'Use as approved visual and functional parity input.';
  }
  if (readiness === 'review-ready') {
    return 'Review and approve before binding to implementation slices.';
  }
  if (readiness === 'generated') {
    return 'Review generated mock and reconcile approval status.';
  }
  if (readiness === 'blocked') {
    return 'Resolve blocker before generating this mock.';
  }
  if (readiness === 'deferred') {
    return 'Generate later when the slice or source authority requires it.';
  }
  return `Run Generate Screen Mock for ${mockPath || 'this inventory row'}.`;
}

function statusForScreenMockReadiness(readiness) {
  if (readiness === 'approved' || readiness === 'ready') {
    return 'approved';
  }
  if (readiness === 'review-ready' || readiness === 'generated') {
    return 'pending';
  }
  return readiness;
}

function compareScreenMockWorkItems(left, right) {
  return (
    String(left.feature || '').localeCompare(String(right.feature || '')) ||
    String(left.mockId || '').localeCompare(String(right.mockId || ''))
  );
}

function collectTestSliceWorkItems() {
  const relativePath = 'stages/test/test-slices/test-slice-index.md';
  const rows = parseMarkdownTable(readText(relativePath), 'testSliceKey');
  return rows
    .map((row) => {
      const testSliceKey = cleanCell(row.testSliceKey);
      const testSliceName = cleanCell(row.testSliceName);
      const status = normalizeStatus(cleanCell(row.status)) || 'planned';
      if (!testSliceKey || status === 'not-applicable') {
        return null;
      }

      const testSlicePath =
        cleanCell(row.testSlicePath) ||
        `stages/test/test-slices/${testSliceKey}/test-slice-plan.md`;

      return {
        id: `test-slice:${testSliceKey}`,
        displayId: `05.04-05.05.${testSliceKey}`,
        name: testSliceName || testSliceKey,
        testSliceKey,
        screenOrState: testSliceName || testSliceKey,
        feature: cleanCell(row.sourceTrace) || 'TBD',
        role: cleanCell(row.capabilityFocus) || cleanCell(row.scopeType) || 'TBD',
        selectedStackOrToolFamily: cleanCell(row.selectedStackOrToolFamily) || 'not-recorded',
        readiness: status,
        status,
        path: testSlicePath,
        sliceKeys: cleanCell(row.sliceKeys),
        testCaseIds: cleanCell(row.testCaseIds),
        environment: cleanCell(row.environment),
        automationStatus: cleanCell(row.automationStatus),
        executionStatus: cleanCell(row.executionStatus),
        defectIds: cleanCell(row.defectIds),
        retestStatus: cleanCell(row.retestStatus),
        nextAction: nextActionForTestSlice(status, testSlicePath),
      };
    })
    .filter(Boolean)
    .sort(compareTestSliceWorkItems);
}

function nextActionForTestSlice(status, testSlicePath) {
  if (status === 'passed') {
    return 'Use as completed QA evidence for rollup and exit readiness.';
  }
  if (status === 'failed') {
    return 'Triage defects and schedule retest before exit readiness.';
  }
  if (status === 'blocked') {
    return 'Resolve blocker or record waiver/deferred-scope decision.';
  }
  if (status === 'deferred' || status === 'waived') {
    return 'Confirm governance disposition remains valid.';
  }
  if (status === 'in-progress') {
    return 'Complete automation or execution and update evidence, defects, and QA status.';
  }
  if (status === 'automation-ready') {
    return 'Run 05.05 Execute Test Slice for this test slice.';
  }
  if (status === 'planned' || status === 'ready') {
    return 'Run 05.04 Implement Test Slice Automation for this test slice.';
  }
  return `Run the selected 05.04 or 05.05 test slice workflow for ${testSlicePath}.`;
}

function compareTestSliceWorkItems(left, right) {
  return (
    String(left.status || '').localeCompare(String(right.status || '')) ||
    String(left.testSliceKey || '').localeCompare(String(right.testSliceKey || ''))
  );
}

function collectChangeControlWorkItems() {
  const relativePath = 'stages/change-control/change-slice-index.md';
  const rows = parseMarkdownTable(readText(relativePath), 'Change Slice');
  return rows
    .map((row) => {
      const changeSliceKey = cleanCell(row['Change Slice']);
      const changeRequestKey = cleanCell(row['CR ID']);
      const status = normalizeStatus(cleanCell(row.Status)) || 'planned';
      if (!changeSliceKey || status === 'not-applicable') {
        return null;
      }

      return {
        id: `change-slice:${changeSliceKey}`,
        displayId: `03.07.${changeSliceKey}`,
        name: cleanCell(row.Name) || changeSliceKey,
        changeSliceKey,
        changeRequestKey,
        replayDepth: cleanCell(row['Replay Depth']) || 'TBD',
        feature: cleanCell(row['Source Trace']) || 'TBD',
        role: cleanCell(row['QA/Security Obligations']) || 'TBD',
        readiness: status,
        status,
        path: `change-slices/${changeSliceKey}/`,
        implementationScope: cleanCell(row['Implementation Scope']),
        validationScope: cleanCell(row['Validation Scope']),
        selectedStackOrToolFamily: cleanCell(row['Selected Stack / Tool Family']) || 'not-recorded',
        owner: cleanCell(row.Owner) || 'TBD',
        nextAction: cleanCell(row['Next Action']) || nextActionForChangeSlice(status, changeSliceKey),
      };
    })
    .filter(Boolean)
    .sort(compareChangeControlWorkItems);
}

function nextActionForChangeSlice(status, changeSliceKey) {
  if (status === 'closed') {
    return 'Use as completed Govern evidence.';
  }
  if (status === 'implemented') {
    return `Run 05.08 Change Validation for ${changeSliceKey}.`;
  }
  if (status === 'validation') {
    return 'Complete validation and reconcile release impact.';
  }
  if (status === 'blocked') {
    return 'Resolve blocker or record waiver/deferred decision.';
  }
  if (status === 'waived') {
    return 'Confirm waiver remains valid for release readiness.';
  }
  return `Run 03.07 Implement Change Slice for ${changeSliceKey}.`;
}

function compareChangeControlWorkItems(left, right) {
  return String(left.changeSliceKey || '').localeCompare(
    String(right.changeSliceKey || ''),
    undefined,
    { numeric: true, sensitivity: 'base' },
  );
}

function collectRemediationWorkItems() {
  const relativePath = 'stages/develop/remediation-records/remediation-index.md';
  const rows = parseMarkdownTable(readText(relativePath), 'remediationId');
  return rows
    .map((row) => {
      const remediationId = cleanCell(row.remediationId);
      const status = normalizeStatus(cleanCell(row.status)) || 'planned';
      if (!remediationId || status === 'not-applicable') {
        return null;
      }

      const remediationPath = cleanCell(row.remediationPath) || `remediations/${remediationId}/`;
      return {
        id: `remediation:${remediationId}`,
        displayId: `03.05.${remediationId}`,
        remediationId,
        defectIds: cleanCell(row.defectIds),
        affectedSlice: cleanCell(row.affectedSlice),
        failedTestSlices: cleanCell(row.failedTestSlices),
        capabilities: cleanCell(row.capabilities),
        selectedStackOrToolFamily: cleanCell(row.selectedStackOrToolFamily) || 'not-recorded',
        decision: cleanCell(row.decision),
        readiness: status,
        status,
        path: remediationPath,
        lowLevelDesignPath: cleanCell(row.lowLevelDesignPath),
        promptPath: cleanCell(row.promptPath),
        evidencePath: cleanCell(row.evidencePath),
        retestTestSlices: cleanCell(row.retestTestSlices),
        notes: cleanCell(row.notes),
        nextAction: nextActionForRemediation(status, remediationId),
      };
    })
    .filter(Boolean)
    .sort(compareRemediationWorkItems);
}

function nextActionForRemediation(status, remediationId) {
  if (status === 'remediated' || status === 'fixed-pending-retest') {
    return 'Run 05.05 Execute Test Slice for impacted retest slices.';
  }
  if (status === 'blocked') {
    return 'Resolve blocker or return to 05.06 for disposition.';
  }
  if (status === 'waived' || status === 'deferred') {
    return 'Confirm governance disposition remains valid.';
  }
  if (status === 'in-progress') {
    return 'Complete 03.05 remediation and update evidence.';
  }
  return `Run 03.05 Remediate Defect for ${remediationId}.`;
}

function compareRemediationWorkItems(left, right) {
  return String(left.remediationId || '').localeCompare(String(right.remediationId || ''), undefined, {
    numeric: true,
    sensitivity: 'base',
  });
}

function buildActivityWorkspaceSummary(
  activity,
  stageArtifacts,
  stageHandoffs,
  stageWorklogs,
  stageTraceabilities,
) {
  const declaredArtifactPaths = new Set(
    (activity.artifacts ?? [])
      .map((artifact) => artifact.path ?? artifact.root)
      .filter((artifactPath) => typeof artifactPath === 'string')
      .map(normalizeArtifactPath),
  );
  const artifacts =
    declaredArtifactPaths.size === 0
      ? []
      : stageArtifacts.filter((artifact) => declaredArtifactPaths.has(artifact.path));
  const orderedArtifacts = orderActivityArtifacts(activity, artifacts);
  const supportPaths = supportPathPrefixes(activity.supportRecords ?? []);
  const handoffs = stageHandoffs.filter((handoff) =>
    supportPaths.some((prefix) => handoff.path.startsWith(prefix)),
  );
  const worklogs = stageWorklogs.filter((worklog) =>
    supportPaths.some((prefix) => worklog.path.startsWith(prefix)),
  );
  const traceabilities = stageTraceabilities.filter((traceability) =>
    supportPaths.some((prefix) => traceability.path.startsWith(prefix)),
  );
  const supportRecords = collectActivitySupportRecords(activity);
  const adcSignals = collectActivityAdcSignals([
    ...orderedArtifacts,
    ...supportRecords,
    ...handoffs,
    ...worklogs,
    ...traceabilities,
  ]);
  const missingRequired = orderedArtifacts.filter(
    (artifact) => artifact.required && artifact.status !== 'present',
  );
  const completeTriplets = countCompleteTriplets(handoffs, worklogs, traceabilities);
  const requiresRunTriplet = activityRequiresRunTriplet(activity);
  const hasPresentEvidence =
    orderedArtifacts.some((artifact) => artifact.status === 'present') ||
    handoffs.length > 0 ||
    worklogs.length > 0 ||
    traceabilities.length > 0;
  const decisionStatus = activityDecisionStatus(adcSignals);
  const status =
    decisionStatus === 'awaiting-decision' || decisionStatus === 'checkpoint-required'
      ? decisionStatus
    : decisionStatus === 'externally-blocked'
      ? 'blocked'
    : missingRequired.length > 0
      ? 'blocked'
    : hasPresentEvidence && (!requiresRunTriplet || completeTriplets > 0)
      ? 'approved'
    : hasPresentEvidence
      ? 'pending'
      : 'pending';

  return {
    id: activity.id,
    displayId: activity.displayId ?? '',
    name: activity.name,
    purpose: activity.purpose ?? '',
    status,
    artifacts: orderedArtifacts,
    handoffs,
    worklogs,
    traceabilities,
    adcSignals,
    decisionCheckpoint: extractActiveDecisionCheckpoint([
      ...supportRecords,
      ...handoffs,
      ...worklogs,
      ...traceabilities,
    ]),
    completeTriplets,
    gates: (activity.gates ?? []).map((methodologyGate) => {
      const gate = {
        ...methodologyGate,
        required: methodologyGate.required === true && isActivityRequirementEnforced(activity),
      };
      return {
        key: gate.key,
        label: gate.label,
        required: gate.required,
        status: gateStatus(gate, orderedArtifacts),
        evidence: gate.artifactKey ?? gate.ruleKind ?? 'manual-review',
      };
    }),
    nextAction:
      decisionStatus === 'awaiting-decision'
        ? 'Respond to the open Decision Checkpoint, then rerun or continue the activity with the user response.'
      : decisionStatus === 'checkpoint-required'
        ? 'Resolve the required Decision Checkpoint before downstream work proceeds.'
      : decisionStatus === 'externally-blocked'
        ? 'Resolve the external blocker recorded for this activity.'
      : decisionStatus === 'deferred'
        ? 'Proceed only within the recorded deferral boundary.'
      : missingRequired.length > 0
        ? `Populate required artifact: ${missingRequired[0].fileName}.`
      : requiresRunTriplet && completeTriplets === 0
        ? 'Complete the activity run and publish latest-run plus worklog, traceability, and handoff records.'
        : 'Use populated artifacts and run records as downstream inputs.',
  };
}

function activityRequiresRunTriplet(activity) {
  return (activity.supportRecords ?? []).some((record) =>
    String(record.pathPattern ?? '').includes('/agent-run-record/{runId}/'),
  );
}

function collectActivitySupportRecords(activity) {
  return (activity.supportRecords ?? [])
    .map((record) => record.path)
    .filter((recordPath) => typeof recordPath === 'string' && !recordPath.includes('{runId}'))
    .map(normalizeArtifactPath)
    .filter((relativePath) => fs.existsSync(path.join(saaRoot, relativePath)))
    .map(toRecord)
    .filter((record) => record.status === 'present');
}

function extractActiveDecisionCheckpoint(records) {
  const candidates = records
    .map((record) => ({
      record,
      content: readText(record.path),
      runId: runIdFromRunRecordPath(record) ?? runIdFromLatestRunContent(readText(record.path)) ?? '',
    }))
    .filter(({ content }) => hasStructuredDecisionCheckpoint(normalizeMarkdown(content)));
  if (candidates.length === 0) {
    return null;
  }

  candidates.sort((left, right) => String(right.runId).localeCompare(String(left.runId)));
  const candidate = candidates[0];
  const normalized = normalizeMarkdown(candidate.content);
  const status = checkpointSignalStatus(normalized);
  if (status !== 'awaiting-decision' && status !== 'checkpoint-required') {
    return null;
  }

  return {
    status,
    checkpointId: extractCheckpointId(normalized),
    path: candidate.record.path,
    markdown: extractDecisionCheckpointMarkdown(candidate.content),
  };
}

function runIdFromLatestRunContent(content) {
  const match = String(content ?? '').match(/run id:\s*`?([^`\n]+)`?/iu);
  return match?.[1]?.trim() ?? null;
}

function extractDecisionCheckpointMarkdown(content) {
  const lines = normalizeMarkdown(content).split('\n');
  const startIndex = lines.findIndex((line) => /^#{0,3}\s*Decision Checkpoint\s*$/iu.test(line));
  if (startIndex < 0) {
    return '';
  }
  const nextMajorSectionIndex = lines.findIndex(
    (line, index) => index > startIndex && /^##\s+(?!Requested User Response)/u.test(line),
  );
  return lines
    .slice(startIndex, nextMajorSectionIndex < 0 ? lines.length : nextMajorSectionIndex)
    .join('\n')
    .trim();
}

function activityDecisionStatus(adcSignals) {
  const statuses = new Set(adcSignals.map((signal) => signal.status));
  if (statuses.has('awaiting-decision')) {
    return 'awaiting-decision';
  }
  if (statuses.has('checkpoint-required')) {
    return 'checkpoint-required';
  }
  if (statuses.has('externally-blocked')) {
    return 'externally-blocked';
  }
  if (statuses.has('deferred')) {
    return 'deferred';
  }
  if (statuses.has('user-confirmed') || statuses.has('overridden') || statuses.has('not-applicable')) {
    return 'resolved';
  }
  return 'not-applicable';
}

function collectActivityAdcSignals(records) {
  const signalByKey = new Map();
  for (const record of records) {
    const content = readText(record.path);
    for (const signal of detectAdcSignals(content, record.path)) {
      const candidate = {
        ...signal,
        runId: runIdFromRunRecordPath(record) ?? '',
      };
      const existing = signalByKey.get(candidate.key);
      if (!existing || shouldReplaceAdcSignal(existing, candidate)) {
        signalByKey.set(candidate.key, candidate);
      }
    }
  }
  return [...signalByKey.values()].map(({ runId, ...signal }) => signal);
}

function shouldReplaceAdcSignal(existing, candidate) {
  if ((candidate.runId ?? '') !== (existing.runId ?? '')) {
    return String(candidate.runId ?? '').localeCompare(String(existing.runId ?? '')) > 0;
  }
  return adcSignalStatusRank(candidate.status) >= adcSignalStatusRank(existing.status);
}

function adcSignalStatusRank(status) {
  const ranks = new Map([
    ['not-recorded', 0],
    ['awaiting-decision', 1],
    ['checkpoint-required', 1],
    ['deferred', 2],
    ['externally-blocked', 2],
    ['overridden', 3],
    ['not-applicable', 3],
    ['user-confirmed', 4],
  ]);
  return ranks.get(status) ?? 0;
}

function detectAdcSignals(content, relativePath) {
  const normalized = normalizeMarkdown(content);
  const lower = normalized.toLowerCase();
  const signals = [];
  if (hasStructuredDecisionCheckpoint(normalized)) {
    const checkpointId = extractCheckpointId(normalized);
    signals.push({
      key: `checkpoint:${checkpointId ?? relativePath}`,
      label: 'Decision Checkpoint',
      status: checkpointSignalStatus(normalized),
      path: relativePath,
    });
  } else {
    const checkpointStatus = extractCheckpointSummaryStatus(normalized);
    const checkpointIds = extractCheckpointSummaryIds(normalized);
    for (const checkpointId of checkpointIds) {
      signals.push({
        key: `checkpoint:${checkpointId}`,
        label: 'Decision Checkpoint',
        status: checkpointStatus,
        path: relativePath,
      });
    }
  }
  if (hasReviewFocusSignal(normalized)) {
    signals.push({
      key: 'review-focus',
      label: 'Review Focus',
      status: lower.includes('checkpointescalation: required') ? 'checkpoint-required' : 'review-focus',
      path: relativePath,
    });
  }
  return signals;
}

function hasStructuredDecisionCheckpoint(content) {
  return (
    /^#{0,6}\s*decision checkpoint\s*$/imu.test(content) &&
    /^-?\s*checkpointid\s*:/imu.test(content) &&
    /^-?\s*status\s*:\s*`?(awaiting-user|user-confirmed|overridden|deferred|externally-blocked|not-applicable)`?\s*$/imu.test(
      content,
    )
  );
}

function extractCheckpointId(content) {
  const match = content.match(/^-?\s*checkpointid\s*:\s*`?([^`\n]+?)`?\s*$/imu);
  return match?.[1]?.trim() ?? null;
}

function extractCheckpointSummaryIds(content) {
  const lines = content.split('\n');
  const headerIndex = lines.findIndex((line) => /^\s*-?\s*checkpoint ids\s*:\s*$/iu.test(line));
  if (headerIndex < 0) {
    return [];
  }
  const ids = [];
  for (const line of lines.slice(headerIndex + 1)) {
    if (/^\s{2,}-+\s+/u.test(line)) {
      const checkpointId = line.match(/^\s{2,}-+\s*`?([^`\n]+?)`?\s*$/u)?.[1]?.trim();
      if (checkpointId) {
        ids.push(checkpointId);
      }
      continue;
    }
    if (line.trim().length === 0) {
      continue;
    }
    break;
  }
  return ids;
}

function extractCheckpointSummaryStatus(content) {
  const match = content.match(
    /checkpoint status\s*:\s*`?(awaiting-user|user-confirmed|overridden|deferred|externally-blocked|not-applicable)`?/iu,
  );
  return checkpointSignalStatus(match?.[1] ?? '');
}

function hasReviewFocusSignal(content) {
  if (/governancemode\s*:\s*review-governed/iu.test(content)) {
    return true;
  }
  if (!/review focus summary/iu.test(content)) {
    return false;
  }
  return !/review focus summary\s*:\s*\n\s*-+\s*`?not-applicable`?/iu.test(content);
}

function checkpointSignalStatus(content) {
  const normalized = String(content ?? '')
    .trim()
    .toLowerCase()
    .replace(/^`|`$/gu, '');
  if (normalized === 'awaiting-user' || /status\s*:\s*`?awaiting-user`?/iu.test(content)) {
    return 'awaiting-decision';
  }
  if (normalized === 'user-confirmed' || /status\s*:\s*`?user-confirmed`?/iu.test(content)) {
    return 'user-confirmed';
  }
  if (normalized === 'overridden' || /status\s*:\s*`?overridden`?/iu.test(content)) {
    return 'overridden';
  }
  if (normalized === 'externally-blocked' || /status\s*:\s*`?externally-blocked`?/iu.test(content)) {
    return 'externally-blocked';
  }
  if (normalized === 'deferred' || /status\s*:\s*`?deferred`?/iu.test(content)) {
    return 'deferred';
  }
  if (normalized === 'not-applicable' || /status\s*:\s*`?not-applicable`?/iu.test(content)) {
    return 'not-applicable';
  }
  return 'not-recorded';
}

function orderActivityArtifacts(activity, artifacts) {
  const action =
    (activity.actions ?? []).find((candidate) => candidate.kind === 'draft') ??
    (activity.actions ?? []).find((candidate) => candidate.kind === 'revise') ??
    (activity.actions ?? []).find((candidate) => Array.isArray(candidate.outputArtifactKeys));
  const outputKeys = [
    ...(action?.outputArtifactKeys ?? []),
    ...(typeof action?.outputArtifactKey === 'string' ? [action.outputArtifactKey] : []),
  ].filter((artifactKey, index, artifactKeys) => artifactKeys.indexOf(artifactKey) === index);

  if (outputKeys.length === 0) {
    return artifacts;
  }

  const rankByKey = new Map(outputKeys.map((artifactKey, index) => [artifactKey, index]));
  return [...artifacts].sort((left, right) => {
    const leftRank = rankByKey.get(left.artifactKey) ?? Number.MAX_SAFE_INTEGER;
    const rightRank = rankByKey.get(right.artifactKey) ?? Number.MAX_SAFE_INTEGER;
    return leftRank - rightRank;
  });
}

function supportPathPrefixes(supportRecords) {
  return supportRecords
    .map((record) => record.path ?? record.pathPattern)
    .filter((recordPath) => typeof recordPath === 'string')
    .map((recordPath) => recordPath.replace(/\\/gu, '/').split('{runId}')[0]);
}

function statusForItems(artifacts, handoffs, worklogs, traceabilities = []) {
  const required = artifacts.filter((artifact) => artifact.required);
  const missingRequired = required.filter((artifact) => artifact.status !== 'present');
  if (missingRequired.length > 0) {
    return 'blocked';
  }
  if (
    required.length > 0 &&
    required.every((artifact) => artifact.status === 'present') &&
    (handoffs.length > 0 || worklogs.length > 0 || traceabilities.length > 0)
  ) {
    return 'approved';
  }
  return artifacts.some((artifact) => artifact.status === 'present') ? 'pending' : 'not-started';
}

function countCompleteTriplets(handoffs, worklogs, traceabilities) {
  const runIds = new Set([
    ...handoffs.map(runIdFromRunRecordPath).filter(Boolean),
    ...worklogs.map(runIdFromRunRecordPath).filter(Boolean),
    ...traceabilities.map(runIdFromRunRecordPath).filter(Boolean),
  ]);
  let complete = 0;
  for (const runId of runIds) {
    const hasHandoff = handoffs.some((record) => runIdFromRunRecordPath(record) === runId);
    const hasWorklog = worklogs.some((record) => runIdFromRunRecordPath(record) === runId);
    const hasTraceability = traceabilities.some((record) => runIdFromRunRecordPath(record) === runId);
    if (hasHandoff && hasWorklog && hasTraceability) {
      complete += 1;
    }
  }
  return complete;
}

function runIdFromRunRecordPath(record) {
  const match = String(record?.path ?? '').match(/\/agent-run-record\/([^/]+)\//u);
  return match?.[1] ?? null;
}

function gateStatus(gate, artifacts) {
  if (gate.artifactKey === undefined) {
    return gate.required === true ? 'pending' : 'not-applicable';
  }
  return artifacts.some(
    (artifact) => artifact.artifactKey === gate.artifactKey && artifact.status === 'present',
  )
    ? 'pass'
    : gate.required === true
      ? 'blocked'
      : 'pending';
}

function isSatisfiedByIntakeSources(stageId, expected, content, intakeSourceFiles) {
  return (
    stageId === '00-project-intake' &&
    expected?.required === true &&
    expected?.key === 'initial-requirements' &&
    content.length === 0 &&
    intakeSourceFiles.length > 0
  );
}

function readMethodology() {
  const methodologyPath = path.join(saaRoot, 'methodology.json');
  if (!fs.existsSync(methodologyPath)) {
    return { stages: [] };
  }

  return JSON.parse(fs.readFileSync(methodologyPath, 'utf8'));
}

function artifactPathsByStage(methodology, stages) {
  const stageIds = new Set(stages.map((stage) => stage.id));
  const byStage = new Map(stages.map((stage) => [stage.id, []]));
  for (const stage of methodology.stages ?? []) {
    if (!stageIds.has(stage.id)) {
      continue;
    }

    for (const artifact of stage.artifacts ?? []) {
      const artifactPath = artifact.path ?? artifact.root;
      if (!isConcreteArtifactPath(artifactPath)) {
        continue;
      }
      byStage.get(stage.id).push({
        key: artifact.key ?? path.basename(artifactPath, '.md'),
        path: normalizeArtifactPath(artifactPath),
        required: artifact.required === true,
        isCollection: artifact.kind === 'collection' || artifact.root === artifactPath,
        templateRef: artifact.templateRef,
      });
    }

    for (const activity of stage.activities ?? []) {
      const enforceRequired = isActivityRequirementEnforced(activity);
      for (const artifact of activity.artifacts ?? []) {
        const artifactPath = artifact.path ?? artifact.root;
        if (!isConcreteArtifactPath(artifactPath)) {
          continue;
        }
        byStage.get(stage.id).push({
          key: artifact.key ?? path.basename(artifactPath, '.md'),
          path: normalizeArtifactPath(artifactPath),
          required: enforceRequired && artifact.required === true,
          isCollection: artifact.kind === 'collection' || artifact.root === artifactPath,
          templateRef: artifact.templateRef,
        });
      }
    }
  }

  return new Map(
    [...byStage.entries()].map(([stageId, artifacts]) => [
      stageId,
      Array.from(new Map(artifacts.map((artifact) => [artifact.path, artifact])).values()),
    ]),
  );
}

// Per-instance paths such as stages/develop/change-slices/{changeSliceKey}/... are templates for
// generated work items, not files that can exist as written.
function isConcreteArtifactPath(artifactPath) {
  return typeof artifactPath === 'string' && artifactPath.length > 0 && !/[{}]/u.test(artifactPath);
}

// Some activities only apply once a triggering register has real entries. Until then their artifacts and
// gates are optional instead of blocking every phase:
// - Change Control activities need a populated Change Register.
// - Defect remediation activities (03.04, 03.05, 05.06) need a populated Defect Register.
const conditionalActivityTriggers = [
  {
    matches: (activity) =>
      (activity.inputs ?? []).some((input) => input.key === 'change-control-architecture-contract'),
    registerPath: 'stages/change-control/change-register.md',
    templatePath: 'templates/stage-artifacts/change-control/change-register-template.md',
  },
  {
    matches: (activity) =>
      [
        '03-4-remediation-execution-records',
        '03-5-remediate-defect',
        '05-6-defect-triage-remediation-planning',
      ].includes(activity.id),
    registerPath: 'stages/test/defect-register.md',
    templatePath: 'templates/stage-artifacts/test/defect-register-template.md',
  },
];
const registerPopulatedByPath = new Map();

function isRegisterPopulated(registerPath, templatePath) {
  if (!registerPopulatedByPath.has(registerPath)) {
    const content = readText(registerPath);
    registerPopulatedByPath.set(
      registerPath,
      content.trim().length > 0 &&
        !isExactTemplateArtifact(content, templatePath) &&
        !templateDetector.isTemplateOnly(content, registerPath),
    );
  }
  return registerPopulatedByPath.get(registerPath);
}

function isActivityRequirementEnforced(activity) {
  const trigger = conditionalActivityTriggers.find((candidate) => candidate.matches(activity));
  return trigger === undefined || isRegisterPopulated(trigger.registerPath, trigger.templatePath);
}

function normalizeArtifactPath(artifactPath) {
  return artifactPath.replace(/\\/gu, '/').replace(/\/?$/u, (match) =>
    artifactPath.endsWith('/') || artifactPath.endsWith('\\') ? '/' : match,
  );
}

function fileNameForArtifactPath(relativePath) {
  const normalized = relativePath.replace(/\\/gu, '/').replace(/\/$/u, '');
  return path.posix.basename(normalized) || relativePath;
}

function collectionRootHasGeneratedFiles(relativeRoot) {
  const normalizedRoot = relativeRoot.replace(/\\/gu, '/').replace(/\/$/u, '');
  const absoluteRoot = path.join(saaRoot, normalizedRoot);
  if (!fs.existsSync(absoluteRoot)) {
    return false;
  }

  return listFiles(absoluteRoot).some((relativePath) => {
    const normalized = relativePath.replace(/\\/gu, '/');
    if (normalized.includes('/agent-run-record/')) {
      return false;
    }
    if (normalized.toLowerCase().endsWith('/readme.md')) {
      return false;
    }
    return !templateDetector.isTemplateOnly(readText(relativePath), relativePath);
  });
}

function isExactTemplateArtifact(content, templateRef) {
  if (typeof templateRef !== 'string' || templateRef.length === 0) {
    return false;
  }
  const templateContent = readText(templateRef);
  if (!templateContent.trim()) {
    return false;
  }
  return templateDetector.normalize(content).trim() === templateDetector.normalize(templateContent).trim();
}

function collectSlices() {
  const plannedSlices = collectPlannedSlices();
  const bySliceId = new Map(plannedSlices.map((slice) => [slice.sliceId, slice]));
  const sliceRoot = path.join(saaRoot, 'slices');
  if (!fs.existsSync(sliceRoot)) {
    return plannedSlices;
  }

  const sliceRecords = fs
    .readdirSync(sliceRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const relativePath = path.posix.join('slices', entry.name);
      const markdownFiles = listFiles(path.join(sliceRoot, entry.name)).filter((filePath) =>
        filePath.endsWith('.md'),
      );
      const text = markdownFiles.map(readText).join('\n');
      const status = inferStatus(text);
      const readiness = inferReadiness(text, status);
      return {
        sliceId: entry.name,
        name: titleFromSlice(entry.name, text),
        tranche: parseFirstMatch(text, /tranche[:\s]+`?([^`\n|]+)/iu) || 'Unassigned',
        surface: inferSurface(text),
        status,
        readiness,
        owner: inferOwner(text),
        nextAction: nextActionForSlice(status, readiness),
        path: relativePath,
      };
    })
    .sort((a, b) => a.sliceId.localeCompare(b.sliceId));

  for (const slice of sliceRecords) {
    const plannedSliceId = findPlannedSliceId(bySliceId, slice);
    if (plannedSliceId === undefined) {
      // Physical slice folders are registered even when no implementation plan or prompt index lists them.
      bySliceId.set(slice.sliceId, slice);
      continue;
    }

    const existing = bySliceId.get(plannedSliceId);
    const status = promoteStatus(existing.status, slice.status);
    const readiness = ['implemented', 'verified'].includes(slice.status) ? 'ready' : existing.readiness;
    bySliceId.set(plannedSliceId, {
      ...existing,
      tranche: existing.tranche === 'Unassigned' && slice.tranche ? slice.tranche : existing.tranche,
      status,
      readiness,
      nextAction: nextActionForSlice(status, readiness),
      path: slice.path,
    });
  }

  return [...bySliceId.values()].sort(compareSlices);
}

// Planned slices use IDs such as S1 while their folders are named S1-<slug>, so match by ID, path, or ID prefix.
function findPlannedSliceId(bySliceId, physicalSlice) {
  const folderName = physicalSlice.sliceId.toLowerCase();
  for (const [sliceId, planned] of bySliceId) {
    const plannedId = sliceId.toLowerCase();
    if (
      plannedId === folderName ||
      planned.path === physicalSlice.path ||
      folderName.startsWith(`${plannedId}-`)
    ) {
      return sliceId;
    }
  }
  return undefined;
}

function collectPlannedSlices() {
  const planSlices = parseImplementationPlanSlices();
  const promptSlices = parsePromptIndexSlices();
  const progressSignals = collectSliceProgressSignals();
  const bySliceId = new Map(planSlices.map((slice) => [slice.sliceId, slice]));
  for (const slice of promptSlices) {
    bySliceId.set(slice.sliceId, {
      ...(bySliceId.get(slice.sliceId) ?? {}),
      ...slice,
    });
  }
  for (const signal of progressSignals) {
    const existing = bySliceId.get(signal.sliceId);
    if (existing === undefined) {
      continue;
    }

    bySliceId.set(signal.sliceId, {
      ...existing,
      status: promoteStatus(existing.status, signal.status),
      readiness: ['implemented', 'verified'].includes(signal.status) ? 'ready' : existing.readiness,
      nextAction:
        signal.status === 'verified'
          ? 'Use as completed downstream capability.'
          : 'Complete verification and evidence reconciliation.',
    });
  }
  return [...bySliceId.values()].sort(compareSlices);
}

function parseImplementationPlanSlices() {
  const relativePath = 'stages/develop/implementation-plan/implementation-plan.md';
  const rows = parseMarkdownTable(readText(relativePath), 'Slice ID');
  const capabilityBySlice = collectCapabilityObligations();
  return rows
    .map((row) => {
      const sliceId = cleanCell(row['Slice ID']);
      const name = cleanCell(row['Slice Name']);
      if (!sliceId || !name) {
        return null;
      }
      const readiness = normalizeStatus(cleanCell(row['Authoring readiness'])) || 'not-ready';
      const status = normalizeStatus(cleanCell(row.Status)) || 'planned';
      return {
        sliceId,
        name,
        tranche: trancheForSlice(row),
        surface: cleanCell(row['Delivery surface']) || 'platform',
        status,
        readiness: readiness === 'ready' ? 'ready' : 'blocked',
        mockIds: cleanCell(row['Required Screen Mock IDs']) || cleanCell(row['Mock Reference']),
        mockPaths: cleanCell(row['Required Mock Paths']),
        mockAuthority: cleanCell(row['Mock Authority']),
        qaCapabilityStatus: capabilitySummaryForSlice(capabilityBySlice.get(sliceId)),
        stackToolFamilyStatus: stackSummaryForSlice(capabilityBySlice.get(sliceId)),
        owner: ownerForSurface(cleanCell(row['Delivery surface'])),
        nextAction:
          readiness === 'ready'
            ? 'Proceed with prompt authoring or implementation when selected.'
            : cleanCell(row.Prerequisites) || 'Resolve prerequisite blockers before execution.',
        path: path.posix.join('slices', `${sliceId}-${slugForPath(name)}`),
      };
    })
    .filter(Boolean);
}

function parsePromptIndexSlices() {
  const relativePath = 'stages/develop/prompt-library/prompt-index.md';
  const rows = parseMarkdownTable(readText(relativePath), 'Slice ID');
  const capabilityBySlice = collectCapabilityObligations();
  return rows
    .map((row) => {
      const sliceId = cleanCell(row['Slice ID']);
      const name = cleanCell(row['Slice Name']);
      if (!sliceId || !name) {
        return null;
      }
      const status = normalizeStatus(cleanCell(row.Status)) || 'planned';
      const pathFromPrompt = parseFirstMatch(cleanCell(row['Prompt File']), /(slices\/.+?)\/prompt\.md/iu);
      return {
        sliceId,
        name,
        tranche: trancheForSlice(row),
        surface: cleanCell(row['Delivery Surface']) || 'platform',
        status: ['drafted', 'implemented', 'verified'].includes(status) ? status : 'planned',
        readiness: status === 'blocked' ? 'blocked' : 'ready',
        mockIds: cleanCell(row['Required Screen Mock IDs']) || cleanCell(row['Mock Reference']),
        mockPaths: cleanCell(row['Required Mock Paths']),
        mockAuthority: cleanCell(row['Mock Authority']),
        qaCapabilityStatus: capabilitySummaryForSlice(capabilityBySlice.get(sliceId)),
        stackToolFamilyStatus: stackSummaryForSlice(capabilityBySlice.get(sliceId)),
        owner: ownerForSurface(cleanCell(row['Delivery Surface'])),
        nextAction: cleanCell(row['Gating and Notes']) || nextActionForSlice(status, status),
        path: pathFromPrompt || path.posix.join('slices', `${sliceId}-${slugForPath(name)}`),
      };
    })
    .filter(Boolean);
}

function collectSliceProgressSignals() {
  const implementRoot = path.join(saaRoot, 'stages', 'develop', 'implement-slice');
  const files = listFiles(implementRoot).filter((relativePath) => relativePath.endsWith('.md'));
  return files
    .map((relativePath) => sliceProgressSignalFromText(readText(relativePath), relativePath))
    .filter(Boolean);
}

function sliceProgressSignalFromText(markdown, relativePath) {
  const slice = parseSliceReference(markdown);
  if (slice === null) {
    return null;
  }

  const explicitStatus = normalizeStatus(parseFirstMatch(markdown, /^-\s+Status:\s*`?([^`\n]+)`?/imu));
  const textStatus = inferSliceProgressStatus(markdown, slice.sliceId);
  const status = promoteStatus(explicitStatus || 'planned', textStatus);
  if (!['drafted', 'implemented', 'verified'].includes(status)) {
    return null;
  }

  const evidencePath = parseFirstMatch(markdown, /`(slices\/[^`]+)`/iu);
  return {
    sliceId: slice.sliceId,
    name: slice.name,
    tranche: trancheForSlice(),
    surface: 'full-stack',
    status,
    readiness: 'ready',
    owner: 'full-stack-feature-implementer',
    nextAction:
      status === 'verified'
        ? 'Use as completed downstream capability.'
        : 'Complete verification and evidence reconciliation.',
    path:
      evidencePath && evidencePath.includes('/')
        ? evidencePath.split('/').slice(0, 2).join('/')
        : path.posix.join('slices', `${slice.sliceId}-${slugForPath(slice.name)}`),
    sourcePath: relativePath,
  };
}

function parseSliceReference(markdown) {
  const explicit = markdown.match(/^-+\s*Slice:\s*`?(S\d+)\s*[-–]\s*([^`\n]+)`?/imu);
  if (explicit !== null) {
    return {
      sliceId: explicit[1],
      name: cleanCell(explicit[2]),
    };
  }

  const sentence = markdown.match(/\bImplemented\s+(S\d+)\s+(?:using|shell|code|implementation|slice)?/iu);
  if (sentence !== null) {
    return {
      sliceId: sentence[1],
      name: sentence[1],
    };
  }

  return null;
}

function inferSliceProgressStatus(markdown, sliceId) {
  const normalized = markdown.toLowerCase();
  if (
    normalized.includes(`${sliceId.toLowerCase()} implementation is complete and verified`) ||
    normalized.includes('status: verified')
  ) {
    return 'verified';
  }
  if (
    normalized.includes(`implemented ${sliceId.toLowerCase()}`) ||
    normalized.includes('status: implemented') ||
    normalized.includes('implementation is complete')
  ) {
    return 'implemented';
  }
  if (normalized.includes('prompt.md') || normalized.includes('low-level-design.md')) {
    return 'drafted';
  }
  return 'planned';
}

function parseMarkdownTable(markdown, firstHeader) {
  return parseMarkdownTables(markdown, firstHeader)[0] ?? [];
}

function parseMarkdownTables(markdown, firstHeader) {
  const lines = normalizeMarkdown(markdown).split('\n');
  const tables = [];
  for (let headerIndex = 0; headerIndex < lines.length; headerIndex += 1) {
    const line = lines[headerIndex];
    if (!line.trim().startsWith('|') || !line.includes(firstHeader)) {
      continue;
    }
    if (headerIndex + 2 >= lines.length) {
      continue;
    }

    const headers = splitMarkdownTableRow(line);
    const rows = [];
    for (const rowLine of lines.slice(headerIndex + 2)) {
      if (!rowLine.trim().startsWith('|')) {
        break;
      }

      const cells = splitMarkdownTableRow(rowLine);
      if (cells.length === 0) {
        continue;
      }

      rows.push(
        Object.fromEntries(headers.map((header, index) => [header, cells[index] ?? ''])),
      );
    }

    if (rows.length > 0) {
      tables.push(rows);
    }
  }
  return tables;
}

function splitMarkdownTableRow(line) {
  return line
    .trim()
    .replace(/^\|/u, '')
    .replace(/\|$/u, '')
    .split('|')
    .map((cell) => cell.trim());
}

function cleanCell(value) {
  return String(value ?? '')
    .replace(/<br\s*\/?>/giu, ' ')
    .replace(/`/gu, '')
    .trim();
}

function normalizeStatus(value) {
  const allowedStatuses = [
    'ready',
    'drafted',
    'mocked',
    'implemented',
    'verified',
    'planned',
    'blocked',
    'not-ready',
    'not-recorded',
    'selection-pending',
    'checkpoint-required',
    'awaiting-decision',
    'user-confirmed',
    'externally-blocked',
    'deferred',
    'complete',
    'not-applicable',
  ];
  const normalized = cleanCell(value).toLowerCase();
  const statusTokens = normalized
    .split(/[,;]+/u)
    .map((token) => token.trim().replace(/\s+/gu, '-'))
    .filter((token) => allowedStatuses.includes(token));

  if (statusTokens.length > 0) {
    return allowedStatuses.filter((status) => statusTokens.includes(status)).join(', ');
  }

  return normalized.replace(/\s+/gu, '-');
}

function promoteStatus(currentStatus, candidateStatus) {
  const rank = new Map([
    ['planned', 0],
    ['ready', 1],
    ['blocked', 1],
    ['drafted', 2],
    ['implemented', 3],
    ['verified', 4],
  ]);
  const current = highestStatusToken(normalizeStatus(currentStatus) || 'planned', rank);
  const candidate = highestStatusToken(normalizeStatus(candidateStatus) || 'planned', rank);
  return (rank.get(candidate) ?? 0) > (rank.get(current) ?? 0) ? candidate : current;
}

function highestStatusToken(status, rank) {
  return String(status ?? '')
    .split(/[,;]+/u)
    .map((token) => token.trim())
    .filter(Boolean)
    .sort((left, right) => (rank.get(right) ?? 0) - (rank.get(left) ?? 0))[0] ?? 'planned';
}

function normalizeMarkdown(markdown) {
  return String(markdown ?? '').replace(/\r\n/g, '\n');
}

// Tranches come from the project's own plan; no project-specific slice-number mapping is assumed.
function trancheForSlice(row = {}) {
  return cleanCell(row.Tranche) || 'Unassigned';
}

function ownerForSurface(surface) {
  const normalized = cleanCell(surface).toLowerCase();
  if (normalized === 'frontend') {
    return 'frontend-ui-designer';
  }
  if (normalized === 'backend') {
    return 'node-feature-implementer';
  }
  if (normalized === 'data') {
    return 'mongodb-data-architect';
  }
  return 'full-stack-feature-implementer';
}

function slugForPath(value) {
  return cleanCell(value)
    .replace(/[^a-z0-9]+/giu, '-')
    .replace(/^-|-$/gu, '');
}

function compareSlices(left, right) {
  return sliceNumber(left.sliceId) - sliceNumber(right.sliceId) || left.sliceId.localeCompare(right.sliceId);
}

function sliceNumber(sliceId) {
  const value = Number.parseInt(String(sliceId).replace(/^S/iu, ''), 10);
  return Number.isNaN(value) ? Number.MAX_SAFE_INTEGER : value;
}

function collectOverlaySignals(markdownFiles) {
  return markdownFiles.flatMap((relativePath) => {
    const normalized = relativePath.toLowerCase();
    const stageId = stageIdFromPath(relativePath);
    if (stageId === 'unknown') {
      return [];
    }

    const overlayId = ['quality', 'automation', 'security', 'risk', 'compliance'].find((id) =>
      normalized.includes(id),
    );
    if (overlayId === undefined) {
      return [];
    }

    return [
      {
        stageId,
        overlayId,
        fileName: path.basename(relativePath),
        status: templateDetector.isTemplateOnly(readText(relativePath), relativePath)
          ? 'missing'
          : 'present',
      },
    ];
    });
}

function collectCapabilityObligations() {
  const bySlice = new Map();
  for (const relativePath of [
    'stages/develop/implementation-plan/implementation-plan.md',
    'stages/develop/prompt-library/prompt-index.md',
  ]) {
    const capabilityRows = parseMarkdownTables(readText(relativePath), 'Slice ID')
      .filter((rows) => rows.some((row) => Object.hasOwn(row, 'Capability')))
      .flat();
    for (const row of capabilityRows) {
      const sliceId = cleanCell(row['Slice ID']);
      const capability = cleanCell(row.Capability);
      if (!sliceId || !capability) {
        continue;
      }
      const obligations = bySlice.get(sliceId) ?? [];
      obligations.push({
        capability,
        applicability: normalizeStatus(cleanCell(row.Applicability)) || 'unspecified',
        selectedTool: cleanCell(row['Selected Tool']) || 'TBD',
        selectedStackOrToolFamily:
          cleanCell(row['Selected Stack / Tool Family']) ||
          cleanCell(row.selectedStackOrToolFamily) ||
          'not-recorded',
        status: normalizeStatus(cleanCell(row.Status)) || 'pending',
      });
      bySlice.set(sliceId, obligations);
    }
  }
  return bySlice;
}

function collectStackVisibility(slices) {
  const stackDecisionRows = parseMarkdownTable(
    readText('stages/design/architecture-hld/high-level-design.md'),
    'Capability / Component',
  ).map((row) => ({
    component: cleanCell(row['Capability / Component']),
    decisionClass: cleanCell(row['Decision Class']),
    recommendedOption: cleanCell(row['Recommended Option']),
    optionsConsidered: cleanCell(row['Options Considered']),
    toolNames: cleanCell(row['Tool / Technology Names']),
    selectionStatus: normalizeStatus(cleanCell(row['Selection Status'])) || 'not-recorded',
    downstreamImpact: cleanCell(row['Downstream Impact']),
    specialistContributors: cleanCell(row['Specialist Contributors']),
  })).filter((row) => row.component);

  const qaToolingRows = parseMarkdownTable(
    readText('stages/design/architecture-hld/qa-strategy.md'),
    'Selected Stack / Surface',
  ).map((row) => ({
    selectedStackOrSurface: cleanCell(row['Selected Stack / Surface']),
    sourceDecision: cleanCell(row['Source Decision']),
    capabilities: cleanCell(row['Applicable QA Capabilities']),
    recommendedToolFamily: cleanCell(row['Recommended Tool / Tool Family']),
    selectionStatus: normalizeStatus(cleanCell(row['Selection Status'])) || 'not-recorded',
    downstreamImpact: cleanCell(row['Downstream Impact']),
  })).filter((row) => row.selectedStackOrSurface);

  const capabilityRows = [...collectCapabilityObligations().entries()].flatMap(([sliceId, rows]) =>
    rows.map((row) => ({
      sliceId,
      capability: row.capability,
      selectedTool: row.selectedTool,
      selectedStackOrToolFamily: row.selectedStackOrToolFamily,
      status: row.status,
      applicability: row.applicability,
    })),
  );

  const selected = stackDecisionRows.filter((row) =>
    ['selected', 'user-confirmed', 'resolved'].includes(row.selectionStatus),
  ).length;
  const pending = stackDecisionRows.filter((row) =>
    ['selection-pending', 'recommended-pending-confirmation', 'checkpoint-required', 'awaiting-decision'].includes(
      row.selectionStatus,
    ),
  ).length;
  const blocked = stackDecisionRows.filter((row) =>
    ['blocked', 'externally-blocked'].includes(row.selectionStatus),
  ).length;

  return {
    summary: {
      selectedDecisions: selected,
      pendingDecisions: pending,
      blockedDecisions: blocked,
      specialistCoverage: stackDecisionRows.filter((row) => row.specialistContributors).length,
      sliceObligations: capabilityRows.length,
      slicesWithStackSignals: slices.filter((slice) => slice.stackToolFamilyStatus !== 'not-recorded').length,
    },
    stackDecisions: stackDecisionRows,
    qaTooling: qaToolingRows,
    capabilityObligations: capabilityRows,
  };
}

function capabilitySummaryForSlice(obligations = []) {
  if (obligations.length === 0) {
    return 'not-recorded';
  }
  if (obligations.some((item) => item.status === 'blocked' || item.applicability === 'blocked')) {
    return 'blocked';
  }
  if (obligations.some((item) => item.status === 'selection-pending')) {
    return 'selection-pending';
  }
  if (obligations.some((item) => item.status === 'ready' || item.status === 'satisfied')) {
    return 'ready';
  }
  if (obligations.every((item) => item.status === 'not-applicable' || item.applicability === 'not-applicable')) {
    return 'not-applicable';
  }
  return 'pending';
}

function stackSummaryForSlice(obligations = []) {
  const values = Array.from(
    new Set(
      obligations
        .map((item) => cleanCell(item.selectedStackOrToolFamily))
        .filter((value) => value && !['not-recorded', 'not-applicable'].includes(value.toLowerCase())),
    ),
  );
  if (values.length === 0) {
    return 'not-recorded';
  }
  return values.slice(0, 3).join('; ') + (values.length > 3 ? '; ...' : '');
}

function toRecord(relativePath) {
  const content = readText(relativePath);
  return {
    stageId: stageIdFromPath(relativePath),
    fileName: path.basename(relativePath),
    path: relativePath,
    status: templateDetector.isTemplateOnly(content, relativePath) ? 'missing' : 'present',
  };
}

function stageIdFromPath(relativePath) {
  const normalized = relativePath.replace(/\\/gu, '/');
  const match = normalized.match(/^stages\/([^/]+)/u);
  return match === null ? 'unknown' : stageIdByFolder.get(match[1]) ?? match[1];
}

function listFiles(rootPath) {
  if (!fs.existsSync(rootPath)) {
    return [];
  }

  const files = [];
  for (const entry of fs.readdirSync(rootPath, { withFileTypes: true })) {
    const absolutePath = path.join(rootPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...listFiles(absolutePath));
      continue;
    }
    if (entry.isFile()) {
      files.push(path.relative(saaRoot, absolutePath).replace(/\\/gu, '/'));
    }
  }
  return files;
}

function readText(relativePath) {
  const absolutePath = path.join(saaRoot, relativePath);
  if (!fs.existsSync(absolutePath) || !fs.statSync(absolutePath).isFile()) {
    return '';
  }
  return fs.readFileSync(absolutePath, 'utf8');
}

function parseRunMetrics(markdown) {
  const section = templateDetector.extractSection(markdown, 'Run Metrics');
  if (!section) {
    return null;
  }
  const metrics = {
    startTime: templateDetector.stripTicks(templateDetector.parseBulletValue(section, 'Start time')),
    endTime: templateDetector.stripTicks(templateDetector.parseBulletValue(section, 'End time')),
    elapsed: templateDetector.stripTicks(templateDetector.parseBulletValue(section, 'Elapsed')),
    totalTokens: templateDetector.stripTicks(
      templateDetector.parseBulletValue(section, 'Total tokens'),
    ),
  };
  return Object.values(metrics).some(Boolean) ? metrics : null;
}

function inferStatus(text) {
  const explicitStatus = parseFirstMatch(text, /-\s+Status:\s*`?([a-z -]+)`?/iu)
    .toLowerCase()
    .replace(/\s+/gu, '-');
  if (
    ['verified', 'implemented', 'blocked', 'ready', 'drafted', 'planned', 'deferred'].includes(
      explicitStatus,
    )
  ) {
    return explicitStatus;
  }

  const normalized = text.toLowerCase();
  if (normalized.includes('verified')) {
    return 'verified';
  }
  if (normalized.includes('implemented')) {
    return 'implemented';
  }
  if (normalized.includes('blocked')) {
    return 'blocked';
  }
  if (normalized.includes('ready')) {
    return 'ready';
  }
  if (normalized.includes('draft')) {
    return 'drafted';
  }
  return 'planned';
}

function inferReadiness(text, status) {
  const explicitReadiness = parseFirstMatch(text, /-\s+Readiness:\s*`?([a-z -]+)`?/iu)
    .toLowerCase()
    .replace(/\s+/gu, '-');
  if (['ready', 'blocked', 'not-ready'].includes(explicitReadiness)) {
    return explicitReadiness;
  }

  const normalized = text.toLowerCase();
  if (status === 'blocked' || normalized.includes('not ready')) {
    return 'blocked';
  }
  if (['ready', 'implemented', 'verified'].includes(status)) {
    return 'ready';
  }
  return 'not-ready';
}

// Prefer the explicit "Slice name:" field; the first heading belongs to whichever file sorts first.
function titleFromSlice(sliceId, text) {
  const sliceName = cleanCell(parseFirstMatch(text, /^-\s+Slice name:\s*(.+)$/imu));
  const heading = parseFirstMatch(text, /^#\s+(.+)$/imu);
  return sliceName || heading || sliceId.replace(/[-_]+/gu, ' ');
}

function parseFirstMatch(text, pattern) {
  const match = pattern.exec(text);
  return match?.[1]?.trim() ?? '';
}

// Keywords are matched as whole words so short tokens such as "ui", "api", or "qa" do not hit words like
// "build", "capital", or "aqua".
function hasWord(text, words) {
  return words.some((word) => new RegExp(`\\b${word}\\b`, 'iu').test(text));
}

function inferSurface(text) {
  const explicitSurface = cleanCell(parseFirstMatch(text, /^-\s+Delivery surface:\s*(.+)$/imu));
  if (explicitSurface) {
    return explicitSurface;
  }
  if (hasWord(text, ['frontend', 'ui'])) {
    return 'frontend';
  }
  if (hasWord(text, ['api', 'backend', 'node'])) {
    return 'backend';
  }
  if (hasWord(text, ['mongo', 'mongodb', 'data'])) {
    return 'data';
  }
  if (hasWord(text, ['integration', 'connector'])) {
    return 'integration';
  }
  return 'platform';
}

function inferOwner(text) {
  const explicitOwner = cleanCell(parseFirstMatch(text, /^-\s+Owner:\s*(.+)$/imu));
  if (explicitOwner) {
    return explicitOwner;
  }
  if (hasWord(text, ['security'])) {
    return 'security-agent';
  }
  if (hasWord(text, ['qa', 'quality'])) {
    return 'qa-architect';
  }
  if (hasWord(text, ['frontend', 'ui'])) {
    return 'frontend-ui-designer';
  }
  return 'full-stack-feature-implementer';
}

function nextActionForSlice(status, readiness) {
  if (status === 'verified') {
    return 'Use as completed downstream capability.';
  }
  if (status === 'implemented') {
    return 'Complete verification and evidence reconciliation.';
  }
  if (readiness === 'ready') {
    return 'Proceed with governed slice execution.';
  }
  if (readiness === 'blocked') {
    return 'Resolve blocker before downstream execution.';
  }
  return 'Complete prerequisite artifacts and readiness evidence.';
}

function formatDate(date) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

function loadUmdModule(absolutePath) {
  const module = { exports: {} };
  const sandbox = {
    module,
    exports: module.exports,
    globalThis: {},
  };
  vm.runInNewContext(fs.readFileSync(absolutePath, 'utf8'), sandbox, { filename: absolutePath });
  return module.exports;
}

main();
