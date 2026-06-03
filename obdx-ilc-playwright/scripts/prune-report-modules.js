#!/usr/bin/env node
/**
 * Prune modules from reports/all-runs.json when their spec file is no
 * longer present under tests/ (e.g. a spec was deleted or renamed).
 *
 * Usage:
 *   node scripts/prune-report-modules.js          — interactive prompt
 *   node scripts/prune-report-modules.js --yes    — auto-confirm
 *   node scripts/prune-report-modules.js --list   — list-only, no deletion
 */
'use strict';

const fs   = require('fs');
const path = require('path');

const ROOT          = path.resolve(__dirname, '..');
const ALL_RUNS_FILE = path.join(ROOT, 'reports', 'all-runs.json');
const TESTS_DIR     = path.join(ROOT, 'tests');

function specExists(file) {
  if (!file) return false;
  const abs = path.isAbsolute(file) ? file : path.resolve(ROOT, file);
  return fs.existsSync(abs);
}

function main() {
  if (!fs.existsSync(ALL_RUNS_FILE)) {
    console.error(`[prune] ${ALL_RUNS_FILE} not found — nothing to prune.`);
    process.exit(0);
  }
  const data = JSON.parse(fs.readFileSync(ALL_RUNS_FILE, 'utf8'));
  if (!data.modules) data.modules = {};

  const stale = [];
  for (const [name, mod] of Object.entries(data.modules)) {
    const tests = Object.values(mod.tests || {});
    if (!tests.length) {
      stale.push({ name, reason: 'no tests recorded' });
      continue;
    }
    // Use the file of any test in the module (they should all share).
    const file = tests[0].file;
    if (!specExists(file)) {
      stale.push({ name, reason: `spec file missing: ${file}` });
    }
  }

  if (!stale.length) {
    console.log('[prune] No stale modules — all spec files exist.');
    process.exit(0);
  }

  console.log(`[prune] ${stale.length} stale module(s):`);
  for (const s of stale) console.log(`  - ${s.name}  (${s.reason})`);

  if (process.argv.includes('--list')) {
    console.log('[prune] --list mode — no changes made.');
    process.exit(0);
  }
  if (!process.argv.includes('--yes')) {
    console.log('\n[prune] Re-run with --yes to delete these modules from all-runs.json.');
    process.exit(0);
  }

  for (const s of stale) delete data.modules[s.name];
  data._meta = { ...data._meta, lastUpdated: new Date().toISOString(), moduleCount: Object.keys(data.modules).length };
  fs.writeFileSync(ALL_RUNS_FILE, JSON.stringify(data, null, 2), 'utf8');
  console.log(`[prune] Deleted ${stale.length} module(s). ${Object.keys(data.modules).length} remaining.`);
}

main();
