/**
 * Test data for Create Import Letter of Credit (ILC-INL) in OBDX 25.1
 * Product: Import Letter of Credit - INLAND SIGHT LC
 *
 * Env-seeded values are overridable via process.env so the same suite can
 * run against dev / sit / uat without code changes. Defaults reflect the
 * dev env (172.20.3.113) as of 2026-05-25. To override per-env, set the
 * matching env var in `.env.<TEST_ENV>` — see `config/environments.ts` for
 * the resolution order. UAT-specific values: `.env.uat`.
 *
 * Override env vars at a glance:
 *   OBDX_BASE_URL                  → BASE_URL (in environments.ts)
 *   OBDX_USER / OBDX_PASSWORD      → AE Maker
 *   OBDX_SG_USER / OBDX_SG_PASSWORD → SG Maker
 *   OBDX_CHECKER_USER / OBDX_CHECKER_PASSWORD → AE Checker
 *   OBDX_BENEFICIARY_NAME          → existing beneficiary in env
 *   OBDX_SWIFT_CODE                → SWIFT in env's RMA list
 *   OBDX_COLLATERAL_ACCOUNT        → seeded collateral account
 *   OBDX_INSURANCE_POLICY          → seeded insurance policy number
 *   OBDX_GOODS_TYPE                → commodity code present in env
 *   OBDX_APPROVED_LC_REF           → known-Active LC ref for View tests
 *   OBDX_INVALID_SWIFT_CODE        → synthetic invalid SWIFT BIC
 *   OBDX_LC_CURRENCY / OBDX_LC_AMOUNT → LC currency + amount (defaults USD / 50000)
 */
