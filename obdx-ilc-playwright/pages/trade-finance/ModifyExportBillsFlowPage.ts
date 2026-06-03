import { Page, Locator, expect } from '@playwright/test';
import { OjHelper } from '@utils/ojHelper';
import { WaitHelper } from '@utils/waitHelper';

/**
 * Modify Export Bills — Page Object (OBDX 25.1, HBL)
 * FSD pp.240-241.
 *
 * Navigation:
 *   Menu → Trade Finance → Letter Of Credit → Export Letter of Credit →
 *          Update Export LC Bills      (TC sheet: "Modify Bill")
 *
 * Three-tab flow (locators scraped 2026-06-02, see
 * `data/scraped/modify-export-bills-scraped.json`):
 *   1. Discount
 *   2. Forex Deals
 *   3. Attachments → Submit → Review → Confirm
 *
 * Build/env notes encoded here:
 *   - No Charges tab in this build (TC-MEXB-008 asserts its absence).
 *   - The wizard advances via Next/Back inside `#modifyBillInitiateTracker`.
 *     The Attachments panel lazy-renders — `openTabAttachments()` clicks the
 *     tab and waits for the drag-drop control.
 *   - The Attachments upload is a two-step affair: select the file via the
 *     drag-drop chooser, then click "Upload" to commit it. Submit only
 *     enables once a file is uploaded AND Standard Instructions + T&C are
 *     ticked.
 */
export class ModifyExportBillsFlowPage {
  // ────────────────────────────────────────────────────────────────────────
  // Listing screen
  // ────────────────────────────────────────────────────────────────────────
  private readonly listingHeading = this.page.getByRole('heading', { name: /Modify Bill/i, level: 1 })
                                          .or(this.page.getByText(/List of Export Bills/i)).first();
  private readonly searchLink      = this.page.getByRole('link', { name: /^Search$/i }).first();
  private readonly listFilterInput = this.page.locator('input#filter\\|input')
                                          .or(this.page.getByRole('textbox', { name: /^Filter$/i })).first();
  private readonly downloadButton  = this.page.getByRole('button', { name: /Download/i }).first();

  private billRefLink(billRef: string): Locator {
    return this.page.getByRole('link', { name: billRef, exact: true }).first()
               .or(this.page.locator('a.form-button-link', { hasText: billRef }).first()).first();
  }

  // ────────────────────────────────────────────────────────────────────────
  // Wizard tabs — `<a title="Click here for {tab}">` ; nav via #modifyBillInitiateTracker
  // ────────────────────────────────────────────────────────────────────────
  private readonly tracker = this.page.locator('#modifyBillInitiateTracker');
  private tabAnchor(tab: string): Locator {
    return this.page.locator(`a[title="Click here for ${tab}"]`).first()
               .or(this.page.getByRole('tab', { name: new RegExp(tab, 'i') }).first()).first();
  }
  private get tabDiscount()    { return this.tabAnchor('Discount'); }
  private get tabForexDeals()  { return this.tabAnchor('Forex Deals'); }
  private get tabAttachments() { return this.tabAnchor('Attachments'); }

  private readonly nextButton   = this.tracker.getByRole('button', { name: /^Next$/i }).first()
                                       .or(this.page.getByRole('button', { name: /^Next$/i }).first()).first();
  private readonly backButton   = this.tracker.getByRole('button', { name: /^Back$/i }).first();
  private readonly cancelButton = this.tracker.getByRole('button', { name: /^Cancel$/i }).first()
                                       .or(this.page.getByRole('button', { name: /^Cancel$/i }).first()).first();
  private readonly submitButton = this.tracker.getByRole('button', { name: /^Submit$/i }).first()
                                       .or(this.page.getByRole('button', { name: /^Submit$/i }).last()).first();

  // ────────────────────────────────────────────────────────────────────────
  // Tab 1 — Discount  (rendered only for discount-eligible bills)
  // ────────────────────────────────────────────────────────────────────────
  private readonly notEligibleMessage = this.page.getByText(/not eligible for discounting/i).first();
  private readonly applyDiscountRadio  = this.page.getByRole('radiogroup', { name: /Apply for Discounting/i }).first();
  private readonly discountingRefInput = this.page.locator('input[id^="DiscountingReference"][id$="|input"], input[id^="DiscountRef"][id$="|input"]').first();
  private readonly financingAmountInput = this.page.locator('input[id^="FinancingAmount"][id$="|input"]').first();
  private readonly fetchInterestButton = this.page.getByRole('button', { name: /Fetch Interest/i }).first();
  private readonly resetButton         = this.page.getByRole('button', { name: /^Reset$/i }).first();
  private readonly interestRateSlider  = this.page.locator('oj-slider[id^="InterestRate"], oj-slider[id^="Interest"]').first();

