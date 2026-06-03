import { Page, expect } from '@playwright/test';
import { WaitHelper } from '@utils/waitHelper';

/**
 * Login Page — OBDX 25.1
 * URL: /home.html?ojr=login-form-main
 *
 * Real locators captured from live DOM:
 *   input[type="text"]     → Username field (first)
 *   input[type="password"] → Password field (first)
 *   button "Login"         → Login submit button
 *
 * Implementation note (2026-06-02): OJet inputs are flaky with Playwright's
 * `fill()` — the displayed value commits but the bound Knockout model can
 * stay empty, so Login submits without credentials. We use the native
 * value-setter + input/change dispatch (same pattern as OjHelper.ojFillLocator)
 * to guarantee the bound model commits. No retry loop here — the AUT's own
 * Playwright-level retry handles transient flakes.
 */
export class LoginPage {
  private readonly usernameInput = this.page.locator('input[type="text"]').first();
  private readonly passwordInput = this.page.locator('input[type="password"]').first();
  private readonly loginButton   = this.page.locator('button', { hasText: 'Login' }).first();
  private readonly loginError    = this.page.locator('.oj-message-error-text, [class*="error"]').first();

  private wait: WaitHelper;

  constructor(private page: Page) {
    this.wait = new WaitHelper(page);
  }

  async navigate(): Promise<void> {
    await this.page.goto('/home.html?ojr=login-form-main');
    await this.usernameInput.waitFor({ state: 'visible', timeout: 30000 });
  }

  /**
   * Commit an OJet input by simulating real keystrokes — verified live
   * against the AUT (2026-06-02 MCP scrape) as the ONLY pattern that
   * makes the Knockout-bound model commit reliably. Native value-setter
   * shows the text but the form still submits empty; pressSequentially
   * fires every keydown/keypress/keyup that the OJet observable wires up.
   */
  private async ojetType(locator: ReturnType<Page['locator']>, value: string): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout: 30000 });
    await locator.click();
    await this.page.keyboard.press('ControlOrMeta+a');
    await this.page.keyboard.press('Delete');
    await locator.pressSequentially(value, { delay: 20 });
    await locator.blur();
  }

  async login(username: string, password: string): Promise<void> {
    await this.ojetType(this.usernameInput, username);
    await this.ojetType(this.passwordInput, password);
    await this.loginButton.click();
    await this.page.waitForFunction(
      () => {
        if (!window.location.href.includes('login-form-main')) return true;
        const err = document.querySelector('.oj-message-error-text, [class*="error"]') as HTMLElement | null;
        return !!err && err.offsetParent !== null;
      },
      { timeout: 30000 },
    );
  }

  async assertLoginError(): Promise<void> {
    await expect(this.loginError).toBeVisible({ timeout: 60000 });
  }
}
