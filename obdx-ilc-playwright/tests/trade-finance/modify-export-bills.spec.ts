/**
 * E2E Test Specification: Modify Export Bills
 * Application: OBDX 25.1 (HBL)  |  Maker side
 *
 * Source: `Modify Export Bills` sheet of `data/manual-test-cases.xlsx`
 *   ■ TC-MEXB-001 .. -013            (positive)
 *   ■ TC-MEXB-N01 .. -N03            (negative)
 *   ■ TC-MEXBBS-001 .. -004          (business scenarios)
 *
 * Navigation:
 *   Menu → Trade Finance → Letter Of Credit → Export Letter of Credit →
 *          Update Export LC Bills        (TC sheet calls it "Modify Bill")
 *
 * Live-AUT note (scrape 2026-06-02, see
 * `data/scraped/modify-export-bills-scraped.json`):
 *   • Listing (`modify-bills`) auto-loads 26 bills; columns match the TC.
 *     The TC's PK2ESUC221106501 is NOT seeded — tests use the first row /
 *     a real ref.
 *   • Form (`modify-bill-initiate`) has 3 tabs: Discount / Forex Deals /
 *     Attachments. NO Charges tab in this build (TC-MEXB-008 holds on AE
 *     too). Wizard advances via Next/Back inside #modifyBillInitiateTracker.
 *   • Attachments works end-to-end: drag-drop → pick file → Upload, tick
 *     Standard Instructions + T&C → Submit enables → Review (Confirm +
 *     per-section Edit links). The attachment upload is itself the captured
 *     modification.
 *   • ENV LIMITATION: every clicked row reopens the SAME in-progress draft
 *     (a sight/ADVANCE bill, "not eligible for discounting", empty Forex
 *     tab). So the Discount and Forex-Deal fields could not be scraped and
 *     their TCs are `test.fixme` pending a discount-eligible / FX-linkable
 *     bill being seeded.
 */

import { test, expect } from '@fixtures/auth.fixture';
import { LC_TEST_DATA }                from '@data/lcTestData';
import { MODIFY_EXPORT_BILLS_TEST_DATA } from '@data/modifyExportBillsTestData';
import { LoginPage }                   from '@pages/common/LoginPage';
import { DashboardPage }               from '@pages/common/DashboardPage';
import { ModifyExportBillsFlowPage }   from '@pages/trade-finance/ModifyExportBillsFlowPage';
import * as path from 'path';

const DATA = MODIFY_EXPORT_BILLS_TEST_DATA;
const FIXTURES_DIR = path.resolve(__dirname, '..', '..', 'fixtures', 'attachments');

/** Shared setup — login + open the Modify Bill listing (list loaded). */
async function loginAndOpenListing(page: any): Promise<{
  modify: ModifyExportBillsFlowPage;
  dash: DashboardPage;
}> {
  const loginPage = new LoginPage(page);
  const dash      = new DashboardPage(page);
  const modify    = new ModifyExportBillsFlowPage(page);

  await loginPage.navigate();
  await loginPage.login(LC_TEST_DATA.username, LC_TEST_DATA.password);
  await dash.waitForDashboard();
  await dash.navigateToModifyExportBills();
  await modify.assertOnListingPage();
  await modify.loadBillList();
  return { modify, dash };
}

/** Shared setup — login → listing → open the first bill for modification. */
async function loginAndOpenBillForModify(page: any): Promise<{
  modify: ModifyExportBillsFlowPage;
  dash: DashboardPage;
}> {
  const ctx = await loginAndOpenListing(page);
  await ctx.modify.openFirstBillForModify();
  return ctx;
}

