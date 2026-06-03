import { Page, Locator, expect } from '@playwright/test';
import { OjHelper } from '@utils/ojHelper';
import { WaitHelper } from '@utils/waitHelper';

/**
 * Amend Transfer Letter of Credit (Export) — Page Object (OBDX 25.1, HBL)
 * FSD pp.171-177.
 *
 * Navigation:
 *   Menu → Trade Finance → Letter Of Credit → Export Letter of Credit →
 *          Amend Transfer LC
 *
 * Five-tab amendment form (locators scraped 2026-06-01, see
 * `data/scraped/amend-transfer-lc-scraped.json`):
 *   1. LC Details
 *   2. Goods and Shipment Details
 *   3. Documents and Conditions
 *   4. Instructions
 *   5. Attachments → Submit → Review → Submit (commit)
 *
 * Locator strategy (mirrors AmendImportLcFlowPage / AmendOutwardBgFlowPage):
 *   - role + accessible-name first, attribute-prefix fallback chained via `.or()`
 *   - numeric ID suffixes are session-scoped → use `[id^="…"]` / `[id$="|input"]`
 *   - tab nodes are `<a title="Click here for {tab}">` anchors
 *
 * Live-build note: most FSD-amendable fields render display-only in this
 * build (entire Tab 2, the Second-Beneficiary block, 41A, Drawee Bank, 49G,
 * per-document Originals/Copies). The `assert…Editable()` helpers HARD-ASSERT
 * the editable surface so the report documents the bug; their spec tests are
 * tagged `[EXPECTED FAIL — view-only bug]`.
 */
export class AmendTransferLcFlowPage {
  // ────────────────────────────────────────────────────────────────────────
  // Listing screen (Transfer LCs available to amend)
  // ────────────────────────────────────────────────────────────────────────
  private readonly listingHeading   = this.page.getByRole('heading', { name: /Amend Transfer Letter Of Credit/i, level: 1 })
                                            .or(this.page.getByText(/List of Amendable Transfer Letter Of Credits/i))
                                            .first();
  private readonly relatedPartySelect = this.page.locator('input[id^="oj-searchselect-filter-RelatedParty"][id$="|input"]')
                                            .or(this.page.getByRole('combobox', { name: /All Parties|Related Party/i }))
                                            .first();
  private readonly searchLink        = this.page.getByRole('link', { name: /^Search$/i }).first();
  private readonly listFilterInput   = this.page.locator('input#filter\\|input')
                                            .or(this.page.getByRole('textbox', { name: /^Filter$/i }))
                                            .first();
  private readonly downloadButton    = this.page.getByRole('button', { name: /Download/i }).first();
  private readonly filtersButton     = this.page.getByRole('button', { name: /^Filters$/i }).first();

  private lcNumberLink(lcRef: string): Locator {
    return this.page.getByRole('link', { name: lcRef, exact: true }).first()
               .or(this.page.locator('a.form-button-link', { hasText: lcRef }).first())
               .first();
  }

  // ────────────────────────────────────────────────────────────────────────
  // Multi-tab navigation — `<a title="Click here for {tab}">`
  // ────────────────────────────────────────────────────────────────────────
  private tabAnchor(tab: string): Locator {
    return this.page.locator(`a[title="Click here for ${tab}"]`).first()
               .or(this.page.getByRole('tab', { name: new RegExp(tab, 'i') }).first())
               .first();
  }
  private get tabLcDetails()       { return this.tabAnchor('LC Details'); }
  private get tabGoodsShipment()   { return this.tabAnchor('Goods and Shipment Details'); }
  private get tabDocuments()       { return this.tabAnchor('Documents and Conditions'); }
  private get tabInstructions()    { return this.tabAnchor('Instructions'); }
  private get tabAttachments()     { return this.tabAnchor('Attachments'); }

