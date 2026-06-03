/**
 * Custom Playwright reporter — captures rich test data across runs and
 * merges it into a single aggregated file so reports can show results for
 * multiple modules side-by-side without re-running everything every time.
 *
 *   1. Captures step data via Playwright's reporter API (the built-in json
 *      reporter does NOT serialize steps).
 *
 *   2. Groups tests by their spec file → derives a friendly module name
 *      (e.g. tests/trade-finance/initiate-outward-bg.spec.ts → "Initiate
 *      Outward BG"). All tests sharing a module are written under that
 *      module's section in reports/all-runs.json.
 *
 *   3. On run end:
 *        - Reads existing reports/all-runs.json (if present)
 *        - Replaces ONLY the modules touched by this run (their tests + summary
 *          + lastRun timestamp)
 *        - Leaves untouched modules' data intact
 *        - Writes the merged file back
 *        - Calls generate-custom-report to refresh the HTML dashboard.
 */

'use strict';

const fs   = require('fs');
const path = require('path');
const { run } = require('./generate-custom-report');

const ALL_RUNS_FILE = path.join(__dirname, 'reports', 'all-runs.json');

// Friendly module names per spec basename. Add entries here as new specs
// appear; unknown specs fall back to a title-cased filename.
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
  // Fallback: strip .spec.ts and title-case dashes.
  const stem = base.replace(/\.spec\.[tj]sx?$/, '');
  return stem
    .split('-')
    .filter(Boolean)
    .map(w => w[0] ? w[0].toUpperCase() + w.slice(1) : w)
    .join(' ') || 'Unknown Module';
}

function flatten(steps, depth = 0, out = []) {
  for (const s of steps || []) {
    const skip = s.category === 'hook' || s.category === 'fixture';
    if (!skip) {
      out.push({
        title:    s.title || '',
        category: s.category || '',
        duration: typeof s.duration === 'number' ? s.duration : 0,
        error:    s.error ? { message: s.error.message || '', stack: s.error.stack || '' } : null,
        depth,
      });
    }
    if (s.steps && s.steps.length) flatten(s.steps, skip ? depth : depth + 1, out);
  }
  return out;
}

function buildCompositeTitle(test) {
  const parts = [];
  let cur = test.parent;
  while (cur) {
    if (cur.title) parts.unshift(cur.title);
    cur = cur.parent;
  }
  return parts.concat(test.title).filter(Boolean).join(' › ');
}

class CustomDashboardReporter {
  constructor() {
    // Keyed by module name → { tests: { compositeTitle: testRecord }, ... }
    this.modulesInThisRun = {};
  }

  onTestEnd(test, result) {
    // test.location?.file is absolute; fall back to test.parent walking.
    let file = (test.location && test.location.file) || '';
    if (!file && test.parent) {
      let cur = test.parent;
      while (cur && !cur.file) cur = cur.parent;
      file = (cur && cur.file) || '';
    }
    const moduleName = moduleNameFromFile(file);
    if (!this.modulesInThisRun[moduleName]) {
      this.modulesInThisRun[moduleName] = { tests: {} };
    }
    const composite = buildCompositeTitle(test);
    // Always keep the LAST attempt — Playwright calls onTestEnd once per
    // attempt; final attempt wins.
    this.modulesInThisRun[moduleName].tests[composite] = {
      title:       test.title,
      compositeTitle: composite,
      status:      result.status,
      duration:    result.duration,
      retry:       result.retry,
      file:        file ? path.relative(__dirname, file).replace(/\\/g, '/') : '',
      line:        (test.location && test.location.line) || 0,
      steps:       flatten(result.steps || []),
      error:       result.error ? {
        message: result.error.message || '',
        stack:   result.error.stack || '',
      } : null,
      attachments: (result.attachments || []).map(a => ({
        name:        a.name || '',
        contentType: a.contentType || '',
        path:        a.path ? path.relative(__dirname, a.path).replace(/\\/g, '/') : '',
      })),
      annotations: (test.annotations || []).map(a => ({
        type:        a.type || '',
        description: a.description || '',
      })),
    };
  }

  async onEnd(result) {
    // Compute per-module summary for the modules touched by THIS run.
    for (const modName of Object.keys(this.modulesInThisRun)) {
      const tests = this.modulesInThisRun[modName].tests;
      const list = Object.values(tests);
      const summary = {
        total:    list.length,
        passed:   list.filter(t => t.status === 'passed').length,
        failed:   list.filter(t => t.status === 'failed' || t.status === 'timedOut' || t.status === 'interrupted').length,
        skipped:  list.filter(t => t.status === 'skipped').length,
        duration: list.reduce((a, t) => a + (t.duration || 0), 0),
      };
      this.modulesInThisRun[modName].summary  = summary;
      this.modulesInThisRun[modName].lastRun  = (result && result.startTime) || new Date().toISOString();
    }

    // Merge into reports/all-runs.json — preserve modules NOT touched by
    // this run, replace modules that WERE touched.
    try {
      const dir = path.dirname(ALL_RUNS_FILE);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      let merged = { _meta: {}, modules: {} };
      if (fs.existsSync(ALL_RUNS_FILE)) {
        try { merged = JSON.parse(fs.readFileSync(ALL_RUNS_FILE, 'utf8')); } catch { /* corrupt — overwrite */ }
        if (!merged.modules) merged.modules = {};
      }
      for (const modName of Object.keys(this.modulesInThisRun)) {
        merged.modules[modName] = this.modulesInThisRun[modName];
      }
      merged._meta = {
        lastUpdated: new Date().toISOString(),
        moduleCount: Object.keys(merged.modules).length,
      };
      fs.writeFileSync(ALL_RUNS_FILE, JSON.stringify(merged, null, 2), 'utf8');
    } catch (err) {
      console.error('[report] Failed to write all-runs.json:', err);
    }

    try {
      run();
    } catch (err) {
      console.error('[report] Custom report generation failed:', err);
    }
  }
}

module.exports = CustomDashboardReporter;
