# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: trade-finance\view-import-lc.spec.ts >> View Import Letter of Credit — Read-Only Maker View >> Business Scenarios >> TC-VBS-012 @smoke  Header values stay constant across all tabs
- Location: tests\trade-finance\view-import-lc.spec.ts:599:9

# Error details

```
TimeoutError: locator.scrollIntoViewIfNeeded: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('[aria-label="Click here for Banks"]').or(getByRole('tab', { name: /Banks/i })).first()

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e4]:
    - link "Skip to main content" [ref=e5] [cursor=pointer]:
      - /url: "#maincontent"
    - generic [ref=e6]:
      - banner [ref=e7]:
        - generic [ref=e8]:
          - generic [ref=e9]:
            - generic [ref=e10]:
              - generic "Toggle Menu" [ref=e11]:
                - button "Open Menu" [ref=e12] [cursor=pointer]:
                  - generic [ref=e15]: 
              - link "Open Dashboard" [ref=e17] [cursor=pointer]:
                - /url: "#"
                - img "Open Dashboard" [ref=e18]
            - generic "Search Transaction" [ref=e22]:
              - generic [ref=e24]: 
              - combobox "Search Transaction" [ref=e25]:
                - textbox "Search Transaction" [ref=e26]:
                  - /placeholder: Search
            - generic [ref=e27]:
              - generic "99+" [ref=e29]:
                - button "99+" [ref=e30] [cursor=pointer]:
                  - generic [ref=e33]:
                    - text: 
                    - generic [ref=e34]: 99+
              - button "corpmaker2" [ref=e37] [cursor=pointer]:
                - generic [ref=e38]:
                  - img "corpmaker2" [ref=e40]:
                    - generic [ref=e43]: CM
                  - text:  
          - generic [ref=e48]:
            - generic "Back" [ref=e51]:
              - button "Back" [ref=e52] [cursor=pointer]:
                - generic [ref=e53]:
                  - generic [ref=e55]: 
                  - generic [ref=e56]: Back
            - generic [ref=e57]:
              - heading "View Import Letter Of Credit" [level=1] [ref=e58]
              - generic [ref=e59]: AGROCORP INTERNATIONAL PTE LTD | P000168
      - main [ref=e61]:
        - generic [ref=e73]:
          - generic [ref=e85]:
            - generic [ref=e87]:
              - generic [ref=e94]:
                - generic [ref=e97]: LC Reference No.
                - textbox "LC Reference No." [ref=e99]
              - generic [ref=e104]: Active
            - generic [ref=e109]:
              - generic [ref=e112]: Obdx Reference Number
              - textbox "Obdx Reference Number" [ref=e114]
            - generic [ref=e119]:
              - generic [ref=e122]: Product
              - textbox "Product" [ref=e124]
            - generic [ref=e129]:
              - generic [ref=e132]: LC Amount
              - textbox "LC Amount" [ref=e134]
            - generic [ref=e139]:
              - generic [ref=e142]: Date of Expiry
              - textbox "Date of Expiry" [ref=e144]
          - generic [ref=e146]:
            - generic [ref=e151]:
              - text: 
              - tablist "View LC Screens" [ref=e154]:
                - tab "LC Details" [ref=e155] [cursor=pointer]:
                  - generic [ref=e157]: LC Details
                - tab "Attached Documents" [ref=e158] [cursor=pointer]:
                  - generic [ref=e160]: Attached Documents
                - tab "Amendments" [ref=e161] [cursor=pointer]:
                  - generic [ref=e163]: Amendments
                - tab "Bills" [ref=e164] [cursor=pointer]:
                  - generic [ref=e166]: Bills
                - tab "Charges, Commissions and Taxes" [ref=e167] [cursor=pointer]:
                  - generic [ref=e169]: Charges, Commissions and Taxes
                - tab "SWIFT Messages" [active] [selected] [ref=e170] [cursor=pointer]:
                  - generic [ref=e172]: SWIFT Messages
              - text: 
            - generic [ref=e174]:
              - generic [ref=e184]: SWIFT Messages
              - generic "SWIFT Table" [ref=e189]:
                - application "SWIFT Table" [ref=e191]:
                  - rowgroup [ref=e201]:
                    - row "Sr No. Message ID Direction Date Description Sending/Receiving Bank Message Type Action" [ref=e202]:
                      - columnheader "Sr No." [ref=e203]:
                        - generic [ref=e204]:
                          - generic [ref=e205]: Sr No.
                          - generic [ref=e207]: 
                      - columnheader "Message ID" [ref=e208]:
                        - generic [ref=e209]:
                          - generic [ref=e210]: Message ID
                          - generic [ref=e212]: 
                      - columnheader "Direction" [ref=e213]:
                        - generic [ref=e214]:
                          - generic [ref=e215]: Direction
                          - generic [ref=e217]: 
                      - columnheader "Date" [ref=e218]:
                        - generic [ref=e219]:
                          - generic [ref=e220]: Date
                          - generic [ref=e222]: 
                      - columnheader "Description" [ref=e223]:
                        - generic [ref=e224]:
                          - generic [ref=e225]: Description
                          - generic [ref=e227]: 
                      - columnheader "Sending/Receiving Bank" [ref=e228]:
                        - generic [ref=e229]:
                          - generic [ref=e230]: Sending/Receiving Bank
                          - generic [ref=e232]: 
                      - columnheader "Message Type" [ref=e233]:
                        - generic [ref=e234]:
                          - generic [ref=e235]: Message Type
                          - generic [ref=e237]: 
                      - columnheader "Action" [ref=e238]:
                        - generic [ref=e239]:
                          - generic [ref=e240]: Action
                          - generic [ref=e242]: 
                  - rowgroup [ref=e243]:
                    - row "1 Message ID 2452061271927784 6/2/2019 Amendment Instrument CITIBANK IRELAND 707 Download Swift Message" [ref=e244]:
                      - cell "1" [ref=e245]
                      - cell "Message ID 2452061271927784" [ref=e246]:
                        - link "Message ID 2452061271927784" [ref=e247] [cursor=pointer]:
                          - /url: "#"
                          - text: "2452061271927784"
                      - cell [ref=e248]
                      - cell "6/2/2019" [ref=e249]
                      - cell "Amendment Instrument" [ref=e250]
                      - cell "CITIBANK IRELAND" [ref=e251]
                      - cell "707" [ref=e252]
                      - cell "Download Swift Message" [ref=e253]:
                        - link "Download Swift Message" [ref=e254] [cursor=pointer]:
                          - /url: "#"
                          - text: Download
                    - row "2 Message ID 2462055584291534 5/2/2019 Amendment Instrument CITIBANK IRELAND 707 Download Swift Message" [ref=e255]:
                      - cell "2" [ref=e256]
                      - cell "Message ID 2462055584291534" [ref=e257]:
                        - link "Message ID 2462055584291534" [ref=e258] [cursor=pointer]:
                          - /url: "#"
                          - text: "2462055584291534"
                      - cell [ref=e259]
                      - cell "5/2/2019" [ref=e260]
                      - cell "Amendment Instrument" [ref=e261]
                      - cell "CITIBANK IRELAND" [ref=e262]
                      - cell "707" [ref=e263]
                      - cell "Download Swift Message" [ref=e264]:
                        - link "Download Swift Message" [ref=e265] [cursor=pointer]:
                          - /url: "#"
                          - text: Download
                    - row "3 Message ID 2262019867555360 4/2/2019 Amendment Instrument CITIBANK IRELAND 707 Download Swift Message" [ref=e266]:
                      - cell "3" [ref=e267]
                      - cell "Message ID 2262019867555360" [ref=e268]:
                        - link "Message ID 2262019867555360" [ref=e269] [cursor=pointer]:
                          - /url: "#"
                          - text: "2262019867555360"
                      - cell [ref=e270]
                      - cell "4/2/2019" [ref=e271]
                      - cell "Amendment Instrument" [ref=e272]
                      - cell "CITIBANK IRELAND" [ref=e273]
                      - cell "707" [ref=e274]
                      - cell "Download Swift Message" [ref=e275]:
                        - link "Download Swift Message" [ref=e276] [cursor=pointer]:
                          - /url: "#"
                          - text: Download
                    - row "4 Message ID 2262019672343314 3/2/2019 L/C instrument CITIBANK IRELAND 700 Download Swift Message" [ref=e277]:
                      - cell "4" [ref=e278]
                      - cell "Message ID 2262019672343314" [ref=e279]:
                        - link "Message ID 2262019672343314" [ref=e280] [cursor=pointer]:
                          - /url: "#"
                          - text: "2262019672343314"
                      - cell [ref=e281]
                      - cell "3/2/2019" [ref=e282]
                      - cell "L/C instrument" [ref=e283]
                      - cell "CITIBANK IRELAND" [ref=e284]
                      - cell "700" [ref=e285]
                      - cell "Download Swift Message" [ref=e286]:
                        - link "Download Swift Message" [ref=e287] [cursor=pointer]:
                          - /url: "#"
                          - text: Download
                - status [ref=e288]
                - generic [ref=e293]: Select Row
              - button "Back" [ref=e298] [cursor=pointer]:
                - generic [ref=e300]: Back
              - generic [ref=e301]:
                - generic [ref=e302]: 
                - text: Displayed Local currency amount is indicative and actual amount may differ.
      - contentinfo:
        - generic:
          - generic:
            - log
  - text:    兩                                
```

