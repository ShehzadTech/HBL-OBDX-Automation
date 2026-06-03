# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: trade-finance\view-import-lc.spec.ts >> View Import Letter of Credit — Read-Only Maker View >> Tab 2 — Attached Documents >> TC-VLC-026 @regression  "No documents attached" empty state
- Location: tests\trade-finance\view-import-lc.spec.ts:306:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Currently no documents attached to this contract').first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByText('Currently no documents attached to this contract').first()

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
              - generic [ref=e59]: GULKBERG II LAHORE PAKISTAN |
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
                - tab "Attached Documents" [active] [selected] [ref=e158] [cursor=pointer]:
                  - generic [ref=e160]: Attached Documents
                - tab "Amendments" [ref=e161] [cursor=pointer]:
                  - generic [ref=e163]: Amendments
                - tab "Bills" [ref=e164] [cursor=pointer]:
                  - generic [ref=e166]: Bills
                - tab "Shipping Guarantee" [ref=e167] [cursor=pointer]:
                  - generic [ref=e169]: Shipping Guarantee
                - tab "Linkages" [ref=e170] [cursor=pointer]:
                  - generic [ref=e172]: Linkages
                - tab "Charges, Commissions and Taxes" [ref=e173] [cursor=pointer]:
                  - generic [ref=e175]: Charges, Commissions and Taxes
                - tab "SWIFT Messages" [ref=e176] [cursor=pointer]:
                  - generic [ref=e178]: SWIFT Messages
                - tab "Banks" [ref=e179] [cursor=pointer]:
                  - generic [ref=e181]: Banks
                - tab "Assignment" [ref=e182] [cursor=pointer]:
                  - generic [ref=e184]: Assignment
                - tab "Transferred LC" [ref=e185] [cursor=pointer]:
                  - generic [ref=e187]: Transferred LC
              - text: 
            - generic [ref=e189]:
              - generic [ref=e199]: Attached Documents
              - generic "Attached Documents" [ref=e209]:
                - application "Attached Documents" [ref=e211]:
                  - rowgroup [ref=e218]:
                    - row "Sr. No Document Id Document Category Document Type Remarks" [ref=e219]:
                      - columnheader "Sr. No" [ref=e220]:
                        - generic [ref=e221]:
                          - generic [ref=e222]: Sr. No
                          - generic [ref=e224]: 
                      - columnheader "Document Id" [ref=e225]:
                        - generic [ref=e226]:
                          - generic [ref=e227]: Document Id
                          - generic [ref=e229]: 
                      - columnheader "Document Category" [ref=e230]:
                        - generic [ref=e231]:
                          - generic [ref=e232]: Document Category
                          - generic [ref=e234]: 
                      - columnheader "Document Type" [ref=e235]:
                        - generic [ref=e236]:
                          - generic [ref=e237]: Document Type
                          - generic [ref=e239]: 
                      - columnheader "Remarks" [ref=e240]:
                        - generic [ref=e241]:
                          - generic [ref=e242]: Remarks
                          - generic [ref=e244]: 
                  - rowgroup [ref=e245]:
                    - row "1 Document Id 4034d9****f8 ISS001 application/pdf ILC-ACK TO APPLICANT" [ref=e246]:
                      - cell "1" [ref=e247]:
                        - generic [ref=e248]: "1"
                      - cell "Document Id 4034d9****f8" [ref=e249]:
                        - link "Document Id 4034d9****f8" [ref=e250] [cursor=pointer]:
                          - /url: "#"
                          - text: 4034d9****f8
                      - cell "ISS001" [ref=e251]:
                        - generic [ref=e252]: ISS001
                      - cell "application/pdf" [ref=e253]:
                        - generic [ref=e254]: application/pdf
                      - cell "ILC-ACK TO APPLICANT" [ref=e255]:
                        - generic [ref=e256]: ILC-ACK TO APPLICANT
                    - row "2 Document Id 4034d9****f8 CLM001 application/pdf Customer Advice" [ref=e257]:
                      - cell "2" [ref=e258]:
                        - generic [ref=e259]: "2"
                      - cell "Document Id 4034d9****f8" [ref=e260]:
                        - link "Document Id 4034d9****f8" [ref=e261] [cursor=pointer]:
                          - /url: "#"
                          - text: 4034d9****f8
                      - cell "CLM001" [ref=e262]:
                        - generic [ref=e263]: CLM001
                      - cell "application/pdf" [ref=e264]:
                        - generic [ref=e265]: application/pdf
                      - cell "Customer Advice" [ref=e266]:
                        - generic [ref=e267]: Customer Advice
                    - row "3 Document Id 4034d9****f8 ISS001 application/pdf Customer Advice" [ref=e268]:
                      - cell "3" [ref=e269]:
                        - generic [ref=e270]: "3"
                      - cell "Document Id 4034d9****f8" [ref=e271]:
                        - link "Document Id 4034d9****f8" [ref=e272] [cursor=pointer]:
                          - /url: "#"
                          - text: 4034d9****f8
                      - cell "ISS001" [ref=e273]:
                        - generic [ref=e274]: ISS001
                      - cell "application/pdf" [ref=e275]:
                        - generic [ref=e276]: application/pdf
                      - cell "Customer Advice" [ref=e277]:
                        - generic [ref=e278]: Customer Advice
                    - row "4 Document Id 4034d9****f8 ADJ001 application/pdf Customer Advice" [ref=e279]:
                      - cell "4" [ref=e280]:
                        - generic [ref=e281]: "4"
                      - cell "Document Id 4034d9****f8" [ref=e282]:
                        - link "Document Id 4034d9****f8" [ref=e283] [cursor=pointer]:
                          - /url: "#"
                          - text: 4034d9****f8
                      - cell "ADJ001" [ref=e284]:
                        - generic [ref=e285]: ADJ001
                      - cell "application/pdf" [ref=e286]:
                        - generic [ref=e287]: application/pdf
                      - cell "Customer Advice" [ref=e288]:
                        - generic [ref=e289]: Customer Advice
                    - row "5 Document Id 4034d9****f8 CLM001 application/pdf TR LODGEMENT" [ref=e290]:
                      - cell "5" [ref=e291]:
                        - generic [ref=e292]: "5"
                      - cell "Document Id 4034d9****f8" [ref=e293]:
                        - link "Document Id 4034d9****f8" [ref=e294] [cursor=pointer]:
                          - /url: "#"
                          - text: 4034d9****f8
                      - cell "CLM001" [ref=e295]:
                        - generic [ref=e296]: CLM001
                      - cell "application/pdf" [ref=e297]:
                        - generic [ref=e298]: application/pdf
                      - cell "TR LODGEMENT" [ref=e299]:
                        - generic [ref=e300]: TR LODGEMENT
                    - row "6 Document Id 4034d9****f8 CLM001 application/pdf POSTINGS FOR THIS EVENT" [ref=e301]:
                      - cell "6" [ref=e302]:
                        - generic [ref=e303]: "6"
                      - cell "Document Id 4034d9****f8" [ref=e304]:
                        - link "Document Id 4034d9****f8" [ref=e305] [cursor=pointer]:
                          - /url: "#"
                          - text: 4034d9****f8
                      - cell "CLM001" [ref=e306]:
                        - generic [ref=e307]: CLM001
                      - cell "application/pdf" [ref=e308]:
                        - generic [ref=e309]: application/pdf
                      - cell "POSTINGS FOR THIS EVENT" [ref=e310]:
                        - generic [ref=e311]: POSTINGS FOR THIS EVENT
                    - row "7 Document Id 4034d9****f8 ISS001 application/pdf POSTINGS FOR THIS EVENT" [ref=e312]:
                      - cell "7" [ref=e313]:
                        - generic [ref=e314]: "7"
                      - cell "Document Id 4034d9****f8" [ref=e315]:
                        - link "Document Id 4034d9****f8" [ref=e316] [cursor=pointer]:
                          - /url: "#"
                          - text: 4034d9****f8
                      - cell "ISS001" [ref=e317]:
                        - generic [ref=e318]: ISS001
                      - cell "application/pdf" [ref=e319]:
                        - generic [ref=e320]: application/pdf
                      - cell "POSTINGS FOR THIS EVENT" [ref=e321]:
                        - generic [ref=e322]: POSTINGS FOR THIS EVENT
                    - row "8 Document Id 4034d9****f8 CLM001 application/pdf REJECT NOTICE" [ref=e323]:
                      - cell "8" [ref=e324]:
                        - generic [ref=e325]: "8"
                      - cell "Document Id 4034d9****f8" [ref=e326]:
                        - link "Document Id 4034d9****f8" [ref=e327] [cursor=pointer]:
                          - /url: "#"
                          - text: 4034d9****f8
                      - cell "CLM001" [ref=e328]:
                        - generic [ref=e329]: CLM001
                      - cell "application/pdf" [ref=e330]:
                        - generic [ref=e331]: application/pdf
                      - cell "REJECT NOTICE" [ref=e332]:
                        - generic [ref=e333]: REJECT NOTICE
                    - row "9 Document Id 4034d9****f8 CLM001 application/pdf DISCREPANCY MEMO TO APPLICANT" [ref=e334]:
                      - cell "9" [ref=e335]:
                        - generic [ref=e336]: "9"
                      - cell "Document Id 4034d9****f8" [ref=e337]:
                        - link "Document Id 4034d9****f8" [ref=e338] [cursor=pointer]:
                          - /url: "#"
                          - text: 4034d9****f8
                      - cell "CLM001" [ref=e339]:
                        - generic [ref=e340]: CLM001
                      - cell "application/pdf" [ref=e341]:
                        - generic [ref=e342]: application/pdf
                      - cell "DISCREPANCY MEMO TO APPLICANT" [ref=e343]:
                        - generic [ref=e344]: DISCREPANCY MEMO TO APPLICANT
                    - row "10 Document Id 4034d9****f8 CLM001 application/pdf Docs Reject" [ref=e345]:
                      - cell "10" [ref=e346]:
                        - generic [ref=e347]: "10"
                      - cell "Document Id 4034d9****f8" [ref=e348]:
                        - link "Document Id 4034d9****f8" [ref=e349] [cursor=pointer]:
                          - /url: "#"
                          - text: 4034d9****f8
                      - cell "CLM001" [ref=e350]:
                        - generic [ref=e351]: CLM001
                      - cell "application/pdf" [ref=e352]:
                        - generic [ref=e353]: application/pdf
                      - cell "Docs Reject" [ref=e354]:
                        - generic [ref=e355]: Docs Reject
                    - row "11 Document Id 4034d9****f8 ADJ001 application/pdf Posting List" [ref=e356]:
                      - cell "11" [ref=e357]:
                        - generic [ref=e358]: "11"
                      - cell "Document Id 4034d9****f8" [ref=e359]:
                        - link "Document Id 4034d9****f8" [ref=e360] [cursor=pointer]:
                          - /url: "#"
                          - text: 4034d9****f8
                      - cell "ADJ001" [ref=e361]:
                        - generic [ref=e362]: ADJ001
                      - cell "application/pdf" [ref=e363]:
                        - generic [ref=e364]: application/pdf
                      - cell "Posting List" [ref=e365]:
                        - generic [ref=e366]: Posting List
                - status [ref=e367]
                - generic [ref=e372]: Select Row
              - button "Back" [ref=e377] [cursor=pointer]:
                - generic [ref=e379]: Back
              - generic [ref=e380]:
                - generic [ref=e381]: 
                - text: Displayed Local currency amount is indicative and actual amount may differ.
      - contentinfo:
        - generic:
          - generic:
            - log
  - text:    兩                                
```

# Test source

```ts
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
  362 |   async assertAttachedDocsEmpty(expectedMsg: string): Promise<void> {
  363 |     await expect(this.page.getByText(expectedMsg, { exact: false }).first())
> 364 |       .toBeVisible({ timeout: 10000 });
      |        ^ Error: expect(locator).toBeVisible() failed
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
  456 |   // ════════════════════════════════════════════════════════════════════════
  457 |   async assertTransferredLcRow(d: { lcNumber: string; dateOfTransfer: string; dateOfExpiry: string; lcAmount: string }): Promise<void> {
  458 |     const row = this.page.locator('tr, [role="row"]').filter({ hasText: d.lcNumber }).first();
  459 |     await expect(row).toBeVisible({ timeout: 10000 });
  460 |     await expect(row).toContainText(d.lcAmount);
  461 |   }
  462 | 
  463 |   // ════════════════════════════════════════════════════════════════════════
  464 |   // Common actions
```