export const LC_TEST_DATA = {
  // Login — AE entity (default maker, used by loggedInDashboard fixture)
  username: process.env.OBDX_USER || 'corpmaker2',
  password: process.env.OBDX_PASSWORD || 'Admin@131',

  // Login — AE Checker (drives Maker/Checker tests via loggedInCheckerDashboard fixture).
  // Same base URL as Maker; back end routes the user to the approval queue.
  // Credentials confirmed against the live AUT (2026-05-25): corpchecker2 / Admin@120.
  // Override via OBDX_CHECKER_USER / OBDX_CHECKER_PASSWORD env vars.
  checkerUsername: process.env.OBDX_CHECKER_USER     || 'corpchecker2',
  checkerPassword: process.env.OBDX_CHECKER_PASSWORD || 'Admin@120',

  // Login — SG entity (drives @sg-only tests via loggedInDashboardSg fixture).
  // Same base URL as AE; the back end maps the user to the SG corporate party,
  // which renders entity-customised variants of Tab 1 / Tab 2 fields.
  sgUsername: process.env.OBDX_SG_USER || 'corpmaker3',
  sgPassword: process.env.OBDX_SG_PASSWORD || 'Admin@120',
  // SG entity Import LC product. Confirmed via corpmaker3 Product LOV (2026-05-22):
  // SG sees ILC-SLC as the only Import LC; everything else in the SG LOV is
  // Export LC (ELC-INL / ELC-SC / ELC-FRE / ELC-CON) which doesn't apply here.
  sgProduct: 'ILC-SLC',
  sgProductFullName: 'Import Letter of Credit-SIGHT LETTER OF CREDIT',

  // Product
  product: 'ILC-INL',
  productFullName: 'Import Letter of Credit-INLAND SIGHT LC',
  // Usance variant — used by TC-BS-036 (Usance LC) and any other test that
  // sets LC Type = Usance + Tenor. ILC-INL is Sight-only and rejects Usance
  // submissions with "Tenor should be zero for sight types of LC".
  //
  // Live AUT verified 2026-05-25 (corpmaker2): ILC-INU is NOT entitled in
  // this env (not in the Product LOV under either Revolving state). The
  // working substitute is ILC-OTH ("Other Import L/C") — accepts LC Type =
  // Usance and renders Tenor + Drawee Bank sub-fields. Its 41A Credit
  // Available By LOV exposes [Negotiation, Sight Payment]; pick
  // "Negotiation" for Usance scenarios (Sight Payment is contradictory).
  usanceProduct: 'ILC-OTH',
  usanceProductFullName: 'Import Letter of Credit-OTHER IMPORT L/C',
  usanceCreditAvailableBy: 'Negotiation',

  // LC Details Tab
  dateOfExpiry:      process.env.OBDX_DATE_OF_EXPIRY   || '12/31/2026',
  placeOfExpiry:     process.env.OBDX_PLACE_OF_EXPIRY  || 'LONDON',
  beneficiaryName:   process.env.OBDX_BENEFICIARY_NAME || 'Shehzad',
  lcCurrency:        process.env.OBDX_LC_CURRENCY      || 'USD',
  lcAmount:          process.env.OBDX_LC_AMOUNT        || '50000',
  customerReference: process.env.OBDX_CUSTOMER_REF     || 'CUSTREF2024001',
  swiftCode:         process.env.OBDX_SWIFT_CODE       || 'CITIGB2LXXX',
  // Field 41A — Credit Available By. Mandatory LOV (discovered by
  // rescrape-2026-05-22). Live AE/corpmaker2 + ILC-INL LOV is
  // ["Negotiation", "Sight Payment"]. fillLcDetails() applies this
  // value automatically; granular-setter tests must call
  // setCreditAvailableBy() before clickNext().
  creditAvailableBy: process.env.OBDX_CREDIT_AVAILABLE_BY || 'Sight Payment',
  // 39A Tolerance — when set (non-empty), happy-path tests apply
  // ±percentages via fillLcDetails({ toleranceUnder, toleranceAbove }).
  // Empty default = tests don't set tolerance (form keeps "0").
  toleranceUnder: process.env.OBDX_TOLERANCE_UNDER || '',
  toleranceAbove: process.env.OBDX_TOLERANCE_ABOVE || '',
  // 42A Drawee Bank SWIFT — only required for Usance LCs (TC-BS-036).
  // Defaults to the same SWIFT as 41A; override for envs where the
  // Drawee Bank differs (e.g. UAT MT700: 41A=SCBLSG22XXX, 42A=HABBSGSGXXX).
  draweeBankSwift: process.env.OBDX_DRAWEE_SWIFT || process.env.OBDX_SWIFT_CODE || 'CITIGB2LXXX',

  // Goods & Shipment Tab
  partialShipment:  process.env.OBDX_PARTIAL_SHIPMENT  || 'Allowed',
  transshipment:    process.env.OBDX_TRANSSHIPMENT     || 'Allowed',
  placeOfTaking:    process.env.OBDX_PLACE_OF_TAKING   || 'SHANGHAI PORT',
  finalDestination: process.env.OBDX_FINAL_DESTINATION || 'PORT OF LONDON',
  shipmentDate:     process.env.OBDX_SHIPMENT_DATE     || '11/30/2026',
  portOfLoading:    process.env.OBDX_PORT_OF_LOADING   || 'SHANGHAI',
  portOfDischarge:  process.env.OBDX_PORT_OF_DISCHARGE || 'LONDON',
  // Goods row entered into the "Goods and Services" table.
  // quantity × costPerUnit should equal lcAmount (50000) to avoid the
  // "Goods total amount should equal LC amount" warning on Next.
  //
  // Goods Type LOV in the live AUT (2026-05-22) uses numeric commodity codes,
  // NOT descriptive labels. Confirmed available codes:
  //   1059200, 1060000, 2011000, 2061000, 2064100, 2073300, 2081000
  // (the prior "Manufactured Goods" / "RAW MATERIALS" labels do not exist).
  goodsType: process.env.OBDX_GOODS_TYPE || '1059200',
  goodsQuantity: '1',
  goodsCostPerUnit: process.env.OBDX_LC_AMOUNT || '50000',

  // Documents Tab - NO INTERACTION
  documentType: 'Air Way',
  // Field 48 — Documents to be Presented Within (days). Empty default = tests
  // don't set it (form keeps the bank's own default). Override per-env if the
  // MT700 scenario specifies a value (UAT sheet: 14 days).
  presentationDays: process.env.OBDX_PRESENTATION_DAYS || '',
  // Field 49 — Confirmation Instructions. Default left unset so the form keeps
  // "Without"; override to 'Confirm' or 'May Add' for confirmed-LC scenarios.
  confirmationInstructions: process.env.OBDX_CONFIRMATION_INSTRUCTIONS || '',
  // Field 72Z — Sender to Receiver Information. Free text up to OBDX limit.
  // Empty default = field not filled. UAT MT700 sheet sets "/TELEBEN/".
  senderToReceiverInfo: process.env.OBDX_SENDER_TO_RECEIVER || '',

  // Linkages Tab
  collateralAccountNumber: process.env.OBDX_COLLATERAL_ACCOUNT || 'AT30008010036',
  collateralContributionAmount: '1000',

  // Instructions Tab — same SWIFT as Tab 1 by default (advising bank often
  // matches credit-available-with bank).
  advisingBankSwift: process.env.OBDX_SWIFT_CODE || 'CITIGB2LXXX',

  // Insurance Tab
  insuranceProvider: 'AIG INSURANCE',
  insurancePolicyNumber: process.env.OBDX_INSURANCE_POLICY || '123456789',

  // Confirmation
  expectedStatus: 'Pending for Approval',
  confirmationMessage: 'Transaction submitted for approval.',

  // ── View Import LC (TC-BS-030) ─────────────────────────────────────────
  // A known-Active LC reference seeded in this env. Verified 2026-05-25
  // against corpmaker2 → View Import LC listing (LC Status = Active).
  // Pending-for-Approval LCs do NOT appear on this screen, so use an
  // already-approved reference. Override via OBDX_APPROVED_LC_REF on
  // a per-env basis (UAT will have its own active LC refs).
  approvedLcRef: process.env.OBDX_APPROVED_LC_REF || 'PK2ILUN221108046',

  // ── Negative SWIFT verification (TC-BS-029) ────────────────────────────
  // Synthetic invalid SWIFT BIC — never present in the env's RMA list.
  // Verified 2026-05-25 against corpmaker2: typing this value into the
  // 41A "Credit Available With → SWIFT Code" input and clicking Verify
  // surfaces an error toast reading exactly "SWIFT code is invalid".
  invalidSwiftCode: process.env.OBDX_INVALID_SWIFT_CODE || 'XXXXXX99XXX',
  invalidSwiftErrorText: 'SWIFT code is invalid',
} as const;

export type LcTestData = typeof LC_TEST_DATA;
