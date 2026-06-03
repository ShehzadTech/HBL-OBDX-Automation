import { Page, expect } from '@playwright/test';
import { WaitHelper } from '@utils/waitHelper';
import { OjHelper } from '@utils/ojHelper';

/**
 * Approval Queue Page — OBDX 25.1 (HBL Checker side).
 *
 * Reached via:  hamburger → Workflow Transactions → Pending for Approval
 * URL fragment:  pending-for-approvals-workflow / approvals-landing
 *
 * Page layout (scraped 2026-05-25 against corpchecker2):
 *   1. A reference-number search textbox: placeholder "Reference Number",
 *      accessible name "Enter exact correct reference number".
 *   2. Two summary tables — Financial / Non Financial — each listing
 *      transaction groups (Bulk Record, Trade Finance Transactions,
 *      Accounts, etc.) with a count column. Clicking a group row drills
 *      into a per-record table (url fragment "approvals-landing").
 *   3. Per-record table columns: Date / Description / Other Customer
 *      Name / Amount / Reference No / Status. Clicking a Reference cell
 *      opens the transaction-detail page (url fragment "transaction-detail").
 *   4. Detail page has action buttons Send to Modify / Approve / Reject / Lock.
 *      Approve opens an "Approval Summary" dialog with a Comments (Optional)
 *      textbox and Approve / Cancel buttons.
 */
export class ApprovalQueuePage {
  private wait: WaitHelper;
  private oj: OjHelper;

  // ── Landing (group view) ────────────────────────────────────────────────
  private readonly heading              = this.page.getByRole('heading', { name: /^Pending For Approval$/i, level: 1 });
  private readonly referenceSearchInput = this.page.getByRole('textbox', { name: /Enter exact correct reference number|Reference Number/i }).first();
  private readonly tradeFinanceGroupRow = this.page.getByRole('row', { name: /^Trade Finance Transactions/i }).first();

  // ── Detail page ─────────────────────────────────────────────────────────
  private readonly approveButton     = this.page.getByRole('button', { name: /^Approve$/ }).first();
  private readonly rejectButton      = this.page.getByRole('button', { name: /^Reject$/ }).first();
  private readonly sendToModifyButton = this.page.getByRole('button', { name: /^Send to Modify$/i });
  private readonly lockButton        = this.page.getByRole('button', { name: /^Lock$/i });

  // ── Approval Summary dialog ─────────────────────────────────────────────
  private readonly approvalSummaryDialog = this.page.getByRole('dialog', { name: /Approval Summary/i });
  private readonly commentsTextbox       = this.approvalSummaryDialog.getByRole('textbox', { name: /Comments/i });
  private readonly confirmApproveButton  = this.approvalSummaryDialog.getByRole('button', { name: /^Approve$/ });
  private readonly cancelApproveButton   = this.approvalSummaryDialog.getByRole('button', { name: /^Cancel$/ });

  constructor(private page: Page) {
    this.wait = new WaitHelper(page);
    this.oj   = new OjHelper(page);
  }

  /** Wait for the Pending For Approval landing page to render. */
  async assertOnLandingPage(): Promise<void> {
    await expect(this.heading).toBeVisible({ timeout: 20000 });
  }

  /** Drill into the Trade Finance Transactions group (Financial section). */
  async openTradeFinanceGroup(): Promise<void> {
    await this.tradeFinanceGroupRow.waitFor({ state: 'visible', timeout: 15000 });
    await this.tradeFinanceGroupRow.scrollIntoViewIfNeeded();
    await this.tradeFinanceGroupRow.click();
    // After click, the per-record table renders (URL → approvals-landing).
    await this.wait.shortPause(1500);
  }

  /** Filter the per-record list by exact reference number. */
  async searchByReference(reference: string): Promise<void> {
    await this.referenceSearchInput.waitFor({ state: 'visible', timeout: 15000 });
    await this.referenceSearchInput.scrollIntoViewIfNeeded();
    await this.oj.ojFillLocator(this.referenceSearchInput, reference);
    // Hit Enter to trigger filter (the search input commits on Enter in this build).
    await this.referenceSearchInput.press('Enter').catch(() => {});
    await this.wait.shortPause(1200);
  }

  /** Assert that a transaction row matching the given reference is visible. */
  async assertTransactionRowVisible(reference: string): Promise<void> {
    const row = this.page.getByRole('row', { name: new RegExp(reference, 'i') }).first();
    await expect(row).toBeVisible({ timeout: 15000 });
  }

  /** Click the reference number cell to open the transaction-detail page. */
  async openTransactionDetail(reference: string): Promise<void> {
    const cell = this.page.getByRole('cell', { name: reference, exact: true }).first();
    await cell.waitFor({ state: 'visible', timeout: 15000 });
    await cell.scrollIntoViewIfNeeded();
    await cell.click();
    // URL fragment changes to "transaction-detail"; wait for the Approve button.
    await this.approveButton.waitFor({ state: 'visible', timeout: 20000 });
  }

