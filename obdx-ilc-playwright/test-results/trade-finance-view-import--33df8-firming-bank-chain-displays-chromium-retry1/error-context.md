# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: trade-finance\view-import-lc.spec.ts >> View Import Letter of Credit — Read-Only Maker View >> Tab 1 — LC Details >> TC-VLC-025 @smoke  Issuing / Advising / Confirming bank chain displays
- Location: tests\trade-finance\view-import-lc.spec.ts:288:9

# Error details

```
TimeoutError: locator.waitFor: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('input[type="text"]').first() to be visible

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - complementary "Messages" [ref=e2]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - text: 
        - generic [ref=e7]: Access denied. User does not have permission to perform this action.
      - generic "Close" [ref=e10]:
        - button "Close" [ref=e11] [cursor=pointer]:
          - generic [ref=e12]:
            - generic [ref=e14]: 
            - generic [ref=e16]: Close
  - generic [ref=e20]:
    - link "Skip to main content" [ref=e21] [cursor=pointer]:
      - /url: "#maincontent"
    - generic [ref=e22]:
      - banner [ref=e23]:
        - generic [ref=e24]:
          - img "Open Dashboard" [ref=e31]
          - generic [ref=e37]:
            - generic "Back" [ref=e40]:
              - button "Back" [ref=e41] [cursor=pointer]:
                - generic [ref=e42]:
                  - generic [ref=e44]: 
                  - generic [ref=e45]: Back
            - generic:
              - heading [level=1]
      - main [ref=e47]
      - contentinfo:
        - generic:
          - generic:
            - log
  - text: 
  - log [ref=e54]:
    - generic [ref=e55]: Messages region has new messages. Press F6 to navigate to the most recent message region.
    - generic [ref=e56]: Message category Error. Access denied. User does not have permission to perform this action.. Detail is not available.
```

# Test source

```ts
  1  | import { Page, expect } from '@playwright/test';
  2  | import { WaitHelper } from '@utils/waitHelper';
  3  | 
  4  | /**
  5  |  * Login Page — OBDX 25.1
  6  |  * URL: /home.html?ojr=login-form-main
  7  |  *
  8  |  * Real locators captured from live DOM:
  9  |  *   input[type="text"]     → Username field (first)
  10 |  *   input[type="password"] → Password field (first)
  11 |  *   button "Login"         → Login submit button
  12 |  *
  13 |  * Implementation note (2026-06-02): OJet inputs are flaky with Playwright's
  14 |  * `fill()` — the displayed value commits but the bound Knockout model can
  15 |  * stay empty, so Login submits without credentials. We use the native
  16 |  * value-setter + input/change dispatch (same pattern as OjHelper.ojFillLocator)
  17 |  * to guarantee the bound model commits. No retry loop here — the AUT's own
  18 |  * Playwright-level retry handles transient flakes.
  19 |  */
  20 | export class LoginPage {
  21 |   private readonly usernameInput = this.page.locator('input[type="text"]').first();
  22 |   private readonly passwordInput = this.page.locator('input[type="password"]').first();
  23 |   private readonly loginButton   = this.page.locator('button', { hasText: 'Login' }).first();
  24 |   private readonly loginError    = this.page.locator('.oj-message-error-text, [class*="error"]').first();
  25 | 
  26 |   private wait: WaitHelper;
  27 | 
  28 |   constructor(private page: Page) {
  29 |     this.wait = new WaitHelper(page);
  30 |   }
  31 | 
  32 |   async navigate(): Promise<void> {
  33 |     await this.page.goto('/home.html?ojr=login-form-main');
> 34 |     await this.usernameInput.waitFor({ state: 'visible', timeout: 30000 });
     |                              ^ TimeoutError: locator.waitFor: Timeout 30000ms exceeded.
  35 |   }
  36 | 
  37 |   /**
  38 |    * Commit an OJet input by simulating real keystrokes — verified live
  39 |    * against the AUT (2026-06-02 MCP scrape) as the ONLY pattern that
  40 |    * makes the Knockout-bound model commit reliably. Native value-setter
  41 |    * shows the text but the form still submits empty; pressSequentially
  42 |    * fires every keydown/keypress/keyup that the OJet observable wires up.
  43 |    */
  44 |   private async ojetType(locator: ReturnType<Page['locator']>, value: string): Promise<void> {
  45 |     await locator.waitFor({ state: 'visible', timeout: 30000 });
  46 |     await locator.click();
  47 |     await this.page.keyboard.press('ControlOrMeta+a');
  48 |     await this.page.keyboard.press('Delete');
  49 |     await locator.pressSequentially(value, { delay: 20 });
  50 |     await locator.blur();
  51 |   }
  52 | 
  53 |   async login(username: string, password: string): Promise<void> {
  54 |     await this.ojetType(this.usernameInput, username);
  55 |     await this.ojetType(this.passwordInput, password);
  56 |     await this.loginButton.click();
  57 |     await this.page.waitForFunction(
  58 |       () => {
  59 |         if (!window.location.href.includes('login-form-main')) return true;
  60 |         const err = document.querySelector('.oj-message-error-text, [class*="error"]') as HTMLElement | null;
  61 |         return !!err && err.offsetParent !== null;
  62 |       },
  63 |       { timeout: 30000 },
  64 |     );
  65 |   }
  66 | 
  67 |   async assertLoginError(): Promise<void> {
  68 |     await expect(this.loginError).toBeVisible({ timeout: 5000 });
  69 |   }
  70 | }
  71 | 
```