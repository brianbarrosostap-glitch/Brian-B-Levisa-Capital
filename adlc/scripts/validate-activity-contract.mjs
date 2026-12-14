#!/usr/bin/env node

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const args = parseArgs(process.argv.slice(2));
const activity = args.activity ?? '03.03';
// Default to the workbench that contains this script so it works from any current directory.
const defaultRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = path.resolve(args.root ?? defaultRoot);
const contractSpec = contractSpecFor(activity);

if (
  args.help ||
  contractSpec === undefined ||
  (contractSpec.requiresSlice && args.slice === undefined) ||
  (contractSpec.requiresMock && args.mock === undefined) ||
  (contractSpec.requiresTestSlice && args.testSlice === undefined) ||
  (contractSpec.requiresRemediation && args.remediation === undefined) ||
  (contractSpec.requiresChangeSlice && args.changeSlice === undefined)
) {
  printUsage();
  process.exit(args.help ? 0 : 2);
}

const contractPath = path.join(root, contractSpec.path);
const contract = JSON.parse(readFileSync(contractPath, 'utf8'));
const context = {
  sliceKey: args.slice,
  mockId: args.mock,
  testSliceKey: args.testSlice,
  remediationId: args.remediation,
  changeSliceKey: args.changeSlice,
};
const findings = [];

for (const output of contract.requiredOutputs ?? []) {
  const relativePath = interpolate(output.path, context);
  const absolutePath = path.join(root, ...relativePath.split('/'));
  if (!isInside(root, absolutePath)) {
    findings.push(finding(output.key, 'path-escapes-root', relativePath));
    continue;
  }
  if (!existsFile(absolutePath)) {
    findings.push(finding(output.key, 'missing-required-output', relativePath));
    continue;
  }
  const sizeBytes = statSync(absolutePath).size;
  if (sizeBytes < Number(output.minBytes ?? 1)) {
    findings.push(finding(output.key, 'output-too-small', relativePath, { sizeBytes }));
  }
}

for (const triplet of contract.requiredRunRecordTriplets ?? []) {
  const relativeRoot = interpolate(triplet.root, context);
  const absoluteRoot = path.join(root, ...relativeRoot.split('/'));
  if (!isInside(root, absoluteRoot)) {
    findings.push(finding(triplet.key, 'path-escapes-root', relativeRoot));
    continue;
  }
  if (!existsDirectory(absoluteRoot)) {
    findings.push(finding(triplet.key, 'missing-run-record-root', relativeRoot));
    continue;
  }
  const match = findTripletRunFolder(absoluteRoot, triplet.requiredSuffixes ?? []);
  if (match === undefined) {
    findings.push(
      finding(triplet.key, 'missing-run-record-triplet', relativeRoot, {
        requiredSuffixes: triplet.requiredSuffixes ?? [],
      }),
    );
  }
}

for (const signal of contract.requiredEvidenceSignals ?? []) {
  const relativePath = interpolate(signal.path, context);
  const absolutePath = path.join(root, ...relativePath.split('/'));
  if (!existsFile(absolutePath)) {
    findings.push(finding(signal.key, 'missing-evidence-signal-source', relativePath));
    continue;
  }
  const content = readFileSync(absolutePath, 'utf8');
  const signals = signal.mustContainAny ?? [];
  const allSignals = signal.mustContainAll ?? [];
  if (signals.length > 0 && !signals.some((item) => content.includes(item))) {
    findings.push(finding(signal.key, 'missing-evidence-signal', relativePath, { mustContainAny: signals }));
  }
  if (allSignals.length > 0 && !allSignals.every((item) => content.includes(item))) {
    findings.push(finding(signal.key, 'missing-evidence-signals', relativePath, { mustContainAll: allSignals }));
  }
}

for (const heading of contract.requiredHeadings ?? []) {
  const relativePath = interpolate(heading.path, context);
  const absolutePath = path.join(root, ...relativePath.split('/'));
  if (!existsFile(absolutePath)) {
    findings.push(finding(heading.key, 'missing-heading-source', relativePath));
    continue;
  }
  const content = readFileSync(absolutePath, 'utf8');
  if (!content.includes(heading.heading)) {
    findings.push(finding(heading.key, 'missing-required-heading', relativePath, { heading: heading.heading }));
  }
}

