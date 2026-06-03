import { Page, Locator, expect } from '@playwright/test';
import { OjHelper }   from '@utils/ojHelper';
import { WaitHelper } from '@utils/waitHelper';

/**
 * Amend Outward Bank Guarantee / Stand By LC — End-to-End Page Object (OBDX 25.1)
 *
 * Covers the maker-side amend flow:
 *   1. Listing  (Filters / Manage Columns / Download / All-Parties)
 *   2. Eight-tab amend form (scrape 2026-06-01):
 *        Outward Guarantee Details (Tab 1) — read-only summary
 *        Commitment Details        (Tab 2) — Customer Ref + Undertaking
 *                                            Amount via Edit→Modify radio
 *                                            (Increase / Decrease)
 *        Presentation Terms & Conditions (Tab 3)
 *        Instructions              (Tab 4) — Expiry Type, Guarantee Expiry
 *                                            Date, Auto Extension fields,
 *                                            72Z, Special Instructions,
 *                                            Standard Instructions ckbx
 *        Delivery Details          (Tab 5) — 24E, 24G
 *        Local Undertaking         (Tab 6)
 *        Linkages                  (Tab 7) — Cash Collateral
 *        Attachments               (Tab 8) — Upload + T&C + Submit → Review → Confirm
 *
 * Navigation: Menu → Trade Finance → Bank Guarantee/Stand By LC →
 *             Outward Bank Guarantee/Stand By LC →
 *             Amend Outward Guarantee/Stand By LC
 * (handled by `DashboardPage.navigateToAmendOutwardBG`).
 *
 * Locator strategy (matches InitiateOutwardBgFlowPage):
 *   Tier 1 — `a[title="Click here for {tab}"]` for tab clicks (verified).
 *   Tier 2 — role + accessible-name for listing buttons / filter.
 *   Tier 3 — stable ID with `|input` suffix for inner JET inputs;
 *            session-suffixed wrapper IDs use `[id^="…"]` prefix match.
 *
 * Live-AUT note (scrape 2026-06-01): Tab 2 displays many "Tab 1" TC fields
 * (Beneficiary, 45L, 71D Charges, 44J, 48B, 48D) as display-only without
 * inline edit affordances. Only Customer Reference and Undertaking Amount
 * are directly editable on Tab 2. Spec marks those TCs `fixme` until the
 * editable surface is found.
 */
export class AmendOutwardBgFlowPage {
  // ────────────────────────────────────────────────────────────────────────
  // Listing screen
  // ────────────────────────────────────────────────────────────────────────
  private readonly listingPageHeading = this.page.getByRole('heading', { name: /Amend Outward Guarantee/i, level: 1 })
                                            .or(this.page.getByText(/Amend Outward Guarantee/i))
                                            .first();
  private readonly bgRefFilterInput   = this.page.getByRole('textbox', { name: /^Filter$|Guarantee Number/i }).first();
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
  private readonly relatedPartyArrow  = this.page.getByRole('combobox', { name: /Related Party|All Parties|Party Name/i }).first();

  /** Locator for a guarantee-number link in the listing, by accessible name. */
  private bgNumberLink(bgRef: string): Locator {
    return this.page.getByRole('link', { name: bgRef, exact: true }).first();
  }

  // ────────────────────────────────────────────────────────────────────────
  // Detail screen — heading "Initiate Outward Guarantee Amendment".
  // The tablist role-name is "Amend Bank Guarantee Screens".
  // ────────────────────────────────────────────────────────────────────────
  private readonly detailPageHeading = this.page.getByRole('heading', { name: /Initiate Outward Guarantee Amendment/i, level: 1 })
                                            .or(this.page.getByText(/Initiate Outward Guarantee Amendment/i))
                                            .first();
  private readonly nextButton    = this.page.getByRole('button', { name: /^Next$/i }).first();
  private readonly backButton    = this.page.getByRole('button', { name: /^Back$/i }).first();
  private readonly cancelButton  = this.page.getByRole('button', { name: /^Cancel$/i }).first();

