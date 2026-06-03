# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: trade-finance\view-import-lc.spec.ts >> View Import Letter of Credit — Read-Only Maker View >> Business Scenarios >> TC-VBS-001 @smoke  Treasury reviews Active LC before bill initiation
- Location: tests\trade-finance\view-import-lc.spec.ts:490:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "ILC34970496526SG"
Received: ""
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
                - tab "LC Details" [selected] [ref=e155] [cursor=pointer]:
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
  393 |   // ══════════════════════════════════════════════════════════════════════
  394 |   // ■ Tab 6 — SWIFT Messages
  395 |   // ══════════════════════════════════════════════════════════════════════
  396 |   test.describe('Tab 6 — SWIFT Messages', () => {
  397 | 
  398 |     test('TC-VLC-035 @regression  SWIFT table column headers', async ({ page }) => {
  399 |       const { view } = await loginAndOpenLcDetail(page);
  400 |       await view.clickTabSwiftMessages();
  401 |       for (const col of ['Sr No', 'Message ID', 'Direction', 'Date', 'Description', 'Sending/Receiving Bank', 'Message Type']) {
  402 |         await expect(page.getByText(new RegExp(col, 'i')).first()).toBeVisible({ timeout: 10000 });
  403 |       }
  404 |     });
  405 | 
  406 |     test('TC-VLC-036 @smoke  Four message rows displayed', async ({ page }) => {
  407 |       const { view } = await loginAndOpenLcDetail(page);
  408 |       await view.clickTabSwiftMessages();
  409 |       for (const m of VIEW_LC_TEST_DATA.swiftMessages) {
  410 |         await view.assertSwiftRow(m.messageId, m.type);
  411 |       }
  412 |     });
  413 | 
  414 |     test('TC-VLC-037 @regression  Message ID link opens detail', async ({ page }) => {
  415 |       const { view } = await loginAndOpenLcDetail(page);
  416 |       await view.clickTabSwiftMessages();
  417 |       try {
  418 |         await view.clickSwiftMessage(VIEW_LC_TEST_DATA.swiftMessages[0].messageId);
  419 |         await expect(page.getByText(/SWIFT Message|MT 700|MT 707|Message Body/i).first())
  420 |           .toBeVisible({ timeout: 10000 });
  421 |       } catch {
  422 |         test.info().annotations.push({ type: 'note', description: 'SWIFT message detail not exposed in this build.' });
  423 |       }
  424 |     });
  425 |   });
  426 | 
  427 |   // ══════════════════════════════════════════════════════════════════════
  428 |   // ■ Tab 7 — Banks
  429 |   // ══════════════════════════════════════════════════════════════════════
  430 |   test.describe('Tab 7 — Banks', () => {
  431 | 
  432 |     test('TC-VLC-038 @regression  Advise Through Bank block displays', async ({ page }) => {
  433 |       const { view } = await loginAndOpenLcDetail(page);
  434 |       await view.clickTabBanks();
  435 |       await view.assertAdviseThroughBank({
  436 |         swift:           VIEW_LC_TEST_DATA.adviseThroughBank.swift,
  437 |         name:            VIEW_LC_TEST_DATA.adviseThroughBank.name,
  438 |         addressFragment: VIEW_LC_TEST_DATA.adviseThroughBank.address,
  439 |       });
  440 |     });
  441 |   });
  442 | 
  443 |   // ══════════════════════════════════════════════════════════════════════
  444 |   // ■ Tab 8 — Assignment
  445 |   // ══════════════════════════════════════════════════════════════════════
  446 |   test.describe('Tab 8 — Assignment', () => {
  447 | 
  448 |     test('TC-VLC-039 @regression  Assignment row displays', async ({ page }) => {
  449 |       const { view } = await loginAndOpenLcDetail(page);
  450 |       await view.clickTabAssignment();
  451 |       await view.assertAssignmentRow(VIEW_LC_TEST_DATA.assignment);
  452 |     });
  453 |   });
  454 | 
  455 |   // ══════════════════════════════════════════════════════════════════════
  456 |   // ■ Tab 9 — Transferred LC
  457 |   // ══════════════════════════════════════════════════════════════════════
  458 |   test.describe('Tab 9 — Transferred LC', () => {
  459 | 
  460 |     test('TC-VLC-040 @regression  Transferred LC row displays', async ({ page }) => {
  461 |       const { view } = await loginAndOpenLcDetail(page);
  462 |       await view.clickTabTransferredLC();
  463 |       await view.assertTransferredLcRow(VIEW_LC_TEST_DATA.transferredLc);
  464 |     });
  465 |   });
  466 | 
  467 |   // ══════════════════════════════════════════════════════════════════════
  468 |   // ■ Common Actions
  469 |   // ══════════════════════════════════════════════════════════════════════
  470 |   test.describe('Common Actions', () => {
  471 | 
  472 |     test('TC-VLC-041 @regression  Back button returns to listing', async ({ page }) => {
  473 |       const { view } = await loginAndOpenLcDetail(page);
  474 |       await view.clickBack();
  475 |       expect(page.url()).toMatch(/view-import-lc/i);
  476 |     });
  477 | 
  478 |     test('TC-VLC-N02 @regression  Screen is read-only — no editable form inputs', async ({ page }) => {
  479 |       const { view } = await loginAndOpenLcDetail(page);
  480 |       await view.clickTabLcDetails();
  481 |       await view.assertScreenIsReadOnly();
  482 |     });
  483 |   });
  484 | 
  485 |   // ══════════════════════════════════════════════════════════════════════
  486 |   // ■ Business Scenarios — View Import LC
  487 |   // ══════════════════════════════════════════════════════════════════════
  488 |   test.describe('Business Scenarios', () => {
  489 | 
  490 |     test('TC-VBS-001 @smoke  Treasury reviews Active LC before bill initiation', async ({ page }) => {
  491 |       const { view } = await loginAndOpenLcDetail(page);
  492 |       await test.step('Verify header summary', async () => {
> 493 |         expect(await view.readHeaderLcReference()).toBe(VIEW_LC_TEST_DATA.lcReference);
      |                                                    ^ Error: expect(received).toBe(expected) // Object.is equality
  494 |         expect(await view.readHeaderLcAmount()).toBe(VIEW_LC_TEST_DATA.lcAmount);
  495 |         expect(await view.readHeaderDateOfExpiry()).toBe(VIEW_LC_TEST_DATA.dateOfExpiry);
  496 |       });
  497 |       await test.step('Read CCT totals', async () => {
  498 |         await view.clickTabCCT();
  499 |         await view.assertTotalCharges(VIEW_LC_TEST_DATA.totalCharges);
  500 |         await view.assertTotalCommission(VIEW_LC_TEST_DATA.totalCommission);
  501 |         await view.assertTotalTaxes(VIEW_LC_TEST_DATA.totalTaxes);
  502 |       });
  503 |     });
  504 | 
  505 |     test('TC-VBS-002 @regression  Compliance auditor reviews CCT split', async ({ page }) => {
  506 |       const { view } = await loginAndOpenLcDetail(page);
  507 |       await view.clickTabCCT();
  508 |       for (const c of VIEW_LC_TEST_DATA.charges) {
  509 |         await view.assertChargesRow(c.description, c.amount);
  510 |         await expect(page.getByText(c.account, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  511 |       }
  512 |     });
  513 | 
  514 |     test('TC-VBS-003 @regression  Operations user reviews SWIFT message trail', async ({ page }) => {
  515 |       const { view } = await loginAndOpenLcDetail(page);
  516 |       await view.clickTabSwiftMessages();
  517 |       // Newest is type 707 (Amendment); oldest is type 700 (L/C instrument).
  518 |       await view.assertSwiftRow('2452061271927784', '707');
  519 |       await view.assertSwiftRow('2262019672343314', '700');
  520 |     });
  521 | 
  522 |     test('TC-VBS-004 @smoke  Trade officer verifies amendment history', async ({ page }) => {
  523 |       const { view } = await loginAndOpenLcDetail(page);
  524 |       await view.clickTabAmendments();
  525 |       await view.assertAmendmentRow('1', '£912,456.00', 'Accepted');
  526 |       await view.assertAmendmentRow('2', '£912,456.00', 'Rejected');
  527 |     });
  528 | 
  529 |     test('TC-VBS-005 @smoke  User initiates a Bill from View page', async ({ page }) => {
  530 |       const { view } = await loginAndOpenLcDetail(page);
  531 |       await view.clickTabBills();
  532 |       await view.assertInitiateBillVisible();
  533 |       await view.clickInitiateBill();
  534 |       // Tolerant assertion — Initiate Bill screen launches.
  535 |       await expect(page.getByText(/Initiate Bill|Bill Details|Initiate Bill under LC/i).first())
  536 |         .toBeVisible({ timeout: 15000 });
  537 |     });
  538 | 
  539 |     test('TC-VBS-006 @regression  User reviews Transferred LC chain', async ({ page }) => {
  540 |       const { view } = await loginAndOpenLcDetail(page);
  541 |       await view.clickTabTransferredLC();
  542 |       await view.assertTransferredLcRow(VIEW_LC_TEST_DATA.transferredLc);
  543 |     });
  544 | 
  545 |     test('TC-VBS-007 @regression  User verifies bank chain across LC Details and Banks tabs', async ({ page }) => {
  546 |       const { view } = await loginAndOpenLcDetail(page);
  547 |       await test.step('LC Details — bank chain visible', async () => {
  548 |         await view.clickTabLcDetails();
  549 |         await view.assertBankChain({
  550 |           issuingSwift:             VIEW_LC_TEST_DATA.issuingBankSwift,
  551 |           issuingName:              VIEW_LC_TEST_DATA.issuingBankName,
  552 |           advisingSwift:            VIEW_LC_TEST_DATA.advisingThroughSwift,
  553 |           confirmationInstructions: VIEW_LC_TEST_DATA.confirmationInstructions,
  554 |           confirmingBankName:       VIEW_LC_TEST_DATA.confirmingBankName,
  555 |         });
  556 |       });
  557 |       await test.step('Banks tab — Advise Through Bank matches', async () => {
  558 |         await view.clickTabBanks();
  559 |         await view.assertAdviseThroughBank({
  560 |           swift:           VIEW_LC_TEST_DATA.adviseThroughBank.swift,
  561 |           name:            VIEW_LC_TEST_DATA.adviseThroughBank.name,
  562 |           addressFragment: VIEW_LC_TEST_DATA.adviseThroughBank.address,
  563 |         });
  564 |       });
  565 |     });
  566 | 
  567 |     test('TC-VBS-008 @regression  User views assignment of LC proceeds', async ({ page }) => {
  568 |       const { view } = await loginAndOpenLcDetail(page);
  569 |       await view.clickTabAssignment();
  570 |       await view.assertAssignmentRow(VIEW_LC_TEST_DATA.assignment);
  571 |     });
  572 | 
  573 |     test.fixme('TC-VBS-009 @regression  Approver uses View page to corroborate before approval', async ({ page }) => {
  574 |       // TODO: provision corpapprover/Admin@131 in the test env; then assert
  575 |       // the same read-only header & tab content as the maker view.
  576 |       void page;
  577 |     });
  578 | 
  579 |     test('TC-VBS-010 @regression  Maker copies OBDX Reference for support tracking', async ({ page }) => {
  580 |       const { view } = await loginAndOpenLcDetail(page);
  581 |       const ref = await view.readHeaderObdxReference();
  582 |       expect(ref).toBe(VIEW_LC_TEST_DATA.obdxReference);
  583 |       expect(ref.length).toBeGreaterThan(0);
  584 |     });
  585 | 
  586 |     test('TC-VBS-011 @regression  User opens amendment detail and returns', async ({ page }) => {
  587 |       const { view } = await loginAndOpenLcDetail(page);
  588 |       await view.clickTabAmendments();
  589 |       try {
  590 |         await view.clickViewAmendment(VIEW_LC_TEST_DATA.amendments[0].number);
  591 |         await view.clickBack();
  592 |         await view.clickTabAmendments();
  593 |         await view.assertAmendmentRow('1', '£912,456.00', 'Accepted');
```