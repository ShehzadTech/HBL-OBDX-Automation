/**
 * Test data for View Import LC Bill (HBL OBDX 25.1).
 *
 * Source: `View Import Bills` sheet of `data/manual-test-cases.xlsx`
 *         (20 TCs: TC-VIMB-001..016, TC-VIMB-N01, TC-VIMBBS-001..004)
 *
 * Anchored to the live env  http://172.20.3.113:7777/  (maker corpmaker2)
 * with 26 import bills under LC visible in the listing as of 2026-06-01.
 *
 * All values are READ-ONLY references — this flow only inspects pre-seeded
 * bill data. If a value disappears after an env reseed, update here; do not
 * weaken the assertions in the spec.
 */
export const VIEW_IMPORT_LC_BILL_TEST_DATA = {
  // ── Login ──────────────────────────────────────────────────────────────
  username: process.env.OBDX_USER     || 'corpmaker2',
  password: process.env.OBDX_PASSWORD || 'Admin@131',

  // ── Bill references in env ────────────────────────────────────────────
  /** Default Active bill used by the happy-path tests. Verified in the
   *  Bill listing 2026-06-01 (status: Active). */
  defaultBillRef: 'ILC34970438621SG-CLM001',
  /** Liquidated bills — useful for non-state-changing inspection tests. */
  liquidatedBillRefs: [
    'ILC34970438621SG-CLM002',
    'ILC34970438621SG-CLM003',
    'PK2ISLA221108015',
    'PK2ISLA221108002',
    'PK2ISLA221108009',
  ] as const,
  /** Customer Reference Number associated with `defaultBillRef`. The TC
   *  sheet references this as `PK2ISLA221108007` — note this is the
   *  Customer Reference, not the Bill Reference itself. */
  defaultCustomerRef: 'PK2ISLA221108007',
  /** Underlying LC reference for the default bill. */
  defaultLcRef: 'PK2ILSN221107135',

  // ── Listing column labels (TC-VIMB-001) ───────────────────────────────
  listingColumns: [
    'Bill Reference Number',
    'LC Reference Number',
    'Customer Reference Number',
    'Exporter Name',
    'Importer Name',
    'Released Against',
    'Transaction Date',
    'Bill Amount',
    'Equivalent Amount',
    'Outstanding Amount',
  ] as const,

  // ── Detail tabs (live build, 2026-06-01) ──────────────────────────────
  detailTabs: [
    'View Bill Details',
    'Discrepancies',
    'Attached Documents',
    'Shipping Guarantee',
    'Linkages',
    'Charges and Taxes',
    'SWIFT Messages',
    'Loans',
  ] as const,

  // ── Tab 1 — Bill Details (TC-VIMB-006, 007, 008) ──────────────────────
  exporterName: 'Oracle Corp',
  importerName: 'GOODCARE PLC',
  issuingBank:  'CITI BANK',
  maturityDate: 'March 22, 2019',
  paymentType:  'Sight',
  productName:  'INCOMING CLEAN SIGHT BILLS UNDER LC ON PAYMENT',
  billAmount:   '£40,000.00',
  goodsDescription: 'COAL',

  // ── Tab 2 — Discrepancies (TC-VIMB-009) ───────────────────────────────
  discrepancyIdentifiers: ['GATED5', 'GATED6'] as const,
  discrepancyStatus:      'Unresolved',
  discrepancyDate:        'March 22, 2019',

  // ── Tab 3 — Attached Documents (TC-VIMB-010) ──────────────────────────
  attachedDocId:        '1234',
  attachedDocType:      'ADDPROOF',
  attachedDocReference: 'testing runit',

  // ── Tab 4 — Shipping Guarantee (TC-VIMB-012) ──────────────────────────
  shippingGuaranteeRef: 'SG-REF-TBD',

  // ── Tab 6 — SWIFT Messages (TC-VIMB-014) ──────────────────────────────
  swiftMessageRef: '1392010540628755',
  swiftMessageDate: 'March 22, 2019',
  swiftMessageType: 'MT700',

  // ── Tab 7 — Loans (TC-VIMB-015) ───────────────────────────────────────
  loanLabelHint: 'Loan Account No',

  // ── More-options menu (TC-VIMB-016) ───────────────────────────────────
  moreOptionsItems: ['Modify Bills', 'Settle', 'Initiate Tracers'] as const,

  // ── Footer (TC-VIMB-005) ──────────────────────────────────────────────
  footerLabelHint: 'Total Equivalent Outstanding Amount',
} as const;

export type ViewImportLcBillTestData = typeof VIEW_IMPORT_LC_BILL_TEST_DATA;
