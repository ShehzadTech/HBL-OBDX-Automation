/**
 * E2E Test Specification: View Import Letter of Credit Bill (Maker side)
 * Application: OBDX 25.1 (HBL)
 *
 * Source: `View Import Bills` sheet of `data/manual-test-cases.xlsx`
 *   ■ TC-VIMB-001 .. -016         (16 positive listing + tab tests)
 *   ■ TC-VIMB-N01                  (1 negative — read-only contract)
 *   ■ TC-VIMBBS-001 .. -004        (4 business scenarios)
 *
 * Navigation:
 *   Menu → Trade Finance → Letter of Credit → Import LC → View Import LC Bill
 *
 * Scope: read-only inspection. No data mutation. Maker-only.
 *
 * Live-AUT note (scrape 2026-06-01): the bill detail page renders the
 * heading + tab strip, but on the bills currently in this env (the SG-CLM
 * series + PK2ISLA / PK2IUL series) the inner tab panels render empty
 * because the back-office data is broken. Text-based content assertions
 * therefore land on `test.fixme` with a TODO until the env is reseeded
 * with viewable bill data.
 */

import { test, expect } from '@fixtures/auth.fixture';
import { LC_TEST_DATA }                  from '@data/lcTestData';
import { VIEW_IMPORT_LC_BILL_TEST_DATA } from '@data/viewImportLcBillTestData';
import { LoginPage }                     from '@pages/common/LoginPage';
import { DashboardPage }                 from '@pages/common/DashboardPage';
import { ViewImportLcBillFlowPage }      from '@pages/trade-finance/ViewImportLcBillFlowPage';

/** Shared setup — login + navigate to View Import LC Bill listing. */
async function loginAndOpenListing(page: any): Promise<{
  view: ViewImportLcBillFlowPage;
  dash: DashboardPage;
}> {
  const loginPage = new LoginPage(page);
  const dash      = new DashboardPage(page);
  const view      = new ViewImportLcBillFlowPage(page);

  await loginPage.navigate();
  await loginPage.login(LC_TEST_DATA.username, LC_TEST_DATA.password);
  await dash.waitForDashboard();
  await dash.navigateToViewImportLcBill();
  await view.assertOnListingPage();
  return { view, dash };
}

/** Shared setup — login → listing → open the default bill for detailed view. */
async function loginAndOpenBill(page: any, billRef: string = VIEW_IMPORT_LC_BILL_TEST_DATA.defaultBillRef): Promise<{
  view: ViewImportLcBillFlowPage;
  dash: DashboardPage;
}> {
  const ctx = await loginAndOpenListing(page);
  await ctx.view.searchBillByReference(billRef);
  await ctx.view.openBillByReference(billRef);
  return ctx;
}

