/**
 * Test data for View Import Letter of Credit (HBL OBDX 25.1).
 *
 * Refreshed 2026-06-02 via live MCP scrape against
 *   http://172.20.3.113:7777/  |  Maker: corpmaker2 / Admin@131
 *   List-page row to click: PK2ILUN221108046
 *   Detail-page header shows: lcReference = ILC34970496526SG (Active)
 *   Applicant: GULKBERG II LAHORE PAKISTAN  |  Beneficiary: AGROCORP INTERNATIONAL PTE LTD
 *
 * Mirrors the structure of `amendLcTestData.ts`. All values are read-only
 * display strings — the View screen has no editable inputs.
 */
export const VIEW_LC_TEST_DATA = {
  // ── Login ──────────────────────────────────────────────────────────────
  username: process.env.OBDX_USER     || 'corpmaker2',
  password: process.env.OBDX_PASSWORD || 'Admin@131',

  // ── List page ──────────────────────────────────────────────────────────
  listPageUrlFragment: 'view-import-lc',
  /** LC Number link to click on the listing — opens the detail page. */
  listLcToOpen: 'PK2ILUN221108046',
  secondaryListLc: 'PK2ILUN221108/047',
  nonExistentLcSearch: 'ZZZZZZ-NOT-EXIST',

  // ── Header summary bar (constant across all tabs) ──────────────────────
  detailPageUrlFragment: 'view-lc',
  lcReference: 'ILC34970496526SG',
  obdxReference: '',                                // empty in current env
  product: '',                                       // empty in current env
  lcAmount: '$5,555.00',
  dateOfExpiry: '7/30/2026',
  status: 'Active',

  // ── Tab 1 — LC Details ─────────────────────────────────────────────────
  applicantName: 'GULKBERG II LAHORE PAKISTAN',
  applicantSwift: 'MARGUS2SXXX',                    // unchanged — display only, may need env-specific value
  applicantAddress2: '',                             // applicant block has no address visible in env
  applicantCountry: 'Pakistan',
  dateOfApplication: '11/21/2025',

  typeOfDocCredit: 'Non Transferable',
  revolvingType: 'Non Revolving',

  placeOfExpiry: 'PAKISTAN',

  beneficiaryName: 'AGROCORP INTERNATIONAL PTE LTD',
  beneficiaryAddress1: '10 ANSON ROAD HEX32-03',
  beneficiaryAddress2: 'INTERNATIONAL PLAZA SINGAPORE 079903',
  beneficiaryCity: '',
  beneficiaryCountry: 'Singapore',

  partialShipment: 'Allowed',
  transshipment: 'Allowed',
  placeOfTakingInCharge: 'CHINA',
  portOfLoading: 'ANY PORT IN CHINA',
  portOfDischarge: 'ANY PORT IN SINGAPORE',
  placeOfFinalDestination: 'PAKISTAN',
  shipmentDate: '6/30/2026',
  shipmentPeriod: '',

  // Documents table — row label + expected Original / Copies strings.
  // Tab 1 documents — live scraped 2026-06-02. Old data ("Air Way / Insurance / Invoice")
  // was a different LC. Today the Documents grid on the LC Details tab shows MT field
  // codes (47A / 46A / 45A / 48), all with 0/0 original/copies and a "View" clause link.
  documents: [
    { name: '47A', original: '0/0', copies: '' },
    { name: '46A', original: '0/0', copies: '' },
    { name: '45A', original: '0/0', copies: '' },
    { name: '48',  original: '0/0', copies: '' },
  ] as const,

  issuingBankSwift: 'CITIGB2LRRR',          // not surfaced in current env — kept for legacy assertions
  issuingBankName:  'CITII BANK2',
  advisingThroughSwift: 'CITIGB2LXXX',
  advisingThroughName:  'CITII BANK',
  confirmationInstructions: 'Confirm',
  requestedConfirmationParty: 'Confirming Bank',
  confirmingBankName: 'CITI BANK',

  // ── Tab 2 — Attached Documents ─────────────────────────────────────────
  // Live (2026-06-02): 11+ documents attached. NOT empty in current env.
  // Tests should expect the table to RENDER with rows, not an empty state.
  attachedDocsEmptyMessage: 'Currently no documents attached to this contract',  // kept as fallback assertion
  attachedDocsTableHeaders: ['Sr. No', 'Document Id', 'Document Category', 'Document Type', 'Remarks'] as const,
  attachedDocsHasRows: true,
  attachedDocsSampleCategories: ['ISS001', 'CLM001', 'ADJ001'] as const,

  // ── Tab 3 — Amendments ─────────────────────────────────────────────────
  amendments: [
    { number: '1', issueDate: '3/16/2020', expiryDate: '7/21/2020', amount: '£912,456.00', status: 'Accepted' },
    { number: '2', issueDate: '3/16/2020', expiryDate: '7/21/2020', amount: '£912,456.00', status: 'Rejected' },
  ] as const,
  amendmentsBannerText: 'Contract cannot be amended, Please contact the bank for details.',

  // ── Tab 4 — Bills ──────────────────────────────────────────────────────
  billsEmptyMessage: 'Currently, there are no bills linked to this contract.',

  // ── Tab 5 — Charges, Commissions and Taxes ─────────────────────────────
  // Live (2026-06-02): all three sub-tables show "No data to display."
  // Kept legacy `charges` / total* values so old assertions can be migrated;
  // the new `chargesEmptyMessage` reflects the actual env state.
  charges: [] as ReadonlyArray<{ account: string; description: string; amount: string }>,
  totalCharges:     '£0.00',
  totalCommission:  '£0.00',
  totalTaxes:       '£0.00',
  chargesEmptyMessage:    'No data to display.',
  commissionsEmptyMessage: 'No data to display.',
  taxesEmptyMessage:       'No data to display.',

  // ── Tab 6 — SWIFT Messages ─────────────────────────────────────────────
  swiftMessages: [
    { sr: '1', messageId: '2452061271927784', date: '6/2/2019', description: 'Amendment Instrument', bank: 'CITIBANK IRELAND', type: '707' },
    { sr: '2', messageId: '2462055584291534', date: '5/2/2019', description: 'Amendment Instrument', bank: 'CITIBANK IRELAND', type: '707' },
    { sr: '3', messageId: '2262019867555360', date: '4/2/2019', description: 'Amendment Instrument', bank: 'CITIBANK IRELAND', type: '707' },
    { sr: '4', messageId: '2262019672343314', date: '3/2/2019', description: 'L/C instrument',       bank: 'CITIBANK IRELAND', type: '700' },
  ] as const,

  // ── Tab 7 — Banks ──────────────────────────────────────────────────────
  // Live (2026-06-02): "Currently, there are no additional banks linked to this contract."
  banksEmptyMessage: 'Currently, there are no additional banks linked to this contract.',
  adviseThroughBank: {
    swift: 'CITIGB2LXXX',
    name:  'CITII BANK',
    address: 'new tech park',
  },

  // ── Tab 8 — Assignment ─────────────────────────────────────────────────
  // Live (2026-06-02): "Currently, there are no assignments done to this contract."
  assignmentEmptyMessage: 'Currently, there are no assignments done to this contract.',
  assignment: {
    assigneeName: 'Trade Indiv 1',
    accountNumber: 'PK1000321013',
    amount: '5000',
  },

  // ── Tab 9 — Transferred LC ─────────────────────────────────────────────
  // Live (2026-06-02): "Currently, there are no transferred LC attached with this contract"
  transferredLcEmptyMessage: 'Currently, there are no transferred LC attached with this contract',
  transferredLc: {
    lcNumber: 'PK2ELAC211258505',
    dateOfTransfer: '5/5/2021',
    dateOfExpiry: '11/11/2021',
    lcAmount: '£1,000.00',
  },
} as const;

export type ViewLcTestData = typeof VIEW_LC_TEST_DATA;
