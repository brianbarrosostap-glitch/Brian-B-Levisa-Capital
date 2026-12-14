(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
    return;
  }

  root.CodeStudioSaaTemplateDetector = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function normalize(markdown) {
    return (markdown ?? '').replace(/\r\n/g, '\n');
  }

  function stripFencedCodeBlocks(markdown) {
    return normalize(markdown).replace(/```[\s\S]*?```/g, '');
  }

  function stripTicks(value) {
    return String(value ?? '').replace(/`/g, '').trim();
  }

  function extractSection(markdown, heading) {
    const normalized = normalize(markdown);
    const headingPattern = new RegExp(`^##\\s+${escapeRegExp(heading)}\\s*$`, 'imu');
    const match = headingPattern.exec(normalized);
    if (match === null) {
      return '';
    }

    const contentStart = match.index + match[0].length;
    const remainder = normalized.slice(contentStart);
    const nextHeading = remainder.search(/\n##\s+/u);
    return (nextHeading === -1 ? remainder : remainder.slice(0, nextHeading)).trim();
  }

  function parseBulletValue(markdownSection, label) {
    const escapedLabel = escapeRegExp(label);
    const normalized = normalize(markdownSection);
    const directMatch = normalized.match(new RegExp(`^-\\s+${escapedLabel}:\\s*(.+)$`, 'imu'));
    if (directMatch?.[1]?.trim()) {
      return directMatch[1].trim();
    }

    const lines = normalized.split('\n');
    const labelPattern = new RegExp(`^-\\s+${escapedLabel}:\\s*$`, 'iu');
    const labelIndex = lines.findIndex((line) => labelPattern.test(line.trim()));
    if (labelIndex === -1) {
      return '';
    }

    for (const line of lines.slice(labelIndex + 1)) {
      const trimmed = line.trim();
      if (!trimmed) {
        continue;
      }
      if (trimmed.startsWith('- ') && !line.startsWith('  ')) {
        break;
      }
      const nestedBullet = trimmed.match(/^[-*]\s+(.+)$/u);
      return nestedBullet?.[1]?.trim() ?? trimmed;
    }

    return '';
  }

  function isTemplateOnly(markdown, artifactPath = '') {
    const normalized = normalize(markdown).trim();
    if (!normalized) {
      return true;
    }

    const normalizedPath = String(artifactPath).replace(/\\/gu, '/').toLowerCase();
    if (
      normalizedPath.endsWith('-template.md') ||
      normalizedPath.includes('/templates/') ||
      normalizedPath.includes('\\templates\\')
    ) {
      return true;
    }

    const detectionText = stripFencedCodeBlocks(normalized);
    const placeholderPatterns = [
      /not-started/iu,
      /populate when/iu,
      /template entry/iu,
      /^-\s+[^:\n]+:\s*`?<[^>\n]+>`?\s*$/imu,
      /^\|\s*`?<[^|>]+>`?\s*\|/imu,
    ];

    if (looksPlaceholderOnly(detectionText, placeholderPatterns)) {
      return true;
    }

    return false;
  }

  function looksPlaceholderOnly(markdown, placeholderPatterns) {
    const lines = markdown
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .filter((line) => !/^---$/u.test(line))
      .filter((line) => !/^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/u.test(line));

    if (lines.length === 0) {
      return true;
    }

    const placeholderLineCount = lines.filter((line) =>
      placeholderPatterns.some((pattern) => pattern.test(line)),
    ).length;
    if (placeholderLineCount === 0) {
      return false;
    }

    const authoredLineCount = lines.length - placeholderLineCount;
    return authoredLineCount < 3 || placeholderLineCount >= Math.max(6, authoredLineCount * 0.35);
  }

  function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
  }

  return {
    extractSection,
    isTemplateOnly,
    normalize,
    parseBulletValue,
    stripFencedCodeBlocks,
    stripTicks,
  };
});
