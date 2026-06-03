# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: trade-finance\view-import-lc.spec.ts >> View Import Letter of Credit — Read-Only Maker View >> Header Summary Bar >> TC-VLC-006 @smoke  LC Reference No. displays correctly
- Location: tests\trade-finance\view-import-lc.spec.ts:132:9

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
                - tab "LC Details" [selected] [ref=e155] [cursor=pointer]:
                  - generic [ref=e157]: LC Details
                - tab "Attached Documents" [ref=e158] [cursor=pointer]:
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
              - generic [ref=e193]:
                - generic [ref=e199]: LC Details
                - button "Copy & Initiate" [ref=e202] [cursor=pointer]:
                  - generic [ref=e204]: Copy & Initiate
              - generic [ref=e206]:
                - generic [ref=e207]:
                  - generic [ref=e208]:
                    - generic [ref=e209]:
                      - generic [ref=e210]: 51A
                      - generic [ref=e211]:
                        - generic [ref=e215]: Applicant
                        - generic [ref=e217]: GULKBERG II LAHORE PAKISTAN
                      - generic [ref=e222]: Address
                      - generic [ref=e223]:
                        - generic [ref=e227]: Country
                        - generic [ref=e229]: Pakistan
                      - generic [ref=e230]:
                        - generic [ref=e234]: Date of Application
                        - generic [ref=e236]: 11/21/2025
                    - generic [ref=e237]:
                      - generic [ref=e238]: 40A
                      - generic [ref=e239]:
                        - generic [ref=e243]: Type of Documentary Credit
                        - generic [ref=e244]: Non Transferable
                        - generic [ref=e246]: Non Revolving
                      - generic [ref=e251]: LC Type
                      - generic [ref=e256]: Product
                  - generic [ref=e257]:
                    - generic [ref=e258]:
                      - generic [ref=e259]: 31D
                      - generic [ref=e261]:
                        - generic [ref=e263]:
                          - generic [ref=e267]: Date of Expiry
                          - generic [ref=e268]: 7/30/2026
                        - generic [ref=e270]:
                          - generic [ref=e274]: Place of Expiry
                          - generic [ref=e275]: PAKISTAN
                      - generic [ref=e276]:
                        - generic [ref=e277]: 31B
                        - generic [ref=e278]:
                          - generic [ref=e282]: LC Amount
                          - generic [ref=e283]: $5,555.00
                          - generic [ref=e284]: "Local Currency Equivalent : MVR7,131.23"
                    - generic [ref=e285]:
                      - generic [ref=e286]: "59"
                      - generic [ref=e287]:
                        - generic [ref=e291]: Beneficiary Name
                        - generic [ref=e293]: AGROCORP INTERNATIONAL PTE LTD
                      - generic [ref=e294]:
                        - generic [ref=e298]: Address
                        - generic [ref=e300]: 10 ANSON ROAD HEX32-03
                        - generic [ref=e302]: INTERNATIONAL PLAZA
                        - generic [ref=e304]: SINGAPORE 079903
                      - generic [ref=e305]:
                        - generic [ref=e309]: Country
                        - generic [ref=e311]: Singapore
                  - link "View Availments" [ref=e315] [cursor=pointer]:
                    - /url: "#"
                  - link "More Information" [ref=e319] [cursor=pointer]:
                    - /url: "#"
                - generic [ref=e320]: Goods and Shipment
                - generic [ref=e321]:
                  - generic [ref=e322]:
                    - generic [ref=e323]:
                      - generic [ref=e325]: 43P
                      - generic [ref=e326]:
                        - generic [ref=e330]: Partial Shipment
                        - generic [ref=e331]: Allowed
                    - generic [ref=e332]:
                      - generic [ref=e334]: 43T
                      - generic [ref=e335]:
                        - generic [ref=e339]: Transshipment
                        - generic [ref=e340]: Allowed
                  - generic [ref=e341]:
                    - generic [ref=e342]:
                      - generic [ref=e344]: 44A
                      - generic [ref=e345]:
                        - generic [ref=e349]: Place of Taking in Charge
                        - generic [ref=e350]: CHINA
                    - generic [ref=e351]:
                      - generic [ref=e353]: 44E
                      - generic [ref=e354]:
                        - generic [ref=e358]: Port of Loading/Airport of Departure
                        - generic [ref=e359]: ANY PORT IN CHINA
                  - generic [ref=e360]:
                    - generic [ref=e361]:
                      - generic [ref=e363]: 44F
                      - generic [ref=e364]:
                        - generic [ref=e368]: Port of Discharge/Airport of Destination
                        - generic [ref=e369]: ANY PORT IN SINGAPORE
                    - generic [ref=e371]:
                      - generic [ref=e373]: 44B
                      - generic [ref=e377]: Place of Final Destination/For Transportation
                      - generic [ref=e378]: PAKISTAN
                  - generic [ref=e379]:
                    - generic [ref=e381]: 44C/44D
                    - generic [ref=e383]:
                      - generic [ref=e387]: Shipment
                      - generic [ref=e388]: Date
                    - generic [ref=e390]:
                      - generic [ref=e394]: Latest Shipment Date
                      - generic [ref=e395]: 6/30/2026
                - link "More Information" [ref=e399] [cursor=pointer]:
                  - /url: "#"
                - generic [ref=e400]: Documents
                - generic [ref=e401]:
                  - generic "Document Table" [ref=e405]:
                    - application "Document Table" [ref=e407]:
                      - rowgroup [ref=e413]:
                        - row "Document Name Original Copies Clause" [ref=e414]:
                          - columnheader "Document Name" [ref=e415]:
                            - generic [ref=e417]: Document Name
                          - columnheader "Original" [ref=e418]:
                            - generic [ref=e420]: Original
                          - columnheader "Copies" [ref=e421]:
                            - generic [ref=e423]: Copies
                          - columnheader "Clause" [ref=e424]:
                            - generic [ref=e426]: Clause
                      - rowgroup [ref=e427]:
                        - row "47A 0/0 View" [ref=e428]:
                          - cell "47A" [ref=e429]
                          - cell "0/0" [ref=e430]
                          - cell [ref=e431]
                          - cell "View" [ref=e432]:
                            - link "View" [ref=e433] [cursor=pointer]:
                              - /url: "#"
                        - row "46A 0/0 View" [ref=e434]:
                          - cell "46A" [ref=e435]
                          - cell "0/0" [ref=e436]
                          - cell [ref=e437]
                          - cell "View" [ref=e438]:
                            - link "View" [ref=e439] [cursor=pointer]:
                              - /url: "#"
                        - row "45A 0/0 View" [ref=e440]:
                          - cell "45A" [ref=e441]
                          - cell "0/0" [ref=e442]
                          - cell [ref=e443]
                          - cell "View" [ref=e444]:
                            - link "View" [ref=e445] [cursor=pointer]:
                              - /url: "#"
                        - row "48 0/0 View" [ref=e446]:
                          - cell "48" [ref=e447]
                          - cell "0/0" [ref=e448]
                          - cell [ref=e449]
                          - cell "View" [ref=e450]:
                            - link "View" [ref=e451] [cursor=pointer]:
                              - /url: "#"
                    - status [ref=e452]
                    - generic [ref=e457]: Select Row
                  - link "More Information" [ref=e463] [cursor=pointer]:
                    - /url: "#"
                - generic [ref=e464]: Instruction
                - generic [ref=e465]:
                  - generic [ref=e466]:
                    - generic [ref=e467]:
                      - generic [ref=e468]: 49G
                      - generic [ref=e469]:
                        - generic [ref=e473]: Special Payment Conditions for Beneficiary
                        - generic [ref=e474]: SPECIAL PAYMENT Conditions for Beneficiary FIELD
                    - generic [ref=e475]:
                      - generic [ref=e476]: 49H
                      - generic [ref=e480]: Special Payment Conditions for Bank Only
                      - generic [ref=e481]: SPECIAL PAYMENT FOR BANK
                  - generic [ref=e482]:
                    - generic [ref=e484]: "49"
                    - generic [ref=e485]:
                      - generic [ref=e489]: Confirmation Instructions
                      - generic [ref=e490]: Confirm
                    - generic [ref=e491]:
                      - generic [ref=e495]: Confirmation Expiry Date
                      - generic [ref=e496]: 7/30/2026
                  - generic [ref=e498]:
                    - generic [ref=e499]: 58A
                    - generic [ref=e503]: Requested Confirmation Party
                    - generic [ref=e509]: "-"
                  - link "More Information" [ref=e513] [cursor=pointer]:
                    - /url: "#"
              - button "Back" [ref=e516] [cursor=pointer]:
                - generic [ref=e518]: Back
              - generic [ref=e519]:
                - generic [ref=e520]: 
                - text: Displayed Local currency amount is indicative and actual amount may differ.
      - contentinfo:
        - generic:
          - generic:
            - log
  - text:    兩                                
