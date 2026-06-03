# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: trade-finance\view-import-lc.spec.ts >> View Import Letter of Credit — Read-Only Maker View >> Tab 3 — Amendments >> TC-VLC-027 @regression  Amendments table column headers
- Location: tests\trade-finance\view-import-lc.spec.ts:318:9

# Error details

```
TimeoutError: locator.waitFor: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('[aria-label="Click here for LC Details"]').or(getByRole('tab', { name: /LC Details/i })).first() to be visible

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
            - generic:
              - heading [level=1]
      - main [ref=e58]
      - contentinfo:
        - generic:
          - generic:
            - log
  - text:    兩                                
```

# Test source

```ts
  86  | 
  87  |   private readonly prevTabButton = this.page.getByRole('button', { name: /^Previous$/i }).first();
  88  |   private readonly nextTabButton = this.page.getByRole('button', { name: /^Next$/i }).first();
  89  | 
  90  |   // ────────────────────────────────────────────────────────────────────────
  91  |   // Common action buttons
  92  |   // ────────────────────────────────────────────────────────────────────────
  93  |   private readonly backButton          = this.page.getByRole('button', { name: /^Back$/i }).first();
  94  |   private readonly initiateBillButton  = this.page.getByRole('button', { name: /^Initiate Bill$/i }).first()
  95  |                                               .or(this.page.locator('button').filter({ hasText: /^Initiate Bill$/i }).first());
  96  |   private readonly viewAvailmentsLink  = this.page.getByRole('link',   { name: /View Availments/i }).first();
  97  |   private readonly moreInformationLink = this.page.getByRole('link',   { name: /More Information/i }).first();
  98  | 
  99  |   // ────────────────────────────────────────────────────────────────────────
  100 |   // Per-section locators — built lazily where they depend on input data.
  101 |   // ────────────────────────────────────────────────────────────────────────
  102 | 
  103 |   /** Return the value-cell that sits immediately after a label with the given text. */
  104 |   private valueOfLabel(label: string): Locator {
  105 |     // Robust label→value pattern that survives both <label>+<div> and
  106 |     // <strong>+<div> markup. Matches case-insensitively.
  107 |     const re = new RegExp(`^\\s*${label.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\$&')}\\s*$`, 'i');
  108 |     return this.page
  109 |       .locator('label, strong, span')
  110 |       .filter({ hasText: re })
  111 |       .first()
  112 |       .locator('xpath=following-sibling::*[1]');
  113 |   }
  114 | 
  115 |   /** Locate a row in a section's table by a unique cell text. */
  116 |   private rowByText(text: string): Locator {
  117 |     return this.page.locator('tr, [role="row"]').filter({ hasText: text }).first();
  118 |   }
  119 | 
  120 |   private wait: WaitHelper;
  121 |   private oj:   OjHelper;
  122 | 
  123 |   constructor(private page: Page) {
  124 |     this.wait = new WaitHelper(page);
  125 |     this.oj   = new OjHelper(page);
  126 |   }
  127 | 
  128 |   // ════════════════════════════════════════════════════════════════════════
  129 |   // Listing actions
  130 |   // ════════════════════════════════════════════════════════════════════════
  131 | 
  132 |   async assertOnListingPage(): Promise<void> {
  133 |     // URL fragment is the only build-stable signal — the listing heading
  134 |     // varies across HBL builds ("View Import Letter Of Credit" /
  135 |     // "Letter of Credit" / "View LC List"), and waiting on it has
  136 |     // produced false negatives even when the listing has fully rendered.
  137 |     await this.page.waitForFunction(
  138 |       () => window.location.href.includes('view-import-lc') || window.location.href.includes('view-lc'),
  139 |       { timeout: 30000 }
  140 |     );
  141 |     await this.wait.shortPause(1000);
  142 |   }
  143 | 
  144 |   /** Filter the listing by LC Number using the column-overlay textbox. */
  145 |   async filterByLcNumber(lcRef: string): Promise<void> {
  146 |     if (await this.lcNumberFilterInput.count() === 0) return;
  147 |     try {
  148 |       await this.lcNumberFilterInput.fill(lcRef, { timeout: 5000 });
  149 |       if (await this.applyFilterLink.count() > 0) {
  150 |         await this.applyFilterLink.click({ timeout: 5000 });
  151 |       }
  152 |       await this.wait.shortPause(800);
  153 |     } catch {
  154 |       // Filter unavailable in this build — caller can still click row link.
  155 |     }
  156 |   }
  157 | 
  158 |   /** Open the Related-Party combobox and pick the first available option. */
  159 |   async selectFirstRelatedParty(): Promise<void> {
  160 |     if (await this.relatedPartyCombobox.count() === 0) return;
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
> 186 |     await this.tabLcDetails.waitFor({ state: 'visible', timeout: 30000 });
      |                             ^ TimeoutError: locator.waitFor: Timeout 30000ms exceeded.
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
```