/**
 * Test data for Amend Outward Bank Guarantee / Stand By LC (HBL OBDX 25.1).
 *
 * Source: `Amend Outward BG` sheet of `data/manual-test-cases.xlsx`
 *         (30 TCs: TC-AOBG-001..017, TC-AOBG-N01..N03, TC-AOBG-018..020,
 *                  TC-AOBGBS-001..006)
 *
 * Anchored to live env  http://172.20.3.113:7777/  (maker corpmaker2).
 * One amendable BG visible 2026-06-01: PK2GUIR211250504 (£9,000 ACTIVE,
 * expiry 8/3/2021 past but still amendable in this build).
 */
import * as path from 'path';

export const AMEND_OBG_TEST_DATA = {
  // ── Login ──────────────────────────────────────────────────────────────
  username: process.env.OBDX_USER     || 'corpmaker2',
  password: process.env.OBDX_PASSWORD || 'Admin@131',

  // ── BG references in env ──────────────────────────────────────────────
  /** Default amendable BG verified 2026-06-01. Note: TC sheet calls it
   *  "PK2GUR211250504" — the actual live ref has an extra 'I'
   *  (PK2GU**I**R211250504). Use the live value. */
  defaultBgRef: 'PK2GUIR211250504',
  /** Original undertaking amount (read from live header). */
  originalUndertakingAmount: '9000',
  originalUndertakingAmountDisplay: '£9,000.00',
  /** New amount per TC-AOBG-006 (12,000 = increase by 3,000). */
  amendedUndertakingAmount: '12000',
  /** Increase delta value for TC-AOBG-006 (£12,000 − £9,000). */
  increaseAmountDelta: '3000',
  /** Decrease delta — used by negative TC-AOBG-N03 (must exceed remaining). */
  decreaseAmountDeltaInvalid: '8000',

  // ── Listing columns (TC-AOBG-001) ─────────────────────────────────────
  listingColumns: [
    'Guarantee Number',
    'Customer Name',
    'Applicant Name',
    'Beneficiary Name',
    'Customer Reference Number',
    'Undertaking Amount',
    'Equivalent Undertaking Amount',
    'Transaction Type',
  ] as const,

  // ── Detail tabs (live build, 2026-06-01) ──────────────────────────────
  detailTabs: [
    'Outward Guarantee Details',
    'Commitment Details',
    'Presentation Terms & Conditions',
    'Instructions',
    'Delivery Details',
    'Local Undertaking',
    'Linkages',
    'Attachments',
  ] as const,

  // ── Tab 2 — Commitment Details (TC-AOBG-005 .. 013) ───────────────────
  beneficiaryName: 'MARKS AND SPENCER PLC',
  beneficiaryAddress1: 'WATERSIDE HOUSE',
  beneficiaryAddress2: '35 NORTH WHARF ROAD',
  beneficiaryAddress3: 'LONDON',
  customerReferenceNumber: 'PO-2026-INT-00890',
  effectiveDate: '06/15/2026',
  contractAmount: '12000',
  underlyingTransactionDetails45L: 'Underlying transaction updated per revised PO PO-2026-INT-00890.',
  transferIndicator: 'Yes',
  transferCondition: 'Partial transfer permitted',
  demandIndicator: 'Multiple and partial demands permitted',
  governingLaw44J: 'ENGLISH LAW',
  otherAmendmentsToUndertaking77U: 'Extended terms per new PO',
  charges71D: 'ALL CHARGES OUTSIDE PAKISTAN FOR BENEFICIARY ACCOUNT',

  // ── Tab 4 — Instructions (TC-AOBG-014 .. 017) ─────────────────────────
  expiryType: 'Open' as 'Fixed' | 'Open',
  /** Today + 6 months at runtime — also exposed as a literal date for
   *  builds that don't accept relative offsets. Update when the env
   *  baseline clock shifts. */
  guaranteeExpiryDateExtended:  '12/01/2026',
  guaranteeExpiryDatePast:      '01/15/2024',
  autoExtensionNotificationDays: '30',
  finalExpiryDate:               '06/01/2028',
  closureDate:                   '11/15/2026',
  delivery24E: 'Courier — DHL Express',
  delivery24G: 'Recipient: GOODCARE PLC, 12 King Street, London',
  senderToReceiverInfo72Z: 'Amendment per applicant request — refer revised PO',
  specialInstruction: 'Please advise beneficiary immediately upon receipt',

  // ── Tab 7 — Linkages (collateral top-up) ──────────────────────────────
  collateralContributionAmount: '5000',
  collateralContributionPct:    '100',
  collateralAccount: 'AT30008010014',

  // ── Tab 8 — Attachments ───────────────────────────────────────────────
  attachmentsDir: path.resolve(__dirname, '..', 'fixtures', 'attachments'),
  uploadFileName: 'outward_bg_supporting.pdf',
  uploadConstraintsMaxMb: 5,
  uploadSupportedExtensions: ['.JPEG', '.PNG', '.DOC', '.PDF', '.TXT'] as const,

  // ── Confirmation ──────────────────────────────────────────────────────
  expectedSuccessMessage: 'Transaction submitted for approval.',
  duplicateBlockedMessage: 'Duplicate transaction not permitted',
} as const;

export type AmendOutwardBgTestData = typeof AMEND_OBG_TEST_DATA;