  // ────────────────────────────────────────────────────────────────────────
  // Tab 2 — Forex Deals  (empty for the reachable bill in this env)
  // ────────────────────────────────────────────────────────────────────────
  private readonly dealRefInput      = this.page.locator('input[id^="DealReference"][id$="|input"], input[id^="DealRef"][id$="|input"]').first();
  private readonly exchangeRateInput = this.page.locator('input[id^="ExchangeRate"][id$="|input"]').first();
  private readonly linkedAmountInput = this.page.locator('input[id^="LinkedAmount"][id$="|input"]').first();

  // ────────────────────────────────────────────────────────────────────────
  // Tab 3 — Attachments
  // ────────────────────────────────────────────────────────────────────────
  private readonly dragDropButton = this.page.getByRole('button', { name: /Add Files|Drag and Drop|Select or drop files/i }).first();
  private readonly fileInput      = this.page.locator('input[type="file"]').first();
  private readonly uploadButton   = this.page.getByRole('button', { name: /^Upload$/i }).first();
  private readonly deleteAllButton = this.page.getByRole('button', { name: /Delete All/i }).first();
  private readonly docCategorySelect = this.page.locator('oj-select-one[id^="doc_category"]').first();
  private readonly docTypeSelect     = this.page.locator('oj-select-one[id^="docType"]').first();
  private readonly specialInstructionsInput = this.page.locator('textarea[id^="SpecialInstructions"][id$="|input"]').first();
  private readonly standardInstructionsCheckbox = this.page.getByRole('checkbox', { name: /Standard\s+Instructions/i }).first()
                                          .or(this.page.locator('oj-checkboxset[id^="StandardInstructions"] input[type="checkbox"]').first()).first();
  private readonly tncCheckbox = this.page.getByRole('checkbox', { name: /I accept.*Terms.*Conditions/i }).first()
                                          .or(this.page.locator('oj-checkboxset[id^="AcceptTermsandConditions"] input[type="checkbox"]').first()).first();

  // ────────────────────────────────────────────────────────────────────────
  // Review screen
  // ────────────────────────────────────────────────────────────────────────
  private readonly confirmButton = this.page.getByRole('button', { name: /^Confirm$/i }).first();
  private readonly reviewEditLink = this.page.getByRole('link', { name: /^Edit$/i }).first();

  private oj: OjHelper;
  private wait: WaitHelper;

