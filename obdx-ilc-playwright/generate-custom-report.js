/**
 * generate-custom-report.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Multi-module dashboard. Reads reports/all-runs.json (produced by
 * custom-dashboard-reporter.js) and renders:
 *
 *   • Per-module summary cards (one card per module with its last-run time
 *     and pass/fail counts)
 *   • Aggregate summary across all modules
 *   • Δ vs previous aggregate run (from reports/history.json)
 *   • Pie/bar/trend charts
 *   • Historical runs table
 *   • Failures grouped by module — each test row carries:
 *       - step trail (with the breaking step highlighted)
 *       - field-inputs table parsed from the spec source
 *       - artifacts (screenshot/video/trace)
 *   • Passed tests grouped by module with the same per-row detail
 *
 * If all-runs.json is missing (first run with this reporter), falls back to
 * the single-run playwright-report/results.json for backward compatibility.
 */

'use strict';

const fs   = require('fs');
const path = require('path');

const ROOT          = __dirname;
const RESULTS_JSON  = path.join(ROOT, 'playwright-report', 'results.json');
const REPORTS_DIR   = path.join(ROOT, 'reports');
const ALL_RUNS_FILE = path.join(REPORTS_DIR, 'all-runs.json');
const HISTORY_FILE  = path.join(REPORTS_DIR, 'history.json');
const OUTPUT_HTML   = path.join(REPORTS_DIR, 'custom-report.html');
const MAX_HISTORY   = 20;

// ─── Test-data resolver ───────────────────────────────────────────────────
const DATA_FILES = {
  INITIATE_OUTWARD_BG_TEST_DATA: path.join(ROOT, 'data', 'initiateOutwardBgTestData.ts'),
  LC_TEST_DATA:                  path.join(ROOT, 'data', 'lcTestData.ts'),
  AMEND_LC_TEST_DATA:            path.join(ROOT, 'data', 'amendLcTestData.ts'),
  VIEW_OUTWARD_BG_TEST_DATA:     path.join(ROOT, 'data', 'viewOutwardBgTestData.ts'),
  VIEW_IMPORT_LC_TEST_DATA:      path.join(ROOT, 'data', 'viewImportLcTestData.ts'),
};
const DATA_CACHE = new Map();
function loadTestDataMap(dataFile) {
  if (DATA_CACHE.has(dataFile)) return DATA_CACHE.get(dataFile);
  const map = {};
  try {
    const src = fs.readFileSync(dataFile, 'utf8');
    const re = /\b([A-Za-z_][A-Za-z0-9_]*)\s*:\s*(.+?),\s*$/gm;
    let m;
    while ((m = re.exec(src)) !== null) map[m[1]] = m[2].trim();
  } catch { /* may not exist */ }
  DATA_CACHE.set(dataFile, map);
  return map;
}
function resolveReference(expr) {
  if (!expr) return expr;
  const trimmed = String(expr).trim().replace(/,$/, '');
  const m = trimmed.match(/^([A-Z][A-Z_0-9]*)\.([A-Za-z_][A-Za-z0-9_]*)$/);
  if (!m) return trimmed;
  const dataFile = DATA_FILES[m[1]];
  if (!dataFile) return trimmed;
  const literal = loadTestDataMap(dataFile)[m[2]];
  return literal ? `${trimmed}  ⇒  ${literal}` : trimmed;
}

