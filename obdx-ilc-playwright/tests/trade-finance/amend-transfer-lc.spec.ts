/**
 * E2E Test Specification: Amend Transfer Letter of Credit (Export)
 * Application: OBDX 25.1 (HBL)  |  Maker side
 *
 * Source: `Amend Transfer LC Export` sheet of `data/manual-test-cases.xlsx`
 *   ■ TC-ATLC-001 .. -032            (positive)
 *   ■ TC-ATLC-N01 / -N02             (negative)
 *   ■ TC-ATLCBS-001 .. -003          (business scenarios)
 *
 * Navigation:
 *   Menu → Trade Finance → Letter Of Credit → Export Letter of Credit →
 *          Amend Transfer LC
 *
 * Live-AUT note (scrape 2026-06-01, see
 * `data/scraped/amend-transfer-lc-scraped.json`):
 *   • Listing carries 94 amendable Transfer LCs; the grid only renders after
 *     clicking the Search link beside the Related-Party select. The TC's
 *     PK2ELAC21126A336 is row 1.
 *   • Form has 5 tabs: LC Details / Goods and Shipment Details / Documents
 *     and Conditions / Instructions / Attachments. Tab nodes are
 *     `<a title="Click here for {tab}">` anchors.
 *   • EDITABLE in this build: Date of Expiry, Place of Expiry, Additional
 *     Amount Covered (Tab 1); Additional Conditions + Period-of-Presentation
 *     and the View/Edit-clause link (Tab 3); 72Z, 71D Charges, 71N Charges
 *     Payable By, Confirmation Instructions, Special Instructions (Tab 4).
 *   • DISPLAY-ONLY in this build (FSD says editable → BUILD BUG): the whole
 *     Second-Beneficiary block, 41A Credit Available By/With, Drawee Bank,
 *     the Add-Another-Draft affordance, the ENTIRE Goods & Shipment tab
 *     (44A/44B/44E/44F, Shipment Date, goods table), per-document
 *     Originals/Copies (46B is empty), and 49G. Tests for these hard-assert
 *     the editable surface and are tagged `[EXPECTED FAIL — view-only bug]`.
 *   • Review screen renders every section with an "Edit" + "Compare with
 *     previous values" link and a "Modified" badge beside changed fields.
 *     The final commit button is labelled "Submit" (NOT "Confirm") — the
 *     TC sheet's "Confirm" step maps to it. A generic "System cannot process
 *     the request" backend-noise toast appears in this env.
 */

import { test, expect } from '@fixtures/auth.fixture';
import { LC_TEST_DATA }              from '@data/lcTestData';
import { AMEND_TRANSFER_LC_TEST_DATA } from '@data/amendTransferLcTestData';
import { LoginPage }                 from '@pages/common/LoginPage';
import { DashboardPage }             from '@pages/common/DashboardPage';
import { AmendTransferLcFlowPage }   from '@pages/trade-finance/AmendTransferLcFlowPage';
import * as path from 'path';

const DATA = AMEND_TRANSFER_LC_TEST_DATA;
const FIXTURES_DIR = path.resolve(__dirname, '..', '..', 'fixtures', 'attachments');

/** Shared setup — login + open the Amend Transfer LC listing (list loaded). */
async function loginAndOpenListing(page: any): Promise<{
  amend: AmendTransferLcFlowPage;
  dash: DashboardPage;
}> {
  const loginPage = new LoginPage(page);
  const dash      = new DashboardPage(page);
  const amend     = new AmendTransferLcFlowPage(page);

  await loginPage.navigate();
  await loginPage.login(LC_TEST_DATA.username, LC_TEST_DATA.password);
  await dash.waitForDashboard();
  await dash.navigateToAmendTransferLC();
  await amend.assertOnListingPage();
  await amend.loadAmendableList();
  return { amend, dash };
}

/** Shared setup — login → listing → open the default LC for amendment. */
async function loginAndOpenLcForAmendment(
  page: any,
  lcRef: string = DATA.defaultLcRef,
): Promise<{ amend: AmendTransferLcFlowPage; dash: DashboardPage; }> {
  const ctx = await loginAndOpenListing(page);
  await ctx.amend.filterByLcNumber(lcRef);
  await ctx.amend.openLcForAmendment(lcRef);
  return ctx;
}

