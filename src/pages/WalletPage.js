const { expect } = require('@playwright/test');
const selectors = require('../utils/selectors');

class WalletPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  async dismissBankFundingModalIfPresent() {
    const later = selectors.modals.bankFundingLater(this.page).first();
    try {
      await later.waitFor({ state: 'visible', timeout: 2000 });
    } catch {
      return;
    }

    await later.click({ force: true });
    await expect(later).toBeHidden();

    const modal = selectors.modals.bankFundingModalRoot(this.page).first();
    if (await modal.count()) {
      await expect(modal).toBeHidden();
    }
  }

  async dismissNotificationsModalIfPresent() {
    const later = selectors.modals.notificationsLater(this.page).first();
    try {
      await later.waitFor({ state: 'visible', timeout: 6000 });
    } catch {
      return;
    }

    await later.click({ force: true });
    await expect(later).toBeHidden();

    const title = selectors.modals.notificationsTitle(this.page).first();
    if (await title.count()) {
      await expect(title).toBeHidden();
    }
  }

  async dismissBlockingModalsIfPresent() {
    await this.dismissBankFundingModalIfPresent();
    await this.dismissNotificationsModalIfPresent();

    if (this.page.isClosed()) return;

    await this.page
      .waitForFunction(() => !document.querySelector('.MuiBackdrop-root'), null, { timeout: 5000 })
      .catch(() => {});
  }

  async gotoFromNav() {
    await this.dismissBlockingModalsIfPresent();
    await this.page.goto('/wallet', { waitUntil: 'commit', timeout: 45000 });
    await this.page.waitForURL('**/wallet', { timeout: 20000 }).catch(() => {});
    await selectors.wallet.balanceValue(this.page).first().waitFor({ state: 'visible', timeout: 20000 }).catch(() => {});
    await this.dismissBlockingModalsIfPresent();
  }

  async assertBalanceVisible() {
    // We assert that a currency-like value is visible.
    await expect(selectors.wallet.balanceValue(this.page)).toBeVisible();
  }

  async getBalanceText() {
    const locator = selectors.wallet.balanceValue(this.page);
    await locator.waitFor({ state: 'visible' });
    return (await locator.innerText()).trim();
  }

  getPrimaryBalanceCard() {
    return this.page
      .getByRole('button', { name: /wallet\s+balance/i })
      .filter({ hasText: /₦|\$\s*\d|NGN|USD/i })
      .first();
  }

  getPrimaryBalanceToggle() {
    const card = this.getPrimaryBalanceCard();
    return card.getByRole('button', { name: /^(hide|show)\s+balance$/i }).first();
  }

  async toggleBalanceVisibility() {
    await this.dismissBlockingModalsIfPresent();
    const toggle = this.getPrimaryBalanceToggle();
    await toggle.waitFor({ state: 'visible' });
    await toggle.scrollIntoViewIfNeeded().catch(() => {});
    await toggle.click({ force: true });
  }

  async assertBalanceHidden() {
    await this.dismissBlockingModalsIfPresent();
    await expect(this.getPrimaryBalanceToggle()).toHaveText(/show\s+balance/i);
  }

  async assertBalanceShown() {
    await this.dismissBlockingModalsIfPresent();
    await expect(this.getPrimaryBalanceToggle()).toHaveText(/hide\s+balance/i);
  }
}

module.exports = { WalletPage };
