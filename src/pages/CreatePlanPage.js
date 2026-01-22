const { expect } = require('@playwright/test');
const selectors = require('../utils/selectors');

class CreatePlanPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  async dismissBankFundingModalIfPresent() {
    const later = selectors.modals.bankFundingLater(this.page).first();
    if (this.page.isClosed()) return;

    try {
      await later.waitFor({ state: 'visible', timeout: 4000 });
    } catch {
      // Not visible, fall back to checking for title (modal content).
      const title = selectors.modals.bankFundingTitle(this.page).first();
      if (await title.isVisible().catch(() => false)) {
        const close = selectors.modals.bankFundingClose(this.page).first();
        if (await close.count()) {
          await close.click({ force: true });
          await expect(title).toBeHidden();
        }
      }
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

  async startPlanFlowIfNeeded() {
    await this.dismissBankFundingModalIfPresent();

    const createPlanHeading = this.page.getByRole('heading', { name: /^create\s+plan$/i }).first();
    if (await createPlanHeading.isVisible().catch(() => false)) {
      const assetLink = this.page
        .locator('a[href^="/plans/new/"]')
        .or(this.page.getByRole('link', { name: /stocks|fixed\s*income|real\s*estate/i }))
        .first();
      if (await assetLink.count()) {
        await assetLink.click({ force: true });
        await this.page.waitForURL(/\/plans\/new\//i, { timeout: 20_000 }).catch(() => {});
      }
    }

    const getStarted = this.page.getByRole('button', { name: /^get\s+started$/i }).first();
    if (await getStarted.count()) {
      if (await getStarted.isVisible().catch(() => false)) {
        await getStarted.click();
      }
    }

    const confirmContinue = this.page.getByRole('button', { name: /^yes,\s*continue$/i }).first();
    if (await confirmContinue.count()) {
      if (await confirmContinue.isVisible().catch(() => false)) {
        await confirmContinue.click();
      }
    }
  }

  async fillPlanBasics({ name, amount }) {
    await this.dismissBankFundingModalIfPresent();
    await this.startPlanFlowIfNeeded();

    const nameField = this.page
      .getByRole('textbox', { name: /name|plan name/i })
      .or(this.page.getByPlaceholder(/name/i))
      .or(this.page.getByRole('textbox').first());

    await nameField.first().waitFor({ state: 'visible' });
    await nameField.first().fill(name);

    // Amount can be a spinbutton or textbox depending on implementation.
    const amountField = this.page
      .getByRole('spinbutton', { name: /amount/i })
      .or(this.page.getByRole('textbox', { name: /amount/i }))
      .or(this.page.getByPlaceholder(/amount/i));

    if (await amountField.count()) {
      await amountField.first().fill(String(amount));
    }
  }

  async chooseInvestmentType(typeLabelRegex = /real\s*estate|stocks|fixed\s*income|crypto/i) {
    await this.dismissBankFundingModalIfPresent();
    await this.startPlanFlowIfNeeded();

    const radio = this.page.getByRole('radio', { name: typeLabelRegex });
    if (await radio.count()) {
      await radio.first().click();
      return;
    }

    const combo = this.page.getByRole('combobox').first();
    if (await combo.count()) {
      await combo.click();
      await this.page.getByRole('option', { name: typeLabelRegex }).first().click();
    }
  }

  async submit() {
    await this.dismissBankFundingModalIfPresent();
    await this.startPlanFlowIfNeeded();
    await this.page.getByRole('button', { name: /create|continue|submit|done/i }).click();
  }

  async assertPlanCreated(planName) {
    await expect(this.page.getByRole('heading', { name: /you\s+just\s+created\s+your\s+plan\./i })).toBeVisible();

    const viewPlan = this.page.getByRole('button', { name: /^view\s+plan$/i }).first();
    await expect(viewPlan).toBeVisible();

    await viewPlan.click();

    if (planName) {
      const planNameText = this.page.getByText(planName, { exact: false }).first();
      if (await planNameText.count()) {
        await expect(planNameText).toBeVisible();
      }
    }
  }
}

module.exports = { CreatePlanPage };