// ─── Spec source extraction ───────────────────────────────────────────────
const SPEC_CACHE = new Map();
function loadSpecLines(file) {
  if (!file) return null;
  if (SPEC_CACHE.has(file)) return SPEC_CACHE.get(file);
  try {
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    SPEC_CACHE.set(file, lines);
    return lines;
  } catch {
    SPEC_CACHE.set(file, null);
    return null;
  }
}
function extractTestBody(file, line) {
  const lines = loadSpecLines(file);
  if (!lines || !line) return [];
  let i = line - 1;
  let foundCallback = false;
  let depth = 0;
  const body = [];
  while (i < lines.length) {
    const ln = lines[i];
    if (!foundCallback) {
      let searchFromIdx = 0;
      const arrowIdx = ln.indexOf('=>');
      if (arrowIdx >= 0) searchFromIdx = arrowIdx + 2;
      const bodyOpen = ln.indexOf('{', searchFromIdx);
      if (bodyOpen >= 0) {
        depth = 1;
        const rest = ln.slice(bodyOpen + 1);
        for (const ch of rest) {
          if (ch === '{') depth++;
          else if (ch === '}') depth--;
          if (depth === 0) break;
        }
        if (depth === 0) { i++; break; }
        foundCallback = true;
        i++;
        continue;
      }
    } else {
      for (const ch of ln) {
        if (ch === '{') depth++;
        else if (ch === '}') depth--;
      }
      if (depth === 0) break;
      body.push(ln);
    }
    i++;
  }
  return body;
}
function extractFieldInputs(bodyLines) {
  const inputs = [];
  let inObjectArg = null;
  const push = (field, value) => inputs.push({ field, value: resolveReference(value) });
  bodyLines.forEach(raw => {
    const ln = raw.trim();
    if (!ln || ln.startsWith('//')) return;
    if (inObjectArg) {
      const m = ln.match(/^([A-Za-z0-9_]+)\s*:\s*(.+?),?\s*$/);
      if (m) push(`${inObjectArg.fnName}.${m[1]}`, m[2].replace(/,$/, ''));
      if (/\}\s*\)?;?\s*$/.test(ln)) inObjectArg = null;
      return;
    }
    let m = ln.match(/await\s+\w+\.(set[A-Z][A-Za-z0-9_]+|fill[A-Z][A-Za-z0-9_]+|click[A-Z][A-Za-z0-9_]*)\s*\(([^)]*)\)/);
    if (m) {
      const fn = m[1];
      const arg = m[2].trim();
      if (arg.includes('{')) {
        inObjectArg = { fnName: fn };
        const inline = arg.match(/\{([^}]*)\}/);
        if (inline) {
          inline[1].split(',').forEach(kv => {
            const kvm = kv.trim().match(/^([A-Za-z0-9_]+)\s*:\s*(.+)$/);
            if (kvm) push(`${fn}.${kvm[1]}`, kvm[2]);
          });
          inObjectArg = null;
        }
      } else if (arg) {
        push(fn, arg);
      } else {
        inputs.push({ field: fn, value: '(no args)' });
      }
      return;
    }
    m = ln.match(/await\s+\w+\.([a-zA-Z0-9_]+)\s*\(\s*\{\s*$/);
    if (m) { inObjectArg = { fnName: m[1] }; return; }
    m = ln.match(/^expect\(([^)]+)\)/);
    if (m) { push('(assert)', m[1]); return; }
  });
  return inputs;
}

