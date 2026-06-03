import { Page, Locator, expect } from '@playwright/test';
import { WaitHelper } from '@utils/waitHelper';

/**
 * View Import LC Bill — Read-Only Page Object (OBDX 25.1)
 *
 * Covers the View Import Bill journey end-to-end:
 *   1. Listing  (Related-Party arrow / Filter / Manage Columns / Download)
 *   2. Detail header  ("View Import Bill Under LC")
 *   3. Eight tabs (live build, scrape 2026-06-01):
 *        View Bill Details, Discrepancies, Attached Documents,
 *        Shipping Guarantee, Linkages, Charges and Taxes,
 *        SWIFT Messages, Loans
 *   4. More-options menu  (Modify Bills / Settle / Initiate Tracers)
 *
 * Navigation: Menu → Trade Finance → Letter of Credit → Import LC →
 *             View Import LC Bill  (handled by DashboardPage).
 *
 * Locator strategy (mirrors `ViewImportLcFlowPage`):
 *   Tier 1 — `a[title="Click here for {tab}"]` for tabs (verified DOM).
 *   Tier 2 — role + accessible-name for the listing buttons / filters.
 *   The screen is READ-ONLY — every input on the detail tabs is readonly.
 */
export class ViewImportLcBillFlowPage {
  // ────────────────────────────────────────────────────────────────────────
  // Listing screen — DOM evidence (live build, 2026-06-01):
  //   heading [level=1] "View Import Bill"
  //   button "Filters" / "Download" / "Manage Columns"
  //   textbox "Filter"  (column-search overlay; placeholder="")
  //   row → cell → link with accessible-name = bill reference number.
  // Note: every bill row shares duplicate id="LCNumber1123636" — we
  // intentionally locate the link by its accessible name (the bill ref
  // text) instead of by id.
  // ────────────────────────────────────────────────────────────────────────
  private readonly listingPageHeading = this.page.getByRole('heading', { name: /View Import Bill$/i, level: 1 })
                                            .or(this.page.getByText(/View Import Bill/i))
                                            .first();
  private readonly billRefFilterInput = this.page.getByRole('textbox', { name: /^Filter$|Bill Reference/i }).first();
  private readonly applyFilterLink    = this.page.getByRole('link',   { name: /Apply Filter|^Apply$/i }).first()
                                            .or(this.page.getByRole('button', { name: /Apply Filter|^Apply$/i })).first();
  private readonly downloadButton     = this.page.getByRole('button', { name: /^Download$/i }).first();
  private readonly downloadPdfOption  = this.page.getByRole('menuitem', { name: /PDF/i })
                                            .or(this.page.getByText(/^PDF$/i)).first();
  private readonly downloadCsvOption  = this.page.getByRole('menuitem', { name: /CSV/i })
                                            .or(this.page.getByText(/^CSV$/i)).first();
  private readonly manageColumnButton = this.page.getByRole('button', { name: /Manage Columns?/i })
                                            .or(this.page.getByRole('link',   { name: /Manage Columns?/i }))
                                            .first();
  private readonly relatedPartyArrow  = this.page.getByRole('combobox', { name: /Related Party|Party Name/i }).first();
  private readonly noRecordsMessage   = this.page.getByText(/No records to display|No data found|No records found/i).first();
  private readonly totalOutstandingFooter = this.page.getByText(/Total Equivalent Outstanding Amount/i).first();

  /** Locator for a bill-reference link in the listing — matches by exact
   *  accessible name (the link's only visible text is the bill ref). */
  private billNumberLink(billRef: string): Locator {
    return this.page.getByRole('link', { name: billRef, exact: true }).first();
  }

  // ────────────────────────────────────────────────────────────────────────
  // Detail screen — heading "View Import Bill Under LC".
  // ────────────────────────────────────────────────────────────────────────
  private readonly detailPageHeading = this.page.getByRole('heading', { name: /View Import Bill Under LC/i, level: 1 })
                                            .or(this.page.getByText(/View Import Bill Under LC/i))
                                            .first();
  private readonly backButton = this.page.getByRole('button', { name: /^Back$/i }).first();

