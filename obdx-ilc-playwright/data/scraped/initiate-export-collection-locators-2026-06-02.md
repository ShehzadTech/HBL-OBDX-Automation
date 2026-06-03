# Initiate Export Collection — Locator Inventory

**Scraped:** 2026-06-02 via Playwright MCP against `http://172.20.3.113:7777`
**Maker:** corpmaker2 (AE entity)
**Form path:** Hamburger → Trade Finance → Export Collection → Initiate Export Collection → click "Initiate Collection" button

## Scope & completeness

| Section | Status | Notes |
|---|---|---|
| Navigation chain | ✅ Full | Menu items + landing button + landing-tabs (Templates/Drafts) |
| Form tab nav (6 tabs) | ✅ Full | All anchors carry stable `title="Click here for {tab}"` |
| Footer actions | ✅ Full | Back · Next · Save as Draft · Cancel |
| **Tab 1 — Collection Details** | ✅ Full | 12 input fields scraped live with stable IDs |
| Tab 2 — Goods and Shipment | ⏸ Deferred | Empty until Tab 1 mandatories filled + Next succeeds |
| Tab 3 — Bank & Instructions | ⏸ Deferred | Same prerequisite |
| Tab 4 — Discount | ⏸ Deferred | Same prerequisite |
| Tab 5 — Forex Deals | ⏸ Deferred | Same prerequisite |
| Tab 6 — Attachments | ⏸ Deferred | Same prerequisite |
| Dialogs / Modals | ✅ Full | 16 `<oj-dialog>` instances with stable IDs |
| Validation + Toasts | ✅ Full | Inline `.oj-messages-inline` + global toast |
| Global search | ✅ Full | Topbar `Search Transaction` |

> **Why Tabs 2–6 are deferred:** Probing while Tab 1 is unfilled returns 0 fields on each downstream tab. After mandatory Drawer / Drawee / Payment Type / Product are committed and `Next` is clicked, those panels render. The continuation scrape is a 5-minute follow-up — see "Deferred tabs" in the JSON.

## Locator strategy (OBDX-25.1 standard)

Priority order (per project skill):

1. `data-testid` — **not exposed** by OBDX
2. `data-qa` — **not exposed** by OBDX
3. `aria-label` / `getByRole`
4. Unique `id` — **stable across reloads in OBDX 25.1** (verified during this scrape)
5. Label-based (`getByLabel`, `oj-label[for=]`)
6. CSS attribute selectors (`title^=`, `id*=`, `id^=`)
7. XPath — **not used** (last resort, not needed here)

### OJet commit caveat

All `oj-input-text`, `oj-input-number`, `oj-input-date` inputs need the proven OJet commit pattern (native HTMLInputElement value setter + `input`/`change`/`keyup` dispatch + blur). Playwright's `fill()` updates the DOM value but the Knockout-bound model may stay empty, so the form submits as if the field were blank. See `utils/ojHelper.ts → ojFillLocator()`.

---

## Navigation

| Step | Element | Locator | Reason |
|---|---|---|---|
| 1 | Open Menu | `getByRole('button', { name: 'Open Menu' })` | aria-label is stable across builds |
| 2 | Trade Finance | `locator('[role="menuitem"]').filter({ hasText: /^Trade Finance$/i })` | menuitem role + exact text |
| 3 | Export Collection | `locator('[role="menuitem"]').filter({ hasText: /^Export Collection$/i })` | menuitem role + exact text |
| 4 | Initiate Export Collection | `locator('[role="menuitem"]').filter({ hasText: /Initiate Export Collection$/i })` | `$` end-anchor avoids matching the "-Islamic" variant |
| 5 | "Initiate Collection" CTA | `getByRole('button', { name: /^Initiate Collection$/i })` | Role + name unique on landing |

---

## Form-tab navigation