# Test source

```ts
  161 |     await this.relatedPartyCombobox.click();
  162 |     await this.wait.shortPause(400);
  163 |     const option = this.page.locator('li[role="option"], .oj-listbox-result-label').first();
  164 |     if (await option.count() > 0) {
  165 |       await option.click();
  166 |       await this.wait.shortPause(400);
  167 |     }
  168 |   }
  169 | 
  170 |   async clickApplyFilter(): Promise<void> {
  171 |     if (await this.applyFilterLink.count() > 0) {
  172 |       await this.applyFilterLink.click();
  173 |       await this.wait.shortPause(800);
  174 |     }
  175 |   }
  176 | 
  177 |   async openLcByNumber(lcRef: string): Promise<void> {
  178 |     const link = this.lcNumberLink(lcRef);
  179 |     await link.waitFor({ state: 'visible', timeout: 20000 });
  180 |     await link.click();
  181 |     // Detail screen — URL contains view-lc and at least one tab is visible.
  182 |     await this.page.waitForFunction(
  183 |       () => window.location.href.includes('view-lc'),
  184 |       { timeout: 30000 }
  185 |     );
  186 |     await this.tabLcDetails.waitFor({ state: 'visible', timeout: 30000 });
  187 |     await this.wait.shortPause(1000);
  188 |   }
  189 | 
  190 |   async assertNoRecords(): Promise<void> {
  191 |     await expect(this.noRecordsMessage).toBeVisible({ timeout: 10000 });
  192 |   }
  193 | 
  194 |   /**
  195 |    * Filter the listing by an OBDX reference number OR LC Number. The single
  196 |    * column-overlay Filter textbox matches across visible columns, so the same
  197 |    * input works for either reference type. Used by TC-BS-030.
  198 |    */
  199 |   async filterByReference(ref: string): Promise<void> {
  200 |     await this.filterByLcNumber(ref);
  201 |   }
  202 | 
  203 |   /**
  204 |    * Assert a row containing the given reference text is visible in the listing.
  205 |    * Used after `filterByReference` to confirm the LC surfaced. Matches either
  206 |    * the LC Number cell or the Obdx Reference Number cell since both render as
  207 |    * cell text in the same row.
  208 |    */
  209 |   async assertLcRowVisible(ref: string): Promise<void> {
  210 |     const row = this.page
  211 |       .getByRole('row', { name: new RegExp(ref, 'i') })
  212 |       .or(this.page.locator('tr, [role="row"]').filter({ hasText: ref }))
  213 |       .first();
  214 |     await expect(row).toBeVisible({ timeout: 15000 });
  215 |   }
  216 | 
  217 |   // ════════════════════════════════════════════════════════════════════════
  218 |   // Header summary bar — read-only assertions
  219 |   // ════════════════════════════════════════════════════════════════════════
  220 | 
  221 |   async readHeaderLcReference():  Promise<string> { return this.readReadonlyInput(this.headerLcReference); }
  222 |   async readHeaderObdxReference(): Promise<string> { return this.readReadonlyInput(this.headerObdxReference); }
  223 |   async readHeaderProduct():       Promise<string> { return this.readReadonlyInput(this.headerProduct); }
  224 |   async readHeaderLcAmount():      Promise<string> { return this.readReadonlyInput(this.headerLcAmount); }
  225 |   async readHeaderDateOfExpiry():  Promise<string> { return this.readReadonlyInput(this.headerDateOfExpiry); }
  226 | 
  227 |   /** Read a readonly OJet textbox — inputValue() reflects the bound model. */
  228 |   private async readReadonlyInput(loc: Locator): Promise<string> {
  229 |     await loc.waitFor({ state: 'attached', timeout: 10000 });
  230 |     return (await loc.inputValue().catch(() => '')) ?? '';
  231 |   }
  232 | 
  233 |   async assertHeaderLcReferenceIsReadonly(): Promise<void> {
  234 |     await this.headerLcReference.waitFor({ state: 'attached', timeout: 10000 });
  235 |     const readonly = await this.headerLcReference.getAttribute('readonly');
  236 |     const ariaReadonly = await this.headerLcReference.getAttribute('aria-readonly');
  237 |     expect(readonly !== null || ariaReadonly === 'true').toBeTruthy();
  238 |   }
  239 | 
  240 |   async assertHeaderStatusBadge(expected: string): Promise<void> {
  241 |     // Use a tolerant match — header status may render as <span> or <div>.
  242 |     const badge = this.page.getByText(new RegExp(`^${expected}$`, 'i')).first();
  243 |     await expect(this.headerStatusBadge.or(badge).first()).toBeVisible({ timeout: 10000 });
  244 |   }
  245 | 
  246 |   // ════════════════════════════════════════════════════════════════════════
  247 |   // Tab navigation
  248 |   // ════════════════════════════════════════════════════════════════════════
  249 | 
  250 |   async clickTabLcDetails():         Promise<void> { await this.activateTab(this.tabLcDetails); }
  251 |   async clickTabAttachedDocuments(): Promise<void> { await this.activateTab(this.tabAttachedDocuments); }
  252 |   async clickTabAmendments():        Promise<void> { await this.activateTab(this.tabAmendments); }
  253 |   async clickTabBills():             Promise<void> { await this.activateTab(this.tabBills); }
  254 |   async clickTabCCT():               Promise<void> { await this.activateTab(this.tabCCT); }
  255 |   async clickTabSwiftMessages():     Promise<void> { await this.activateTab(this.tabSwiftMessages); }
  256 |   async clickTabBanks():             Promise<void> { await this.activateTab(this.tabBanks); }
  257 |   async clickTabAssignment():        Promise<void> { await this.activateTab(this.tabAssignment); }
  258 |   async clickTabTransferredLC():     Promise<void> { await this.activateTab(this.tabTransferredLC); }
  259 | 
  260 |   private async activateTab(tab: Locator): Promise<void> {
> 261 |     await tab.scrollIntoViewIfNeeded();
      |               ^ TimeoutError: locator.scrollIntoViewIfNeeded: Timeout 30000ms exceeded.
  262 |     await tab.click();
  263 |     await this.wait.shortPause(700);
  264 |   }
  265 | 
  266 |   async clickPreviousTab(): Promise<void> {
  267 |     if (await this.prevTabButton.count() > 0) {
  268 |       await this.prevTabButton.click();
  269 |       await this.wait.shortPause(500);
  270 |     }
  271 |   }
  272 |   async clickNextTab(): Promise<void> {
  273 |     if (await this.nextTabButton.count() > 0) {
  274 |       await this.nextTabButton.click();
  275 |       await this.wait.shortPause(500);
  276 |     }
  277 |   }
  278 | 
  279 |   async assertAllTabsVisible(): Promise<void> {
  280 |     for (const t of [
  281 |       this.tabLcDetails, this.tabAttachedDocuments, this.tabAmendments,
  282 |       this.tabBills, this.tabCCT, this.tabSwiftMessages,
  283 |       this.tabBanks, this.tabAssignment, this.tabTransferredLC,
  284 |     ]) {
  285 |       await expect(t).toBeVisible({ timeout: 10000 });
  286 |     }
  287 |   }
  288 | 
  289 |   // ════════════════════════════════════════════════════════════════════════
  290 |   // Tab 1 — LC Details
  291 |   // ════════════════════════════════════════════════════════════════════════
  292 | 
  293 |   async assertApplicantBlock(applicant: string, address2: string): Promise<void> {
  294 |     await expect(this.page.getByText(applicant, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  295 |     await expect(this.page.getByText(address2,  { exact: false }).first()).toBeVisible({ timeout: 10000 });
  296 |   }
  297 | 
  298 |   async assert40ABlock(typeOfDocCredit: string, revolvingType: string): Promise<void> {
  299 |     await expect(this.page.getByText(typeOfDocCredit, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  300 |     await expect(this.page.getByText(revolvingType,   { exact: false }).first()).toBeVisible({ timeout: 10000 });
  301 |   }
  302 | 
  303 |   async assert31DBlock(placeOfExpiry: string, dateOfExpiry: string): Promise<void> {
  304 |     await expect(this.page.getByText(placeOfExpiry, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  305 |     await expect(this.page.getByText(dateOfExpiry,  { exact: false }).first()).toBeVisible({ timeout: 10000 });
  306 |   }
  307 | 
  308 |   async assertBeneficiaryBlock(d: { name: string; addr1: string; city: string; country: string }): Promise<void> {
  309 |     for (const v of [d.name, d.addr1, d.city, d.country]) {
  310 |       await expect(this.page.getByText(v, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  311 |     }
  312 |   }
  313 | 
  314 |   async clickViewAvailments():  Promise<void> {
  315 |     await this.viewAvailmentsLink.scrollIntoViewIfNeeded();
  316 |     await this.viewAvailmentsLink.click();
  317 |     await this.wait.shortPause(800);
  318 |   }
  319 |   async clickMoreInformation(): Promise<void> {
  320 |     await this.moreInformationLink.scrollIntoViewIfNeeded();
  321 |     await this.moreInformationLink.click();
  322 |     await this.wait.shortPause(800);
  323 |   }
  324 | 
  325 |   async assertGoodsAndShipment(d: { partialShipment: string; transshipment: string; placeOfTakingInCharge: string }): Promise<void> {
  326 |     for (const v of [d.partialShipment, d.transshipment, d.placeOfTakingInCharge]) {
  327 |       await expect(this.page.getByText(v, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  328 |     }
  329 |   }
  330 | 
  331 |   /** Documents table — verify a row exists for the given document keyword. */
  332 |   async assertDocumentRow(docKeyword: string, originalText: string): Promise<void> {
  333 |     const row = this.rowByText(docKeyword);
  334 |     await expect(row).toBeVisible({ timeout: 10000 });
  335 |     if (originalText) {
  336 |       await expect(row).toContainText(originalText);
  337 |     }
  338 |   }
  339 | 
  340 |   async clickViewClause(docKeyword: string): Promise<void> {
  341 |     const row = this.rowByText(docKeyword);
  342 |     const link = row.getByRole('link', { name: /^View(\sClause)?$/i }).first();
  343 |     await link.click();
  344 |     await this.wait.shortPause(700);
  345 |   }
  346 | 
  347 |   async assertBankChain(d: {
  348 |     issuingSwift: string;
  349 |     issuingName: string;
  350 |     advisingSwift: string;
  351 |     confirmationInstructions: string;
  352 |     confirmingBankName: string;
  353 |   }): Promise<void> {
  354 |     for (const v of [d.issuingSwift, d.issuingName, d.advisingSwift, d.confirmationInstructions, d.confirmingBankName]) {
  355 |       await expect(this.page.getByText(v, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  356 |     }
  357 |   }
  358 | 
  359 |   // ════════════════════════════════════════════════════════════════════════
  360 |   // Tab 2 — Attached Documents
  361 |   // ════════════════════════════════════════════════════════════════════════
```