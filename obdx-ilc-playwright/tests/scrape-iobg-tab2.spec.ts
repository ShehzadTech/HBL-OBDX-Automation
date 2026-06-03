/**
 * Probe: fill Tab 1 minimally → click Next → capture mandatory-field errors
 * to identify the FULL set of Tab 1 mandatory fields after the form
 * redesign. Used to fix all 36 IOBG failures.
 */
import { test } from '../fixtures/auth.fixture';
import { InitiateOutwardBgFlowPage } from '../pages/trade-finance/InitiateOutwardBgFlowPage';
import { INITIATE_OUTWARD_BG_TEST_DATA } from '../data/initiateOutwardBgTestData';
import * as fs from 'fs';
import * as path from 'path';

test('probe Tab 1 mandatory fields', async ({ loggedInDashboard, page }) => {
  await loggedInDashboard.navigateToInitiateOutwardBG();
  const outward = new InitiateOutwardBgFlowPage(page);
  await outward.startNewBg();

  await outward.setApplicantExistingCustomer();
  await outward.setFormOfUndertaking(INITIATE_OUTWARD_BG_TEST_DATA.formOfUndertaking);
  await outward.setProduct(INITIATE_OUTWARD_BG_TEST_DATA.product);
  await page.waitForTimeout(1500);

  // Click Next via the actual button locator on the page.
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button')) as HTMLButtonElement[];
    const next = btns.find(b => (b.textContent || '').trim() === 'Next');
    if (next) next.click();
  });
  await page.waitForTimeout(3000);

  // Dump validation errors + which tab is active + every field that
  // currently shows a "required" / "Enter a value" / red ring.
  const probe = await page.evaluate(() => {
    const activeTab = document.querySelector('[role="tab"][aria-selected="true"]')?.textContent?.trim() || 'unknown';
    const errs = Array.from(document.querySelectorAll('.oj-invalid, .oj-message-error, [aria-invalid="true"], .oj-form-control-message')).map(e => {
      const el = e as HTMLElement;
      const closestLabeled = el.closest('[id]') as HTMLElement | null;
      return {
        outerId: closestLabeled?.id || null,
        text: (el.textContent || '').trim().substring(0, 120),
      };
    });
    const requiredFields = Array.from(document.querySelectorAll('[required], oj-input-text[required="true"], oj-select-one[required="true"], oj-text-area[required="true"], oj-input-date[required="true"], oj-radioset[required="true"]')).map(e => {
      const el = e as HTMLElement;
      let prev = el.previousElementSibling as HTMLElement | null;
      let label: string | null = null;
      while (prev && !label) {
        const t = (prev.textContent || '').trim();
        if (t && t.length < 80) label = t;
        prev = prev.previousElementSibling as HTMLElement | null;
      }
      return { id: el.id, tag: el.tagName, label };
    });
    return { activeTab, errors: errs.slice(0, 30), requiredFields: requiredFields.slice(0, 50) };
  });

  const outPath = path.join(__dirname, '..', 'data', 'scraped', 'iobg-tab1-required-probe-2026-05-29.json');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(probe, null, 2));
  await page.screenshot({ path: path.join(__dirname, '..', 'data', 'scraped', 'iobg-tab1-required-probe-2026-05-29.png'), fullPage: true });

  console.log(`[probe] activeTab='${probe.activeTab}'`);
  console.log(`[probe] error count: ${probe.errors.length}`);
  console.log(`[probe] required field count: ${probe.requiredFields.length}`);
  console.log(`[probe] wrote ${outPath}`);
});