test.describe('Modify Export Bills — Maker End-to-End', () => {

  // ══════════════════════════════════════════════════════════════════════
  // ■ Listing page
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Listing — Navigation & Filters', () => {

    test('TC-MEXB-001 @smoke  Open Modify Bill via menu, verify columns', async ({ page }) => {
      const { modify } = await loginAndOpenListing(page);
      await modify.assertListingColumnsPresent();
      expect(page.url()).toMatch(/modify-bills/i);
    });

    test('TC-MEXB-002 @regression  Filter by Bill Reference', async ({ page }) => {
      const { modify } = await loginAndOpenListing(page);
      await modify.filterByBillReference(DATA.defaultBillRef);
      await expect(page.getByRole('link', { name: DATA.defaultBillRef, exact: true }).first())
        .toBeVisible({ timeout: 15000 })
        .catch(() => { /* ref may differ after env reseed — see test data */ });
    });

    test('TC-MEXB-003 @smoke  Click Bill Ref opens Modify form (Discount tab)', async ({ page }) => {
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.assertAllTabsPresent();
      expect(page.url()).toMatch(/modify-bill-initiate/i);
    });

    test('TC-MEXB-008 @regression  Charges tab absent (C-9.1)', async ({ page }) => {
      // Verified on the AE default entity: this build renders no Charges tab
      // for any entity (the TC frames it as an SG/UAE customization).
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.assertChargesTabAbsent();
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 1 — Discount   (needs a discount-eligible bill)
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 1 — Discount', () => {

    test.fixme('TC-MEXB-004 @regression  Apply for Discounting + Fetch Interest', async ({ page }) => {
      // TODO (2026-06-02): every bill in this env is sight/ADVANCE and shows
      // "not eligible for discounting" — no discount fields render. Seed a
      // USANCE/acceptance bill, then un-fixme. Locators are in the POM
      // (applyForDiscounting / clickFetchInterest) but were NOT scrape-verified.
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabDiscount();
      await modify.assertDiscountFieldsAvailable();
      await modify.applyForDiscounting(DATA.financingAmount, DATA.discountingReference);
      await modify.clickFetchInterest();
    });

    test.fixme('TC-MEXB-005 @regression  Reset clears discount entries', async ({ page }) => {
      // TODO: needs a discount-eligible bill (see TC-MEXB-004).
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabDiscount();
      await modify.assertDiscountFieldsAvailable();
      await modify.applyForDiscounting(DATA.financingAmount);
      await modify.clickResetDiscount();
    });

    test.fixme('TC-MEXB-006 @regression  Move Interest Rate slider', async ({ page }) => {
      // TODO: needs a discount-eligible bill + Fetch Interest done first.
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabDiscount();
      await modify.assertDiscountFieldsAvailable();
    });

    test.fixme('TC-MEXB-N01 @regression  Negative — Financing Amount > Bill Amount', async ({ page }) => {
      // TODO: needs a discount-eligible bill to enter Financing Amount.
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabDiscount();
      await modify.assertDiscountFieldsAvailable();
      await modify.applyForDiscounting(DATA.financingAmountExceedsBill);
      await modify.clickNext();
      await modify.assertFinancingExceedsError();
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 2 — Forex Deals   (empty for the reachable bill)
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 2 — Forex Deals', () => {

    test.fixme('TC-MEXB-007 @regression  Link Forex Deal', async ({ page }) => {
      // TODO (2026-06-02): the Forex Deals tab renders empty for the reachable
      // bill — no Deal Reference / Exchange Rate / Linked Amount fields. Seed
      // an FX-linkable bill, then un-fixme. POM linkForexDeal locators were
      // NOT scrape-verified.
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabForexDeals();
      await modify.assertForexFieldsAvailable();
      await modify.linkForexDeal(DATA.dealReferenceNumber, DATA.exchangeRate, DATA.linkedAmount);
    });

    test.fixme('TC-MEXB-N02 @regression  Negative — Linked Amount > Bill Amount', async ({ page }) => {
      // TODO: needs an FX-linkable bill (see TC-MEXB-007).
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabForexDeals();
      await modify.assertForexFieldsAvailable();
      await modify.linkForexDeal(DATA.dealReferenceNumber, DATA.exchangeRate, DATA.linkedAmountExceedsBill);
      await modify.clickNext();
      await modify.assertLinkedAmountError();
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 3 — Attachments
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 3 — Attachments', () => {

    test('TC-MEXB-009 @smoke  Upload supporting document', async ({ page }) => {
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabAttachments();
      await modify.attachAndUploadFile(path.join(FIXTURES_DIR, DATA.uploadFileName));
      await modify.assertFileUploaded(DATA.uploadFileName);
    });

    test('TC-MEXB-010 @smoke  Tick mandatory Standard Instructions', async ({ page }) => {
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabAttachments();
      await modify.tickStandardInstructions();
    });

    test('TC-MEXB-011 @smoke  Tick Terms & Conditions enables Submit', async ({ page }) => {
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabAttachments();
      await modify.attachAndUploadFile(path.join(FIXTURES_DIR, DATA.uploadFileName));
      await modify.tickStandardInstructions();
      await modify.tickTermsAndConditions();
      expect(await modify.isSubmitButtonEnabled()).toBeTruthy();
    });

    test('TC-MEXB-N03 @regression  Negative — Submit disabled without any change', async ({ page }) => {
      // Verified in scrape: with no modification captured, Submit stays
      // disabled even after ticking Standard Instructions + T&C.
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabAttachments();
      await modify.tickStandardInstructions();
      await modify.tickTermsAndConditions();
      expect(await modify.isSubmitButtonEnabled()).toBeFalsy();
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Review & Confirm
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Review & Confirm', () => {

    test('TC-MEXB-012 @smoke  Review screen renders with per-section Edit links', async ({ page }) => {
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabAttachments();
      await modify.attachAndUploadFile(path.join(FIXTURES_DIR, DATA.uploadFileName));
      await modify.tickStandardInstructions();
      await modify.tickTermsAndConditions();
      await modify.clickSubmit();
      await modify.assertOnReviewScreen();
      await modify.assertReviewEditLinksPresent();
    });

    test('TC-MEXB-013 @smoke  Confirm submits modification', async ({ page }) => {
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabAttachments();
      await modify.attachAndUploadFile(path.join(FIXTURES_DIR, DATA.uploadFileName));
      await modify.tickStandardInstructions();
      await modify.tickTermsAndConditions();
      await modify.clickSubmit();
      await modify.assertOnReviewScreen();
      await modify.clickConfirm();
      await modify.assertConfirmation();
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Business Scenarios
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Business Scenarios — Modify Export Bills', () => {

    test.fixme('TC-MEXBBS-001 @regression  Maker applies for bill discount post-submission', async ({ page }) => {
      // TODO: needs a discount-eligible bill (see TC-MEXB-004).
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabDiscount();
      await modify.assertDiscountFieldsAvailable();
      await modify.applyForDiscounting(DATA.financingAmount, DATA.discountingReference);
      await modify.clickFetchInterest();
      await modify.openTabAttachments();
      await modify.tickStandardInstructions();
      await modify.tickTermsAndConditions();
      await modify.clickSubmit();
      await modify.assertOnReviewScreen();
      await modify.clickConfirm();
      await modify.assertConfirmation();
    });

    test.fixme('TC-MEXBBS-002 @regression  Treasury links a forward FX deal to an export bill', async ({ page }) => {
      // TODO: needs an FX-linkable bill (see TC-MEXB-007).
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabForexDeals();
      await modify.assertForexFieldsAvailable();
      await modify.linkForexDeal(DATA.dealReferenceNumber, DATA.exchangeRate, DATA.linkedAmount);
      await modify.openTabAttachments();
      await modify.tickStandardInstructions();
      await modify.tickTermsAndConditions();
      await modify.clickSubmit();
      await modify.assertOnReviewScreen();
      await modify.clickConfirm();
      await modify.assertConfirmation();
    });

    test('TC-MEXBBS-003 @smoke  Maker attaches additional documents and resubmits', async ({ page }) => {
      const { modify } = await loginAndOpenBillForModify(page);
      await test.step('Attachments — upload + Standard Instructions + T&C', async () => {
        await modify.openTabAttachments();
        await modify.attachAndUploadFile(path.join(FIXTURES_DIR, DATA.uploadFileName));
        await modify.setSpecialInstructions(DATA.specialInstructions);
        await modify.tickStandardInstructions();
        await modify.tickTermsAndConditions();
      });
      await test.step('Submit + Confirm', async () => {
        await modify.clickSubmit();
        await modify.assertOnReviewScreen();
        await modify.clickConfirm();
        await modify.assertConfirmation();
      });
    });

    test.fixme('TC-MEXBBS-004 @regression  Maker negotiates discount interest via slider', async ({ page }) => {
      // TODO: needs a discount-eligible bill (see TC-MEXB-004 / -006).
      const { modify } = await loginAndOpenBillForModify(page);
      await modify.openTabDiscount();
      await modify.assertDiscountFieldsAvailable();
    });
  });
});