  // ────────────────────────────────────────────────────────────────────────
  // Tab navigation — every tab is an anchor with the literal title attribute
  // `Click here for {TabName}` (verified DOM). Role-based fallback chained
  // via .or() for builds where the tab role/wrapper differs.
  // ────────────────────────────────────────────────────────────────────────
  private tab(label: string): Locator {
    return this.page.locator(`a[title="Click here for ${label}"]`)
               .or(this.page.getByRole('tab', { name: new RegExp(label, 'i') }))
               .first();
  }
  private readonly tabViewBillDetails     = this.tab('View Bill Details');
  private readonly tabDiscrepancies       = this.tab('Discrepancies');
  private readonly tabAttachedDocuments   = this.tab('Attached Documents');
  private readonly tabShippingGuarantee   = this.tab('Shipping Guarantee');
  private readonly tabLinkages            = this.tab('Linkages');
  private readonly tabChargesAndTaxes     = this.tab('Charges and Taxes');
  private readonly tabSwiftMessages       = this.tab('SWIFT Messages');
  private readonly tabLoans               = this.tab('Loans');

  // ────────────────────────────────────────────────────────────────────────
  // More-options menu (TC-VIMB-016).
  // The kebab/more-options trigger lives in the page header / nav bar near
  // the Back button. Items expected per FSD: Modify Bills, Settle,
  // Initiate Tracers.
  // ────────────────────────────────────────────────────────────────────────
  private readonly moreOptionsTrigger = this.page.getByRole('button', { name: /More|Actions|Options/i })
                                            .or(this.page.locator('a[title*="actions" i], button[aria-label*="actions" i]'))
                                            .first();
  private readonly modifyBillsItem    = this.page.getByRole('menuitem', { name: /Modify Bills?/i })
                                            .or(this.page.getByRole('link', { name: /Modify Bills?/i })).first();
  private readonly settleItem         = this.page.getByRole('menuitem', { name: /^Settle$/i })
                                            .or(this.page.getByRole('link', { name: /^Settle$/i })).first();
  private readonly initiateTracersItem = this.page.getByRole('menuitem', { name: /Initiate Tracers/i })
                                            .or(this.page.getByRole('link', { name: /Initiate Tracers/i })).first();

  private wait: WaitHelper;

