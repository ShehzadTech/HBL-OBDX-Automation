# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: trade-finance\view-import-lc.spec.ts >> View Import Letter of Credit — Read-Only Maker View >> Business Scenarios >> TC-VBS-007 @regression  User verifies bank chain across LC Details and Banks tabs
- Location: tests\trade-finance\view-import-lc.spec.ts:545:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('CITIGB2LRRR').first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByText('CITIGB2LRRR').first()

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
                - tab "LC Details" [active] [selected] [ref=e155] [cursor=pointer]:
                  - generic [ref=e157]: LC Details
                - tab "Attached Documents" [ref=e158] [cursor=pointer]:
                  - generic [ref=e160]: Attached Documents
                - tab "Amendments" [ref=e161] [cursor=pointer]:
                  - generic [ref=e163]: Amendments
                - tab "Bills" [ref=e164] [cursor=pointer]:
                  - generic [ref=e166]: Bills
                - tab "Charges, Commissions and Taxes" [ref=e167] [cursor=pointer]:
                  - generic [ref=e169]: Charges, Commissions and Taxes
                - tab "SWIFT Messages" [ref=e170] [cursor=pointer]:
                  - generic [ref=e172]: SWIFT Messages
              - text: 
            - generic [ref=e174]:
              - generic [ref=e178]:
                - generic [ref=e184]: LC Details
                - button "Copy & Initiate" [ref=e187] [cursor=pointer]:
                  - generic [ref=e189]: Copy & Initiate
              - generic [ref=e191]:
                - generic [ref=e192]:
                  - generic [ref=e193]:
                    - generic [ref=e194]:
                      - generic [ref=e195]: 51A
                      - generic [ref=e196]:
                        - generic [ref=e200]: Applicant
                        - generic [ref=e202]: AGROCORP INTERNATIONAL PTE LTD
                      - generic [ref=e203]:
                        - generic [ref=e207]: Address
                        - generic [ref=e209]: 10 ANSON ROAD HEX32-03
                        - generic [ref=e211]: INTERNATIONAL PLAZA
                        - generic [ref=e213]: SINGAPORE 079903
                      - generic [ref=e214]:
                        - generic [ref=e218]: Country
                        - generic [ref=e220]: Singapore
                      - generic [ref=e221]:
                        - generic [ref=e225]: Date of Application
                        - generic [ref=e227]: 11/21/2025
                    - generic [ref=e228]:
                      - generic [ref=e229]: 40A
                      - generic [ref=e230]:
                        - generic [ref=e234]: Type of Documentary Credit
                        - generic [ref=e235]: Non Transferable
                        - generic [ref=e237]: Non Revolving
                      - generic [ref=e242]: LC Type
                      - generic [ref=e247]: Product
                  - generic [ref=e248]:
                    - generic [ref=e249]:
                      - generic [ref=e250]: 31D
                      - generic [ref=e252]:
                        - generic [ref=e254]:
                          - generic [ref=e258]: Date of Expiry
                          - generic [ref=e259]: 7/30/2026
                        - generic [ref=e261]:
                          - generic [ref=e265]: Place of Expiry
                          - generic [ref=e266]: PAKISTAN
                      - generic [ref=e267]:
                        - generic [ref=e268]: 31B
                        - generic [ref=e269]:
                          - generic [ref=e273]: LC Amount
                          - generic [ref=e274]: $5,555.00
                          - generic [ref=e275]: "Local Currency Equivalent : MVR7,131.23"
                    - generic [ref=e276]:
                      - generic [ref=e277]: "59"
                      - generic [ref=e278]:
                        - generic [ref=e282]: Beneficiary Name
                        - generic [ref=e284]: GULKBERG II LAHORE PAKISTAN
                      - generic [ref=e289]: Address
                      - generic [ref=e290]:
                        - generic [ref=e294]: Country
                        - generic [ref=e296]: Pakistan
                  - link "View Availments" [ref=e300] [cursor=pointer]:
                    - /url: "#"
                  - link "More Information" [ref=e304] [cursor=pointer]:
                    - /url: "#"
                - generic [ref=e305]: Goods and Shipment
                - generic [ref=e306]:
                  - generic [ref=e307]:
                    - generic [ref=e308]:
                      - generic [ref=e310]: 43P
                      - generic [ref=e311]:
                        - generic [ref=e315]: Partial Shipment
                        - generic [ref=e316]: Allowed
                    - generic [ref=e317]:
                      - generic [ref=e319]: 43T
                      - generic [ref=e320]:
                        - generic [ref=e324]: Transshipment
                        - generic [ref=e325]: Allowed
                  - generic [ref=e326]:
                    - generic [ref=e327]:
                      - generic [ref=e329]: 44A
                      - generic [ref=e330]:
                        - generic [ref=e334]: Place of Taking in Charge
                        - generic [ref=e335]: CHINA
                    - generic [ref=e336]:
                      - generic [ref=e338]: 44E
                      - generic [ref=e339]:
                        - generic [ref=e343]: Port of Loading/Airport of Departure
                        - generic [ref=e344]: ANY PORT IN CHINA
                  - generic [ref=e345]:
                    - generic [ref=e346]:
                      - generic [ref=e348]: 44F
                      - generic [ref=e349]:
                        - generic [ref=e353]: Port of Discharge/Airport of Destination
                        - generic [ref=e354]: ANY PORT IN SINGAPORE
                    - generic [ref=e356]:
                      - generic [ref=e358]: 44B
                      - generic [ref=e362]: Place of Final Destination/For Transportation
                      - generic [ref=e363]: PAKISTAN
                  - generic [ref=e364]:
                    - generic [ref=e366]: 44C/44D
                    - generic [ref=e368]:
                      - generic [ref=e372]: Shipment
                      - generic [ref=e373]: Date
                    - generic [ref=e375]:
                      - generic [ref=e379]: Latest Shipment Date
                      - generic [ref=e380]: 6/30/2026
                - link "More Information" [ref=e384] [cursor=pointer]:
                  - /url: "#"
                - generic [ref=e385]: Documents
                - generic [ref=e386]:
                  - generic [ref=e388]:
                    - generic [ref=e389]: 45A
                    - generic [ref=e392]: Description of Goods and/or Services
                    - generic [ref=e393]: QTY:5555 UNIT COTTON AT USD:1 PER KG AS PER BENE PROFORMA INVOICE 01 DATED:25-01-2026. THIS IS DESCRIPTIONM OF GOODS THIS IS GOODS FIELD 45A LINE NUMBER 8 LAST LINE
                  - generic [ref=e395]:
                    - generic [ref=e396]: 46A
                    - generic [ref=e399]: Documents Required
                    - generic [ref=e400]: (1) COMMERCIAL INVOICE (2) ORIGINAL BILL OF LADINGS (3) CERTIFICATE OF ORIGIN
                  - generic [ref=e402]:
                    - generic [ref=e403]: 47A
                    - generic [ref=e406]: Additional Conditions
                    - generic [ref=e407]: (1) ADDITIONAL CONDITION (2) ALL DOCUMENT MUST INDICATE THID DOCUMENTARY CREDIT NUMBER
                  - generic [ref=e408]:
                    - generic [ref=e409]:
                      - generic [ref=e410]: "48"
                      - generic [ref=e411]:
                        - generic [ref=e415]: Documents to be presented within/beyond days after the date of shipment but within validity of this credit
                        - generic [ref=e416]: "15"
                        - generic [ref=e420]: Presentation Period Narrative
                        - generic [ref=e421]: "15"
                    - generic [ref=e423]:
                      - generic [ref=e427]: Incoterms
                      - generic [ref=e428]: CFR-Cost and Freight...
                - generic [ref=e429]: Instruction
                - generic [ref=e430]:
                  - generic [ref=e431]:
                    - generic [ref=e432]:
                      - generic [ref=e433]: 49G
                      - generic [ref=e434]:
                        - generic [ref=e438]: Special Payment Conditions for Beneficiary
                        - generic [ref=e439]: SPECIAL PAYMENT Conditions for Beneficiary FIELD
                    - generic [ref=e440]:
                      - generic [ref=e441]: 49H
                      - generic [ref=e445]: Special Payment Conditions for Bank Only
                      - generic [ref=e446]: SPECIAL PAYMENT FOR BANK
                  - generic [ref=e447]:
                    - generic [ref=e449]: "49"
                    - generic [ref=e450]:
                      - generic [ref=e454]: Confirmation Instructions
                      - generic [ref=e455]: Confirm
                    - generic [ref=e456]:
                      - generic [ref=e460]: Confirmation Expiry Date
                      - generic [ref=e461]: 7/30/2026
                  - generic [ref=e463]:
                    - generic [ref=e464]: 58A
                    - generic [ref=e468]: Requested Confirmation Party
                    - generic [ref=e474]: "-"
                  - link "More Information" [ref=e478] [cursor=pointer]:
                    - /url: "#"
                - generic [ref=e479]:
                  - generic [ref=e480]: Insurance
                  - generic [ref=e483]: Currently, there are no insurances linked to this contract.
              - button "Back" [ref=e486] [cursor=pointer]:
                - generic [ref=e488]: Back
              - generic [ref=e489]:
                - generic [ref=e490]: 
                - text: Displayed Local currency amount is indicative and actual amount may differ.
      - contentinfo:
        - generic:
          - generic:
            - log
  - text:    兩                                
