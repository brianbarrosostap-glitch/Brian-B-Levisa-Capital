/*
 * CodeStudioSAA shared UI runtime.
 *
 * Classic script (no modules) so pages keep working when opened straight from disk (file://).
 * Exposes window.SAAUI with:
 *   - formatting helpers (esc, humanize, tone)
 *   - string components (badge, progress, ring, empty, kpi icons)
 *   - the application shell (sidebar, header, breadcrumbs, command palette)
 *   - one delegated event layer (registered once per page lifecycle)
 *
 * Data comes only from window.CS_SAA_DASHBOARD_DATA, written by scripts/update-saa-dashboard.js.
 * Nothing here calculates readiness; it only presents what the generator produced.
 */
(function (global) {
  'use strict';

  if (global.SAAUI) {
    return; // Guard against the script being included twice.
  }

  const data = global.CS_SAA_DASHBOARD_DATA || null;

  /* Display names for the lifecycle phases, keyed by stage id. Only the presentation changes;
     the generated snapshot and the methodology keep their original names. */
  const PHASE_DISPLAY_NAMES = {
    '00-project-intake': 'Discovery',
    '01-plan': 'Planning',
    '02-design': 'Architecture',
    '03-develop': 'Implementation',
    '04-build': 'Integration (CI)',
    '05-test': 'QA / Verification',
    '06-deploy': 'Release (CD)',
    '07-operate': 'Operations',
    '08-monitor': 'Observability',
    '09-govern': 'Governance',
  };

  function applyPhaseDisplayNames(snapshot) {
    if (!snapshot) {
      return;
    }
    const renamed = new Map(); // original name -> display name
    for (const phase of snapshot.phases || []) {
      const display = PHASE_DISPLAY_NAMES[phase.id];
      if (display) {
        renamed.set(phase.name, display);
        phase.name = display;
      }
    }
    for (const [stageId, workspace] of Object.entries(snapshot.workspaces || {})) {
      const display = PHASE_DISPLAY_NAMES[stageId];
      if (display) {
        renamed.set(workspace.name, display);
        workspace.name = display;
      }
    }
    for (const row of snapshot.overlays || []) {
      row.stageName = PHASE_DISPLAY_NAMES[row.stageId] || row.stageName;
    }
    for (const action of snapshot.nextActions || []) {
      action.area = renamed.get(action.area) || action.area;
    }
    if (snapshot.summary && renamed.has(snapshot.summary.activePhase)) {
      snapshot.summary.activePhase = renamed.get(snapshot.summary.activePhase);
    }
    snapshot.risks = (snapshot.risks || []).map((risk) => {
      const match = String(risk).match(/^(.+?) is blocked:/);
      return match && renamed.has(match[1]) ? renamed.get(match[1]) + risk.slice(match[1].length) : risk;
    });
  }

  applyPhaseDisplayNames(data);

  /* ---------- Formatting ---------- */

  const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ENTITIES[character]);
  const cssKey = (value) => String(value || '').toLowerCase().replace(/\s+/g, '-');

  function humanize(value) {
    const text = String(value ?? '').replace(/[-_]+/g, ' ').trim();
    return text ? text.charAt(0).toUpperCase() + text.slice(1) : '';
  }

  const TONES = {
    success: ['approved', 'pass', 'present', 'ready', 'implemented', 'verified', 'user-confirmed', 'complete', 'review-focus'],
    warning: [
      'pending', 'warning', 'checkpoint-required', 'awaiting-decision', 'overridden', 'deferred', 'in-progress',
      'review-ready', 'generated', 'ready-with-conditions', 'remediated', 'fixed-pending-retest', 'medium',
    ],
    danger: ['blocked', 'missing', 'not-ready', 'externally-blocked', 'failed', 'high', 'critical'],
    info: ['active'],
  };

  /** Maps any status string from the snapshot to one of: success, warning, danger, info, neutral. */
  function tone(status) {
    const key = cssKey(status);
    for (const [name, keys] of Object.entries(TONES)) {
      if (keys.includes(key)) {
        return name;
      }
    }
    return 'neutral';
  }

  function formatTimestamp(iso) {
    if (!iso) {
      return null;
    }
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) {
      return String(iso);
    }
    return date.toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function relativeTime(iso) {
    const date = new Date(iso);
    if (!iso || Number.isNaN(date.getTime())) {
      return null;
    }
    const seconds = Math.round((Date.now() - date.getTime()) / 1000);
    if (seconds < 0) {
      return null;
    }
    const units = [
      ['day', 86400],
      ['hour', 3600],
      ['minute', 60],
    ];
    for (const [unit, size] of units) {
      if (seconds >= size) {
        const count = Math.floor(seconds / size);
        return `${count} ${unit}${count === 1 ? '' : 's'} ago`;
      }
    }
    return 'just now';
  }

  /** Parses "a/b" snapshot values. Returns null for anything that is not a ratio. */
  function parseRatio(value) {
    const match = String(value ?? '').match(/^\s*(\d+)\s*\/\s*(\d+)\s*$/);
    if (!match) {
      return null;
    }
    const current = Number(match[1]);
    const total = Number(match[2]);
    return { current, total, percent: total > 0 ? Math.round((current / total) * 100) : null };
  }

  /** Stage artifact paths are relative to the codestudioSAA root, one level above cs-dashboard/. */
  const fileHref = (relativePath) => `../${String(relativePath || '').replace(/^\/+/, '')}`;

  /* ---------- Icons ---------- */

  const ICONS = {
    dashboard: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    handoff: '<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
    worklog: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
    trace: '<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    package: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    octagon: '<path d="M12 16h.01"/><path d="M12 8v4"/><path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    collapse: '<path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    list: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
    timer: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
    circle: '<circle cx="12" cy="12" r="9"/>',
  };

  const icon = (name, extraClass = '') =>
    `<svg class="icon ${extraClass}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.circle}</svg>`;

  /* ---------- Components (string renderers) ---------- */

  /** StatusBadge: one component, one colour meaning, everywhere. */
  function badge(status, label, options = {}) {
    const text = label ?? humanize(status);
    const size = options.large ? ' badge-lg' : '';
    return `<span class="badge tone-${tone(status)}${size}" title="${esc(options.title || '')}">${esc(text)}</span>`;
  }

  /** ProgressBar. `percent` null renders nothing so we never imply a value that does not exist. */
  function progress(percent, toneName = 'success', label = '') {
    if (percent === null || percent === undefined || Number.isNaN(Number(percent))) {
      return '';
    }
    const value = Math.max(0, Math.min(100, Number(percent)));
    return `<div class="progress tone-${toneName}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}" aria-label="${esc(label)}"><span style="--value:${value}%"></span></div>`;
  }

  /** ProgressRing (SVG). */
  function ring(percent, caption, options = {}) {
    const size = 120;
    const stroke = options.stroke ?? 10;
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    const hasValue = percent !== null && percent !== undefined && !Number.isNaN(Number(percent));
    const value = hasValue ? Math.max(0, Math.min(100, Number(percent))) : 0;
    const offset = circumference * (1 - value / 100);
    return `
      <div class="ring ${esc(options.className || '')}" role="img" aria-label="${esc(caption)}: ${hasValue ? `${value}%` : 'unavailable'}">
        <svg viewBox="0 0 ${size} ${size}" width="100%" height="100%">
          <circle class="ring-track" cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke-width="${stroke}"/>
          <circle class="ring-value" cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke-width="${stroke}"
            stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="${(hasValue ? offset : circumference).toFixed(2)}"/>
        </svg>
        <div class="ring-label">
          <strong>${hasValue ? `${value}<small>%</small>` : '—'}</strong>
          <span>${esc(caption)}</span>
        </div>
      </div>`;
  }

  /** EmptyState. */
  function empty(title, text = '', iconName = 'info', compact = false) {
    return `
      <div class="empty${compact ? ' compact' : ''}">
        <div class="empty-icon">${icon(iconName)}</div>
        <strong>${esc(title)}</strong>
        ${text ? `<p>${esc(text)}</p>` : ''}
      </div>`;
  }

  /** Error state used when the generated snapshot is missing. */
  function snapshotMissing() {
    return `
      <div class="alert" role="alert">
        ${icon('alert')}
        <div>
          <strong>Dashboard snapshot not found</strong>
          <p>No <code>workflow-dashboard.generated.js</code> data was loaded. From the codestudioSAA folder run
          <code>node cs-dashboard/scripts/update-saa-dashboard.js</code>, then reload this page.</p>
        </div>
      </div>`;
  }

  /** Path display with a copy control; full path always available via title + copy. */
  function pathCell(relativePath, options = {}) {
    if (!relativePath) {
      return '<span class="text-2">—</span>';
    }
    return `
      <div class="path-cell">
        <span class="path${options.wrap ? ' wrap' : ''}" title="${esc(relativePath)}">${esc(relativePath)}</span>
        <button class="btn btn-ghost btn-icon btn-sm" type="button" data-action="copy" data-copy="${esc(relativePath)}" title="Copy path" aria-label="Copy path ${esc(relativePath)}">${icon('copy', 'icon-sm')}</button>
      </div>`;
  }

  /** Open link for files that exist on disk. Missing artifacts get no link, because there is nothing to open. */
  function openFileButton(relativePath, status, label = 'Open') {
    if (!relativePath || cssKey(status) !== 'present') {
      return '';
    }
    return `<a class="btn btn-sm" href="${esc(fileHref(relativePath))}" target="_blank" rel="noopener">${icon('external')}${esc(label)}</a>`;
  }

  /* ---------- Data helpers ---------- */

  const phases = () => (data && Array.isArray(data.phases) ? data.phases : []);
  const workspaces = () => (data && data.workspaces ? data.workspaces : {});
  const phaseById = (id) => phases().find((phase) => phase.id === id) || null;
  const phaseByName = (name) =>
    phases().find((phase) => cssKey(phase.name) === cssKey(name)) || null;
  const activePhase = () =>
    phaseByName(data?.summary?.activePhase) || phases().find((phase) => phase.status !== 'approved') || phases()[0] || null;

  function metricValue(label) {
    const metric = (data?.metrics || []).find((item) => cssKey(item.label) === cssKey(label));
    return metric ? metric.value : null;
  }

  function allArtifacts() {
    return Object.values(workspaces()).flatMap((workspace) => workspace.artifacts || []);
  }

  function allRecords(kind) {
    const key = kind === 'traceability' ? 'traceabilities' : kind;
    return Object.values(workspaces()).flatMap((workspace) =>
      (workspace[key] || []).map((record) => ({ ...record, stageId: record.stageId || workspace.id })),
    );
  }

  /* ---------- Storage (per-viewer conveniences only) ---------- */

  const store = {
    get(key) {
      try {
        return global.localStorage.getItem(`saa-ui:${key}`);
      } catch (error) {
        return null;
      }
    },
    set(key, value) {
      try {
        global.localStorage.setItem(`saa-ui:${key}`, value);
      } catch (error) {
        /* Storage can be blocked for file:// pages; the UI works without it. */
      }
    },
  };

  /* ---------- Toasts ---------- */

  function toast(message, iconName = 'checkCircle') {
    let region = document.getElementById('toast-region');
    if (!region) {
      region = document.createElement('div');
      region.id = 'toast-region';
      region.className = 'toast-region';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }
    const element = document.createElement('div');
    element.className = 'toast';
    element.innerHTML = `${icon(iconName)}<span>${esc(message)}</span>`;
    region.appendChild(element);
    global.setTimeout(() => {
      element.classList.add('is-leaving');
      global.setTimeout(() => element.remove(), 220);
    }, 2400);
  }

  async function copyText(text) {
    try {
      if (global.navigator?.clipboard && global.isSecureContext) {
        await global.navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      /* Fall through to the textarea fallback. */
    }
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (error) {
      copied = false;
    }
    area.remove();
    return copied;
  }

  /* ---------- Application shell ---------- */

  const DASHBOARD = './workflow-dashboard.html';
  const workspaceHref = (stageId) => `./stage-workspace.html?stage=${encodeURIComponent(stageId)}`;
  const recordsHref = (view) => `./records.html?view=${encodeURIComponent(view)}`;

  function phaseHref(phase) {
    return phase?.workspaceHref || workspaceHref(phase?.id);
  }

  function navItem({ key, href, label, iconHtml, trailing = '', active }) {
    const isActive = active === key;
    return `
      <a class="nav-item${isActive ? ' is-active' : ''}" href="${esc(href)}" data-nav="${esc(key)}" data-tip="${esc(label)}"${isActive ? ' aria-current="page"' : ''}>
        ${iconHtml}
        <span class="nav-label">${esc(label)}</span>
        ${trailing}
      </a>`;
  }

  function renderSidebar(active, isDashboard) {
    const summary = data?.summary || {};
    const anchor = (hash) => (isDashboard ? hash : `${DASHBOARD}${hash}`);
    const recordCount = (kind) => {
      const value =
        kind === 'artifacts'
          ? allArtifacts().length
          : kind === 'handoffs'
            ? metricValue('handoffs populated')
            : kind === 'worklogs'
              ? allRecords('worklogs').length
              : metricValue('traceability records');
      return value === null || value === undefined ? '' : `<span class="nav-count">${esc(value)}</span>`;
    };

    const phaseItems = phases()
      .map((phase) =>
        navItem({
          key: `phase:${phase.id}`,
          href: phaseHref(phase),
          label: phase.name,
          iconHtml: `<span class="nav-num">${esc(phase.number)}</span>`,
          trailing: `<span class="nav-dot tone-${tone(phase.status)}" title="${esc(phase.readiness)}"></span>`,
          active,
        }),
      )
      .join('');

    const target = summary.target || 'codestudioSAA';
    return `
      <aside class="sidebar" id="sidebar" aria-label="Primary">
        <a class="sidebar-brand" href="${DASHBOARD}" data-tip="Code Generator">
          <span class="brand-mark">CS</span>
          <span class="brand-text"><strong>Code Generator</strong><span>by GrowwStacks</span></span>
        </a>
        <nav class="sidebar-nav">
          <div class="nav-group">
            <div class="nav-group-label">Workspace</div>
            ${navItem({ key: 'overview', href: anchor('#overview'), label: 'Overview', iconHtml: icon('dashboard'), active })}
            ${navItem({ key: 'lifecycle', href: anchor('#lifecycle'), label: 'Lifecycle', iconHtml: icon('route'), active })}
            ${navItem({ key: 'actions', href: anchor('#actions'), label: 'Action Center', iconHtml: icon('zap'), trailing: data?.nextActions?.length ? `<span class="nav-count">${esc(data.nextActions.length)}</span>` : '', active })}
            ${navItem({ key: 'evidence', href: anchor('#evidence'), label: 'Evidence & Handoffs', iconHtml: icon('shield'), active })}
            ${navItem({ key: 'health', href: anchor('#health'), label: 'Project Health', iconHtml: icon('chart'), active })}
          </div>
          <div class="nav-group">
            <div class="nav-group-label">Lifecycle phases</div>
            ${phaseItems}
          </div>
          <div class="nav-group">
            <div class="nav-group-label">Records</div>
            ${navItem({ key: 'records:artifacts', href: recordsHref('artifacts'), label: 'Artifacts', iconHtml: icon('file'), trailing: recordCount('artifacts'), active })}
            ${navItem({ key: 'records:handoffs', href: recordsHref('handoffs'), label: 'Handoffs', iconHtml: icon('handoff'), trailing: recordCount('handoffs'), active })}
            ${navItem({ key: 'records:worklogs', href: recordsHref('worklogs'), label: 'Worklogs', iconHtml: icon('worklog'), trailing: recordCount('worklogs'), active })}
            ${navItem({ key: 'records:traceability', href: recordsHref('traceability'), label: 'Traceability', iconHtml: icon('trace'), trailing: recordCount('traceability'), active })}
          </div>
          <div class="nav-group">
            <div class="nav-group-label">Governance</div>
            ${navItem({ key: 'overlays', href: anchor('#overlays'), label: 'Overlay Posture', iconHtml: icon('layers'), active })}
            ${navItem({ key: 'slices', href: anchor('#slices'), label: 'Slices & Tranches', iconHtml: icon('package'), active })}
            ${navItem({ key: 'risks', href: anchor('#risks'), label: 'Risks & Gaps', iconHtml: icon('alert'), active })}
          </div>
        </nav>
        <div class="sidebar-footer">
          <div class="project-card" data-tip="${esc(target)} · ${esc(summary.activeTranche || 'No active tranche')}">
            <span class="project-avatar">${esc(target.slice(0, 2).toUpperCase())}</span>
            <span class="project-meta">
              <strong>${esc(target)}</strong>
              <span>${esc(summary.snapshotDate ? `Snapshot ${summary.snapshotDate}` : 'No snapshot')}</span>
            </span>
          </div>
          <button class="collapse-btn" type="button" data-action="toggle-sidebar" data-tip="Expand sidebar" aria-label="Collapse sidebar">
            ${icon('collapse')}<span>Collapse</span>
          </button>
        </div>
      </aside>
      <div class="scrim" data-action="close-drawer"></div>`;
  }

  function renderBreadcrumbs(items) {
    return `
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          ${items
            .map((item, index) =>
              index === items.length - 1
                ? `<li><span aria-current="page">${esc(item.label)}</span></li>`
                : `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`,
            )
            .join('')}
        </ol>
      </nav>`;
  }

  function renderHeader(breadcrumbs) {
    const summary = data?.summary || {};
    const generated = formatTimestamp(summary.snapshotGeneratedAt);
    return `
      <header class="app-header">
        <button class="btn btn-ghost btn-icon menu-btn" type="button" data-action="open-drawer" aria-label="Open navigation" aria-controls="sidebar">${icon('menu')}</button>
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="header-spacer"></div>
        <div class="header-actions">
          <div class="row header-chips">
            <span class="chip" title="Project">${icon('folder')}<strong>${esc(summary.target || "Levisa Capital")}</strong></span>
            ${summary.activeTranche ? `<span class="chip" title="Current tranche">${icon('flag')}Tranche <strong>${esc(summary.activeTranche)}</strong></span>` : ''}
          </div>
          <button class="search-trigger" type="button" data-action="open-search" aria-label="Search phases, activities and artifacts">
            ${icon('search', 'icon-sm')}<span>Search…</span><kbd>Ctrl K</kbd>
          </button>
          ${generated ? `<span class="chip header-snapshot" title="Snapshot generated ${esc(summary.snapshotGeneratedAt)}">${icon('clock')}${esc(relativeTime(summary.snapshotGeneratedAt) || generated)}</span>` : ''}
        </div>
      </header>`;
  }

  /**
   * Mounts the shell into #app and returns the content element.
   * options: { active, breadcrumbs: [{label, href}], isDashboard }
   */
  function mountShell(options) {
    const root = document.getElementById('app');
    if (!root) {
      throw new Error('SAAUI.mountShell requires an element with id="app".');
    }
    if (root.dataset.mounted === 'true') {
      return document.getElementById('content');
    }
    root.dataset.mounted = 'true';
    root.classList.add('app');
    if (store.get('sidebar') === 'collapsed') {
      root.classList.add('is-collapsed');
    }
    root.innerHTML = `
      ${renderSidebar(options.active, options.isDashboard === true)}
      <div class="app-main">
        ${renderHeader(options.breadcrumbs || [])}
        <main class="app-content" id="content" tabindex="-1"></main>
      </div>`;
    syncCollapseLabel(root);
    bindEventsOnce();
    return document.getElementById('content');
  }

  function setActiveNav(key) {
    document.querySelectorAll('.sidebar .nav-item').forEach((item) => {
      const isActive = item.dataset.nav === key;
      item.classList.toggle('is-active', isActive);
      if (isActive) {
        item.setAttribute('aria-current', 'page');
      } else {
        item.removeAttribute('aria-current');
      }
    });
  }

  function syncCollapseLabel(root) {
    const button = root.querySelector('.collapse-btn');
    if (!button) {
      return;
    }
    const collapsed = root.classList.contains('is-collapsed');
    button.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
    button.setAttribute('aria-expanded', String(!collapsed));
    button.querySelector('span').textContent = collapsed ? 'Expand' : 'Collapse';
  }

  /* ---------- Command palette ---------- */

  let paletteIndex = null;

  function buildPaletteIndex() {
    const entries = [];
    entries.push({ group: 'Pages', title: 'Dashboard overview', sub: 'Delivery overview, KPIs, lifecycle', href: `${DASHBOARD}#overview`, icon: 'dashboard' });
    entries.push({ group: 'Pages', title: 'Action Center', sub: 'Next best actions', href: `${DASHBOARD}#actions`, icon: 'zap' });
    entries.push({ group: 'Pages', title: 'Evidence & Handoffs', sub: 'Coverage of artifacts and run records', href: `${DASHBOARD}#evidence`, icon: 'shield' });
    ['artifacts', 'handoffs', 'worklogs', 'traceability'].forEach((view) =>
      entries.push({ group: 'Pages', title: `${humanize(view)} records`, sub: 'Records view', href: recordsHref(view), icon: 'file' }),
    );
    for (const phase of phases()) {
      entries.push({
        group: 'Phases',
        title: `${phase.number} ${phase.name}`,
        sub: `${phase.readiness} · ${phase.nextAction || ''}`,
        href: phaseHref(phase),
        icon: 'route',
      });
    }
    for (const workspace of Object.values(workspaces())) {
      for (const activity of workspace.activities || []) {
        entries.push({
          group: 'Activities',
          title: `${activity.displayId} ${activity.name}`,
          sub: `${workspace.name} · ${humanize(activity.status)}`,
          href: `${workspaceHref(workspace.id)}#activity-${encodeURIComponent(activity.id)}`,
          icon: 'list',
        });
      }
    }
    for (const artifact of allArtifacts()) {
      entries.push({
        group: 'Artifacts',
        title: artifact.fileName || artifact.artifactKey,
        sub: `${artifact.path} · ${artifact.status}`,
        href: `${recordsHref('artifacts')}&q=${encodeURIComponent(artifact.path)}`,
        icon: 'file',
      });
    }
    return entries.map((entry) => ({ ...entry, haystack: `${entry.title} ${entry.sub}`.toLowerCase() }));
  }

  function openPalette() {
    if (document.getElementById('palette')) {
      return;
    }
    paletteIndex = paletteIndex || buildPaletteIndex();
    const backdrop = document.createElement('div');
    backdrop.id = 'palette';
    backdrop.className = 'palette-backdrop';
    backdrop.innerHTML = `
      <div class="palette" role="dialog" aria-modal="true" aria-label="Quick navigation">
        <div class="palette-input">${icon('search')}<input type="text" placeholder="Search phases, activities, artifacts…" aria-label="Search" autocomplete="off" spellcheck="false" /><kbd>Esc</kbd></div>
        <div class="palette-results" role="listbox"></div>
        <div class="palette-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> navigate</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></div>
      </div>`;
    document.body.appendChild(backdrop);
    const input = backdrop.querySelector('input');
    const results = backdrop.querySelector('.palette-results');
    let selected = 0;
    let matches = [];

    const draw = () => {
      const query = input.value.trim().toLowerCase();
      const terms = query.split(/\s+/).filter(Boolean);
      matches = paletteIndex.filter((entry) => terms.every((term) => entry.haystack.includes(term))).slice(0, 40);
      selected = Math.min(selected, Math.max(matches.length - 1, 0));
      if (matches.length === 0) {
        results.innerHTML = empty('No matches', 'Try a phase name, activity ID such as 02.05, or an artifact file name.', 'search', true);
        return;
      }
      let lastGroup = '';
      results.innerHTML = matches
        .map((entry, index) => {
          const header = entry.group !== lastGroup ? `<div class="palette-group">${esc(entry.group)}</div>` : '';
          lastGroup = entry.group;
          return `${header}<a class="palette-item${index === selected ? ' is-selected' : ''}" role="option" aria-selected="${index === selected}" href="${esc(entry.href)}" data-index="${index}">
            ${icon(entry.icon)}<span class="palette-item-text"><span>${esc(entry.title)}</span><span>${esc(entry.sub)}</span></span></a>`;
        })
        .join('');
      results.querySelector('.is-selected')?.scrollIntoView({ block: 'nearest' });
    };

    input.addEventListener('input', () => {
      selected = 0;
      draw();
    });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        selected = Math.min(selected + 1, matches.length - 1);
        draw();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        selected = Math.max(selected - 1, 0);
        draw();
      } else if (event.key === 'Enter' && matches[selected]) {
        event.preventDefault();
        closePalette();
        navigate(matches[selected].href);
      }
    });
    backdrop.addEventListener('mousedown', (event) => {
      if (event.target === backdrop) {
        closePalette();
      }
    });
    results.addEventListener('click', () => closePalette());
    draw();
    input.focus();
  }

  function closePalette() {
    document.getElementById('palette')?.remove();
  }

  /** Same-page hash links scroll instead of reloading; everything else is a normal navigation. */
  function navigate(href) {
    const url = new URL(href, global.location.href);
    if (url.pathname === global.location.pathname && url.search === global.location.search && url.hash) {
      global.location.hash = url.hash;
      return;
    }
    global.location.href = url.href;
  }

  /* ---------- Events (registered once) ---------- */

  let eventsBound = false;

  function bindEventsOnce() {
    if (eventsBound) {
      return;
    }
    eventsBound = true;

    document.addEventListener('click', async (event) => {
      const trigger = event.target.closest('[data-action]');
      if (!trigger) {
        // Close the mobile drawer after picking a nav link.
        if (event.target.closest('.sidebar a')) {
          document.getElementById('app')?.classList.remove('is-drawer-open');
        }
        return;
      }
      const app = document.getElementById('app');
      switch (trigger.dataset.action) {
        case 'toggle-sidebar':
          app.classList.toggle('is-collapsed');
          store.set('sidebar', app.classList.contains('is-collapsed') ? 'collapsed' : 'expanded');
          syncCollapseLabel(app);
          break;
        case 'open-drawer':
          app.classList.add('is-drawer-open');
          break;
        case 'close-drawer':
          app.classList.remove('is-drawer-open');
          break;
        case 'open-search':
          openPalette();
          break;
        case 'copy': {
          const copied = await copyText(trigger.dataset.copy || '');
          if (copied) {
            toast('Path copied to clipboard');
            break;
          }
          // Clipboard access can be refused (e.g. unfocused or restricted file:// pages): select the text instead.
          const pathElement = trigger.closest('.path-cell')?.querySelector('.path');
          if (pathElement) {
            pathElement.classList.add('wrap');
            const range = document.createRange();
            range.selectNodeContents(pathElement);
            const selection = global.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
          }
          toast('Path selected — press Ctrl+C to copy', 'info');
          break;
        }
        case 'reload':
          global.location.reload();
          break;
        default:
          // Page-specific actions are handled by the page's own delegated listener.
          break;
      }
    });

    document.addEventListener('keydown', (event) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName) || event.target.isContentEditable;
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (document.getElementById('palette')) {
          closePalette();
        } else {
          openPalette();
        }
      } else if (event.key === '/' && !typing) {
        event.preventDefault();
        openPalette();
      } else if (event.key === 'Escape') {
        closePalette();
        document.getElementById('app')?.classList.remove('is-drawer-open');
      }
    });
  }

  global.SAAUI = Object.freeze({
    data,
    esc,
    cssKey,
    humanize,
    tone,
    formatTimestamp,
    relativeTime,
    parseRatio,
    fileHref,
    icon,
    badge,
    progress,
    ring,
    empty,
    snapshotMissing,
    pathCell,
    openFileButton,
    phases,
    workspaces,
    phaseById,
    phaseByName,
    activePhase,
    metricValue,
    allArtifacts,
    allRecords,
    workspaceHref,
    recordsHref,
    phaseHref,
    store,
    toast,
    mountShell,
    setActiveNav,
    DASHBOARD,
  });
})(typeof window !== 'undefined' ? window : globalThis);