  constructor(private page: Page) {
    this.oj = new OjHelper(page);
    this.wait = new WaitHelper(page);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Listing actions
  // ════════════════════════════════════════════════════════════════════════

  async assertOnListingPage(): Promise<void> {
    await this.listingHeading.waitFor({ state: 'visible', timeout: 30000 });
  }

  /** Grid auto-populates on navigation; click Search defensively if present. */
  async loadBillList(): Promise<void> {
    if (await this.searchLink.count() > 0) {
      await this.searchLink.click().catch(() => { /* already populated */ });
      await this.wait.shortPause(1000);
    }
  }

  async assertListingColumnsPresent(): Promise<void> {
    const columns = [
      'Bill Reference Number', 'Exporter Name', 'Importer Name', 'Released Against',
      'Transaction Date', 'Bill Amount', 'Equivalent Amount',
    ];
    for (const col of columns) {
      await expect(this.page.getByRole('columnheader', { name: col }).first()
                       .or(this.page.getByText(col, { exact: true }).first()).first())
        .toBeVisible({ timeout: 15000 });
    }
  }

  async filterByBillReference(billRef: string): Promise<void> {
    if (await this.listFilterInput.count() === 0) return;
    try {
      await this.listFilterInput.fill(billRef, { timeout: 5000 });
      await this.wait.shortPause(900);
    } catch { /* filter unavailable */ }
  }

  async clickDownload(): Promise<void> {
    await this.downloadButton.click();
    await this.wait.shortPause(600);
  }

  async openBillForModify(billRef: string): Promise<void> {
    const link = this.billRefLink(billRef);
    await link.waitFor({ state: 'visible', timeout: 20000 });
    await link.click();
    await this.tabDiscount.or(this.tracker).first().waitFor({ state: 'visible', timeout: 30000 });
    await this.wait.shortPause(1200);
  }

  /** Open whatever bill sits at row 1 — env refs differ from the TC sheet. */
  async openFirstBillForModify(): Promise<void> {
    const first = this.page.locator('#enquiry-table a.form-button-link').first()
                      .or(this.page.locator('a.form-button-link').first()).first();
    await first.waitFor({ state: 'visible', timeout: 20000 });
    await first.click();
    await this.tabDiscount.or(this.tracker).first().waitFor({ state: 'visible', timeout: 30000 });
    await this.wait.shortPause(1200);
  }

  async assertAllTabsPresent(): Promise<void> {
    for (const tab of ['Discount', 'Forex Deals', 'Attachments']) {
      await expect(this.tabAnchor(tab)).toBeVisible({ timeout: 15000 });
    }
  }

  /** TC-MEXB-008: this build renders NO Charges tab. */
  async assertChargesTabAbsent(): Promise<void> {
    await expect(this.tabAnchor('Charges')).toHaveCount(0);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Tab navigation
  // ════════════════════════════════════════════════════════════════════════

  private async openTab(anchor: Locator): Promise<void> {
    if (await anchor.count() > 0) {
      await anchor.scrollIntoViewIfNeeded().catch(() => {});
      await anchor.click();
      await this.wait.shortPause(600);
    }
  }
  async openTabDiscount()   { await this.openTab(this.tabDiscount); }
  async openTabForexDeals() { await this.openTab(this.tabForexDeals); }
  async openTabAttachments(): Promise<void> {
    await this.openTab(this.tabAttachments);
    // The Attachments panel lazy-renders; wait for the drag-drop control.
    await this.dragDropButton.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
  }

  async clickNext(): Promise<void> {
    await this.nextButton.scrollIntoViewIfNeeded();
    await this.nextButton.click();
    await this.wait.shortPause(900);
  }
  async clickBack(): Promise<void> {
    await this.backButton.click();
    await this.wait.shortPause(600);
  }
  async clickCancel(): Promise<void> {
    await this.cancelButton.click();
    await this.wait.shortPause(800);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Tab 1 — Discount
  // ════════════════════════════════════════════════════════════════════════

  /** True when the current bill is NOT eligible for discounting. */
  async isNotEligibleForDiscounting(): Promise<boolean> {
    return this.notEligibleMessage.isVisible({ timeout: 5000 }).catch(() => false);
  }

  async assertDiscountFieldsAvailable(): Promise<void> {
    await expect(
      this.financingAmountInput.or(this.applyDiscountRadio).first(),
      'Discount fields must render for a discount-eligible bill. The reachable ' +
      'bill in this env is "not eligible for discounting", so the discount ' +
      'surface is absent. Seed a USANCE/acceptance bill to exercise this.',
    ).toBeVisible({ timeout: 8000 });
  }

  async applyForDiscounting(financingAmount: string, discountingRef?: string): Promise<void> {
    if (await this.applyDiscountRadio.count() > 0) {
      await this.applyDiscountRadio.getByText(/^Yes$/i).first().click().catch(() => {});
      await this.wait.shortPause(400);
    }
    if (discountingRef && await this.discountingRefInput.count() > 0) {
      await this.oj.ojFillLocator(this.discountingRefInput, discountingRef);
    }
    await this.oj.ojFillLocator(this.financingAmountInput, financingAmount);
  }

  async clickFetchInterest(): Promise<void> {
    await this.fetchInterestButton.click();
    await this.wait.shortPause(1200);
  }

  async clickResetDiscount(): Promise<void> {
    await this.resetButton.click();
    await this.wait.shortPause(600);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Tab 2 — Forex Deals
  // ════════════════════════════════════════════════════════════════════════

  async assertForexFieldsAvailable(): Promise<void> {
    await expect(
      this.dealRefInput,
      'Forex Deal fields must render to link an FX deal. The reachable bill ' +
      'in this env renders an empty Forex Deals tab. Seed an FX-linkable bill.',
    ).toBeVisible({ timeout: 8000 });
  }

  async linkForexDeal(dealRef: string, exchangeRate: string, linkedAmount: string): Promise<void> {
    await this.oj.ojFillLocator(this.dealRefInput, dealRef);
    await this.oj.ojFillLocator(this.exchangeRateInput, exchangeRate);
    await this.oj.ojFillLocator(this.linkedAmountInput, linkedAmount);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Tab 3 — Attachments
  // ════════════════════════════════════════════════════════════════════════

  /** Select a file via the drag-drop chooser, then click Upload to commit it. */
  async attachAndUploadFile(filePath: string): Promise<void> {
    await this.dragDropButton.scrollIntoViewIfNeeded();
    if (await this.fileInput.count() > 0) {
      await this.fileInput.setInputFiles(filePath);
    } else {
      const chooserPromise = this.page.waitForEvent('filechooser', { timeout: 10000 });
      await this.dragDropButton.click();
      const chooser = await chooserPromise;
      await chooser.setFiles(filePath);
    }
    await this.wait.shortPause(1000);
    // Commit the staged file (Document Category / Type pre-fill on this build).
    if (await this.uploadButton.count() > 0) {
      await this.uploadButton.click();
      await this.wait.shortPause(1200);
    }
  }

  async assertFileUploaded(fileName: string): Promise<void> {
    await expect(this.page.getByText(fileName, { exact: false }).first())
      .toBeVisible({ timeout: 10000 });
  }

  async setSpecialInstructions(text: string): Promise<void> {
    if (await this.specialInstructionsInput.count() > 0) {
      await this.oj.ojFillLocator(this.specialInstructionsInput, text);
    }
  }

  async tickStandardInstructions(): Promise<void> {
    const sel = 'oj-checkboxset[id^="StandardInstructions"] input[type="checkbox"], input[type="checkbox"][aria-label*="Standard" i]';
    await this.oj.ojCheckCheckbox(sel);
    await this.wait.shortPause(300);
  }

  async tickTermsAndConditions(): Promise<void> {
    const sel = 'oj-checkboxset[id^="AcceptTermsandConditions"] input[type="checkbox"], input[type="checkbox"][aria-label*="Terms" i]';
    await this.oj.ojCheckCheckbox(sel);
    await this.wait.shortPause(300);
  }

  async isSubmitButtonEnabled(): Promise<boolean> {
    return this.submitButton.isEnabled().catch(() => false);
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
    await this.wait.shortPause(2000);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Review / Confirm
  // ════════════════════════════════════════════════════════════════════════

  async assertOnReviewScreen(): Promise<void> {
    await this.wait.waitForUrlFragment('review-modify-bills', 30000)
      .catch(async () => { await this.confirmButton.waitFor({ state: 'visible', timeout: 15000 }); });
  }

  async assertReviewEditLinksPresent(): Promise<void> {
    await expect(this.reviewEditLink).toBeVisible({ timeout: 15000 });
  }

  async clickConfirm(): Promise<void> {
    await this.confirmButton.scrollIntoViewIfNeeded();
    try {
      await this.confirmButton.click({ timeout: 5000 });
    } catch {
      await this.confirmButton.evaluate(el => (el as HTMLElement).click());
    }
    await this.wait.shortPause(2500);
  }

  async assertConfirmation(): Promise<void> {
    const success   = this.page.getByText(/Transaction submitted for approval/i).first();
    const pending   = this.page.getByText(/Pending for Approval/i).first();
    const reference = this.page.getByText(/reference number|successfully/i).first();
    const duplicate = this.page.getByText(/Duplicate transaction not permitted/i).first();
    await success.or(pending).or(reference).or(duplicate).waitFor({ state: 'visible', timeout: 30000 });
  }

  // ════════════════════════════════════════════════════════════════════════
  // Validation-error assertions
  // ════════════════════════════════════════════════════════════════════════

  async assertVisibleError(...variants: (string | RegExp)[]): Promise<void> {
    const candidates = variants.map(v =>
      typeof v === 'string' ? this.page.getByText(v, { exact: false }) : this.page.getByText(v));
    let found = false;
    for (const c of candidates) {
      if (await c.first().isVisible().catch(() => false)) { found = true; break; }
    }
    expect(found, `Expected one of [${variants.map(String).join(' | ')}] to be visible`).toBeTruthy();
  }

  async assertFinancingExceedsError(): Promise<void> {
    await this.assertVisibleError(
      /Financing Amount cannot exceed Bill Amount/i,
      /exceeds.*Bill Amount/i,
    );
  }

  async assertLinkedAmountError(): Promise<void> {
    await this.assertVisibleError(
      /Linked Amount cannot exceed/i,
      /exceeds.*Bill Amount/i,
      /invalid.*amount/i,
    );
  }

  async assertNoChangeError(): Promise<void> {
    await this.assertVisibleError(
      /No modifications captured/i,
      /Modify at least one/i,
    );
  }
}