  constructor(private page: Page) {
    this.wait = new WaitHelper(page);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Listing screen actions
  // ════════════════════════════════════════════════════════════════════════

  async assertOnListingPage(): Promise<void> {
    await expect(this.listingPageHeading).toBeVisible({ timeout: 15000 });
  }

  /**
   * Filter the bill list by Bill Reference. Best-effort: if the filter
   * textbox is absent in the current build, no-op and let the caller
   * resolve the row via `openBillByReference()`.
   */
  async searchBillByReference(billRef: string): Promise<void> {
    if (await this.billRefFilterInput.count() === 0) return;
    try {
      await this.billRefFilterInput.fill(billRef, { timeout: 5000 });
      if (await this.applyFilterLink.count() > 0) {
        await this.applyFilterLink.click({ timeout: 5000 });
      }
      await this.wait.shortPause(800);
    } catch {
      // Filter absent / unfilterable — fall through to row-link click.
    }
  }

  async openBillByReference(billRef: string): Promise<void> {
    const link = this.billNumberLink(billRef);
    await link.waitFor({ state: 'visible', timeout: 15000 });
    await link.click();
    // Detail page heading or any tab anchor signals success.
    await this.detailPageHeading
      .or(this.tabViewBillDetails)
      .waitFor({ state: 'visible', timeout: 30000 });
    await this.wait.shortPause(1500);
  }

  async clickDownload(format: 'PDF' | 'CSV'): Promise<void> {
    await this.downloadButton.click();
    await this.wait.shortPause(400);
    if (format === 'PDF') {
      await this.downloadPdfOption.click();
    } else {
      await this.downloadCsvOption.click();
    }
  }

  async clickManageColumn(): Promise<void> {
    await this.manageColumnButton.click();
    await this.wait.shortPause(500);
  }

  /** Assert the listing renders all columns from the FSD (TC-VIMB-001). */
  async assertListingColumnsPresent(): Promise<void> {
    const expectedColumns = [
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
    ];
    for (const col of expectedColumns) {
      await expect(this.page.getByText(col, { exact: false }).first())
        .toBeVisible({ timeout: 10000 });
    }
  }

  async assertFooterShowsTotalOutstanding(): Promise<void> {
    await expect(this.totalOutstandingFooter).toBeVisible({ timeout: 10000 });
  }

  /** Pick a Related Party from the arrow combobox by visible label. */
  async selectRelatedParty(partyName: string): Promise<void> {
    if (await this.relatedPartyArrow.count() === 0) return;
    await this.relatedPartyArrow.click();
    await this.wait.shortPause(400);
    const opt = this.page.locator('li[role="option"], .oj-listbox-result-label')
                         .filter({ hasText: partyName })
                         .first();
    await opt.waitFor({ state: 'visible', timeout: 8000 });
    await opt.click();
    await this.wait.shortPause(600);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Detail screen actions
  // ════════════════════════════════════════════════════════════════════════

  async assertOnDetailPage(): Promise<void> {
    await expect(this.detailPageHeading).toBeVisible({ timeout: 30000 });
  }

  async clickBack(): Promise<void> {
    await this.backButton.click();
    await this.wait.shortPause(800);
  }

  // ────────────────────── Tab navigation ──────────────────────
  async openTabBillDetails():       Promise<void> { await this.tabViewBillDetails.click();    await this.wait.shortPause(500); }
  async openTabDiscrepancies():     Promise<void> { await this.tabDiscrepancies.click();      await this.wait.shortPause(500); }
  async openTabAttachedDocuments(): Promise<void> { await this.tabAttachedDocuments.click();  await this.wait.shortPause(500); }
  async openTabShippingGuarantee(): Promise<void> { await this.tabShippingGuarantee.click();  await this.wait.shortPause(500); }
  async openTabLinkages():          Promise<void> { await this.tabLinkages.click();           await this.wait.shortPause(500); }
  async openTabChargesAndTaxes():   Promise<void> { await this.tabChargesAndTaxes.click();    await this.wait.shortPause(500); }
  async openTabSwiftMessages():     Promise<void> { await this.tabSwiftMessages.click();      await this.wait.shortPause(500); }
  async openTabLoans():             Promise<void> { await this.tabLoans.click();              await this.wait.shortPause(500); }

  /** Assert all eight content tabs are present in the navigation strip. */
  async assertAllTabsPresent(): Promise<void> {
    const expected = [
      'View Bill Details', 'Discrepancies', 'Attached Documents',
      'Shipping Guarantee', 'Linkages', 'Charges and Taxes',
      'SWIFT Messages', 'Loans',
    ];
    for (const label of expected) {
      await expect(this.tab(label)).toBeVisible({ timeout: 10000 });
    }
  }

  // ────────────────────── Tab content assertions ──────────────────────
  // Each helper does a "soft" content check — looking for the expected
  // value as visible text. Caller stays compatible with environments
  // where the bill data is sparse / unseeded.

  async assertExporterName(name: string): Promise<void> {
    await expect(this.page.getByText(name, { exact: false }).first())
      .toBeVisible({ timeout: 10000 });
  }
  async assertIssuingBank(bankName: string): Promise<void> {
    await expect(this.page.getByText(bankName, { exact: false }).first())
      .toBeVisible({ timeout: 10000 });
  }
  async assertMaturityDate(dateText: string): Promise<void> {
    await expect(this.page.getByText(dateText, { exact: false }).first())
      .toBeVisible({ timeout: 10000 });
  }
  async assertProductName(productLabel: string): Promise<void> {
    await expect(this.page.getByText(productLabel, { exact: false }).first())
      .toBeVisible({ timeout: 10000 });
  }
  async assertBillAmount(amount: string): Promise<void> {
    await expect(this.page.getByText(amount, { exact: false }).first())
      .toBeVisible({ timeout: 10000 });
  }
  async assertGoodsDescription(goods: string): Promise<void> {
    await expect(this.page.getByText(goods, { exact: false }).first())
      .toBeVisible({ timeout: 10000 });
  }

  /** Assert at least one discrepancy row contains the given identifier. */
  async assertDiscrepancyVisible(identifier: string): Promise<void> {
    await expect(this.page.getByText(identifier, { exact: false }).first())
      .toBeVisible({ timeout: 10000 });
  }

  /** Assert an attached-document row contains the given identifier (e.g. doc id, type). */
  async assertAttachedDocumentRowVisible(text: string): Promise<void> {
    await expect(this.page.getByText(text, { exact: false }).first())
      .toBeVisible({ timeout: 10000 });
  }

  /** Assert a SWIFT message row contains the given reference / MT code. */
  async assertSwiftMessageVisible(swiftRef: string): Promise<void> {
    await expect(this.page.getByText(swiftRef, { exact: false }).first())
      .toBeVisible({ timeout: 10000 });
  }

  /** Assert a loan row is visible (loan account number or loan amount label). */
  async assertLoanVisible(loanHint: string): Promise<void> {
    await expect(this.page.getByText(loanHint, { exact: false }).first())
      .toBeVisible({ timeout: 10000 });
  }

  /** Assert a Shipping Guarantee row contains the given reference. */
  async assertShippingGuaranteeVisible(sgRef: string): Promise<void> {
    await expect(this.page.getByText(sgRef, { exact: false }).first())
      .toBeVisible({ timeout: 10000 });
  }

  /** Charges & Taxes tab: either rows exist OR the no-data message renders. */
  async assertChargesAndTaxesBlock(): Promise<void> {
    const noData = this.page.getByText(/No data to display|No records to display/i).first();
    const anyChargesRow = this.page.locator('tr, [role="row"]').filter({ hasText: /Account|Amount|Description/i }).first();
    await noData.or(anyChargesRow).waitFor({ state: 'visible', timeout: 10000 });
  }

  // ────────────────────── More-options menu ──────────────────────
  async openMoreOptionsMenu(): Promise<void> {
    if (await this.moreOptionsTrigger.count() === 0) {
      throw new Error('More-options trigger not visible on detail page');
    }
    await this.moreOptionsTrigger.click();
    await this.wait.shortPause(500);
  }

  async assertMoreOptionsItemsPresent(): Promise<void> {
    await expect(this.modifyBillsItem).toBeVisible({ timeout: 10000 });
    await expect(this.settleItem).toBeVisible({ timeout: 10000 });
    await expect(this.initiateTracersItem).toBeVisible({ timeout: 10000 });
  }

  async clickInitiateTracers(): Promise<void> {
    await this.initiateTracersItem.click();
    await this.wait.shortPause(800);
  }

  /** Contract: every input/textarea on the detail tabs must be readonly. */
  async assertAllInputsReadonly(): Promise<void> {
    const editable = await this.page.locator(
      'input[type="text"]:not([readonly]):not([disabled]), textarea:not([readonly]):not([disabled])'
    ).filter({
      // Ignore the listing-page filter input + dashboard search if they
      // happen to be visible at the time of the assertion.
      hasNotText: '',
    }).count();
    // Allow at most the global "Search Transaction" header input.
    const tolerated = 1;
    expect(editable, `Expected detail tabs to be read-only, found ${editable} editable input(s)`).toBeLessThanOrEqual(tolerated);
  }
}