for (const row of contract.requiredContentRows ?? []) {
  const relativePath = interpolate(row.path, context);
  const absolutePath = path.join(root, ...relativePath.split('/'));
  if (!existsFile(absolutePath)) {
    findings.push(finding(row.key, 'missing-content-row-source', relativePath));
    continue;
  }
  const content = readFileSync(absolutePath, 'utf8');
  if (!content.includes(row.mustContain)) {
    findings.push(finding(row.key, 'missing-required-content', relativePath, { mustContain: row.mustContain }));
  }
}

for (const forbidden of contract.forbiddenContent ?? []) {
  const relativePath = interpolate(forbidden.path, context);
  const absolutePath = path.join(root, ...relativePath.split('/'));
  if (!existsFile(absolutePath)) {
    continue;
  }
  const content = readFileSync(absolutePath, 'utf8');
  const pattern = new RegExp(forbidden.pattern, forbidden.flags ?? 'u');
  if (pattern.test(content)) {
    findings.push(
      finding(forbidden.key, 'forbidden-content-present', relativePath, {
        pattern: forbidden.pattern,
        description: forbidden.description,
      }),
    );
  }
}

for (const rule of contract.validationCapabilityClosureRules ?? []) {
  const relativePath = interpolate(rule.path, context);
  const absolutePath = path.join(root, ...relativePath.split('/'));
  if (!existsFile(absolutePath)) {
    findings.push(finding(rule.key, 'missing-capability-closure-source', relativePath));
    continue;
  }
  const content = readFileSync(absolutePath, 'utf8');
  const required =
    rule.required === true ||
    (rule.requiredWhenEvidenceMentionsAny ?? []).some((term) => content.includes(term));
  if (!required) {
    continue;
  }
  const closure = capabilityClosure(content, rule.capability, rule.allowedClosureDispositions ?? []);
  if (!closure.mentioned) {
    findings.push(
      finding(rule.key, 'missing-capability-closure', relativePath, {
        capability: rule.capability,
      }),
    );
    continue;
  }
  if (closure.pendingWithoutExplicitDisposition) {
    findings.push(
      finding(rule.key, 'pending-capability-without-explicit-disposition', relativePath, {
        capability: rule.capability,
      }),
    );
    continue;
  }
  if (!closure.hasAllowedDisposition) {
    findings.push(
      finding(rule.key, 'missing-allowed-capability-disposition', relativePath, {
        capability: rule.capability,
        allowedClosureDispositions: rule.allowedClosureDispositions ?? [],
      }),
    );
  }
}

if (contract.contractId === 'EAC-02.08') {
  findings.push(...validateScreenMockInstanceContract(root, contract, args.mock));
}

if (contract.contractId === 'EAC-02.09') {
  findings.push(...validateDataScriptManifestContract(root, contract));
}

if (contract.contractId === 'EAC-05.02') {
  findings.push(...validateTestSliceIndexContract(root, contract));
}

const result = findings.length === 0 ? 'contract-passed' : 'contract-failed';
console.log(
  JSON.stringify(
    {
      result,
      contractId: contract.contractId,
      activity,
      ...(args.slice === undefined ? {} : { sliceKey: args.slice }),
      ...(args.mock === undefined ? {} : { mockId: args.mock }),
      ...(args.testSlice === undefined ? {} : { testSliceKey: args.testSlice }),
      ...(args.remediation === undefined ? {} : { remediationId: args.remediation }),
      ...(args.changeSlice === undefined ? {} : { changeSliceKey: args.changeSlice }),
      root,
      findings,
    },
    null,
    2,
  ),
);

process.exit(result === 'contract-passed' ? 0 : 1);