// ─── Formatters ───────────────────────────────────────────────────────────
function stripAnsi(s) { return String(s || '').replace(/\[[0-9;]*m/g, ''); }
function excerpt(s, n) { s = String(s || '').trim(); return s.length > n ? s.slice(0, n) + '…' : s; }
function fmtDuration(ms) {
  if (!ms || ms < 1000) return `${ms || 0} ms`;
  const s = ms / 1000;
  if (s < 60) return `${s.toFixed(1)} s`;
  const m = Math.floor(s / 60);
  const r = Math.round(s % 60);
  return `${m}m ${r}s`;
}
function fmtTimestamp(iso) { try { return new Date(iso).toLocaleString(); } catch { return iso; } }
function fmtAge(iso) {
  if (!iso) return '—';
  const ms = Date.now() - new Date(iso).getTime();
  const min = Math.floor(ms / 60000);
  if (min < 1)  return 'just now';
  if (min < 60) return `${min} min ago`;
  const h = Math.floor(min / 60);
  if (h < 24)   return `${h} hr ago`;
  const d = Math.floor(h / 24);
  if (d < 30)   return `${d} day${d === 1 ? '' : 's'} ago`;
  const mo = Math.floor(d / 30);
  return `${mo} mo ago`;
}
const escapeHtml = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function bucket(status) {
  if (status === 'passed') return 'passed';
  if (status === 'skipped') return 'skipped';
  return 'failed';
}

// ─── Module-name lookup (mirrors custom-dashboard-reporter.js) ───────────
const MODULE_NAME_BY_FILE = {
  'initiate-outward-bg.spec.ts': 'Initiate Outward BG',
  'view-outward-bg.spec.ts':     'View Outward BG',
  'amend-outward-bg.spec.ts':    'Amend Outward BG',
  'ilc-create.spec.ts':          'Initiate Import LC',
  'view-import-lc.spec.ts':      'View Import LC',
  'amend-import-lc.spec.ts':     'Amend Import LC',
  'view-import-lc-bill.spec.ts': 'View Import LC Bill',
};
function moduleNameFromFile(specPath) {
  const base = path.basename(specPath || '');
  if (MODULE_NAME_BY_FILE[base]) return MODULE_NAME_BY_FILE[base];
  return base.replace(/\.spec\.[tj]sx?$/, '')
    .split('-').filter(Boolean)
    .map(w => w[0] ? w[0].toUpperCase() + w.slice(1) : w).join(' ') || 'Unknown Module';
}

// ─── Backfill from results.json when all-runs.json is missing ─────────────
function backfillFromResultsJson() {
  if (!fs.existsSync(RESULTS_JSON)) return null;
  const raw = JSON.parse(fs.readFileSync(RESULTS_JSON, 'utf8'));
  const modules = {};
  function walk(suites, ancestry) {
    for (const suite of suites || []) {
      const newAncestry = ancestry ? `${ancestry} › ${suite.title}` : suite.title;
      for (const spec of (suite.specs || [])) {
        const test = (spec.tests && spec.tests[0]) || null;
        const lastResult = test && test.results && test.results.length
          ? test.results[test.results.length - 1] : null;
        const file = spec.file || (suite.file || '');
        const modName = moduleNameFromFile(file);
        if (!modules[modName]) modules[modName] = { tests: {}, lastRun: raw.stats?.startTime, summary: null };
        const composite = `${newAncestry} › ${spec.title}`;
        modules[modName].tests[composite] = {
          title: spec.title,
          compositeTitle: composite,
          status: lastResult?.status || 'unknown',
          duration: lastResult?.duration || 0,
          retry: lastResult?.retry || 0,
          file, line: spec.line || 0,
          steps: [],
          error: lastResult?.error || null,
          attachments: lastResult?.attachments || [],
          annotations: [],
        };
      }
      if (suite.suites?.length) walk(suite.suites, newAncestry);
    }
  }
  walk(raw.suites || [], '');
  // Build per-module summaries
  for (const m of Object.values(modules)) {
    const list = Object.values(m.tests);
    m.summary = {
      total: list.length,
      passed: list.filter(t => t.status === 'passed').length,
      failed: list.filter(t => bucket(t.status) === 'failed').length,
      skipped: list.filter(t => t.status === 'skipped').length,
      duration: list.reduce((a, t) => a + (t.duration || 0), 0),
    };
  }
  return { _meta: { lastUpdated: new Date().toISOString() }, modules };
}

// ─── Main ─────────────────────────────────────────────────────────────────
function run() {
  if (!fs.existsSync(REPORTS_DIR)) fs.mkdirSync(REPORTS_DIR, { recursive: true });

  let allRuns;
  if (fs.existsSync(ALL_RUNS_FILE)) {
    allRuns = JSON.parse(fs.readFileSync(ALL_RUNS_FILE, 'utf8'));
  } else {
    console.error('[report] all-runs.json not found — backfilling from results.json');
    allRuns = backfillFromResultsJson();
    if (!allRuns) {
      console.error('[report] No data sources available. Run "npm test" first.');
      process.exit(1);
    }
  }
  if (!allRuns.modules) allRuns.modules = {};

  // Per-module summaries (re-compute defensively in case reporter wrote a
  // partial entry).
  const moduleEntries = Object.entries(allRuns.modules).map(([name, mod]) => {
    const list = Object.values(mod.tests || {});
    const summary = {
      total:    list.length,
      passed:   list.filter(t => t.status === 'passed').length,
      failed:   list.filter(t => bucket(t.status) === 'failed').length,
      skipped:  list.filter(t => t.status === 'skipped').length,
      duration: list.reduce((a, t) => a + (t.duration || 0), 0),
    };
    return { name, lastRun: mod.lastRun, tests: list, summary };
  }).sort((a, b) => a.name.localeCompare(b.name));

  // Aggregate across all modules
  const agg = moduleEntries.reduce((acc, m) => ({
    total:    acc.total + m.summary.total,
    passed:   acc.passed + m.summary.passed,
    failed:   acc.failed + m.summary.failed,
    skipped:  acc.skipped + m.summary.skipped,
    duration: acc.duration + m.summary.duration,
  }), { total: 0, passed: 0, failed: 0, skipped: 0, duration: 0 });
  agg.passRate = agg.total > 0 ? Number(((agg.passed / agg.total) * 100).toFixed(2)) : 0;

  // History — store the aggregate summary (one entry per generator invocation
  // that records an actual run).
  let history = [];
  if (fs.existsSync(HISTORY_FILE)) {
    try { history = JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8')); if (!Array.isArray(history)) history = []; } catch { history = []; }
  }
  const previous = history.length ? history[history.length - 1] : null;
  const summary = { timestamp: allRuns._meta?.lastUpdated || new Date().toISOString(), ...agg };
  history.push(summary);
  if (history.length > MAX_HISTORY) history = history.slice(-MAX_HISTORY);
  fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2), 'utf8');

  // Build per-test detail (step trail + field inputs)
  function buildTestDetail(t) {
    const errMsg = t.error ? (t.error.message || t.error.value || JSON.stringify(t.error)) : '';
    const links = (t.attachments || [])
      .filter(a => a.path)
      .map(a => ({
        name: a.name || path.basename(a.path),
        href: path.relative(REPORTS_DIR, path.isAbsolute(a.path) ? a.path : path.resolve(ROOT, a.path)).replace(/\\/g, '/'),
      }));
    const steps = t.steps || [];
    let breakingIdx = -1;
    for (let i = 0; i < steps.length; i++) { if (steps[i].error) { breakingIdx = i; break; } }
    // Resolve source file to absolute path
    let absFile = t.file || '';
    if (absFile && !path.isAbsolute(absFile)) absFile = path.resolve(ROOT, absFile);
    const body = extractTestBody(absFile, t.line);
    const fieldInputs = extractFieldInputs(body);
    return {
      title:    t.compositeTitle || t.title,
      shortTitle: t.title,
      file:     t.file, line: t.line,
      status:   t.status, duration: t.duration,
      error:    excerpt(stripAnsi(errMsg), 1200),
      links, steps, breakingIdx, fieldInputs,
    };
  }

  // Group per module
  const moduleDetails = moduleEntries.map(m => {
    const detailed = m.tests.map(buildTestDetail);
    return {
      ...m,
      failures: detailed.filter(t => bucket(t.status) === 'failed'),
      passes:   detailed.filter(t => t.status === 'passed'),
      skipped:  detailed.filter(t => t.status === 'skipped'),
    };
  });

  // ─── HTML rendering helpers ─────────────────────────────────────────────
  function deltaCell(value, opts = {}) {
    if (value === null || value === undefined) return `<span class="delta delta-zero">—</span>`;
    const goodIsLower = !!opts.goodIsLower;
    const sign = value > 0 ? '+' : '';
    let cls = 'delta-zero';
    if (value > 0) cls = goodIsLower ? 'delta-bad'  : 'delta-good';
    if (value < 0) cls = goodIsLower ? 'delta-good' : 'delta-bad';
    const display = opts.format ? opts.format(value) : `${sign}${value}`;
    return `<span class="delta ${cls}">${display}</span>`;
  }
  function renderStepTrail(steps, breakingIdx) {
    if (!steps || !steps.length) return '<div class="muted small">(no steps recorded)</div>';
    const items = steps.map((st, idx) => {
      const isBreak = idx === breakingIdx;
      const isAfterBreak = breakingIdx >= 0 && idx > breakingIdx;
      const cls = isBreak ? 'step step-fail' : isAfterBreak ? 'step step-skip' : 'step step-pass';
      const indent = `padding-left:${10 + (st.depth || 0) * 16}px`;
      const dur = st.duration ? `<span class="step-dur">${fmtDuration(st.duration)}</span>` : '';
      const errExcerpt = isBreak && st.error ? `<div class="step-err">${escapeHtml(excerpt(stripAnsi((st.error.message || st.error.value || JSON.stringify(st.error))), 240))}</div>` : '';
      return `<div class="${cls}" style="${indent}"><span class="step-marker"></span><span class="step-title">${escapeHtml(st.title)}</span>${dur}${errExcerpt}</div>`;
    }).join('');
    return `<div class="steps">${items}</div>`;
  }
  function renderFieldInputs(fis) {
    if (!fis || !fis.length) return '<div class="muted small">(no field-input calls detected)</div>';
    return `<table class="field-inputs"><thead><tr><th>Step / Field</th><th>Input Value</th></tr></thead><tbody>${
      fis.map(fi => `<tr><td class="fi-field">${escapeHtml(fi.field)}</td><td class="fi-value"><code>${escapeHtml(fi.value)}</code></td></tr>`).join('')
    }</tbody></table>`;
  }
  function renderTestRow(t, kind) {
    const errBlock = kind === 'fail'
      ? `<details class="err-details" open><summary>Error message</summary><pre class="err">${escapeHtml(t.error || '(no error message)')}</pre></details>`
      : '';
    const stepsBlock = `<details class="trail-details"${kind === 'fail' ? ' open' : ''}><summary>Step trail (${t.steps.length} steps${t.breakingIdx >= 0 ? `, broke at #${t.breakingIdx + 1}` : ''})</summary>${renderStepTrail(t.steps, t.breakingIdx)}</details>`;
    const inputsBlock = `<details class="inputs-details"><summary>Field inputs (${t.fieldInputs.length})</summary>${renderFieldInputs(t.fieldInputs)}</details>`;
    const linksBlock = t.links.length
      ? `<div class="artifacts">${t.links.map(l => `<a href="${escapeHtml(l.href)}" target="_blank" rel="noopener">${escapeHtml(l.name)}</a>`).join(' · ')}</div>` : '';
    const statusCls = kind === 'fail' ? 'fail-cell' : 'pass-cell';
    return `<tr>
      <td class="title-cell">
        <div class="title">${escapeHtml(t.title)}</div>
        <div class="meta">${escapeHtml(t.file)}${t.line ? `:${t.line}` : ''} · <span class="${statusCls}">${escapeHtml(t.status)}</span> · ${fmtDuration(t.duration)}</div>
      </td>
      <td class="detail-cell">${errBlock}${stepsBlock}${inputsBlock}${linksBlock}</td>
    </tr>`;
  }

  // Module summary cards
  const STALE_DAYS = 7;
  const moduleCards = moduleDetails.map(m => {
    const ageMs = m.lastRun ? Date.now() - new Date(m.lastRun).getTime() : null;
    const isStale = ageMs !== null && ageMs > STALE_DAYS * 24 * 60 * 60 * 1000;
    const passRate = m.summary.total ? ((m.summary.passed / m.summary.total) * 100).toFixed(1) : '0';
    return `
      <div class="card mod-card ${isStale ? 'stale' : ''}">
        <div class="card-label">${escapeHtml(m.name)}</div>
        <div class="mod-stats">
          <span class="pass-cell">${m.summary.passed}</span>
          <span class="muted">/</span>
          <span>${m.summary.total}</span>
          <span class="muted small">passed · ${passRate}%</span>
        </div>
        <div class="mod-meta small">
          <span class="fail-cell">${m.summary.failed} fail</span> ·
          <span class="skip-cell">${m.summary.skipped} skip</span> ·
          <span>${fmtDuration(m.summary.duration)}</span>
        </div>
        <div class="mod-age small ${isStale ? 'stale-text' : 'muted'}">${isStale ? '⚠ ' : ''}Last run: ${escapeHtml(fmtAge(m.lastRun))}</div>
      </div>`;
  }).join('') || `<div class="card placeholder">No modules recorded yet — run any spec to populate this dashboard.</div>`;

  const summaryCards = `
    <div class="card"><div class="card-label">Modules</div><div class="card-value">${moduleEntries.length}</div></div>
    <div class="card"><div class="card-label">Total</div><div class="card-value">${agg.total}</div></div>
    <div class="card pass"><div class="card-label">Passed</div><div class="card-value">${agg.passed}</div></div>
    <div class="card fail"><div class="card-label">Failed</div><div class="card-value">${agg.failed}</div></div>
    <div class="card skip"><div class="card-label">Skipped</div><div class="card-value">${agg.skipped}</div></div>
    <div class="card"><div class="card-label">Duration</div><div class="card-value">${fmtDuration(agg.duration)}</div></div>
    <div class="card"><div class="card-label">Pass Rate</div><div class="card-value">${agg.passRate.toFixed(2)}%</div></div>
  `;

  const delta = (curr, prev) => prev === null || prev === undefined ? null : Number((curr - prev).toFixed(2));
  const deltaCards = previous ? `
    <div class="card delta-card"><div class="card-label">Δ Total</div><div class="card-value">${deltaCell(delta(agg.total, previous.total))}</div></div>
    <div class="card delta-card"><div class="card-label">Δ Passed</div><div class="card-value">${deltaCell(delta(agg.passed, previous.passed))}</div></div>
    <div class="card delta-card"><div class="card-label">Δ Failed</div><div class="card-value">${deltaCell(delta(agg.failed, previous.failed), { goodIsLower: true })}</div></div>
    <div class="card delta-card"><div class="card-label">Δ Skipped</div><div class="card-value">${deltaCell(delta(agg.skipped, previous.skipped), { goodIsLower: true })}</div></div>
    <div class="card delta-card"><div class="card-label">Δ Pass Rate</div><div class="card-value">${deltaCell(delta(agg.passRate, previous.passRate), { format: v => `${v > 0 ? '+' : ''}${v.toFixed(2)} pp` })}</div></div>
  ` : `<div class="card delta-card placeholder">No previous run yet — deltas will appear next time.</div>`;

  const historyRows = history.slice().reverse().map((h, idx) => `
    <tr${idx === 0 ? ' class="current"' : ''}>
      <td>${escapeHtml(fmtTimestamp(h.timestamp))}</td>
      <td>${h.total}</td>
      <td class="pass-cell">${h.passed}</td>
      <td class="fail-cell">${h.failed}</td>
      <td class="skip-cell">${h.skipped}</td>
      <td>${fmtDuration(h.duration)}</td>
      <td>${h.passRate.toFixed(2)}%</td>
    </tr>`).join('');

  function renderModuleGroup(m, kind) {
    const tests = kind === 'fail' ? m.failures : m.passes;
    if (!tests.length) return '';
    const open = kind === 'fail' ? ' open' : '';
    return `
      <details class="module-group"${open}>
        <summary class="module-group-summary">
          <span class="${kind === 'fail' ? 'fail-cell' : 'pass-cell'}">${escapeHtml(m.name)}</span>
          <span class="muted">— ${tests.length} ${kind === 'fail' ? 'failure' : 'pass'}${tests.length === 1 ? '' : 'es'}</span>
        </summary>
        <table class="test-table">
          <thead><tr><th style="width: 30%;">Test</th><th>${kind === 'fail' ? 'Step trail · Error · Field inputs · Artifacts' : 'Step trail · Field inputs'}</th></tr></thead>
          <tbody>${tests.map(t => renderTestRow(t, kind)).join('')}</tbody>
        </table>
      </details>`;
  }
  const failureGroups = moduleDetails.map(m => renderModuleGroup(m, 'fail')).filter(Boolean).join('')
    || `<div class="card placeholder">No failures across any module 🎉</div>`;
  const passGroups = moduleDetails.map(m => renderModuleGroup(m, 'pass')).filter(Boolean).join('')
    || `<div class="card placeholder">No passed tests recorded.</div>`;

  const chartData = {
    pie: { labels: ['Passed', 'Failed', 'Skipped'], values: [agg.passed, agg.failed, agg.skipped] },
    bar: { labels: moduleEntries.map(m => m.name), passed: moduleEntries.map(m => m.summary.passed), failed: moduleEntries.map(m => m.summary.failed), skipped: moduleEntries.map(m => m.summary.skipped) },
    trend: { labels: history.map(h => fmtTimestamp(h.timestamp)), passed: history.map(h => h.passed), failed: history.map(h => h.failed), passRate: history.map(h => h.passRate) },
  };

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Playwright Test Stats — Multi-Module Dashboard</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>
<style>
  :root { --bg:#0f172a; --panel:#1e293b; --panel-2:#273449; --text:#e2e8f0; --muted:#94a3b8; --border:#334155; --pass:#22c55e; --fail:#ef4444; --skip:#f59e0b; --accent:#38bdf8; --warn:#fbbf24; }
  * { box-sizing: border-box; }
  body { margin:0; font-family: -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif; background:var(--bg); color:var(--text); -webkit-font-smoothing: antialiased; }
  header { padding:24px 32px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:12px; }
  header h1 { margin:0; font-size:22px; letter-spacing:0.3px; }
  header .meta { color:var(--muted); font-size:13px; }
  main { padding:24px 32px 64px; max-width:1400px; margin:0 auto; }
  h2 { font-size:14px; text-transform:uppercase; letter-spacing:1.2px; color:var(--muted); margin:32px 0 12px; }
  .grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(180px,1fr)); gap:12px; }
  .grid.modules { grid-template-columns:repeat(auto-fit, minmax(240px,1fr)); }
  .card { background:var(--panel); border:1px solid var(--border); border-radius:10px; padding:16px 18px; }
  .card-label { color:var(--muted); font-size:12px; text-transform:uppercase; letter-spacing:0.8px; }
  .card-value { margin-top:6px; font-size:26px; font-weight:600; }
  .card.pass { border-left:4px solid var(--pass); }
  .card.fail { border-left:4px solid var(--fail); }
  .card.skip { border-left:4px solid var(--skip); }
  .card.delta-card .card-value { font-size:18px; }
  .card.placeholder { grid-column:1/-1; text-align:center; color:var(--muted); font-style:italic; }
  .card.mod-card { border-left:4px solid var(--accent); }
  .card.mod-card.stale { border-left-color:var(--warn); }
  .mod-stats { font-size:20px; font-weight:600; margin-top:8px; display:flex; align-items:baseline; gap:6px; flex-wrap:wrap; }
  .mod-meta { margin-top:8px; color:var(--muted); }
  .mod-age { margin-top:6px; }
  .stale-text { color:var(--warn); font-weight:600; }
  .delta { font-weight:600; }
  .delta-good { color:var(--pass); }
  .delta-bad { color:var(--fail); }
  .delta-zero { color:var(--muted); }
  .charts { display:grid; grid-template-columns:repeat(auto-fit, minmax(320px,1fr)); gap:16px; }
  .chart-panel { background:var(--panel); border:1px solid var(--border); border-radius:10px; padding:16px; }
  .chart-panel h3 { margin:0 0 8px; font-size:13px; color:var(--muted); text-transform:uppercase; letter-spacing:1px; }
  .chart-panel canvas { width:100% !important; height:280px !important; }
  table { width:100%; border-collapse:collapse; background:var(--panel); border:1px solid var(--border); border-radius:10px; overflow:hidden; }
  th, td { text-align:left; padding:10px 14px; border-bottom:1px solid var(--border); font-size:13px; vertical-align:top; }
  th { background:var(--panel-2); color:var(--muted); font-weight:600; text-transform:uppercase; letter-spacing:0.6px; font-size:11px; }
  tr.current td { background:rgba(56,189,248,0.08); }
  td.pass-cell, .pass-cell { color:var(--pass); }
  td.fail-cell, .fail-cell { color:var(--fail); }
  td.skip-cell, .skip-cell { color:var(--skip); }
  .title-cell .title { font-weight:600; }
  .title-cell .meta { color:var(--muted); font-size:11px; margin-top:4px; font-family: ui-monospace,SFMono-Regular,Menlo,monospace; }
  pre.err { margin:0; white-space:pre-wrap; word-break:break-word; font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:11.5px; color:#fda4af; background:rgba(239,68,68,0.08); padding:8px 10px; border-radius:6px; max-height:260px; overflow:auto; }
  a { color:var(--accent); text-decoration:none; }
  a:hover { text-decoration:underline; }
  .muted { color:var(--muted); }
  .small { font-size:11.5px; }
  .center { text-align:center; }

  /* Module groups (collapsible per-module sections in Failures / Passed) */
  details.module-group { background:var(--panel); border:1px solid var(--border); border-radius:10px; margin-bottom:14px; overflow:hidden; }
  details.module-group > summary.module-group-summary { padding:14px 18px; cursor:pointer; user-select:none; background:var(--panel-2); border-bottom:1px solid var(--border); font-size:14px; font-weight:600; }
  details.module-group[open] > summary.module-group-summary { border-bottom:1px solid var(--border); }
  details.module-group table.test-table { border:none; border-radius:0; }
  details.module-group table.test-table th { background:transparent; }

  /* Step trail */
  details.err-details, details.trail-details, details.inputs-details { margin:8px 0; border:1px solid var(--border); border-radius:6px; background:rgba(15,23,42,0.4); }
  details summary { cursor:pointer; user-select:none; padding:8px 12px; font-size:12px; font-weight:600; color:var(--muted); }
  details[open] summary { border-bottom:1px solid var(--border); }
  .steps { padding:8px 0; font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:11.5px; }
  .step { padding:4px 12px; display:flex; flex-wrap:wrap; align-items:baseline; gap:8px; border-bottom:1px solid rgba(148,163,184,0.05); }
  .step-marker { width:6px; height:6px; border-radius:50%; flex-shrink:0; }
  .step-pass .step-marker { background:var(--pass); }
  .step-fail .step-marker { background:var(--fail); box-shadow:0 0 0 3px rgba(239,68,68,0.2); }
  .step-skip .step-marker { background:var(--muted); opacity:0.4; }
  .step-fail .step-title { color:#fda4af; font-weight:600; }
  .step-skip .step-title { color:var(--muted); text-decoration:line-through; }
  .step-title { flex:1; min-width:0; word-break:break-word; }
  .step-dur { color:var(--muted); font-size:10.5px; }
  .step-err { flex:1 0 100%; margin-top:4px; margin-left:14px; padding:6px 10px; background:rgba(239,68,68,0.08); color:#fda4af; border-left:2px solid var(--fail); border-radius:4px; white-space:pre-wrap; }

  /* Field inputs */
  table.field-inputs { margin:0; border:none; border-radius:0; width:100%; }
  table.field-inputs th { font-size:10.5px; padding:6px 12px; }
  table.field-inputs td { padding:5px 12px; font-size:11.5px; }
  table.field-inputs .fi-field { font-family:ui-monospace,SFMono-Regular,Menlo,monospace; color:var(--accent); white-space:nowrap; }
  table.field-inputs .fi-value code { background:rgba(56,189,248,0.08); padding:1px 6px; border-radius:3px; font-size:11px; }
  .artifacts { margin-top:8px; font-size:11.5px; color:var(--muted); }
  .detail-cell { min-width:480px; }
</style>
</head>
<body>
<header>
  <h1>Playwright Test Stats — Multi-Module Dashboard</h1>
  <div class="meta">Last updated: ${escapeHtml(fmtTimestamp(allRuns._meta?.lastUpdated || summary.timestamp))} · ${moduleEntries.length} modules · ${agg.total} tests</div>
</header>

<main>
  <h2>Modules</h2>
  <div class="grid modules">${moduleCards}</div>

  <h2>Aggregate Summary</h2>
  <div class="grid">${summaryCards}</div>

  <h2>Δ vs Previous Generated Report</h2>
  <div class="grid">${deltaCards}</div>

  <h2>Charts</h2>
  <div class="charts">
    <div class="chart-panel"><h3>Aggregate Distribution</h3><canvas id="pie"></canvas></div>
    <div class="chart-panel"><h3>Per Module</h3><canvas id="bar"></canvas></div>
    <div class="chart-panel" style="grid-column: 1 / -1;"><h3>Trend (last ${MAX_HISTORY} reports)</h3><canvas id="line"></canvas></div>
  </div>

  <h2>Historical Reports</h2>
  <table>
    <thead><tr><th>Timestamp</th><th>Total</th><th>Passed</th><th>Failed</th><th>Skipped</th><th>Duration</th><th>Pass Rate</th></tr></thead>
    <tbody>${historyRows}</tbody>
  </table>

  <h2>Failures (${agg.failed})</h2>
  ${failureGroups}

  <h2>Passed (${agg.passed})</h2>
  ${passGroups}
</main>

<script>
  const DATA = ${JSON.stringify(chartData)};
  const COLORS = { pass: '#22c55e', fail: '#ef4444', skip: '#f59e0b', accent: '#38bdf8', muted: '#64748b' };
  Chart.defaults.color = '#cbd5e1';
  Chart.defaults.borderColor = 'rgba(148, 163, 184, 0.15)';

  new Chart(document.getElementById('pie'), {
    type: 'doughnut',
    data: { labels: DATA.pie.labels, datasets: [{ data: DATA.pie.values, backgroundColor: [COLORS.pass, COLORS.fail, COLORS.skip], borderColor: '#0f172a', borderWidth: 2 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, cutout: '60%' },
  });

  new Chart(document.getElementById('bar'), {
    type: 'bar',
    data: { labels: DATA.bar.labels, datasets: [
      { label: 'Passed',  data: DATA.bar.passed,  backgroundColor: COLORS.pass },
      { label: 'Failed',  data: DATA.bar.failed,  backgroundColor: COLORS.fail },
      { label: 'Skipped', data: DATA.bar.skipped, backgroundColor: COLORS.skip },
    ]},
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true, ticks: { precision: 0 } } } },
  });

  new Chart(document.getElementById('line'), {
    type: 'line',
    data: { labels: DATA.trend.labels, datasets: [
      { label: 'Passed', data: DATA.trend.passed, borderColor: COLORS.pass, tension: 0.3, fill: false },
      { label: 'Failed', data: DATA.trend.failed, borderColor: COLORS.fail, tension: 0.3, fill: false },
      { label: 'Pass Rate %', data: DATA.trend.passRate, borderColor: COLORS.accent, tension: 0.3, yAxisID: 'y1', fill: false },
    ]},
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, interaction: { mode: 'index', intersect: false }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } }, y1: { beginAtZero: true, max: 100, position: 'right', grid: { drawOnChartArea: false } } } },
  });
</script>
</body>
</html>`;

  fs.writeFileSync(OUTPUT_HTML, html, 'utf8');

  console.log('[report] Playwright Multi-Module Dashboard');
  console.log(`[report]   modules:  ${moduleEntries.length}`);
  console.log(`[report]   total:    ${agg.total}`);
  console.log(`[report]   passed:   ${agg.passed}`);
  console.log(`[report]   failed:   ${agg.failed}`);
  console.log(`[report]   skipped:  ${agg.skipped}`);
  console.log(`[report]   duration: ${fmtDuration(agg.duration)}`);
  console.log(`[report]   passRate: ${agg.passRate.toFixed(2)}%`);
  console.log(`[report] history:    ${HISTORY_FILE} (${history.length}/${MAX_HISTORY} reports)`);
  console.log(`[report] dashboard:  ${OUTPUT_HTML}`);
}

module.exports = { run };

if (require.main === module) run();
