/**
 * Test data for Amend Transfer Letter of Credit (Export) — FSD pp.171-177.
 *
 * Source sheet: `Amend Transfer LC Export` of `data/manual-test-cases.xlsx`
 *   ■ TC-ATLC-001 .. -032      (positive)
 *   ■ TC-ATLC-N01 / -N02       (negative)
 *   ■ TC-ATLCBS-001 .. -003    (business scenarios)
 *
 * Navigation:
 *   Menu → Trade Finance → Letter Of Credit → Export Letter of Credit →
 *          Amend Transfer LC
 *
 * Five-tab amendment form (scrape 2026-06-01, see
 * `data/scraped/amend-transfer-lc-scraped.json`):
 *   1. LC Details
 *   2. Goods and Shipment Details   (entirely display-only in this build)
 *   3. Documents and Conditions
 *   4. Instructions
 *   5. Attachments → Submit → Review → Submit (commit)
 *
 * Live-AUT note: only Date/Place of Expiry + Additional Amount Covered
 * (Tab 1), Additional Conditions + Period-of-Presentation (Tab 3), and
 * 72Z / 71D / 71N / Confirmation / Special-Instructions (Tab 4) are
 * editable. The Second-Beneficiary block, 41A, Drawee Bank, the whole of
 * Tab 2, 49G and per-document Originals/Copies render display-only — the
 * corresponding TCs are tagged [EXPECTED FAIL] in the spec.
 */
export const AMEND_TRANSFER_LC_TEST_DATA = {
  // ── Login ──────────────────────────────────────────────────────────────
  username: process.env.OBDX_USER     || 'corpmaker2',
  password: process.env.OBDX_PASSWORD || 'Admin@131',

  // ── LC selection ─────────────────────────────────────────────────────────
  /** Default Transfer LC available for amendment (row 1 of the 94-record list). */
  defaultLcRef: 'PK2ELAC21126A336',
  parentLcRef: 'PK2ELAN230891001',

  // ── Tab 1 — LC Details (editable) ────────────────────────────────────────
  dateOfExpiry: '7/27/2025',                 // TC-ATLC-004 (mm/dd/yyyy)
  placeOfExpiry: 'Chennai',                  // TC-ATLC-005
  additionalAmountCovered: 'Updated insurance covered',  // TC-ATLC-007

  // ── Tab 1 — display-only per current build (FSD says editable) ────────────
  secondBeneficiaryExisting: 'Faizan',       // TC-ATLC-006  [EXPECTED FAIL]
  creditAvailableBy: 'SIGHTPAYMENT',         // TC-ATLC-008  [EXPECTED FAIL]
  creditAvailableWithSwift: 'CITIGB2LXXX',   // TC-ATLC-010  [EXPECTED FAIL]
  draweeBankSwift: 'CITIGB2LXXX',            // TC-ATLC-011  [EXPECTED FAIL]
  draftTenor: '60',                          // TC-ATLC-012  [EXPECTED FAIL]
  draftCreditDaysFrom: 'SHIPMENT DATE',
  draftAmount: '5000',

  // ── Tab 2 — Goods & Shipment (entirely display-only) ──────────────────────
  placeOfTaking44A: 'dfdf',                  // TC-ATLC-013  [EXPECTED FAIL]
  // 66 characters — exceeds the SG 65-char limit for 44A (C-9.11 / TC-ATLC-014).
  placeOfTaking66Chars: 'A'.repeat(66),
  finalDestination44B: 'fdfdfdf',            // TC-ATLC-015  [EXPECTED FAIL]
  portOfLoading44E: 'Port of Karachi',       // TC-ATLC-016  [EXPECTED FAIL]
  portOfDischarge44F: 'Port of London',      // TC-ATLC-017  [EXPECTED FAIL]
  shipmentDate: '5/4/2023',                  // TC-ATLC-018  [EXPECTED FAIL]
  goodsDescription: 'Updated goods description',  // TC-ATLC-019 [EXPECTED FAIL]
  goodsUnits: '80',
  goodsPricePerUnit: '100.00',

  // ── Tab 3 — Documents and Conditions (editable) ──────────────────────────
  documentsWithinDays: '21',                 // TC-ATLC-023 (48)
  additionalConditionCode: 'LCADV',          // TC-ATLC-022
  additionalConditionIdentifier: 'COPY',
  clauseDescriptionEdit: 'Insurance to cover 110% of invoice value',  // TC-ATLC-021
  // Tab 3 — display-only in this build
  documentOriginals: '3',                    // TC-ATLC-020  [EXPECTED FAIL]
  documentCopies: '2',

  // ── Tab 4 — Instructions (editable) ──────────────────────────────────────
  senderToReceiver72Z: 'Updated sender to receiver info',  // TC-ATLC-025
  charges71D: 'Charges borne by beneficiary',              // TC-ATLC-026
  chargesPayableBy71N: 'BYCOUNTERPARTY',                   // TC-ATLC-027
  specialInstructions: 'Process via correspondent only',
  // Tab 4 — display-only in this build
  specialPaymentBeneficiary49G: 'Updated special payment conditions for beneficiary',  // TC-ATLC-024 [EXPECTED FAIL]

  // ── Tab 5 — Attachments ───────────────────────────────────────────────────
  uploadFileName: 'amendment_supporting_doc.pdf',  // existing fixture in fixtures/attachments

  // ── Review / Confirmation ─────────────────────────────────────────────────
  expectedStatus: 'Pending for Approval',
  confirmationMessage: 'Transaction submitted for approval.',

  // ── Negative-test data ────────────────────────────────────────────────────
  /** Parent LC expiry is 6/28/2023 — set a transfer expiry beyond it. */
  expiryBeyondParent: '7/28/2025',           // TC-ATLC-N01

  // ── Business-scenario data ─────────────────────────────────────────────────
  expiryExtendedBy30Days: '8/26/2023',       // TC-ATLCBS-001 (6/28/2023 + ~30d shown as mm/dd/yyyy)
  newSecondBeneficiary: 'New Trading LLC',   // TC-ATLCBS-002 [EXPECTED FAIL]
} as const;

export type AmendTransferLcTestData = typeof AMEND_TRANSFER_LC_TEST_DATA;