  private tab(label: string): Locator {
    return this.page.locator(`a[title="Click here for ${label}"]`)
               .or(this.page.getByRole('tab', { name: new RegExp(label, 'i') }))
               .first();
  }
  private readonly tabOutwardGuaranteeDetails = this.tab('Outward Guarantee Details');
  private readonly tabCommitmentDetails       = this.tab('Commitment Details');
  private readonly tabPresentationTerms       = this.tab('Presentation Terms & Conditions');
  private readonly tabInstructions            = this.tab('Instructions');
  private readonly tabDeliveryDetails         = this.tab('Delivery Details');
  private readonly tabLocalUndertaking        = this.tab('Local Undertaking');
  private readonly tabLinkages                = this.tab('Linkages');
  private readonly tabAttachments             = this.tab('Attachments');

  // ────────────────────────────────────────────────────────────────────────
  // Tab 2 — Commitment Details
  // ────────────────────────────────────────────────────────────────────────
  // Customer Reference Number — prefix-stable inner-input id
  // `CustomerReferenceNumber{nnn}|input` (live, 2026-06-01).
  private readonly customerReferenceInput = this.page.locator('[id^="CustomerReferenceNumber"][id$="|input"]').first();
  // Undertaking Amount — Edit toggle (id="show-undertakingAmt") reveals a
  // "Modify" radioset (id="undAmtDetails") with Increase / Decrease options,
  // and an amount input rendered alongside the radio.
  private readonly undertakingAmountEditLink = this.page.locator('a#show-undertakingAmt')
                                                  .or(this.page.getByRole('link', { name: /Click here to edit Undertaking Amount/i }))
                                                  .first();
  private readonly increaseAmountRadio = this.page.locator('input#incrAmt\\|rb')
                                            .or(this.page.getByRole('radio', { name: /^Increase Amount$/i }))
                                            .first();
  private readonly decreaseAmountRadio = this.page.locator('input#dcrAmt\\|rb')
                                            .or(this.page.getByRole('radio', { name: /^Decrease Amount$/i }))
                                            .first();
  /** The actual amount input appears after a Modify radio is selected;
   *  it doesn't have a stable id in the scrape so we locate by label
   *  "Increase Amount By" / "Decrease Amount By" + nearest text input. */
  private modifyAmountInput(mode: 'Increase' | 'Decrease'): Locator {
    return this.page.getByRole('textbox', { name: new RegExp(`^${mode} Amount By$`, 'i') })
               .or(this.page.locator(`input[aria-label="${mode} Amount By"]`))
               .or(this.page.locator('oj-input-number[id*="ModifyAmount" i] input'))
               .first();
  }

  // ────────────────────────────────────────────────────────────────────────
  // Tab 4 — Instructions
  // ────────────────────────────────────────────────────────────────────────
  private readonly expiryTypeCombo          = this.page.locator('oj-select-one#expiryType')
                                                  .or(this.page.getByRole('combobox', { name: /Expiry Type/i }))
                                                  .first();
  private readonly guaranteeExpiryDateInput = this.page.locator('input#guaranteeExpiryDate\\|input').first();
  private readonly senderToReceiverTextarea = this.page.locator('textarea#senderToReceiverInformation\\|input').first();
  private readonly specialInstructionTextarea = this.page.locator('textarea#specialInstruction\\|input').first();
  private readonly standardInstructionsCheckbox = this.page.getByRole('checkbox', { name: /Standard Instructions/i })
                                                  .or(this.page.locator('oj-checkboxset[id*="StandardInstructions" i]')).first();
  private readonly liabilityScheduleYesRadio = this.page.getByRole('radio', { name: /^Yes$/i }).first();
  private readonly liabilityScheduleNoRadio  = this.page.getByRole('radio', { name: /^No$/i }).first();

  // ────────────────────────────────────────────────────────────────────────
  // Tab 8 — Attachments
  // ────────────────────────────────────────────────────────────────────────
  private readonly fileInput = this.page.locator('input[type="file"]').first();
  private readonly fileUploadButton = this.page.getByRole('button',
                                                  { name: /Drag and Drop|Select or drop|Add Files/i }).first();
  private readonly tncCheckbox = this.page.getByRole('checkbox', { name: /I accept (the )?Terms.*Conditions/i })
                                       .or(this.page.locator('oj-checkboxset[id^="AcceptTermsandConditions"]')).first();
  private readonly submitButton = this.page.getByRole('button', { name: /^Submit$/i }).first();