  /** Click Approve → fill optional comments → confirm in the Approval Summary dialog. */
  async approveTransaction(opts?: { comments?: string }): Promise<void> {
    await this.approveButton.scrollIntoViewIfNeeded();
    await this.approveButton.click();
    await this.approvalSummaryDialog.waitFor({ state: 'visible', timeout: 10000 });
    if (opts?.comments) {
      await this.oj.ojFillLocator(this.commentsTextbox, opts.comments);
      await this.wait.shortPause(300);
    }
    await this.confirmApproveButton.click();
    // The dialog closes and a success toast / redirect fires. Generic
    // post-approve wait — caller can assert on URL or queue size next.
    await this.approvalSummaryDialog.waitFor({ state: 'hidden', timeout: 20000 }).catch(() => {});
    await this.wait.shortPause(1500);
  }

  /** Cancel out of the Approval Summary dialog without approving. */
  async cancelApproveDialog(): Promise<void> {
    if (await this.approvalSummaryDialog.isVisible({ timeout: 1000 }).catch(() => false)) {
      await this.cancelApproveButton.click();
      await this.approvalSummaryDialog.waitFor({ state: 'hidden', timeout: 8000 }).catch(() => {});
    }
  }

  /** Click Reject on the detail page (opens its own remarks dialog — caller handles). */
  async clickReject(): Promise<void> {
    await this.rejectButton.scrollIntoViewIfNeeded();
    await this.rejectButton.click();
    await this.wait.shortPause(1000);
  }

  /** Click Send to Modify (opens its own remarks dialog — caller handles). */
  async clickSendToModify(): Promise<void> {
    await this.sendToModifyButton.scrollIntoViewIfNeeded();
    await this.sendToModifyButton.click();
    await this.wait.shortPause(1000);
  }

  // ── Rejection Summary dialog (TC-BS-032 variant) ────────────────────────
  private readonly rejectionSummaryDialog = this.page.getByRole('dialog', { name: /Rejection Summary/i });
  private readonly rejectCommentsTextbox  = this.rejectionSummaryDialog.getByRole('textbox', { name: /Comments/i });
  private readonly confirmRejectButton    = this.rejectionSummaryDialog.getByRole('button', { name: /^Reject$/ });

  /** Click Reject → fill optional comments → confirm in the Rejection Summary dialog. */
  async rejectTransaction(opts?: { comments?: string }): Promise<void> {
    await this.rejectButton.scrollIntoViewIfNeeded();
    await this.rejectButton.click();
    await this.rejectionSummaryDialog.waitFor({ state: 'visible', timeout: 10000 });
    if (opts?.comments) {
      await this.oj.ojFillLocator(this.rejectCommentsTextbox, opts.comments);
      await this.wait.shortPause(300);
    }
    await this.confirmRejectButton.click();
    await this.rejectionSummaryDialog.waitFor({ state: 'hidden', timeout: 20000 }).catch(() => {});
    await this.wait.shortPause(1500);
  }

  // ── Modification Summary dialog (TC-BS-032 "Send to Modify") ───────────
  // Scraped live 2026-05-25 against corpchecker2: clicking "Send to Modify"
  // on a transaction-detail page opens role="dialog" name="Modification
  // Summary" with the same Comments textbox shape as the Approval / Reject
  // dialogs. Send-to-Modify returns the LC to the Maker's "My Initiated
  // List" for editing (true "revert with reason"), whereas Reject terminates
  // the workflow — pick whichever matches the test's semantic.
  private readonly modificationSummaryDialog = this.page.getByRole('dialog', { name: /Modification Summary/i });
  private readonly modificationCommentsTextbox = this.modificationSummaryDialog.getByRole('textbox', { name: /Comments/i });
  private readonly confirmSendToModifyButton  = this.modificationSummaryDialog.getByRole('button', { name: /^Send to Modify$/i });

  /** Click Send to Modify → fill the comments → confirm in the Modification
   *  Summary dialog. The Maker's record returns to the "Pending Modification"
   *  state for correction. */
  async sendTransactionToModify(opts: { comments: string }): Promise<void> {
    await this.sendToModifyButton.scrollIntoViewIfNeeded();
    await this.sendToModifyButton.click();
    await this.modificationSummaryDialog.waitFor({ state: 'visible', timeout: 10000 });
    await this.oj.ojFillLocator(this.modificationCommentsTextbox, opts.comments);
    await this.wait.shortPause(300);
    await this.confirmSendToModifyButton.click();
    await this.modificationSummaryDialog.waitFor({ state: 'hidden', timeout: 20000 }).catch(() => {});
    await this.wait.shortPause(1500);
  }
}