  // ────────────────────────────────────────────────────────────────────────
  // Common Next / Back / Cancel / Submit
  // ────────────────────────────────────────────────────────────────────────
  private readonly nextButton   = this.page.getByRole('button', { name: /^Next$/i }).first();
  private readonly backButton   = this.page.getByRole('button', { name: /^Back$/i }).first();
  private readonly cancelButton = this.page.getByRole('button', { name: /^Cancel$/i }).first();
  /** Both Tab-5 commit and Review commit are labelled "Submit". */
  private readonly submitButton = this.page.getByRole('button', { name: /^Submit$/i }).last();

  // ────────────────────────────────────────────────────────────────────────
  // Tab 1 — LC Details (editable surfaces)
  // ────────────────────────────────────────────────────────────────────────
  private readonly dateOfExpiryInput   = this.page.locator('input[id^="DateofExpiry"][id$="|input"]').first();
  private readonly placeOfExpiryInput  = this.page.locator('input[id^="PlaceofExpiry"][id$="|input"]').first();
  private readonly additionalAmountCoveredInput = this.page.locator('textarea[id^="AdditionalAmountCovered"][id$="|input"]').first();

  // ────────────────────────────────────────────────────────────────────────
  // Tab 3 — Documents and Conditions (editable surfaces)
  // ────────────────────────────────────────────────────────────────────────
  private readonly documentsWithinDaysInput = this.page.locator('input[id^="InputDays"][id$="|input"]').first();
  private readonly conditionCodeCombo  = this.page.locator('oj-select-one[id^="ConditionCode"]').first();
  private readonly conditionIdentifierCombo = this.page.locator('oj-select-one[id^="Identifier"]').first();
  private readonly viewEditClauseLink  = this.page.getByRole('link', { name: /View ?\/ ?Edit/i }).first()
                                            .or(this.page.locator('a[id^="ViewEdit"]').first()).first();
  private readonly referCodesLink      = this.page.getByRole('link', { name: /Refer Codes and Description/i }).first();

  // ────────────────────────────────────────────────────────────────────────
  // Tab 4 — Instructions (editable surfaces)
  // ────────────────────────────────────────────────────────────────────────
  private readonly senderToReceiverInput = this.page.locator('textarea[id^="SendertoReceiverInformation"][id$="|input"]').first();
  private readonly charges71DInput       = this.page.locator('textarea[id^="Charges"][id$="|input"]').first();
  private readonly specialInstructionsInput = this.page.locator('textarea[id^="SpecialInstructions"][id$="|input"]').first();
  private readonly chargesPayableByCombo = this.page.locator('oj-select-one[id^="AmendmentChargePayableBy"]').first();
  private readonly confirmationInstructionsRadio = this.page.locator('oj-radioset[id^="ConfirmationInstructions"]').first();

  // ────────────────────────────────────────────────────────────────────────
  // Tab 5 — Attachments
  // ────────────────────────────────────────────────────────────────────────
  private readonly fileInput        = this.page.locator('input[type="file"]').first();
  private readonly fileUploadButton = this.page.getByRole('button', { name: /Drag and Drop|Select or drop files here|Add Files/i }).first();
  private readonly tncCheckbox      = this.page.getByRole('checkbox', { name: /I accept.*Terms.*Conditions/i }).first()
                                            .or(this.page.locator('oj-checkboxset[id^="AcceptTermsandConditions"] input[type="checkbox"]').first()).first();

  // ────────────────────────────────────────────────────────────────────────
  // Review screen
  // ────────────────────────────────────────────────────────────────────────
  private readonly compareWithPreviousLink = this.page.getByText(/Compare with previous values/i).first();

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

  /** The amendable-LC grid only renders after clicking the Search link. */
  async loadAmendableList(): Promise<void> {
    if (await this.searchLink.count() > 0) {
      await this.searchLink.click().catch(() => { /* list may already be loaded */ });
      await this.wait.shortPause(1200);
    }
  }

  async selectRelatedParty(partyName: string): Promise<void> {
    const sel = 'oj-select-single[id^="RelatedParty"], oj-searchselect[id^="RelatedParty"], oj-combobox-one[id^="RelatedParty"]';
    if (await this.page.locator(sel).count() > 0) {
      await this.oj.ojSelectWithSearch(sel, partyName, partyName);
      await this.wait.shortPause(600);
    }
  }

