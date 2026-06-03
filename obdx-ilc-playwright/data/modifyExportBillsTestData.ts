/**
 * Test data for Modify Export Bills — FSD pp.240-241.
 *
 * Source sheet: `Modify Export Bills` of `data/manual-test-cases.xlsx`
 *   ■ TC-MEXB-001 .. -013      (positive)
 *   ■ TC-MEXB-N01 .. -N03      (negative)
 *   ■ TC-MEXBBS-001 .. -004    (business scenarios)
 *
 * Navigation:
 *   Menu → Trade Finance → Letter Of Credit → Export Letter of Credit →
 *          Update Export LC Bills        (TC sheet calls it "Modify Bill")
 *
 * Three-tab flow (locators scraped 2026-06-02, see
 * `data/scraped/modify-export-bills-scraped.json`):
 *   1. Discount        (eligibility-gated; no eligible bill in this env)
 *   2. Forex Deals     (empty for the reachable bill)
 *   3. Attachments → Submit → Review → Confirm
 *
 * Live-AUT note: this build has NO Charges tab (TC-MEXB-008 holds on AE
 * too). The only actionable surface in this env is the Attachments tab —
 * uploading a document is itself the captured modification that enables
 * Submit. Discount/Forex cases are fixme'd pending an eligible / FX-linkable
 * bill being seeded.
 */
export const MODIFY_EXPORT_BILLS_TEST_DATA = {
  // ── Login ──────────────────────────────────────────────────────────────
  username: process.env.OBDX_USER     || 'corpmaker2',
  password: process.env.OBDX_PASSWORD || 'Admin@131',

  // ── Bill selection ───────────────────────────────────────────────────────
  /** TC sheet ref (not seeded in this env — see scrape JSON). */
  tcBillRef: 'PK2ESUC221106501',
  /** A real modifiable Export Bill present in the listing (row used by the
   *  open-form tests). Update when the env is reseeded. */
  defaultBillRef: 'PK2IUL1221106550',

  // ── Tab 1 — Discount (needs a discount-eligible bill) ──────────────────────
  discountingReference: 'DSC-002',
  financingAmount: '30000',
  financingAmountExceedsBill: '50000',   // TC-MEXB-N01 (> Bill Amount £40,000)
  interestRateDeltaPct: '0.5',

  // ── Tab 2 — Forex Deals (needs an FX-linkable bill) ────────────────────────
  dealReferenceNumber: '12345677',
  exchangeRate: '1.25',
  linkedAmount: '120',
  linkedAmountExceedsBill: '50000',      // TC-MEXB-N02

  // ── Tab 3 — Attachments ────────────────────────────────────────────────────
  uploadFileName: 'modify_bill_support.pdf',
  specialInstructions: 'Please process modification on priority',

  // ── Review / Confirmation ──────────────────────────────────────────────────
  expectedStatus: 'Pending for Approval',
  confirmationMessage: 'Transaction submitted for approval.',

  // ── Negative-test expectations ──────────────────────────────────────────────
  financingExceedsError: 'Financing Amount cannot exceed Bill Amount',
  noChangeError: 'No modifications captured',
} as const;

export type ModifyExportBillsTestData = typeof MODIFY_EXPORT_BILLS_TEST_DATA;