function findTripletRunFolder(rootPath, requiredSuffixes) {
  const candidates = listDirectories(rootPath).sort().reverse();
  for (const candidate of candidates) {
    const files = readdirSync(candidate, { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name);
    if (requiredSuffixes.every((suffix) => files.some((file) => file.endsWith(suffix)))) {
      return candidate;
    }
  }
  return undefined;
}

function listDirectories(rootPath) {
  const directories = [];
  for (const entry of readdirSync(rootPath, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      directories.push(path.join(rootPath, entry.name));
    }
  }
  return directories;
}

function interpolate(value, context) {
  return String(value)
    .replaceAll('{sliceKey}', context.sliceKey)
    .replaceAll('{mockId}', context.mockId)
    .replaceAll('{testSliceKey}', context.testSliceKey)
    .replaceAll('{remediationId}', context.remediationId)
    .replaceAll('{changeSliceKey}', context.changeSliceKey)
    .replaceAll('\\', '/');
}

function finding(key, issue, relativePath, details = {}) {
  return { key, issue, relativePath, ...details };
}

function capabilityClosure(content, capability, allowedDispositions) {
  const capabilityLines = content
    .split(/\r?\n/u)
    .filter((line) => line.toLowerCase().includes(String(capability).toLowerCase()));
  const normalizedAllowed = allowedDispositions.map((item) => String(item).toLowerCase());
  const capabilitySegments = capabilityLines.map((line) => capabilitySegment(line, capability));
  const hasAllowedDisposition = capabilitySegments.some((line) =>
    normalizedAllowed.some((disposition) => containsWordOrPhrase(line, disposition)),
  );
  const pendingWithoutExplicitDisposition = capabilitySegments.some(
    (line) =>
      containsWordOrPhrase(line, 'pending') &&
      !/\bno\s+pending\b/iu.test(line) &&
      !['blocked', 'waived', 'not-applicable', 'not applicable'].some((disposition) =>
        containsWordOrPhrase(line, disposition),
      ),
  );
  return {
    mentioned: capabilityLines.length > 0,
    hasAllowedDisposition,
    pendingWithoutExplicitDisposition,
  };
}

function capabilitySegment(line, capability) {
  const index = line.toLowerCase().indexOf(String(capability).toLowerCase());
  if (index < 0) {
    return line;
  }
  const afterCapability = line.slice(index);
  const endIndexes = [';', '|'].map((delimiter) => afterCapability.indexOf(delimiter)).filter((value) => value >= 0);
  const endIndex = endIndexes.length === 0 ? afterCapability.length : Math.min(...endIndexes);
  return afterCapability.slice(0, endIndex);
}

function containsWordOrPhrase(value, term) {
  const escaped = String(term).replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
  return new RegExp(`(^|[^A-Za-z0-9-])${escaped}([^A-Za-z0-9-]|$)`, 'iu').test(value);
}

function validateScreenMockInstanceContract(rootPath, contract, mockId) {
  const localFindings = [];
  const rules = contract.screenMockInstanceRules ?? {};
  const inventoryRelativePath = rules.inventoryPath;
  const inventoryPath = path.join(rootPath, ...inventoryRelativePath.split('/'));
  if (!existsFile(inventoryPath)) {
    return [finding('screen-mock-inventory', 'missing-inventory', inventoryRelativePath)];
  }

  const inventory = readFileSync(inventoryPath, 'utf8');
  const row = findMarkdownTableRow(inventory, rules.mockIdColumn ?? 'Mock ID', mockId);
  if (row === undefined) {
    return [finding('screen-mock-inventory-row', 'missing-selected-mock-row', inventoryRelativePath, { mockId })];
  }

  const mockPath = normalizeInventoryPath(row[rules.mockPathColumn ?? 'Mock Path']);
  const uiContractPath = normalizeInventoryPath(row[rules.uiContractPathColumn ?? 'UI Contract Path']);
  const authority = String(row[rules.authorityColumn ?? 'Authority Level'] ?? '').trim().toLowerCase();
  const readiness = String(row[rules.readinessColumn ?? 'Parity Readiness'] ?? '').trim().toLowerCase();
  const allowedAuthority = (rules.allowedAuthorityLevels ?? []).map((item) => String(item).toLowerCase());
  const allowedReadiness = (rules.allowedCompletionReadiness ?? []).map((item) => String(item).toLowerCase());

  if (!allowedAuthority.includes(authority)) {
    localFindings.push(
      finding('selected-mock-authority', 'invalid-or-non-generatable-authority', inventoryRelativePath, {
        mockId,
        authority,
      }),
    );
  }
  if (!allowedReadiness.includes(readiness)) {
    localFindings.push(
      finding('selected-mock-readiness', 'readiness-not-complete-for-generated-mock', inventoryRelativePath, {
        mockId,
        readiness,
      }),
    );
  }

  localFindings.push(
    ...validateGeneratedScreenMockFile(rootPath, mockPath, contract.requiredHtmlSignals ?? [], contract.forbiddenHtmlContent ?? []),
  );
  localFindings.push(
    ...validateGeneratedScreenMockContract(rootPath, uiContractPath, contract.requiredUiContractHeadings ?? []),
  );
  return localFindings;
}

function validateGeneratedScreenMockFile(rootPath, relativePath, requiredSignals, forbiddenPatterns) {
  const localFindings = [];
  if (relativePath.length === 0) {
    return [finding('screen-mock-html', 'missing-mock-path', '')];
  }
  const absolutePath = path.join(rootPath, ...relativePath.split('/'));
  if (!isInside(rootPath, absolutePath)) {
    return [finding('screen-mock-html', 'path-escapes-root', relativePath)];
  }
  if (!existsFile(absolutePath)) {
    return [finding('screen-mock-html', 'missing-generated-html', relativePath)];
  }
  const content = readFileSync(absolutePath, 'utf8');
  const visibleText = stripHtml(content);
  for (const signal of requiredSignals) {
    const present =
      signal === '<!doctype html>'
        ? content.trimStart().toLowerCase().startsWith('<!doctype html>')
        : content.toLowerCase().includes(String(signal).toLowerCase());
    if (!present) {
      localFindings.push(finding('screen-mock-html', 'missing-html-signal', relativePath, { signal }));
    }
  }
  if (!/<main[\s>]/iu.test(content) || visibleText.trim().length < 500) {
    localFindings.push(
      finding('screen-mock-html-depth', 'generated-html-lacks-substantive-main-content', relativePath),
    );
  }
  for (const forbidden of forbiddenPatterns) {
    const pattern = new RegExp(forbidden.pattern, forbidden.flags ?? 'u');
    if (pattern.test(visibleText)) {
      localFindings.push(
        finding(forbidden.key, 'forbidden-html-content-present', relativePath, {
          pattern: forbidden.pattern,
          description: forbidden.description,
        }),
      );
    }
  }
  return localFindings;
}

function validateGeneratedScreenMockContract(rootPath, relativePath, requiredHeadings) {
  const localFindings = [];
  if (relativePath.length === 0) {
    return [finding('screen-mock-ui-contract', 'missing-ui-contract-path', '')];
  }
  const absolutePath = path.join(rootPath, ...relativePath.split('/'));
  if (!isInside(rootPath, absolutePath)) {
    return [finding('screen-mock-ui-contract', 'path-escapes-root', relativePath)];
  }
  if (!existsFile(absolutePath)) {
    return [finding('screen-mock-ui-contract', 'missing-ui-contract', relativePath)];
  }
  const content = readFileSync(absolutePath, 'utf8');
  for (const heading of requiredHeadings) {
    if (!content.includes(heading)) {
      localFindings.push(
        finding('screen-mock-ui-contract-heading', 'missing-ui-contract-heading', relativePath, {
          heading,
        }),
      );
    }
  }
  if (!content.includes('DESIGN.md') || !content.includes('global-shell.html')) {
    localFindings.push(
      finding(
        'screen-mock-ui-contract-design-system-trace',
        'missing-design-system-or-shell-trace',
        relativePath,
      ),
    );
  }
  return localFindings;
}

function validateDataScriptManifestContract(rootPath, contract) {
  const localFindings = [];
  const rules = contract.dataScriptManifestRules ?? {};
  const manifestRelativePath = rules.manifestPath;
  const manifestPath = path.join(rootPath, ...manifestRelativePath.split('/'));
  if (!existsFile(manifestPath)) {
    return [finding('data-script-manifest', 'missing-manifest', manifestRelativePath)];
  }

  const manifest = readFileSync(manifestPath, 'utf8');
  const rows = findMarkdownTableRows(manifest, rules.scriptIdColumn ?? 'Script ID');
  if (rows.length === 0) {
    localFindings.push(finding('data-script-catalog', 'missing-script-catalog-rows', manifestRelativePath));
    return localFindings;
  }

  const allowedStatuses = (rules.allowedCompletionStatuses ?? []).map((item) => String(item).toLowerCase());
  const executableExtensions = rules.requiredExecutableExtensions ?? [];
  const dataScriptsRoot = 'stages/design/solution/data-scripts/';
  let executableReadyCount = 0;
  let dispositionCount = 0;

  for (const row of rows) {
    const scriptId = row[rules.scriptIdColumn ?? 'Script ID'] ?? '';
    const scriptPath = normalizeInventoryPath(row[rules.scriptPathColumn ?? 'Script Path']);
    const status = String(row[rules.executionStatusColumn ?? 'Execution Status'] ?? '').trim().toLowerCase();
    if (allowedStatuses.length > 0 && !allowedStatuses.includes(status)) {
      localFindings.push(
        finding('data-script-row-status', 'invalid-script-execution-status', manifestRelativePath, {
          scriptId,
          status,
        }),
      );
    }

    if (status === 'executable-ready') {
      executableReadyCount += 1;
      if (!scriptPath.startsWith(dataScriptsRoot)) {
        localFindings.push(
          finding('data-script-path', 'script-path-outside-data-scripts-root', manifestRelativePath, {
            scriptId,
            scriptPath,
          }),
        );
        continue;
      }
      if (!executableExtensions.some((extension) => scriptPath.endsWith(extension))) {
        localFindings.push(
          finding('data-script-extension', 'script-path-missing-executable-extension', manifestRelativePath, {
            scriptId,
            scriptPath,
          }),
        );
      }
      const absoluteScriptPath = path.join(rootPath, ...scriptPath.split('/'));
      if (!isInside(rootPath, absoluteScriptPath) || !existsFile(absoluteScriptPath)) {
        localFindings.push(
          finding('data-script-file', 'missing-executable-ready-script-file', manifestRelativePath, {
            scriptId,
            scriptPath,
          }),
        );
      }
    }

    if (['not-applicable', 'blocked', 'deferred'].includes(status)) {
      dispositionCount += 1;
    }
  }

  if (executableReadyCount === 0 && dispositionCount === 0) {
    localFindings.push(
      finding('data-script-disposition', 'missing-executable-or-explicit-disposition', manifestRelativePath),
    );
  }

  return localFindings;
}

function validateTestSliceIndexContract(rootPath, contract) {
  const localFindings = [];
  const rules = contract.testSliceIndexRules ?? {};
  const indexRelativePath = rules.indexPath;
  const indexPath = path.join(rootPath, ...indexRelativePath.split('/'));
  if (!existsFile(indexPath)) {
    return [finding('test-slice-index', 'missing-index', indexRelativePath)];
  }

  const index = readFileSync(indexPath, 'utf8');
  const rows = findMarkdownTableRows(index, rules.sliceKeyColumn ?? 'testSliceKey');
  if (rows.length === 0) {
    localFindings.push(finding('test-slice-index-rows', 'missing-test-slice-rows', indexRelativePath));
    return localFindings;
  }

  const allowedStatuses = (rules.allowedPlanningStatuses ?? []).map((status) => String(status).toLowerCase());
  for (const row of rows) {
    const sliceKey = row[rules.sliceKeyColumn ?? 'testSliceKey'] ?? '';
    const planPath = normalizeInventoryPath(row[rules.slicePlanPathColumn ?? 'testSlicePath']);
    const status = String(row.status ?? '').trim().toLowerCase();
    if (allowedStatuses.length > 0 && !allowedStatuses.includes(status)) {
      localFindings.push(
        finding('test-slice-status', 'invalid-test-slice-planning-status', indexRelativePath, {
          sliceKey,
          status,
        }),
      );
    }
    if (['planned', 'ready'].includes(status)) {
      const absolutePlanPath = path.join(rootPath, ...planPath.split('/'));
      if (!planPath.endsWith('/test-slice-plan.md') || !isInside(rootPath, absolutePlanPath) || !existsFile(absolutePlanPath)) {
        localFindings.push(
          finding('test-slice-plan', 'missing-test-slice-plan', indexRelativePath, {
            sliceKey,
            planPath,
          }),
        );
      }
    }
  }

  return localFindings;
}

function findMarkdownTableRows(content, requiredColumn) {
  const lines = content.split(/\r?\n/u);
  const rows = [];
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!isMarkdownTableRow(line) || !line.includes(requiredColumn)) {
      continue;
    }
    const headers = splitMarkdownTableRow(line).map(stripMarkdownCode);
    if (!headers.includes(requiredColumn)) {
      continue;
    }
    for (let rowIndex = index + 1; rowIndex < lines.length; rowIndex += 1) {
      const rowLine = lines[rowIndex];
      if (!isMarkdownTableRow(rowLine)) {
        break;
      }
      if (/^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/u.test(rowLine)) {
        continue;
      }
      const cells = splitMarkdownTableRow(rowLine).map(stripMarkdownCode);
      rows.push(Object.fromEntries(headers.map((header, cellIndex) => [header, String(cells[cellIndex] ?? '').trim()])));
    }
  }
  return rows;
}