| # | Tab | Primary Locator | Alternate |
|---|---|---|---|
| 0 | Collection Details | `locator('a[title="Click here for Collection Details"]')` | `getByRole('tab', { name: /^Collection Details$/i })` |
| 1 | Goods and Shipment Details | `locator('a[title="Click here for Goods and Shipment Details"]')` | `getByRole('tab', { name: /^Goods and Shipment Details$/i })` |
| 2 | Bank & Instructions | `locator('a[title="Click here for Bank & Instructions"]')` | `getByRole('tab', { name: /^Bank & Instructions$/i })` |
| 3 | Discount | `locator('a[title="Click here for Discount"]')` | `getByRole('tab', { name: /^Discount$/i })` |
| 4 | Forex Deals | `locator('a[title="Click here for Forex Deals"]')` | `getByRole('tab', { name: /^Forex Deals$/i })` |
| 5 | Attachments | `locator('a[title="Click here for Attachments"]')` | `getByRole('tab', { name: /^Attachments$/i })` |

**Why `title^=`:** OBDX renders tabs as `<a title="Click here for …">` not `[role="tab"]`. The `title` attribute is the most reliable hook.

---

## Footer actions

| Button | Primary Locator | Reason |
|---|---|---|
| Back | `getByRole('button', { name: /^Back$/i })` | Role + exact name |
| Next | `getByRole('button', { name: /^Next$/i })` | Role + exact name |
| Save as Draft | `getByRole('button', { name: /^Save as Draft$/i })` | Role + exact name |
| Cancel | `getByRole('button', { name: /^Cancel$/i }).last()` | Multiple Cancel buttons exist (one per dialog) — `.last()` pins to footer |

---

## Tab 1 — Collection Details (12 fields)

| Element | Type | Primary | Alternate | Required |
|---|---|---|---|---|
| Drawer Details (Applicant) | `oj-select-one` | `locator('#DrawerDetails520905')` | `locator('oj-select-one[id^="DrawerDetails"]')` | ✅ |
| Drawee Details | `oj-radioset` (Existing / New) | `locator('#DraweeDetails8313642')` | `getByRole('radiogroup', { name: /Drawee Details/i })` | |
| Drawee Name | `oj-select-one` (LOV) | `locator('#BeneficiaryName8946066')` | `locator('oj-select-one[id^="BeneficiaryName"]')` | ✅ |
| Customer Reference Number | `oj-input-text` | `locator('input[id="CustomerReferenceNumber245436\|input"]')` | `locator('input[id^="CustomerReferenceNumber"][id$="\|input"]')` | |
| Free Of Payment | `oj-radioset` (No / Yes) | `locator('#FreeOfPayment3523170')` | `getByRole('radiogroup', { name: /Free Of Payment/i })` | |
| Payment Type | `oj-radioset` (Sight / Usance / Multi Tenor) | `locator('#PaymentType5825486')` | `getByRole('radiogroup', { name: /Payment Type/i })` | |
| Direct Dispatch | `oj-radioset` (Yes / No) | `locator('#DirectDispatch671623')` | `getByRole('radiogroup', { name: /Direct Dispatch/i })` | |
| Document Attached | `oj-radioset` (Yes Documentary / No Clean) | `locator('#DocumentAttached4717162')` | `getByRole('radiogroup', { name: /Document Attached/i })` | |
| Select Product | `oj-select-one` (LOV) | `locator('#SelectProduct4718910')` | `locator('oj-select-one[id^="SelectProduct"]')` | ✅ |
| Tenor (days) | `oj-input-text` | `locator('input[id="Tenor6408505\|input"]')` | `locator('input[id^="Tenor"][id$="\|input"]')` | (conditional — Usance/Multi-Tenor) |
| Base Date Description | `oj-select-one` | `locator('#BaseDateDescription2445423')` | `locator('oj-select-one[id^="BaseDateDescription"]')` | (conditional) |
| Base Date | `oj-input-date` | `locator('input[id="BaseDate5030493\|input"]')` | `locator('input[id^="BaseDate"][id$="\|input"]')` | (conditional) |

### Tab 1 LOV options captured