  async assertListingColumnsPresent(): Promise<void> {
    const columns = [
      'LC Number', 'Parent LC Number', 'First Beneficiary Name',
      'Second Beneficiary Name', 'Issue Date', 'Date of Expiry', 'LC Amount',
    ];
    for (const col of columns) {
      await expect(this.page.getByRole('columnheader', { name: col }).first()
                       .or(this.page.getByText(col, { exact: true }).first()).first())
        .toBeVisible({ timeout: 15000 });
    }
  }

  async filterByLcNumber(lcRef: string): Promise<void> {
    if (await this.listFilterInput.count() === 0) return;
    try {
      await this.listFilterInput.fill(lcRef, { timeout: 5000 });
      await this.wait.shortPause(900);
    } catch { /* filter unavailable in this build */ }
  }

  async clickDownload(_format: 'PDF' | 'CSV' = 'PDF'): Promise<void> {
    await this.downloadButton.click();
    await this.wait.shortPause(600);
  }

  async openLcForAmendment(lcRef: string): Promise<void> {
    const link = this.lcNumberLink(lcRef);
    await link.waitFor({ state: 'visible', timeout: 20000 });
    await link.click();
    // Form lands on the LC Details tab.
    await this.tabLcDetails.or(this.dateOfExpiryInput).first().waitFor({ state: 'visible', timeout: 30000 });
    await this.wait.shortPause(1200);
  }

  /** Open whatever Transfer LC sits at row 1 of the grid — entity-agnostic
   *  (the SG entity's seeded LC refs differ from the AE default). */
  async openFirstLcForAmendment(): Promise<void> {
    const firstLink = this.page.locator('#enquiry-table a[id^="LCNumber"], oj-table#enquiry-table a.form-button-link').first()
                          .or(this.page.locator('a.form-button-link').first()).first();
    await firstLink.waitFor({ state: 'visible', timeout: 20000 });
    await firstLink.click();
    await this.tabLcDetails.or(this.dateOfExpiryInput).first().waitFor({ state: 'visible', timeout: 30000 });
    await this.wait.shortPause(1200);
  }

