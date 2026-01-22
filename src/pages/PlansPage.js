const { expect } = require('@playwright/test');
const selectors = require('../utils/selectors');

class PlansPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  async dismissBankFundingModalIfPresent() {
    const later = selectors.modals.bankFundingLater(this.page).first();
    try {
      await later.waitFor({ state: 'visible', timeout: 6000 });
    } catch {
      return;
    }

    await later.scrollIntoViewIfNeeded().catch(() => {});
    try {
      await later.click({ force: true });
    } catch {
      await this.page.evaluate(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        const target = buttons.find((b) => /i'?ll\s+link\s+later/i.test((b.textContent || '').trim()));
        if (target) target.click();
      });
    }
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

    await later.scrollIntoViewIfNeeded().catch(() => {});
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
    await selectors.nav.plansLink(this.page).first().click({ force: true });
    await this.dismissBlockingModalsIfPresent();
  }

  async assertPlansSectionVisible() {
    // Generic assertion: the page should contain 'Plans' somewhere.
    await expect(this.page.getByText(/plans/i).first()).toBeVisible();
  }

  async openCreatePlan() {
    await this.dismissBlockingModalsIfPresent();
    await this.page.locator('a[href^="/plans/new"]').first().click({ force: true });
    await this.dismissBlockingModalsIfPresent();
  }
}

module.exports = { PlansPage };