- **Drawer Details:** `JZNNZI ZO AZNZM ULI KZKVI YLCVH ZMW`
- **Drawee Name:** `Shehzad` (single option in this env)
- **Base Date Description:** `After date of Bill Of Exchange`, `After Customs Clearance of Goods`
- **Select Product:** loaded ASYNC — empty until Drawer + Drawee + Payment Type are set. POM helper must wait until `options.length > 0` before opening the LOV.

---

## Dialogs / Modals (16)

All dialogs have **stable `id` attributes** — use those directly. No retry loop or text fallback needed.

| Dialog id | Title | Buttons | Purpose |
|---|---|---|---|
| `menuButtonDialog` | Search SWIFT Code | Search | Bank lookup on Tab 3 |
| `saveAsDialog` | Save As Draft | Save · Cancel | Footer 'Save as Draft' |
| `savedDialog` | Save | Ok | Post-draft-save confirmation |
| `incotermDialog` | Document Required | Continue · Cancel | Incoterm → insurance reminder |
| `cancelDialog` | Cancel Initiate Collection | Yes · No | Footer 'Cancel' confirmation |
| `goodsDialog` | Warning | Ok | Goods-total mismatch |
| `draftsGoodsDialog` | Warning | Ok | Drafts-restore goods mismatch |
| `directDispactDialog` ⚠️ typo | Warning | Ok | Direct Dispatch = Yes + Clean warning |
| `accounts` | Warning | Ok | Account-ownership mismatch |
| `sessionExpired` | Session Expired | Ok | Idle-out forced logout |
| `sessionGettingExpired` | Session Warning | Stay Connected · Logout | Idle-warning ping |
| `passwordDialogDOB` | Password Combination | — | PDF password help (DOB pattern) |
| `passwordDialogMOB` | Password Combination | — | PDF password help (mobile pattern) |
| `passwordDialogUserNameMobile` | Password Combination | — | PDF password help (username+mobile) |
| `logoutConfirmationModal` | Logout | Cancel · Logout | User logout confirmation |
| `screen-size-limit` | Warning | — | Small-viewport guard |

> ⚠ **Typo preserved:** `directDispactDialog` (missing 'h') is the actual id in OBDX source. Don't "fix" the locator.

**Recommended POM pattern:**
```ts
async dismissDialog(id: string): Promise<void> {
  const dlg = this.page.locator(`oj-dialog#${id}`);
  if (await dlg.isVisible({ timeout: 1500 }).catch(() => false)) {
    await dlg.getByRole('button', { name: /^(Ok|Yes|Continue|Stay Connected)$/i }).first().click();
  }
}
```

---

## Validation messages & toasts

| Element | Primary | Reason |
|---|---|---|
| Inline field error | `locator('.oj-messages-inline .oj-message-detail').first()` | OBDX renders inline validation inside the form-control container |
| Global error / 'System cannot process' | `locator('.oj-message-summary.oj-message-title').first()` | Backend-error banner |
| Success toast | `getByRole('alert').filter({ hasText: /success\|submitted\|saved/i }).first()` | After Submit / Confirm |

---

## Header search

| Element | Primary | Alternate |
|---|---|---|
| Search Transaction (topbar) | `getByRole('textbox', { name: /Search Transaction/i })` | `locator('input[placeholder="Search"]').first()` |

---

## Recommended follow-up

To complete the inventory for Tabs 2–6:

1. Drive a happy-path Tab 1 fill (Drawer → Drawee Existing/Shehzad → Sight Payment → Documentary → wait for Product LOV → pick first option).
2. Click `Next` once Tab 1 is valid (heading marker disappears).
3. Re-run the same field-probe selector set per tab.

A continuation scrape spec (modeled on `tests/scrape-iobg-tab2.spec.ts`) would capture this in ~3 minutes.

---

## Files

- **Machine-readable inventory:** `data/scraped/initiate-export-collection-locators-2026-06-02.json`
- **Human-readable report:** this file