```

# Test source

```ts
  255 |   async clickTabSwiftMessages():     Promise<void> { await this.activateTab(this.tabSwiftMessages); }
  256 |   async clickTabBanks():             Promise<void> { await this.activateTab(this.tabBanks); }
  257 |   async clickTabAssignment():        Promise<void> { await this.activateTab(this.tabAssignment); }
  258 |   async clickTabTransferredLC():     Promise<void> { await this.activateTab(this.tabTransferredLC); }
  259 | 
  260 |   private async activateTab(tab: Locator): Promise<void> {
  261 |     await tab.scrollIntoViewIfNeeded();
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
> 355 |       await expect(this.page.getByText(v, { exact: false }).first()).toBeVisible({ timeout: 10000 });
      |                                                                      ^ Error: expect(locator).toBeVisible() failed
  356 |     }
  357 |   }
  358 | 
  359 |   // ════════════════════════════════════════════════════════════════════════
  360 |   // Tab 2 — Attached Documents
  361 |   // ════════════════════════════════════════════════════════════════════════
  362 |   async assertAttachedDocsEmpty(expectedMsg: string): Promise<void> {
  363 |     await expect(this.page.getByText(expectedMsg, { exact: false }).first())
  364 |       .toBeVisible({ timeout: 10000 });
  365 |   }
  366 | 
  367 |   // ════════════════════════════════════════════════════════════════════════
  368 |   // Tab 3 — Amendments
  369 |   // ════════════════════════════════════════════════════════════════════════
  370 |   async assertAmendmentRow(num: string, amount: string, status: string): Promise<void> {
  371 |     const row = this.page.locator('tr, [role="row"]').filter({ hasText: amount }).filter({ hasText: status }).first();
  372 |     await expect(row).toBeVisible({ timeout: 10000 });
  373 |     await expect(row).toContainText(num);
  374 |   }
  375 | 
  376 |   async clickViewAmendment(num: string): Promise<void> {
  377 |     const row = this.page.locator('tr, [role="row"]').filter({ has: this.page.locator(`text=${num}`) }).first();
  378 |     await row.getByRole('link', { name: /^View$/i }).first().click();
  379 |     await this.wait.shortPause(800);
  380 |   }
  381 | 
  382 |   // ════════════════════════════════════════════════════════════════════════
  383 |   // Tab 4 — Bills
  384 |   // ════════════════════════════════════════════════════════════════════════
  385 |   async assertBillsEmpty(expectedMsg: string): Promise<void> {
  386 |     await expect(this.page.getByText(expectedMsg, { exact: false }).first())
  387 |       .toBeVisible({ timeout: 10000 });
  388 |   }
  389 | 
  390 |   async assertInitiateBillVisible(): Promise<void> {
  391 |     await expect(this.initiateBillButton).toBeVisible({ timeout: 10000 });
  392 |   }
  393 | 
  394 |   async clickInitiateBill(): Promise<void> {
  395 |     await this.initiateBillButton.scrollIntoViewIfNeeded();
  396 |     await this.initiateBillButton.click();
  397 |     await this.wait.shortPause(1500);
  398 |   }
  399 | 
  400 |   // ════════════════════════════════════════════════════════════════════════
  401 |   // Tab 5 — Charges, Commissions and Taxes
  402 |   // ════════════════════════════════════════════════════════════════════════
  403 |   async assertChargesRow(description: string, amount: string): Promise<void> {
  404 |     const row = this.rowByText(description);
  405 |     await expect(row).toBeVisible({ timeout: 10000 });
  406 |     await expect(row).toContainText(amount);
  407 |   }
  408 |   async assertTotalCharges(total: string): Promise<void> {
  409 |     await expect(this.page.getByText(new RegExp(`Total\\s*Charges`, 'i')).first()).toBeVisible({ timeout: 10000 });
  410 |     await expect(this.page.getByText(total, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  411 |   }
  412 |   async assertTotalCommission(total: string): Promise<void> {
  413 |     await expect(this.page.getByText(new RegExp(`Total\\s*Commission`, 'i')).first()).toBeVisible({ timeout: 10000 });
  414 |     await expect(this.page.getByText(total, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  415 |   }
  416 |   async assertTotalTaxes(total: string): Promise<void> {
  417 |     await expect(this.page.getByText(new RegExp(`Total\\s*Taxes`, 'i')).first()).toBeVisible({ timeout: 10000 });
  418 |     await expect(this.page.getByText(total, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  419 |   }
  420 | 
  421 |   // ════════════════════════════════════════════════════════════════════════
  422 |   // Tab 6 — SWIFT Messages
  423 |   // ════════════════════════════════════════════════════════════════════════
  424 |   async assertSwiftRow(messageId: string, type: string): Promise<void> {
  425 |     const row = this.rowByText(messageId);
  426 |     await expect(row).toBeVisible({ timeout: 10000 });
  427 |     await expect(row).toContainText(type);
  428 |   }
  429 |   async clickSwiftMessage(messageId: string): Promise<void> {
  430 |     const link = this.page.getByRole('link', { name: messageId, exact: false }).first();
  431 |     await link.click();
  432 |     await this.wait.shortPause(800);
  433 |   }
  434 | 
  435 |   // ════════════════════════════════════════════════════════════════════════
  436 |   // Tab 7 — Banks
  437 |   // ════════════════════════════════════════════════════════════════════════
  438 |   async assertAdviseThroughBank(d: { swift: string; name: string; addressFragment: string }): Promise<void> {
  439 |     for (const v of [d.swift, d.name, d.addressFragment]) {
  440 |       await expect(this.page.getByText(v, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  441 |     }
  442 |   }
  443 | 
  444 |   // ════════════════════════════════════════════════════════════════════════
  445 |   // Tab 8 — Assignment
  446 |   // ════════════════════════════════════════════════════════════════════════
  447 |   async assertAssignmentRow(d: { assigneeName: string; accountNumber: string; amount: string }): Promise<void> {
  448 |     const row = this.rowByText(d.assigneeName);
  449 |     await expect(row).toBeVisible({ timeout: 10000 });
  450 |     await expect(row).toContainText(d.accountNumber);
  451 |     await expect(row).toContainText(d.amount);
  452 |   }
  453 | 
  454 |   // ════════════════════════════════════════════════════════════════════════
  455 |   // Tab 9 — Transferred LC
```