function findMarkdownTableRow(content, keyColumn, keyValue) {
  const lines = content.split(/\r?\n/u);
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!isMarkdownTableRow(line) || !line.includes(keyColumn)) {
      continue;
    }
    const headers = splitMarkdownTableRow(line);
    const keyIndex = headers.findIndex((header) => header.trim() === keyColumn);
    if (keyIndex < 0) {
      continue;
    }
    for (let rowIndex = index + 1; rowIndex < lines.length; rowIndex += 1) {
      const rowLine = lines[rowIndex];
      if (!isMarkdownTableRow(rowLine)) {
        break;
      }
      if (/^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/u.test(rowLine)) {
        continue;
      }
      const cells = splitMarkdownTableRow(rowLine);
      if (stripMarkdownCode(cells[keyIndex]) !== keyValue) {
        continue;
      }
      return Object.fromEntries(headers.map((header, cellIndex) => [header.trim(), stripMarkdownCode(cells[cellIndex])]));
    }
  }
  return undefined;
}

function stripMarkdownCode(value) {
  const text = String(value ?? '').trim();
  return text.startsWith('`') && text.endsWith('`') ? text.slice(1, -1).trim() : text;
}

function isMarkdownTableRow(line) {
  return line.trim().startsWith('|') && line.includes('|');
}