  async assertAllTabsPresent(): Promise<void> {
    for (const tab of ['LC Details', 'Goods and Shipment Details', 'Documents and Conditions', 'Instructions', 'Attachments']) {
      await expect(this.tabAnchor(tab)).toBeVisible({ timeout: 15000 });
    }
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
  async openTabLcDetails()     { await this.openTab(this.tabLcDetails); }
  async openTabGoodsShipment() { await this.openTab(this.tabGoodsShipment); }
  async openTabDocuments()     { await this.openTab(this.tabDocuments); }
  async openTabInstructions()  { await this.openTab(this.tabInstructions); }
  async openTabAttachments()   { await this.openTab(this.tabAttachments); }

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
  // Tab 1 — LC Details
  // ════════════════════════════════════════════════════════════════════════

  async setDateOfExpiry(date: string): Promise<void> {
    await this.oj.ojFillDate('input[id^="DateofExpiry"][id$="|input"]', date);
    await this.wait.shortPause(300);
  }
  async setPlaceOfExpiry(place: string): Promise<void> {
    await this.oj.ojFill('input[id^="PlaceofExpiry"][id$="|input"]', place);
  }
  async setAdditionalAmountCovered(text: string): Promise<void> {
    await this.oj.ojFillLocator(this.additionalAmountCoveredInput, text);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Tab 3 — Documents and Conditions
  // ════════════════════════════════════════════════════════════════════════

  async setDocumentsWithinDays(days: string): Promise<void> {
    await this.oj.ojFill('input[id^="InputDays"][id$="|input"]', days);
  }

  /** Set the Identifier on the first Additional-Conditions row. */
  async setAdditionalConditionIdentifier(identifier: string): Promise<void> {
    await this.oj.ojSelectByText('oj-select-one[id^="Identifier"]', identifier);
    await this.wait.shortPause(400);
  }

  /** Set the Condition Code on the first Additional-Conditions row. */
  async setAdditionalConditionCode(code: string): Promise<void> {
    await this.oj.ojSelectByText('oj-select-one[id^="ConditionCode"]', code);
    await this.wait.shortPause(400);
  }

  async openViewEditClause(): Promise<void> {
    await this.viewEditClauseLink.scrollIntoViewIfNeeded();
    await this.viewEditClauseLink.click();
    await this.wait.shortPause(700);
  }

  async assertViewEditClauseAvailable(): Promise<void> {
    await expect(this.viewEditClauseLink).toBeVisible({ timeout: 15000 });
  }

  // ════════════════════════════════════════════════════════════════════════
  // Tab 4 — Instructions
  // ════════════════════════════════════════════════════════════════════════

  async setSenderToReceiver72Z(text: string): Promise<void> {
    await this.oj.ojFillLocator(this.senderToReceiverInput, text);
  }
  async setCharges71D(text: string): Promise<void> {
    await this.oj.ojFillLocator(this.charges71DInput, text);
  }
  async setSpecialInstructions(text: string): Promise<void> {
    if (await this.specialInstructionsInput.count() > 0) {
      await this.oj.ojFillLocator(this.specialInstructionsInput, text);
    }
  }
  async setChargesPayableBy71N(value: string): Promise<void> {
    await this.oj.ojSelectByText('oj-select-one[id^="AmendmentChargePayableBy"]', value);
    await this.wait.shortPause(400);
  }
  async setConfirmationInstructions(value: 'Confirm' | 'May Add' | 'Without'): Promise<void> {
    await this.confirmationInstructionsRadio.scrollIntoViewIfNeeded();
    await this.confirmationInstructionsRadio.getByText(new RegExp(`^${value}$`, 'i')).first().click();
    await this.wait.shortPause(300);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Tab 5 — Attachments / Submit
  // ════════════════════════════════════════════════════════════════════════

  async attachFile(filePath: string): Promise<void> {
    if (await this.fileInput.count() > 0) {
      await this.fileInput.setInputFiles(filePath);
    } else {
      await this.fileUploadButton.scrollIntoViewIfNeeded();
      const chooserPromise = this.page.waitForEvent('filechooser', { timeout: 10000 });
      await this.fileUploadButton.click();
      const chooser = await chooserPromise;
      await chooser.setFiles(filePath);
    }
    await this.wait.shortPause(1200);
  }

  async tickTermsAndConditions(): Promise<void> {
    // The inner checkbox id is session-scoped (ui-id-NNN|cb); target by
    // aria-label / the AcceptTermsandConditions wrapper instead.
    const cbSel = 'oj-checkboxset[id^="AcceptTermsandConditions"] input[type="checkbox"], input[type="checkbox"][aria-label*="Terms" i]';
    await this.oj.ojCheckCheckbox(cbSel);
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
  // Review screen  (commit button is labelled "Submit", NOT "Confirm")
  // ════════════════════════════════════════════════════════════════════════

  async assertOnReviewScreen(): Promise<void> {
    await this.wait.waitForUrlFragment('amend-review-transfer', 30000)
      .catch(async () => { await this.compareWithPreviousLink.waitFor({ state: 'visible', timeout: 15000 }); });
  }

  async assertCompareWithPreviousLinkVisible(): Promise<void> {
    await expect(this.compareWithPreviousLink).toBeVisible({ timeout: 15000 });
  }

  async assertModifiedBadgeVisible(): Promise<void> {
    await expect(this.page.getByText(/^Modified$/i).first()).toBeVisible({ timeout: 15000 });
  }

  /** Click the review-screen commit button (the TC sheet calls this "Confirm";
   *  the live build labels it "Submit"). */
  async clickConfirm(): Promise<void> {
    await this.submitButton.scrollIntoViewIfNeeded();
    try {
      await this.submitButton.click({ timeout: 5000 });
    } catch {
      await this.submitButton.evaluate(el => (el as HTMLElement).click());
    }
    await this.wait.shortPause(2500);
  }

  async assertConfirmation(): Promise<void> {
    const success   = this.page.getByText(/Transaction submitted for approval/i).first();
    const pending   = this.page.getByText(/Pending for Approval/i).first();
    const duplicate = this.page.getByText(/Duplicate transaction not permitted/i).first();
    await success.or(pending).or(duplicate).waitFor({ state: 'visible', timeout: 30000 });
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

  async assertExpiryBeyondParentError(): Promise<void> {
    await this.assertVisibleError(
      /Transfer Expiry cannot exceed parent LC Expiry/i,
      /Expiry.*cannot.*exceed.*parent/i,
      /Date of Expiry.*greater than.*parent/i,
    );
  }

  async assertNoChangeError(): Promise<void> {
    await this.assertVisibleError(
      /No amendment captured/i,
      /Modify at least one field/i,
    );
  }

  // ════════════════════════════════════════════════════════════════════════
  // Editable-surface assertions (document the display-only build bug)
  //
  // Per the FSD the Second-Beneficiary block, 41A, Drawee Bank, the whole of
  // Tab 2, 49G and per-document Originals/Copies must be amendable. Scrape
  // (2026-06-01) found them rendered display-only with no inline-edit
  // affordance. These helpers HARD-ASSERT an editable surface so the report
  // documents the bug; they turn green automatically once the build adds one.
  // ════════════════════════════════════════════════════════════════════════

  private editableSurfaceFor(opts: { labelPattern: RegExp; idHint?: RegExp }): Locator {
    const idAttr = opts.idHint ? `[id*="${opts.idHint.source}" i]` : '';
    const textbox  = this.page.getByRole('textbox',  { name: opts.labelPattern }).first();
    const combobox = this.page.getByRole('combobox', { name: opts.labelPattern }).first();
    const radio    = this.page.getByRole('radiogroup', { name: opts.labelPattern }).first();
    const idMatch  = idAttr
      ? this.page.locator(`input${idAttr}[id$="|input"]:not([readonly]), textarea${idAttr}:not([readonly]), oj-select-one${idAttr}:not([readonly])`).first()
      : this.page.locator('[data-noop-anchor]');
    return textbox.or(combobox).or(radio).or(idMatch).first();
  }

  private async assertFieldEditable(fieldName: string, locator: Locator): Promise<void> {
    await expect(
      locator,
      `Field "${fieldName}" must be editable on the Amend Transfer LC form, ` +
      `but no editable surface (textbox / combobox / radio) was found in the ` +
      `live build — it renders as a display-only value. This is a build/UI bug; ` +
      `the FSD requires this field to be amendable.`,
    ).toBeVisible({ timeout: 8000 });
  }

  // Tab 1 — display-only fields
  async assertSecondBeneficiaryEditable(): Promise<void> {
    await this.assertFieldEditable('59 Second Beneficiary Name',
      this.editableSurfaceFor({ labelPattern: /Second Beneficiary Name|Beneficiary Name/i, idHint: /SecondBeneficiaryName|BeneficiaryName/ }));
  }
  async assertCreditAvailableByEditable(): Promise<void> {
    await this.assertFieldEditable('41A Credit Available By',
      this.editableSurfaceFor({ labelPattern: /Credit Available By/i, idHint: /CreditAvailableBy|Tag41A/ }));
  }
  async assertCreditAvailableWithEditable(): Promise<void> {
    await this.assertFieldEditable('41A Credit Available With',
      this.editableSurfaceFor({ labelPattern: /Credit Available With/i, idHint: /CreditAvailableWith/ }));
  }
  async assertDraweeBankEditable(): Promise<void> {
    await this.assertFieldEditable('Drawee Bank',
      this.editableSurfaceFor({ labelPattern: /Drawee Bank/i, idHint: /DraweeBank/ }));
  }
  async assertAddAnotherDraftAvailable(): Promise<void> {
    await this.assertFieldEditable('Add Another Draft',
      this.page.getByRole('link', { name: /Add Another Draft|Add Draft/i }).first()
          .or(this.page.getByRole('button', { name: /Add Another Draft|Add Draft/i }).first()).first());
  }

  // Tab 2 — entirely display-only
  async assertPlaceOfTaking44AEditable(): Promise<void> {
    await this.assertFieldEditable('44A Place of Taking in Charge',
      this.editableSurfaceFor({ labelPattern: /Place of Taking/i, idHint: /PlaceofTaking/ }));
  }
  async assertFinalDestination44BEditable(): Promise<void> {
    await this.assertFieldEditable('44B Place of Final Destination',
      this.editableSurfaceFor({ labelPattern: /Final Destination/i, idHint: /PlaceofFinalDestination/ }));
  }
  async assertPortOfLoading44EEditable(): Promise<void> {
    await this.assertFieldEditable('44E Port of Loading',
      this.editableSurfaceFor({ labelPattern: /Port of Loading/i, idHint: /PortofLoading/ }));
  }
  async assertPortOfDischarge44FEditable(): Promise<void> {
    await this.assertFieldEditable('44F Port of Discharge',
      this.editableSurfaceFor({ labelPattern: /Port of Discharge/i, idHint: /PortofDischarge/ }));
  }
  async assertShipmentDateEditable(): Promise<void> {
    await this.assertFieldEditable('Shipment Date',
      this.editableSurfaceFor({ labelPattern: /Shipment Date/i, idHint: /ShipmentDate/ }));
  }
  async assertGoodsRowEditable(): Promise<void> {
    await this.assertFieldEditable('Goods row (Description / Units / Price)',
      this.page.locator('oj-table input:not([readonly]), [role="grid"] input:not([readonly]), table input:not([readonly])').first());
  }

  // Tab 3 — display-only document Originals/Copies
  async assertDocumentOriginalsEditable(): Promise<void> {
    await this.assertFieldEditable('Document Originals / Copies',
      this.editableSurfaceFor({ labelPattern: /Originals|Number of Copies|Copies/i, idHint: /Original|Copies/ }));
  }

  // Tab 4 — display-only 49G
  async assert49GSpecialPaymentEditable(): Promise<void> {
    await this.assertFieldEditable('49G Special Payment Conditions for Beneficiary',
      this.editableSurfaceFor({ labelPattern: /Special Payment Conditions for Beneficiary/i, idHint: /SpecialPayment|Tag49G/ }));
  }

  // ════════════════════════════════════════════════════════════════════════
  // SG entity-customization assertions (run via the loggedInDashboardSg
  // fixture — corpmaker3 / OBDX_SG entity)
  // ════════════════════════════════════════════════════════════════════════

  /** C-9.10: the SG entity adds "Payment" to the 41A Credit Available By LOV. */
  async assertCreditAvailableByHasOption(option: string): Promise<void> {
    const combo = this.page.getByRole('combobox', { name: /Credit Available By/i }).first()
                      .or(this.page.locator('oj-select-one[id^="CreditAvailableBy"]').first()).first();
    await combo.waitFor({ state: 'visible', timeout: 10000 });
    await combo.click();
    await expect(
      this.page.getByRole('option', { name: new RegExp(option, 'i') }).first()
          .or(this.page.locator('li[role="option"], .oj-listbox-result-label').filter({ hasText: option }).first()).first(),
      `C-9.10: the SG entity must expose "${option}" in the 41A Credit Available By LOV.`,
    ).toBeVisible({ timeout: 8000 });
  }

  /** C-9.11: the SG entity enforces a 65-char limit on 44A Place of Taking.
   *  Passes if the committed value is capped at 65 chars or a limit error shows. */
  async assert44AEnforces65CharLimit(longText: string): Promise<void> {
    const input = this.page.locator('input[id^="PlaceofTaking"][id$="|input"], textarea[id^="PlaceofTaking"][id$="|input"]').first();
    await input.waitFor({ state: 'visible', timeout: 10000 });
    await this.oj.ojFillLocator(input, longText);
    const committed = await input.inputValue().catch(() => '');
    const limitError = await this.page.getByText(/65|maximum|exceed|character limit/i).first()
                                  .isVisible().catch(() => false);
    expect(
      committed.length <= 65 || limitError,
      `C-9.11: 44A must enforce a 65-char limit on the SG entity, but the committed ` +
      `value was ${committed.length} chars with no limit error.`,
    ).toBeTruthy();
  }
}
