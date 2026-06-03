/**
 * Environment configuration — typed wrapper around process.env values.
 *
 * Loaded from `.env.<TEST_ENV>` (e.g. `.env.uat`) with a `.env` fallback,
 * via dotenv. Defaults are provided for local dev so the project remains
 * runnable without any .env file, but real UAT/SIT credentials and the
 * actual BASE_URL must come from the matching .env.<env> file (never
 * committed).
 *
 * Pick environment with TEST_ENV=dev|sit|uat (defaults to dev). Example:
 *   TEST_ENV=uat npm test
 *
 * Resolution order for a given env var:
 *   1. Inline env (e.g. `OBDX_USER=foo npm test`) — wins over .env files.
 *   2. .env.<TEST_ENV> at the repo root.
 *   3. .env at the repo root (shared/secrets fallback).
 *   4. The hardcoded default below.
 */

import * as dotenv from 'dotenv';
import * as path from 'path';

const env = (process.env.TEST_ENV ?? 'dev').toLowerCase();

// dotenv does NOT overwrite vars already set on process.env, so:
//   (1) inline env wins over .env files, and
//   (2) .env.<TEST_ENV> wins over the shared .env fallback (loaded second).
dotenv.config({ path: path.resolve(__dirname, '..', `.env.${env}`) });
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

export const ENV = {
  name: env,
  baseUrl:           process.env.BASE_URL          ?? 'http://172.20.3.113:7777',
  user:              process.env.OBDX_USER         ?? 'corpmaker2',
  password:          process.env.OBDX_PASSWORD     ?? 'Admin@131',
  defaultTimeout:    Number(process.env.DEFAULT_TIMEOUT    ?? 30_000),
  navigationTimeout: Number(process.env.NAVIGATION_TIMEOUT ?? 60_000),
  testTimeout:       Number(process.env.TEST_TIMEOUT       ?? 180_000),

  // ── Per-role/entity credentials ─────────────────────────────────────
  // Filtered to AE (UAE) and SG (Singapore) entities only. BU / Admin
  // entities are intentionally excluded — those creds belong to a
  // different test suite. Specs should pick the right user via
  // `ENV.aeMaker` / `ENV.sgChecker` / etc. instead of reading
  // `process.env.*` directly.
  aeMaker: {
    user:     process.env.OBDX_AE_MAKER_USER     ?? 'corpmaker2',
    password: process.env.OBDX_AE_MAKER_PASSWORD ?? 'Admin@131',
    entity:   process.env.OBDX_AE_ENTITY         ?? 'OBDX_AE',
    dob:      process.env.OBDX_AE_DOB            ?? '1-Jan-00',
  },
  aeChecker: {
    user:     process.env.OBDX_AE_CHECKER_USER     ?? 'corpchecker2',
    password: process.env.OBDX_AE_CHECKER_PASSWORD ?? 'Admin@120',
    entity:   process.env.OBDX_AE_ENTITY           ?? 'OBDX_AE',
    dob:      process.env.OBDX_AE_DOB              ?? '1-Jan-00',
  },
  sgMaker: {
    user:     process.env.OBDX_SG_MAKER_USER     ?? 'corpmaker3',
    password: process.env.OBDX_SG_MAKER_PASSWORD ?? 'Admin@120',
    entity:   process.env.OBDX_SG_ENTITY         ?? 'OBDX_SG',
    dob:      process.env.OBDX_SG_DOB            ?? '1-Jan-00',
  },
  sgChecker: {
    user:     process.env.OBDX_SG_CHECKER_USER     ?? 'corpchecker3',
    password: process.env.OBDX_SG_CHECKER_PASSWORD ?? 'Admin@120',
    entity:   process.env.OBDX_SG_ENTITY           ?? 'OBDX_SG',
    dob:      process.env.OBDX_SG_DOB              ?? '1-Jan-00',
  },
  // Admin maker/checker (OBDX_BU entity — for back-office / admin flows
  // only; NOT to be used in standard corporate Trade Finance specs).
  adminMaker: {
    user:     process.env.OBDX_ADMIN_MAKER_USER     ?? 'admin.maker',
    password: process.env.OBDX_ADMIN_MAKER_PASSWORD ?? 'Admin@402',
    entity:   process.env.OBDX_ADMIN_ENTITY         ?? 'OBDX_BU',
    dob:      process.env.OBDX_ADMIN_DOB            ?? '1-Jan-01',
  },
  adminChecker: {
    user:     process.env.OBDX_ADMIN_CHECKER_USER     ?? 'admin.checker',
    password: process.env.OBDX_ADMIN_CHECKER_PASSWORD ?? 'Admin@902',
    entity:   process.env.OBDX_ADMIN_ENTITY           ?? 'OBDX_BU',
    dob:      process.env.OBDX_ADMIN_DOB              ?? '1-Jan-01',
  },
} as const;

export type EnvConfig = typeof ENV;
export type CredentialSet = typeof ENV.aeMaker;