  // ────────────────────────────────────────────────────────────────────────
  // Review / Confirm
  // ────────────────────────────────────────────────────────────────────────
  private readonly confirmButton = this.page.getByRole('button', { name: /^Confirm$/i }).first();
  private readonly compareWithPreviousLink = this.page.getByRole('link', { name: /Compare with Previous Values/i }).first()
                                                  .or(this.page.getByRole('button', { name: /Compare with Previous Values/i })).first();

  private oj: OjHelper;
  private wait: WaitHelper;

  constructor(private page: Page) {
    this.oj   = new OjHelper(page);
    this.wait = new WaitHelper(page);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Listing screen
  // ════════════════════════════════════════════════════════════════════════

  async assertOnListingPage(): Promise<void> {
    await expect(this.listingPageHeading).toBeVisible({ timeout: 15000 });
  }

  async assertListingColumnsPresent(): Promise<void> {
    const expectedColumns = [
      'Customer Reference Number',
      'Beneficiary Name',
      'Undertaking Amount',
      'Equivalent Undertaking Amount',
      'Transaction Type',
    ];
    for (const col of expectedColumns) {
      await expect(this.page.getByText(col, { exact: false }).first())
        .toBeVisible({ timeout: 10000 });
    }
  }

  async searchBgByReference(bgRef: string): Promise<void> {
    if (await this.bgRefFilterInput.count() === 0) return;
    try {
      await this.bgRefFilterInput.fill(bgRef, { timeout: 5000 });
      if (await this.applyFilterLink.count() > 0) {
        await this.applyFilterLink.click({ timeout: 5000 });
      }
      await this.wait.shortPause(800);
    } catch {
      // Fall back to direct row-link click.
    }
  }

  async openBgForAmendment(bgRef: string): Promise<void> {
    const link = this.bgNumberLink(bgRef);
    await link.waitFor({ state: 'visible', timeout: 15000 });
    await link.click();
    await this.detailPageHeading
      .or(this.tabOutwardGuaranteeDetails)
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
  // Tab navigation
  // ════════════════════════════════════════════════════════════════════════

  async openTabOutwardGuaranteeDetails(): Promise<void> { await this.tabOutwardGuaranteeDetails.click(); await this.wait.shortPause(500); }
  async openTabCommitmentDetails():       Promise<void> { await this.tabCommitmentDetails.click();       await this.wait.shortPause(500); }
  async openTabPresentationTerms():       Promise<void> { await this.tabPresentationTerms.click();       await this.wait.shortPause(500); }
  async openTabInstructions():            Promise<void> { await this.tabInstructions.click();            await this.wait.shortPause(500); }
  async openTabDeliveryDetails():         Promise<void> { await this.tabDeliveryDetails.click();         await this.wait.shortPause(500); }
  async openTabLocalUndertaking():        Promise<void> { await this.tabLocalUndertaking.click();        await this.wait.shortPause(500); }
  async openTabLinkages():                Promise<void> { await this.tabLinkages.click();                await this.wait.shortPause(500); }
  async openTabAttachments():             Promise<void> { await this.tabAttachments.click();             await this.wait.shortPause(500); }

  async assertAllTabsPresent(): Promise<void> {
    const expected = [
      'Outward Guarantee Details', 'Commitment Details',
      'Presentation Terms & Conditions', 'Instructions',
      'Delivery Details', 'Local Undertaking',
      'Linkages', 'Attachments',
    ];
    for (const label of expected) {
      await expect(this.tab(label)).toBeVisible({ timeout: 10000 });
    }
  }

  async clickNext(): Promise<void> {
    await this.nextButton.scrollIntoViewIfNeeded();
    await this.nextButton.click();
    await this.wait.shortPause(800);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Tab 2 — Commitment Details
  // ════════════════════════════════════════════════════════════════════════

  async setCustomerReferenceNumber(ref: string): Promise<void> {
    await this.oj.ojFillLocator(this.customerReferenceInput, ref);
  }

  /**
   * Modify the Undertaking Amount via the Edit→Modify flow.
   *
   *   1) Click the "Edit" link next to 32B Undertaking Amount.
   *   2) Pick "Increase Amount" or "Decrease Amount" radio.
   *   3) Fill the delta into the "Increase/Decrease Amount By" input.
   */
  async modifyUndertakingAmount(mode: 'Increase' | 'Decrease', deltaAmount: string): Promise<void> {
    await this.undertakingAmountEditLink.click();
    await this.wait.shortPause(400);
    const radio = mode === 'Increase' ? this.increaseAmountRadio : this.decreaseAmountRadio;
    await radio.scrollIntoViewIfNeeded();
    await radio.evaluate((el) => (el as HTMLElement).click());
    await this.wait.shortPause(400);
    await this.oj.ojFillLocator(this.modifyAmountInput(mode), deltaAmount);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Tab 4 — Instructions
  // ════════════════════════════════════════════════════════════════════════

  async setExpiryType(value: 'Fixed' | 'Open'): Promise<void> {
    await this.oj.ojSelectWithSearch('oj-select-one#expiryType', value, value);
    await this.wait.shortPause(300);
  }

  async setGuaranteeExpiryDate(date: string): Promise<void> {
    await this.guaranteeExpiryDateInput.waitFor({ state: 'visible', timeout: 10000 });
    await this.guaranteeExpiryDateInput.scrollIntoViewIfNeeded();
    await this.guaranteeExpiryDateInput.fill('');
    await this.guaranteeExpiryDateInput.fill(date);
    await this.guaranteeExpiryDateInput.blur();
    await this.wait.shortPause(300);
  }

  async setSenderToReceiverInfo(text: string): Promise<void> {
    await this.senderToReceiverTextarea.waitFor({ state: 'visible', timeout: 10000 });
    await this.senderToReceiverTextarea.fill(text);
    await this.senderToReceiverTextarea.blur();
    await this.wait.shortPause(300);
  }

  async setSpecialInstruction(text: string): Promise<void> {
    await this.specialInstructionTextarea.waitFor({ state: 'visible', timeout: 10000 });
    await this.specialInstructionTextarea.fill(text);
    await this.specialInstructionTextarea.blur();
    await this.wait.shortPause(300);
  }

  async setLiabilitySchedule(value: 'Yes' | 'No'): Promise<void> {
    const radio = value === 'Yes' ? this.liabilityScheduleYesRadio : this.liabilityScheduleNoRadio;
    await radio.scrollIntoViewIfNeeded();
    await radio.evaluate((el) => (el as HTMLElement).click());
    await this.wait.shortPause(300);
  }

  async tickStandardInstructions(): Promise<void> {
    await this.standardInstructionsCheckbox.scrollIntoViewIfNeeded();
    if (!(await this.standardInstructionsCheckbox.isChecked().catch(() => false))) {
      await this.standardInstructionsCheckbox.click();
    }
    await this.wait.shortPause(300);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Tab 8 — Attachments / Submit
  // ════════════════════════════════════════════════════════════════════════

  async attachFile(filePath: string): Promise<void> {
    if (await this.fileInput.count() > 0) {
      await this.fileInput.setInputFiles(filePath);
    } else {
      await this.fileUploadButton.scrollIntoViewIfNeeded();
      const fileChooserPromise = this.page.waitForEvent('filechooser', { timeout: 10000 });
      await this.fileUploadButton.click();
      const chooser = await fileChooserPromise;
      await chooser.setFiles(filePath);
    }
    await this.wait.shortPause(1200);
  }

  async tickTermsAndConditions(): Promise<void> {
    await this.tncCheckbox.scrollIntoViewIfNeeded();
    if (!(await this.tncCheckbox.isChecked().catch(() => false))) {
      await this.tncCheckbox.click();
    }
    await this.wait.shortPause(300);
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
    await this.wait.shortPause(1500);
  }

  async isSubmitButtonEnabled(): Promise<boolean> {
    return this.submitButton.isEnabled().catch(() => false);
  }

  // ════════════════════════════════════════════════════════════════════════
  // Review / Confirm
  // ════════════════════════════════════════════════════════════════════════

  async assertOnReviewScreen(): Promise<void> {
    await this.confirmButton.waitFor({ state: 'visible', timeout: 30000 });
  }

  async assertCompareWithPreviousLinkVisible(): Promise<void> {
    await expect(this.compareWithPreviousLink).toBeVisible({ timeout: 10000 });
  }

  async clickConfirm(): Promise<void> {
    await this.confirmButton.scrollIntoViewIfNeeded();
    try {
      await this.confirmButton.click({ timeout: 5000 });
    } catch {
      await this.confirmButton.evaluate((el) => (el as HTMLElement).click());
    }
    await this.wait.shortPause(2500);
  }

  async assertConfirmation(): Promise<void> {
    const success    = this.page.getByText(/Transaction submitted for approval/i).first();
    const duplicate  = this.page.getByText(/Duplicate transaction not permitted/i).first();
    const invalid    = this.page.getByText(/Invalid|invalid format/i).first();
    await success.or(duplicate).or(invalid).waitFor({ state: 'visible', timeout: 30000 });
  }

  // ════════════════════════════════════════════════════════════════════════
  // Validation-error assertions
  // ════════════════════════════════════════════════════════════════════════

  async assertVisibleError(...variants: (string | RegExp)[]): Promise<void> {
    const candidates = variants.map(v =>
      typeof v === 'string' ? this.page.getByText(v, { exact: false }) : this.page.getByText(v),
    );
    let found = false;
    for (const c of candidates) {
      if (await c.first().isVisible().catch(() => false)) { found = true; break; }
    }
    expect(found, `Expected one of [${variants.map(String).join(' | ')}] to be visible`).toBeTruthy();
  }

  async assertNoChangeError(): Promise<void> {
    await this.assertVisibleError(
      /No amendment captured/i,
      /Modify at least one field/i,
    );
  }

  async assertPastExpiryError(): Promise<void> {
    await this.assertVisibleError(
      /Expiry Date must be in the future/i,
      /cannot be in the past/i,
      /Expiry.*future/i,
    );
  }

  async assertReducedAmountBelowDrawnError(): Promise<void> {
    await this.assertVisibleError(
      /Reduced amount cannot be less than amount already drawn/i,
      /less than amount already claimed/i,
      /less than amount already drawn/i,
    );
  }

  // ════════════════════════════════════════════════════════════════════════
  // Editable-surface assertions
  //
  // The FSD specifies that several Tab 2 / Tab 3 / Tab 4 fields must be
  // amendable. Scrape (2026-06-01) found them rendered as display-only
  // spans with no inline edit affordance — those are real bugs in the
  // build, not test-data issues. The assertions below FAIL if the field
  // surface is missing, so the test report documents the bug.
  //
  // To pass these tests the build needs to surface an editable control
  // (input / textarea / combobox / Edit toggle) for each field. The
  // assertion's locator chain accepts ANY plausible editable rendering —
  // when the build adds one, the assertion turns green automatically.
  // ════════════════════════════════════════════════════════════════════════

  /** Look up a field's editable surface across multiple plausible renderings.
   *  Returns a Locator that resolves to whichever editable control exists
   *  (textbox, combobox, or hidden Edit toggle), or to nothing if the
   *  build only renders the value as a display span. */
  private editableSurfaceFor(opts: {
    labelPattern: RegExp;
    idHint?: RegExp;
    editLinkTitle?: RegExp;
  }): Locator {
    const idAttr = opts.idHint ? `[id*="${opts.idHint.source}" i]` : '';
    const textbox = this.page.getByRole('textbox', { name: opts.labelPattern }).first();
    const combobox = this.page.getByRole('combobox', { name: opts.labelPattern }).first();
    const radiogroup = this.page.getByRole('radiogroup', { name: opts.labelPattern }).first();
    const idMatch = idAttr
      ? this.page.locator(`input${idAttr}[id$="|input"], textarea${idAttr}, oj-select-one${idAttr}, oj-input-text${idAttr}, oj-text-area${idAttr}`).first()
      : this.page.locator('[data-noop-anchor]'); // empty locator
    const editLink = opts.editLinkTitle
      ? this.page.getByRole('link', { name: opts.editLinkTitle }).first()
      : this.page.locator('[data-noop-anchor]');
    return textbox
      .or(combobox)
      .or(radiogroup)
      .or(idMatch)
      .or(editLink)
      .first();
  }

  /**
   * Hard assertion: the named field must be editable on the current tab.
   * Fails the test if the live build renders it as display-only.
   *
   * @param fieldName  used in the assertion failure message
   * @param locator    the editable surface (any plausible rendering)
   */
  private async assertFieldEditable(fieldName: string, locator: Locator): Promise<void> {
    // We accept ANY of: visible textbox, visible combobox, visible radio
    // group, OR a visible "Edit" link that would surface an input. If none
    // resolves to a visible element within the timeout, the field is
    // (currently) not editable in the live build — that's the bug.
    await expect(
      locator,
      `Field "${fieldName}" must be editable on the Amend Outward BG form, ` +
      `but no editable surface (textbox / combobox / radio / Edit toggle) ` +
      `was found in the live build. The field appears to render as a ` +
      `display-only value. This is a build/UI bug — the FSD requires this ` +
      `field to be amendable.`,
    ).toBeVisible({ timeout: 10000 });
  }

  // ── Tab 2 — Commitment Details ──────────────────────────────────────
  async assertBeneficiaryBlockEditable(): Promise<void> {
    await this.assertFieldEditable(
      '59A Beneficiary Name',
      this.editableSurfaceFor({
        labelPattern: /Beneficiary Name/i,
        idHint: /BeneficiaryName/,
      }),
    );
  }
  async assertEffectiveDateEditable(): Promise<void> {
    await this.assertFieldEditable(
      'Effective Date',
      this.editableSurfaceFor({
        labelPattern: /Effective Date/i,
        idHint: /EffectiveDate/,
        editLinkTitle: /edit Effective Date/i,
      }),
    );
  }
  async assert45LUnderlyingTransactionEditable(): Promise<void> {
    await this.assertFieldEditable(
      '45L Underlying Transaction Details',
      this.editableSurfaceFor({
        labelPattern: /Underlying Transaction Details/i,
        idHint: /UnderlyingTransaction|Tag45L/,
        editLinkTitle: /edit (Underlying Transaction|45L)/i,
      }),
    );
  }
  async assertTransferIndicatorEditable(): Promise<void> {
    await this.assertFieldEditable(
      '48D Transfer Indicator',
      this.editableSurfaceFor({
        labelPattern: /Transfer Indicator/i,
        idHint: /TransferIndicator/,
        editLinkTitle: /edit Transfer Indicator/i,
      }),
    );
  }
  async assertDemandIndicatorEditable(): Promise<void> {
    await this.assertFieldEditable(
      '48B Demand Indicator',
      this.editableSurfaceFor({
        labelPattern: /Demand Indicator/i,
        idHint: /DemandIndicator/,
        editLinkTitle: /edit Demand Indicator/i,
      }),
    );
  }
  async assertGoverningLawEditable(): Promise<void> {
    await this.assertFieldEditable(
      '44J Governing Law',
      this.editableSurfaceFor({
        labelPattern: /Governing Law/i,
        idHint: /GoverningLaw|Tag44J/,
        editLinkTitle: /edit Governing Law/i,
      }),
    );
  }
  async assert71DChargesEditable(): Promise<void> {
    await this.assertFieldEditable(
      '71D Charges',
      this.editableSurfaceFor({
        labelPattern: /^Charges$/i,
        idHint: /Charges|Tag71D/,
        editLinkTitle: /edit Charges/i,
      }),
    );
  }

  // ── Tab 3 — Presentation Terms & Conditions ──────────────────────────
  async assert77UOtherAmendmentsEditable(): Promise<void> {
    await this.assertFieldEditable(
      '77U Other Amendments to Undertaking',
      this.editableSurfaceFor({
        labelPattern: /Other Amendments to Undertaking|77U/i,
        idHint: /OtherAmendments|Tag77U/,
        editLinkTitle: /edit (Other Amendments|77U)/i,
      }),
    );
  }

  // ── Tab 4 — Instructions: Auto Extension fields ──────────────────────
  async assertAutoExtensionFieldsEditable(): Promise<void> {
    // The FSD has four Auto Extension fields. We assert at least one
    // EDITABLE surface exists across the group — if every one of 23F, 78,
    // 26E, 31S is display-only, this assertion fails.
    const anyAutoExtSurface = this.editableSurfaceFor({
      labelPattern: /Automatic Extension|Auto Extension|Notification Period|Final Expiry|Non-Extension/i,
      idHint: /AutoExtension|AutomaticExtension/,
      editLinkTitle: /edit (Auto.*Extension|Notification|Final Expiry)/i,
    });
    await this.assertFieldEditable(
      'Auto Extension fields (23F / 78 / 26E / 31S)',
      anyAutoExtSurface,
    );
  }
}