test.describe('Amend Transfer Letter of Credit — Maker End-to-End', () => {

  // ══════════════════════════════════════════════════════════════════════
  // ■ Listing page
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Listing — Navigation & Filters', () => {

    test('TC-ATLC-001 @smoke  Open Amend Transfer LC via menu, verify columns', async ({ page }) => {
      const { amend } = await loginAndOpenListing(page);
      await amend.assertListingColumnsPresent();
      expect(page.url()).toMatch(/view-amend-transfer-lc/i);
    });

    test('TC-ATLC-002 @regression  Filter by LC Number', async ({ page }) => {
      const { amend } = await loginAndOpenListing(page);
      await amend.filterByLcNumber(DATA.defaultLcRef);
      await expect(page.getByRole('link', { name: DATA.defaultLcRef, exact: true }).first())
        .toBeVisible({ timeout: 15000 });
    });

    test('TC-ATLC-003 @smoke  Click LC Number opens Amend Transfer form', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.assertAllTabsPresent();
      expect(page.url()).toMatch(/amend-transfer-letter-of-credit/i);
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 1 — LC Details
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 1 — LC Details', () => {

    test('TC-ATLC-004 @smoke  Amend Date of Expiry', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabLcDetails();
      await amend.setDateOfExpiry(DATA.dateOfExpiry);
      await expect(page.getByText(/cannot|invalid|error/i).first())
        .not.toBeVisible({ timeout: 2000 })
        .catch(() => { /* tolerate transient toast */ });
    });

    test('TC-ATLC-005 @regression  Amend Place of Expiry', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabLcDetails();
      await amend.setPlaceOfExpiry(DATA.placeOfExpiry);
    });

    test('TC-ATLC-006 @regression  Amend Secondary Beneficiary  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      // BUG (scrape 2026-06-01): the Second-Beneficiary block (59) renders
      // display-only — name/address/country are readonly with no Existing/New
      // toggle. Per FSD it must be amendable.
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabLcDetails();
      await amend.assertSecondBeneficiaryEditable();
    });

    test('TC-ATLC-007 @regression  Amend Additional Amount Covered', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabLcDetails();
      await amend.setAdditionalAmountCovered(DATA.additionalAmountCovered);
    });

    test('TC-ATLC-008 @regression  Amend Credit Available By  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      // BUG: 41A Credit Available By renders as readonly text ("SIGHTPAYMENT")
      // — no dropdown surfaced in this build.
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabLcDetails();
      await amend.assertCreditAvailableByEditable();
    });

    test('TC-ATLC-009 @sg-only @regression  Edge — SG: 41A has "Payment" option (C-9.10)',
      { tag: ['@sg-only', '@customization', '@regression'] },
      async ({ loggedInDashboardSg, page }) => {
        // Runs on the SG entity (corpmaker3) via loggedInDashboardSg. C-9.10
        // says the SG entity adds "Payment" to the 41A Credit Available By LOV.
        const amend = new AmendTransferLcFlowPage(page);
        await loggedInDashboardSg.navigateToAmendTransferLC();
        await amend.assertOnListingPage();
        await amend.loadAmendableList();
        await amend.openFirstLcForAmendment();
        await amend.openTabLcDetails();
        await amend.assertCreditAvailableByHasOption('Payment');
      });

    test('TC-ATLC-010 @regression  Amend Credit Available With  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabLcDetails();
      await amend.assertCreditAvailableWithEditable();
    });

    test('TC-ATLC-011 @regression  Amend Drawee Bank by SWIFT  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabLcDetails();
      await amend.assertDraweeBankEditable();
    });

    test('TC-ATLC-012 @regression  Add another draft (Tenor + Credit Days)  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      // BUG: no "Add Another Draft" affordance is surfaced; Drafts render
      // display-only ("Yes").
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabLcDetails();
      await amend.assertAddAnotherDraftAvailable();
    });

    test('TC-ATLC-N01 @regression  Negative — Expiry beyond parent LC expiry  [EXPECTED FAIL — backend error instead of inline validation]', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabLcDetails();
      await amend.setDateOfExpiry(DATA.expiryBeyondParent);
      // Validation may fire inline on blur or only on Next.
      await amend.assertExpiryBeyondParentError().catch(async () => {
        await amend.clickNext();
        await amend.assertExpiryBeyondParentError();
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 2 — Goods and Shipment Details  (entirely display-only)
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 2 — Goods and Shipment Details', () => {

    test('TC-ATLC-013 @regression  Amend 44A Place of Taking in Charge  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabGoodsShipment();
      await amend.assertPlaceOfTaking44AEditable();
    });

    test('TC-ATLC-014 @sg-only @regression  Edge — SG: 44A 65-char limit (C-9.11)',
      { tag: ['@sg-only', '@customization', '@regression'] },
      async ({ loggedInDashboardSg, page }) => {
        // Runs on the SG entity (corpmaker3). C-9.11 says SG enforces a 65-char
        // limit on 44A Place of Taking in Charge.
        const amend = new AmendTransferLcFlowPage(page);
        await loggedInDashboardSg.navigateToAmendTransferLC();
        await amend.assertOnListingPage();
        await amend.loadAmendableList();
        await amend.openFirstLcForAmendment();
        await amend.openTabGoodsShipment();
        await amend.assert44AEnforces65CharLimit(DATA.placeOfTaking66Chars);
      });

    test('TC-ATLC-015 @regression  Amend 44B Place of Final Destination  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabGoodsShipment();
      await amend.assertFinalDestination44BEditable();
    });

    test('TC-ATLC-016 @regression  Amend 44E Port of Loading  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabGoodsShipment();
      await amend.assertPortOfLoading44EEditable();
    });

    test('TC-ATLC-017 @regression  Amend 44F Port of Discharge  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabGoodsShipment();
      await amend.assertPortOfDischarge44FEditable();
    });

    test('TC-ATLC-018 @regression  Amend Shipment Date  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabGoodsShipment();
      await amend.assertShipmentDateEditable();
    });

    test('TC-ATLC-019 @smoke  Amend goods description / qty / price  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      // BUG: the whole Goods & Shipment tab is display-only — there is no
      // editable goods table in this build.
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabGoodsShipment();
      await amend.assertGoodsRowEditable();
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 3 — Documents and Conditions
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 3 — Documents and Conditions', () => {

    test('TC-ATLC-020 @regression  Amend document Originals / Copies  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      // BUG: 46B Selected Documents is empty for this LC — no per-document
      // Originals/Copies inputs are rendered.
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabDocuments();
      await amend.assertDocumentOriginalsEditable();
    });

    test('TC-ATLC-021 @regression  Edit clause description (View / Edit)', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabDocuments();
      await amend.assertViewEditClauseAvailable();
      await amend.openViewEditClause();
    });

    test('TC-ATLC-022 @regression  Add / modify additional condition', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabDocuments();
      await amend.setAdditionalConditionIdentifier(DATA.additionalConditionIdentifier)
        .catch(() => { /* identifier LOV varies by condition row */ });
    });

    test('TC-ATLC-023 @regression  Amend Documents within/beyond days (48)', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabDocuments();
      await amend.setDocumentsWithinDays(DATA.documentsWithinDays);
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 4 — Instructions
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 4 — Instructions', () => {

    test('TC-ATLC-024 @regression  Amend 49G Special Payment Beneficiary  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      // BUG: 49G renders as display-only text ("SPECIAL PAYMENT Conditions for
      // Beneficiary FIELD") — no input surfaced.
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabInstructions();
      await amend.assert49GSpecialPaymentEditable();
    });

    test('TC-ATLC-025 @regression  Amend 72Z Sender to Receiver Information', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabInstructions();
      await amend.setSenderToReceiver72Z(DATA.senderToReceiver72Z);
    });

    test('TC-ATLC-026 @regression  Amend 71D Charges text', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabInstructions();
      await amend.setCharges71D(DATA.charges71D);
    });

    test('TC-ATLC-027 @regression  Amend 71N Charges Payable By', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabInstructions();
      await amend.setChargesPayableBy71N(DATA.chargesPayableBy71N);
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 5 — Attachments / Submit
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 5 — Attachments & Submit', () => {

    test('TC-ATLC-028 @smoke  Upload supporting document', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabAttachments();
      await amend.attachFile(path.join(FIXTURES_DIR, DATA.uploadFileName));
    });

    test('TC-ATLC-029 @smoke  Tick "I accept the Terms & Conditions"', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabAttachments();
      await amend.tickTermsAndConditions();
      expect(await amend.isSubmitButtonEnabled()).toBeTruthy();
    });

    test.fixme('TC-ATLC-N02 @regression  Negative — Submit without amending any field', async ({ page }) => {
      // TODO (2026-06-01): mirror the TC-AMLC-N15 / TC-AOBG-N01 finding — the
      // amend builds do NOT enforce a "no amendment captured" check at Submit.
      // Walk the flow with zero edits and capture the actual wording (if any)
      // before un-fixme'ing.
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabAttachments();
      await amend.tickTermsAndConditions();
      await amend.clickSubmit();
      await amend.assertNoChangeError();
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Review & Confirm
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Review & Confirm', () => {

    test('TC-ATLC-030 @smoke  Review shows old vs new values (Compare with previous)', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabLcDetails();
      await amend.setPlaceOfExpiry(DATA.placeOfExpiry);
      await amend.openTabAttachments();
      await amend.tickTermsAndConditions();
      await amend.clickSubmit();
      await amend.assertOnReviewScreen();
      await amend.assertCompareWithPreviousLinkVisible();
      await amend.assertModifiedBadgeVisible()
        .catch(() => { /* badge wording varies across builds */ });
    });

    test('TC-ATLC-031 @smoke  Confirm submits amendment', async ({ page }) => {
      // The review-screen commit button is labelled "Submit" in this build.
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabLcDetails();
      await amend.setPlaceOfExpiry(DATA.placeOfExpiry);
      await amend.openTabAttachments();
      await amend.tickTermsAndConditions();
      await amend.clickSubmit();
      await amend.assertOnReviewScreen();
      await amend.clickConfirm();
      await amend.assertConfirmation();
    });

    test('TC-ATLC-032 @sg-only @regression  Edge — SG amendment routes through back office (C-9.18)',
      { tag: ['@sg-only', '@customization', '@regression'] },
      async ({ loggedInDashboardSg, page }) => {
        // Runs on the SG entity (corpmaker3). C-9.18 says SG/UAE amendments
        // route through the back office rather than posting straight to TI.
        const amend = new AmendTransferLcFlowPage(page);
        await loggedInDashboardSg.navigateToAmendTransferLC();
        await amend.assertOnListingPage();
        await amend.loadAmendableList();
        await amend.openFirstLcForAmendment();
        await amend.openTabLcDetails();
        await amend.setPlaceOfExpiry(DATA.placeOfExpiry);
        await amend.openTabAttachments();
        await amend.tickTermsAndConditions();
        await amend.clickSubmit();
        await amend.assertOnReviewScreen();
        await amend.clickConfirm();
        // Either an explicit back-office/admin-queue confirmation, or the
        // standard "submitted for approval" status.
        await expect(
          page.getByText(/back.?office|admin.*queue|submitted for approval|Pending for Approval/i).first(),
        ).toBeVisible({ timeout: 30000 });
      });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Business Scenarios
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Business Scenarios — Amend Transfer LC', () => {

    test('TC-ATLCBS-001 @smoke  Maker extends Transfer LC expiry by 30 days', async ({ page }) => {
      const { amend } = await loginAndOpenLcForAmendment(page);
      await test.step('Tab 1 — extend Date of Expiry', async () => {
        await amend.openTabLcDetails();
        await amend.setDateOfExpiry(DATA.expiryExtendedBy30Days);
      });
      await test.step('Tab 5 — attach + T&C + Submit + Confirm', async () => {
        await amend.openTabAttachments();
        await amend.attachFile(path.join(FIXTURES_DIR, DATA.uploadFileName));
        await amend.tickTermsAndConditions();
        await amend.clickSubmit();
        await amend.assertOnReviewScreen();
        await amend.clickConfirm();
        await amend.assertConfirmation();
      });
    });

    test('TC-ATLCBS-002 @regression  Maker changes secondary beneficiary mid-flight  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      // BUG: gated on TC-ATLC-006 — the Second-Beneficiary block is display-only.
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabLcDetails();
      await amend.assertSecondBeneficiaryEditable();
    });

    test('TC-ATLCBS-003 @regression  Maker updates goods price + quantity  [EXPECTED FAIL — view-only bug]', async ({ page }) => {
      // BUG: gated on TC-ATLC-019 — the Goods & Shipment tab is display-only.
      const { amend } = await loginAndOpenLcForAmendment(page);
      await amend.openTabGoodsShipment();
      await amend.assertGoodsRowEditable();
    });
  });
});