function splitMarkdownTableRow(line) {
  return line
    .trim()
    .replace(/^\|/u, '')
    .replace(/\|$/u, '')
    .split('|')
    .map((cell) => cell.trim());
}

function normalizeInventoryPath(value) {
  return String(value ?? '')
    .replace(/`/gu, '')
    .trim()
    .replaceAll('\\', '/');
}

function stripHtml(value) {
  return String(value).replace(/<script[\s\S]*?<\/script>/giu, '').replace(/<style[\s\S]*?<\/style>/giu, '').replace(/<[^>]+>/gu, ' ');
}

function existsFile(absolutePath) {
  try {
    return statSync(absolutePath).isFile();
  } catch {
    return false;
  }
}

function existsDirectory(absolutePath) {
  try {
    return statSync(absolutePath).isDirectory();
  } catch {
    return false;
  }
}

function isInside(rootPath, candidatePath) {
  const relative = path.relative(rootPath, candidatePath);
  return relative.length === 0 || (!relative.startsWith('..') && !path.isAbsolute(relative));
}

function parseArgs(argv) {
  const parsed = {};
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--help' || arg === '-h') {
      parsed.help = true;
    } else if (arg === '--root') {
      parsed.root = argv[(index += 1)];
    } else if (arg === '--activity') {
      parsed.activity = argv[(index += 1)];
    } else if (arg === '--slice') {
      parsed.slice = argv[(index += 1)];
    } else if (arg === '--mock') {
      parsed.mock = argv[(index += 1)];
    } else if (arg === '--test-slice') {
      parsed.testSlice = argv[(index += 1)];
    } else if (arg === '--remediation') {
      parsed.remediation = argv[(index += 1)];
    } else if (arg === '--change-slice') {
      parsed.changeSlice = argv[(index += 1)];
    }
  }
  return parsed;
}

function printUsage() {
  console.log(
    [
      'Usage:',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 00.01 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 00.02 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 01.01 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 01.02 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 01.03 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.01 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.02 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.03 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.04 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.05 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.06 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.07 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.08 --mock <mockId> [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 02.09 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.01 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.02 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.03 --slice <sliceKey> [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.04 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.05 --remediation <remediationId> [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.06 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 03.07 --change-slice <changeSliceKey> [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.01 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.02 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.03 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.04 --test-slice <testSliceKey> [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.05 --test-slice <testSliceKey> [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.06 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.07 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 05.08 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 09.01 [--root <codestudioSAA-root>]',
      '  node codestudioSAA/scripts/validate-activity-contract.mjs --activity 09.02 [--root <codestudioSAA-root>]',
      '',
      '--root defaults to the workbench folder that contains this script.',
    ].join('\n'),
  );
}

function contractSpecFor(value) {
  switch (value) {
    case '00.01':
    case 'intake-classification':
    case '01-intake-analysis':
      return {
        path: path.join('activity-contracts', '00-01-intake-classification.contract.json'),
        requiresSlice: false,
      };
    case '00.02':
    case '10.01':
    case 'change-intake':
      return {
        path: path.join('activity-contracts', '00-02-change-intake.contract.json'),
        requiresSlice: false,
      };
    case '01.01':
    case 'requirements-definition':
    case '01-requirements':
      return {
        path: path.join('activity-contracts', '01-01-requirements-definition.contract.json'),
        requiresSlice: false,
      };
    case '01.02':
    case '10.02':
    case 'change-impact-analysis':
      return {
        path: path.join('activity-contracts', '01-02-change-impact-analysis.contract.json'),
        requiresSlice: false,
      };
    case '01.03':
    case '10.03':
    case 'change-decision-checkpoint':
      return {
        path: path.join('activity-contracts', '01-03-change-decision-checkpoint.contract.json'),
        requiresSlice: false,
      };
    case '02.01':
    case 'process-experience-flow':
    case '02-flow':
      return {
        path: path.join('activity-contracts', '02-01-process-experience-flow.contract.json'),
        requiresSlice: false,
      };
    case '02.02':
    case 'architecture-decisioning':
    case '03-architecture':
      return {
        path: path.join('activity-contracts', '02-02-architecture-decisioning.contract.json'),
        requiresSlice: false,
      };
    case '02.03':
    case 'qa-strategy':
      return {
        path: path.join('activity-contracts', '02-03-qa-strategy.contract.json'),
        requiresSlice: false,
      };
    case '02.04':
    case 'experience-design-system':
    case '04-ui-design':
      return {
        path: path.join('activity-contracts', '02-04-experience-design-system.contract.json'),
        requiresSlice: false,
      };
    case '02.05':
    case 'solution-design':
    case '06-solution':
      return {
        path: path.join('activity-contracts', '02-05-solution-design.contract.json'),
        requiresSlice: false,
      };
    case '02.06':
    case 'feature-end-to-end':
      return {
        path: path.join('activity-contracts', '02-06-feature-end-to-end.contract.json'),
        requiresSlice: false,
      };
    case '02.07':
    case 'screen-mock-planning':
    case 'screen-mocks':
      return {
        path: path.join('activity-contracts', '02-07-screen-mock-planning.contract.json'),
        requiresSlice: false,
      };
    case '02.08':
    case 'generate-screen-mock':
      return {
        path: path.join('activity-contracts', '02-08-generate-screen-mock.contract.json'),
        requiresSlice: false,
        requiresMock: true,
      };
    case '02.09':
    case 'data-scripts':
      return {
        path: path.join('activity-contracts', '02-09-data-scripts.contract.json'),
        requiresSlice: false,
      };
    case '03.01':
    case 'develop-slice-execution-plan':
    case '09-plan':
      return {
        path: path.join('activity-contracts', '03-01-develop-slice-execution-plan.contract.json'),
        requiresSlice: false,
      };
    case '03.02':
    case 'slice-execution-records':
    case '10-prompt-library':
      return {
        path: path.join('activity-contracts', '03-02-slice-execution-records.contract.json'),
        requiresSlice: false,
      };
    case '03.03':
    case 'implement-slice':
      return {
        path: path.join('activity-contracts', '03-03-implement-slice.contract.json'),
        requiresSlice: true,
      };
    case '03.04':
    case 'remediation-execution-records':
    case '03-4-remediation-execution-records':
      return {
        path: path.join('activity-contracts', '03-04-remediation-execution-records.contract.json'),
        requiresSlice: false,
      };
    case '03.05':
    case 'remediate-defect':
    case '03-5-remediate-defect':
      return {
        path: path.join('activity-contracts', '03-05-remediate-defect.contract.json'),
        requiresSlice: false,
        requiresRemediation: true,
      };
    case '03.06':
    case '10.04':
    case 'change-slice-planning':
      return {
        path: path.join('activity-contracts', '03-06-change-slice-planning.contract.json'),
        requiresSlice: false,
      };
    case '03.07':
    case '10.05':
    case 'implement-change-slice':
      return {
        path: path.join('activity-contracts', '03-07-implement-change-slice.contract.json'),
        requiresSlice: false,
        requiresChangeSlice: true,
      };
    case '05.01':
    case 'test-planning':
    case '05-1-test-planning':
      return {
        path: path.join('activity-contracts', '05-01-test-planning.contract.json'),
        requiresSlice: false,
      };
    case '05.02':
    case 'test-case-and-slice-planning':
    case '05-2-test-case-and-slice-planning':
      return {
        path: path.join('activity-contracts', '05-02-test-case-and-slice-planning.contract.json'),
        requiresSlice: false,
      };
    case '05.03':
    case 'test-data-environment-readiness':
    case '05-3-test-data-environment-readiness':
      return {
        path: path.join('activity-contracts', '05-03-test-data-environment-readiness.contract.json'),
        requiresSlice: false,
      };
    case '05.04':
    case 'implement-test-slice-automation':
    case '05-4-implement-test-slice-automation':
      return {
        path: path.join('activity-contracts', '05-04-implement-test-slice-automation.contract.json'),
        requiresSlice: false,
        requiresTestSlice: true,
      };
    case '05.05':
    case 'execute-test-slice':
    case '05-5-execute-test-slice':
      return {
        path: path.join('activity-contracts', '05-05-execute-test-slice.contract.json'),
        requiresSlice: false,
        requiresTestSlice: true,
      };
    case '05.06':
    case 'defect-triage-remediation-planning':
    case '05-6-defect-triage-remediation-planning':
      return {
        path: path.join('activity-contracts', '05-06-defect-triage-remediation-planning.contract.json'),
        requiresSlice: false,
      };
    case '05.07':
    case 'qa-evidence-exit':
    case '05-7-qa-evidence-exit':
      return {
        path: path.join('activity-contracts', '05-07-qa-evidence-exit.contract.json'),
        requiresSlice: false,
      };
    case '05.08':
    case '10.06':
    case 'change-validation':
      return {
        path: path.join('activity-contracts', '05-08-change-validation.contract.json'),
        requiresSlice: false,
      };
    case '09.01':
    case 'traceability-consolidation':
    case '09-1-traceability-consolidation':
      return {
        path: path.join('activity-contracts', '09-01-traceability-consolidation.contract.json'),
        requiresSlice: false,
      };
    case '09.02':
    case '10.07':
    case 'change-govern-rollup':
      return {
        path: path.join('activity-contracts', '09-02-change-govern-rollup.contract.json'),
        requiresSlice: false,
      };
    default:
      return undefined;
  }
}
