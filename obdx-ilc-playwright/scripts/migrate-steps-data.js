#!/usr/bin/env node
/**
 * One-time migration: read reports/steps-data.json (produced by the old
 * reporter) + (optionally) reports/all-runs.json, merge each test into the
 * appropriate module entry of all-runs.json.
 *
 * The old steps-data.json was keyed by composite title only — the test's
 * spec file path isn't recorded. We derive the module name from the test
 * title's first ancestor (the file path appears as the topmost "›"-joined
 * suite title when Playwright records it).
 *
 * Usage:
 *   node scripts/migrate-steps-data.js
 */
'use strict';

const fs   = require('fs');
const path = require('path');

const ROOT          = path.resolve(__dirname, '..');
const STEPS_FILE    = path.join(ROOT, 'reports', 'steps-data.json');
const ALL_RUNS_FILE = path.join(ROOT, 'reports', 'all-runs.json');

const MODULE_NAME_BY_FILE = {
  'initiate-outward-bg.spec.ts': 'Initiate Outward BG',
  'view-outward-bg.spec.ts':     'View Outward BG',
  'amend-outward-bg.spec.ts':    'Amend Outward BG',
  'ilc-create.spec.ts':          'Initiate Import LC',
  'view-import-lc.spec.ts':      'View Import LC',
  'amend-import-lc.spec.ts':     'Amend Import LC',
  'view-import-lc-bill.spec.ts': 'View Import LC Bill',
};

function moduleNameFromCompositeTitle(composite) {
  const parts = String(composite || '').split(' › ');
  // The first ancestor is usually a file path like
  // "chromium › tests\trade-finance\initiate-outward-bg.spec.ts › ..."
  // Walk the parts looking for one that ends in .spec.ts.
  for (const p of parts) {
    const m = p.match(/([\w-]+\.spec\.[tj]sx?)/);
    if (m) {
      const base = m[1];
      if (MODULE_NAME_BY_FILE[base]) return { name: MODULE_NAME_BY_FILE[base], file: p };
      return { name: base.replace(/\.spec\.[tj]sx?$/, '').split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' '), file: p };
    }
  }
  return { name: 'Unknown Module', file: '' };
}

function main() {
  if (!fs.existsSync(STEPS_FILE)) {
    console.log('[migrate] steps-data.json not present — nothing to do.');
    process.exit(0);
  }
  const steps = JSON.parse(fs.readFileSync(STEPS_FILE, 'utf8'));

  let merged = { _meta: {}, modules: {} };
  if (fs.existsSync(ALL_RUNS_FILE)) {
    merged = JSON.parse(fs.readFileSync(ALL_RUNS_FILE, 'utf8'));
    if (!merged.modules) merged.modules = {};
  }

  const moduleBuckets = {};
  for (const [composite, t] of Object.entries(steps)) {
    const { name, file } = moduleNameFromCompositeTitle(composite);
    if (!moduleBuckets[name]) moduleBuckets[name] = { tests: {}, lastRun: null, file };
    moduleBuckets[name].tests[composite] = {
      title:          t.title,
      compositeTitle: composite,
      status:         t.status,
      duration:       t.duration,
      retry:          t.retry || 0,
      file:           file ? file.replace(/^.*?(tests\b)/, '$1').replace(/\\/g, '/') : '',
      line:           0,
      steps:          t.steps || [],
      error:          null,
      attachments:    [],
      annotations:    [],
    };
  }

  // Merge only modules NOT already in all-runs.json — don't overwrite
  // anything the reporter has freshly captured.
  let mergedCount = 0;
  for (const [name, bucket] of Object.entries(moduleBuckets)) {
    if (merged.modules[name]) {
      console.log(`[migrate] skipping ${name} — already present in all-runs.json`);
      continue;
    }
    const tests = Object.values(bucket.tests);
    bucket.summary = {
      total:    tests.length,
      passed:   tests.filter(t => t.status === 'passed').length,
      failed:   tests.filter(t => t.status === 'failed' || t.status === 'timedOut' || t.status === 'interrupted').length,
      skipped:  tests.filter(t => t.status === 'skipped').length,
      duration: tests.reduce((a, t) => a + (t.duration || 0), 0),
    };
    bucket.lastRun = new Date(fs.statSync(STEPS_FILE).mtime).toISOString();
    merged.modules[name] = bucket;
    mergedCount++;
    console.log(`[migrate] added ${name} — ${tests.length} tests (${bucket.summary.passed} passed, ${bucket.summary.failed} failed)`);
  }

  merged._meta = {
    lastUpdated: new Date().toISOString(),
    moduleCount: Object.keys(merged.modules).length,
  };
  fs.writeFileSync(ALL_RUNS_FILE, JSON.stringify(merged, null, 2), 'utf8');
  console.log(`[migrate] Wrote ${ALL_RUNS_FILE} — ${Object.keys(merged.modules).length} modules total (${mergedCount} newly added).`);
}

main();