```

# Test source

```ts
  35  | import { ViewImportLcFlowPage } from '@pages/trade-finance/ViewImportLcFlowPage';
  36  | 
  37  | /** Shared setup — login + open the View Import LC listing. */
  38  | async function loginAndOpenListing(page: any): Promise<{
  39  |   view: ViewImportLcFlowPage;
  40  |   dash: DashboardPage;
  41  | }> {
  42  |   const loginPage = new LoginPage(page);
  43  |   const dash      = new DashboardPage(page);
  44  |   const view      = new ViewImportLcFlowPage(page);
  45  | 
  46  |   await loginPage.navigate();
  47  |   await loginPage.login(LC_TEST_DATA.username, LC_TEST_DATA.password);
  48  |   await dash.waitForDashboard();
  49  |   await dash.navigateToViewImportLC();
  50  |   await view.assertOnListingPage();
  51  |   return { view, dash };
  52  | }
  53  | 
  54  | /** Shared setup — login → listing → open the default LC detail page. */
  55  | async function loginAndOpenLcDetail(
  56  |   page: any,
  57  |   lcRef: string = VIEW_LC_TEST_DATA.listLcToOpen,
  58  | ): Promise<{ view: ViewImportLcFlowPage; dash: DashboardPage }> {
  59  |   const ctx = await loginAndOpenListing(page);
  60  |   await ctx.view.filterByLcNumber(lcRef);
  61  |   await ctx.view.openLcByNumber(lcRef);
  62  |   return ctx;
  63  | }
  64  | 
  65  | test.describe('View Import Letter of Credit — Read-Only Maker View', () => {
  66  |   // No `mode: 'serial'` — every test logs in fresh, so a transient
  67  |   // page.goto timeout in one test must not skip the other 56.
  68  |   // playwright.config.ts pins workers:1, fullyParallel:false, so tests
  69  |   // already execute sequentially without serial-mode's cascade.
  70  | 
  71  |   // One auto-retry locally to absorb the occasional OBDX network blip
  72  |   // (env page.goto sometimes exceeds 60s on first try).
  73  |   test.describe.configure({ retries: 1 });
  74  | 
  75  |   // ══════════════════════════════════════════════════════════════════════
  76  |   // ■ List Page
  77  |   // ══════════════════════════════════════════════════════════════════════
  78  |   test.describe('List Page', () => {
  79  | 
  80  |     test('TC-VLC-001 @smoke  Open View Import LC via Toggle Menu', async ({ page }) => {
  81  |       const { view } = await loginAndOpenListing(page);
  82  |       await view.assertOnListingPage();
  83  |       expect(page.url()).toMatch(/view-import-lc|view-lc/i);
  84  |     });
  85  | 
  86  |     test('TC-VLC-002 @regression  Mandatory columns are present', async ({ page }) => {
  87  |       await loginAndOpenListing(page);
  88  |       for (const col of ['LC Number', 'Applicant', 'Beneficiary', 'LC Amount', 'Outstanding', 'Issue Date', 'Date of Expiry', 'LC Status']) {
  89  |         await expect(page.getByText(new RegExp(col, 'i')).first()).toBeVisible({ timeout: 10000 });
  90  |       }
  91  |     });
  92  | 
  93  |     test('TC-VLC-003 @regression  Filter by Related Party combobox', async ({ page }) => {
  94  |       const { view } = await loginAndOpenListing(page);
  95  |       await view.selectFirstRelatedParty();
  96  |       await view.clickApplyFilter();
  97  |       // No JS error and listing remains rendered.
  98  |       await view.assertOnListingPage();
  99  |     });
  100 | 
  101 |     test('TC-VLC-004 @smoke  Search LC by LC Number text box', async ({ page }) => {
  102 |       const { view } = await loginAndOpenListing(page);
  103 |       await view.filterByLcNumber(VIEW_LC_TEST_DATA.listLcToOpen);
  104 |       await expect(page.getByRole('link', { name: VIEW_LC_TEST_DATA.listLcToOpen, exact: false }).first())
  105 |         .toBeVisible({ timeout: 10000 });
  106 |     });
  107 | 
  108 |     test('TC-VLC-005 @smoke  Open LC detail by clicking LC Number link', async ({ page }) => {
  109 |       const { view } = await loginAndOpenListing(page);
  110 |       await view.filterByLcNumber(VIEW_LC_TEST_DATA.listLcToOpen);
  111 |       await view.openLcByNumber(VIEW_LC_TEST_DATA.listLcToOpen);
  112 |       expect(page.url()).toMatch(/view-lc/i);
  113 |     });
  114 | 
  115 |     test('TC-VLC-N01 @regression  Filter with non-existent LC shows empty state', async ({ page }) => {
  116 |       const { view } = await loginAndOpenListing(page);
  117 |       await view.filterByLcNumber(VIEW_LC_TEST_DATA.nonExistentLcSearch);
  118 |       // Some builds show "No records to display"; others render an empty body.
  119 |       const noRecords = page.getByText(/No records|No data found|No records found/i).first();
  120 |       const lcLink    = page.getByRole('link', { name: VIEW_LC_TEST_DATA.nonExistentLcSearch, exact: false }).first();
  121 |       const isEmpty   = await noRecords.isVisible().catch(() => false);
  122 |       const hasLink   = await lcLink.isVisible().catch(() => false);
  123 |       expect(isEmpty || !hasLink).toBeTruthy();
  124 |     });
  125 |   });
  126 | 
  127 |   // ══════════════════════════════════════════════════════════════════════
  128 |   // ■ Header Summary Bar
  129 |   // ══════════════════════════════════════════════════════════════════════
  130 |   test.describe('Header Summary Bar', () => {
  131 | 
  132 |     test('TC-VLC-006 @smoke  LC Reference No. displays correctly', async ({ page }) => {
  133 |       const { view } = await loginAndOpenLcDetail(page);
  134 |       const ref = await view.readHeaderLcReference();
> 135 |       expect(ref).toBe(VIEW_LC_TEST_DATA.lcReference);
      |                   ^ Error: expect(received).toBe(expected) // Object.is equality
  136 |       await view.assertHeaderLcReferenceIsReadonly();
  137 |     });
  138 | 
  139 |     test('TC-VLC-007 @regression  OBDX Reference Number displays', async ({ page }) => {
  140 |       const { view } = await loginAndOpenLcDetail(page);
  141 |       const ref = await view.readHeaderObdxReference();
  142 |       expect(ref).toBe(VIEW_LC_TEST_DATA.obdxReference);
  143 |     });
  144 | 
  145 |     test('TC-VLC-008 @regression  Product displays', async ({ page }) => {
  146 |       const { view } = await loginAndOpenLcDetail(page);
  147 |       const prod = await view.readHeaderProduct();
  148 |       expect(prod).toBe(VIEW_LC_TEST_DATA.product);
  149 |     });
  150 | 
  151 |     test('TC-VLC-009 @smoke  LC Amount displays with currency formatting', async ({ page }) => {
  152 |       const { view } = await loginAndOpenLcDetail(page);
  153 |       const amt = await view.readHeaderLcAmount();
  154 |       expect(amt).toBe(VIEW_LC_TEST_DATA.lcAmount);
  155 |     });
  156 | 
  157 |     test('TC-VLC-010 @regression  Date of Expiry displays', async ({ page }) => {
  158 |       const { view } = await loginAndOpenLcDetail(page);
  159 |       const exp = await view.readHeaderDateOfExpiry();
  160 |       expect(exp).toBe(VIEW_LC_TEST_DATA.dateOfExpiry);
  161 |     });
  162 | 
  163 |     test('TC-VLC-011 @smoke  Status badge "Active" displays', async ({ page }) => {
  164 |       const { view } = await loginAndOpenLcDetail(page);
  165 |       await view.assertHeaderStatusBadge(VIEW_LC_TEST_DATA.status);
  166 |     });
  167 |   });
  168 | 
  169 |   // ══════════════════════════════════════════════════════════════════════
  170 |   // ■ Tab Navigation
  171 |   // ══════════════════════════════════════════════════════════════════════
  172 |   test.describe('Tab Navigation', () => {
  173 | 
  174 |     test('TC-VLC-012 @smoke  All nine tabs present', async ({ page }) => {
  175 |       const { view } = await loginAndOpenLcDetail(page);
  176 |       await view.assertAllTabsVisible();
  177 |     });
  178 | 
  179 |     test('TC-VLC-013 @regression  Switch tabs by clicking each label', async ({ page }) => {
  180 |       const { view } = await loginAndOpenLcDetail(page);
  181 |       for (const fn of [
  182 |         view.clickTabLcDetails, view.clickTabAttachedDocuments, view.clickTabAmendments,
  183 |         view.clickTabBills, view.clickTabCCT, view.clickTabSwiftMessages,
  184 |         view.clickTabBanks, view.clickTabAssignment, view.clickTabTransferredLC,
  185 |       ]) {
  186 |         await fn.call(view);
  187 |       }
  188 |     });
  189 | 
  190 |     test('TC-VLC-014 @regression  Navigate tabs via Previous/Next buttons', async ({ page }) => {
  191 |       const { view } = await loginAndOpenLcDetail(page);
  192 |       // Forward — 8 advances should reach Transferred LC.
  193 |       for (let i = 0; i < 8; i++) await view.clickNextTab();
  194 |       // Reverse — 8 retreats should land back on LC Details.
  195 |       for (let i = 0; i < 8; i++) await view.clickPreviousTab();
  196 |     });
  197 |   });
  198 | 
  199 |   // ══════════════════════════════════════════════════════════════════════
  200 |   // ■ Tab 1 — LC Details
  201 |   // ══════════════════════════════════════════════════════════════════════
  202 |   test.describe('Tab 1 — LC Details', () => {
  203 | 
  204 |     test('TC-VLC-015 @smoke  51A Applicant block displays', async ({ page }) => {
  205 |       const { view } = await loginAndOpenLcDetail(page);
  206 |       await view.clickTabLcDetails();
  207 |       await view.assertApplicantBlock(VIEW_LC_TEST_DATA.applicantName, VIEW_LC_TEST_DATA.applicantAddress2);
  208 |     });
  209 | 
  210 |     test('TC-VLC-016 @regression  40A Type of Documentary Credit block displays', async ({ page }) => {
  211 |       const { view } = await loginAndOpenLcDetail(page);
  212 |       await view.clickTabLcDetails();
  213 |       await view.assert40ABlock(VIEW_LC_TEST_DATA.typeOfDocCredit, VIEW_LC_TEST_DATA.revolvingType);
  214 |     });
  215 | 
  216 |     test('TC-VLC-017 @regression  31D Date & Place of Expiry block displays', async ({ page }) => {
  217 |       const { view } = await loginAndOpenLcDetail(page);
  218 |       await view.clickTabLcDetails();
  219 |       await view.assert31DBlock(VIEW_LC_TEST_DATA.placeOfExpiry, VIEW_LC_TEST_DATA.dateOfExpiry);
  220 |     });
  221 | 
  222 |     test('TC-VLC-018 @regression  31B LC Amount matches header', async ({ page }) => {
  223 |       const { view } = await loginAndOpenLcDetail(page);
  224 |       await view.clickTabLcDetails();
  225 |       // Body and header should both show the same amount string.
  226 |       await expect(page.getByText(VIEW_LC_TEST_DATA.lcAmount, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  227 |     });
  228 | 
  229 |     test('TC-VLC-019 @smoke  59 Beneficiary block displays', async ({ page }) => {
  230 |       const { view } = await loginAndOpenLcDetail(page);
  231 |       await view.clickTabLcDetails();
  232 |       await view.assertBeneficiaryBlock({
  233 |         name:    VIEW_LC_TEST_DATA.beneficiaryName,
  234 |         addr1:   VIEW_LC_TEST_DATA.beneficiaryAddress1,
  235 |         city:    VIEW_LC_TEST_DATA.beneficiaryCity,
```