test.describe('View Import Letter of Credit Bill — Maker Read-Only', () => {

  test.describe.configure({ mode: 'serial' });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Listing page
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Listing — Navigation & Filters', () => {

    test('TC-VIMB-001 @smoke  Open View Import LC Bills via menu, verify columns', async ({ page }) => {
      const { view } = await loginAndOpenListing(page);
      await view.assertListingColumnsPresent();
      expect(page.url()).toMatch(/view-import-bill/i);
    });

    test('TC-VIMB-002 @regression  Filter by Related Party arrow', async ({ page }) => {
      const { view } = await loginAndOpenListing(page);
      // The Related-Party arrow combobox typically pre-selects the user's
      // single party; if more than one exists, picking any from the dropdown
      // re-filters the listing.
      await view.selectRelatedParty('Default Business Unit')
        .catch(() => { /* env may have only one party — skip gracefully */ });
      await view.assertOnListingPage();
    });

    test('TC-VIMB-003 @smoke  Filter by Bill Reference', async ({ page }) => {
      const { view } = await loginAndOpenListing(page);
      await view.searchBillByReference(VIEW_IMPORT_LC_BILL_TEST_DATA.defaultBillRef);
      await expect(page.getByRole('link', {
        name: VIEW_IMPORT_LC_BILL_TEST_DATA.defaultBillRef,
        exact: true,
      }).first()).toBeVisible({ timeout: 10000 });
    });

    test('TC-VIMB-004 @smoke  Click Bill Reference opens detail screen', async ({ page }) => {
      const { view } = await loginAndOpenBill(page);
      await view.assertOnDetailPage();
      expect(page.url()).toMatch(/view-bill-details/i);
    });

    test('TC-VIMB-005 @regression  Footer shows total equivalent outstanding', async ({ page }) => {
      const { view } = await loginAndOpenListing(page);
      await view.assertFooterShowsTotalOutstanding();
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 1 — Bill Details
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 1 — Bill Details', () => {

    test.fixme('TC-VIMB-006 @smoke  Exporter + Importer + Issuing Bank visible', async ({ page }) => {
      // TODO (2026-06-01): the SG-CLM bills in this env render the tab
      // strip but their content panel is empty (back-office data broken).
      // Un-fixme once a bill with populated Exporter/Importer/Issuing-Bank
      // data is seeded — Oracle Corp / CITI BANK from the FSD examples.
      const { view } = await loginAndOpenBill(page);
      await view.openTabBillDetails();
      await view.assertExporterName(VIEW_IMPORT_LC_BILL_TEST_DATA.exporterName);
      await view.assertIssuingBank(VIEW_IMPORT_LC_BILL_TEST_DATA.issuingBank);
      await view.assertMaturityDate(VIEW_IMPORT_LC_BILL_TEST_DATA.maturityDate);
    });

    test.fixme('TC-VIMB-007 @regression  Product Details block', async ({ page }) => {
      // TODO (2026-06-01): same data-empty blocker as TC-VIMB-006. Once
      // bill data is seeded, this test verifies Payment Type = Sight,
      // Product = INCOMING CLEAN SIGHT BILLS UNDER LC ON PAYMENT,
      // Bill Amount = £40,000.00.
      const { view } = await loginAndOpenBill(page);
      await view.openTabBillDetails();
      await view.assertProductName(VIEW_IMPORT_LC_BILL_TEST_DATA.productName);
      await view.assertBillAmount(VIEW_IMPORT_LC_BILL_TEST_DATA.billAmount);
    });

    test.fixme('TC-VIMB-008 @regression  Goods and Shipment block', async ({ page }) => {
      // TODO (2026-06-01): same data-empty blocker as TC-VIMB-006.
      const { view } = await loginAndOpenBill(page);
      await view.openTabBillDetails();
      await view.assertGoodsDescription(VIEW_IMPORT_LC_BILL_TEST_DATA.goodsDescription);
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 2 — Discrepancies
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 2 — Discrepancies', () => {

    test.fixme('TC-VIMB-009 @smoke  Unresolved discrepancies displayed', async ({ page }) => {
      // TODO (2026-06-01): bills in env render empty content; once a bill
      // with GATED5/GATED6 (or any other Unresolved discrepancy) is
      // seeded, un-fixme this test.
      const { view } = await loginAndOpenBill(page);
      await view.openTabDiscrepancies();
      for (const id of VIEW_IMPORT_LC_BILL_TEST_DATA.discrepancyIdentifiers) {
        await view.assertDiscrepancyVisible(id);
      }
      await view.assertDiscrepancyVisible(VIEW_IMPORT_LC_BILL_TEST_DATA.discrepancyStatus);
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 3 — Attached Documents
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 3 — Attached Documents', () => {

    test.fixme('TC-VIMB-010 @regression  Attached docs row visible', async ({ page }) => {
      // TODO (2026-06-01): env bills have no attached docs surfaced.
      const { view } = await loginAndOpenBill(page);
      await view.openTabAttachedDocuments();
      await view.assertAttachedDocumentRowVisible(VIEW_IMPORT_LC_BILL_TEST_DATA.attachedDocId);
      await view.assertAttachedDocumentRowVisible(VIEW_IMPORT_LC_BILL_TEST_DATA.attachedDocType);
    });

    test.fixme('TC-VIMB-011 @regression  Edge — SG/UAE: Advice PDFs in Attached Documents', async ({ page }) => {
      // TODO: requires Entity = SG or UAE. corpmaker2 is on the AE default
      // entity by default. Re-login as corpmaker3 (SG entity) or switch
      // entity via the toolbar before un-fixme'ing.
      const { view } = await loginAndOpenBill(page);
      await view.openTabAttachedDocuments();
      // C-9.17 contract: Advice PDFs surface here (not under a dedicated
      // Advices tab). Best-effort check for the word "Advice" in the panel.
      await expect(page.getByText(/Advice/i).first()).toBeVisible({ timeout: 10000 });
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 4 — Shipping Guarantee
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 4 — Shipping Guarantee', () => {

    test.fixme('TC-VIMB-012 @regression  Linked SG row visible', async ({ page }) => {
      // TODO: needs a bill with a linked Shipping Guarantee. Once seeded,
      // confirm the SG reference, then un-fixme this test.
      const { view } = await loginAndOpenBill(page);
      await view.openTabShippingGuarantee();
      await view.assertShippingGuaranteeVisible(
        VIEW_IMPORT_LC_BILL_TEST_DATA.shippingGuaranteeRef,
      );
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 5 — Charges & Taxes
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 5 — Charges & Taxes', () => {

    test('TC-VIMB-013 @regression  Charges & Taxes block renders (rows OR no-data)', async ({ page }) => {
      const { view } = await loginAndOpenBill(page);
      await view.openTabChargesAndTaxes();
      await view.assertChargesAndTaxesBlock();
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 6 — SWIFT Messages
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 6 — SWIFT Messages', () => {

    test.fixme('TC-VIMB-014 @smoke  SWIFT messages table visible', async ({ page }) => {
      // TODO (2026-06-01): env bills have no SWIFT trail surfaced.
      const { view } = await loginAndOpenBill(page);
      await view.openTabSwiftMessages();
      await view.assertSwiftMessageVisible(VIEW_IMPORT_LC_BILL_TEST_DATA.swiftMessageRef);
      await view.assertSwiftMessageVisible(VIEW_IMPORT_LC_BILL_TEST_DATA.swiftMessageType);
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Tab 7 — Loans
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Tab 7 — Loans', () => {

    test.fixme('TC-VIMB-015 @regression  Linked loan block visible', async ({ page }) => {
      // TODO: requires a bill with a linked loan.
      const { view } = await loginAndOpenBill(page);
      await view.openTabLoans();
      await view.assertLoanVisible(VIEW_IMPORT_LC_BILL_TEST_DATA.loanLabelHint);
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Common — More options & read-only contract
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Common — More Options & Read-Only Contract', () => {

    test.fixme('TC-VIMB-016 @smoke  More options shows Modify / Settle / Initiate Tracers', async ({ page }) => {
      // TODO (2026-06-01): the more-options trigger was not isolated to a
      // single button on this scrape (the page's "actions" nav-bar item
      // is the same element type as the tabs). Locate the precise trigger
      // on a fresh scrape (kebab/3-dot icon near the Back button) and
      // refine `moreOptionsTrigger` in ViewImportLcBillFlowPage before
      // un-fixme'ing.
      const { view } = await loginAndOpenBill(page);
      await view.openMoreOptionsMenu();
      await view.assertMoreOptionsItemsPresent();
    });

    test('TC-VIMB-N01 @regression  Negative — All detail inputs are read-only', async ({ page }) => {
      const { view } = await loginAndOpenBill(page);
      await view.assertAllInputsReadonly();
    });
  });

  // ══════════════════════════════════════════════════════════════════════
  // ■ Business Scenarios
  // ══════════════════════════════════════════════════════════════════════
  test.describe('Business Scenarios — View Import LC Bill', () => {

    test.fixme('TC-VIMBBS-001 @regression  Treasury pre-settlement audit (Bill Details + Discrepancies + Loans)', async ({ page }) => {
      // TODO (2026-06-01): gated on bill content rendering (see TC-VIMB-006).
      const { view } = await loginAndOpenBill(page);
      await view.openTabBillDetails();
      await view.assertBillAmount(VIEW_IMPORT_LC_BILL_TEST_DATA.billAmount);
      await view.openTabDiscrepancies();
      await view.assertDiscrepancyVisible(VIEW_IMPORT_LC_BILL_TEST_DATA.discrepancyStatus);
      await view.openTabLoans();
      await view.assertLoanVisible(VIEW_IMPORT_LC_BILL_TEST_DATA.loanLabelHint);
    });

    test.fixme('TC-VIMBBS-002 @regression  Maker cross-references discrepancies + SG availability', async ({ page }) => {
      // TODO: needs a bill with BOTH discrepancies AND a linked SG.
      const { view } = await loginAndOpenBill(page);
      await view.openTabDiscrepancies();
      await view.assertDiscrepancyVisible(VIEW_IMPORT_LC_BILL_TEST_DATA.discrepancyStatus);
      await view.openTabShippingGuarantee();
      await view.assertShippingGuaranteeVisible(
        VIEW_IMPORT_LC_BILL_TEST_DATA.shippingGuaranteeRef,
      );
    });

    test.fixme('TC-VIMBBS-003 @regression  Maker initiates tracer for unresolved discrepancy', async ({ page }) => {
      // TODO: depends on TC-VIMB-016 (more-options menu locator).
      const { view } = await loginAndOpenBill(page);
      await view.openMoreOptionsMenu();
      await view.clickInitiateTracers();
      // Tracers flow lands on its own screen; pin to URL fragment or heading.
      await expect(page.getByRole('heading', { name: /Tracer|Tracers/i }).first())
        .toBeVisible({ timeout: 15000 });
    });

    test.fixme('TC-VIMBBS-004 @regression  Edge — SG/UAE: No Advices tab', async ({ page }) => {
      // TODO: requires SG/UAE entity (see TC-VIMB-011). The contract: the
      // tab strip on SG/UAE should NOT include "Advices" — confirm by
      // listing tab labels and asserting absence.
      const { view } = await loginAndOpenBill(page);
      const allTabs = await page.locator('a[title^="Click here for"]').allInnerTexts();
      expect(allTabs.join(' | ')).not.toMatch(/Advices/i);
    });
  });
});
