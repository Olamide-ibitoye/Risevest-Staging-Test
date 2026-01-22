const selectors = require('../utils/selectors');

class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(email, password) {
    const emailInput = selectors.login.emailInput(this.page).first();
    const passwordInput = selectors.login.passwordInput(this.page).first();

    await emailInput.waitFor({ state: 'visible' });
    await emailInput.click({ force: true });
    await emailInput.fill(email);

    await passwordInput.waitFor({ state: 'visible' });
    await passwordInput.click({ force: true });
    await passwordInput.fill(password);

    const currentEmail = await emailInput.inputValue();
    const currentPasswordLength = (await passwordInput.inputValue()).length;
    console.log(`[LoginPage] email before submit: ${currentEmail}`);
    console.log(`[LoginPage] password length before submit: ${currentPasswordLength}`);

    await selectors.login.submitButton(this.page).click();
  }

  async loginAndWait(email, password) {
    await this.login(email, password);

    // Wait for either successful navigation away from login OR an error message.
    await Promise.race([
      this.page.waitForURL((url) => !/\/login/i.test(url.toString()), { timeout: 30_000 }),
      selectors.login.errorMessage(this.page).first().waitFor({ state: 'visible', timeout: 30_000 }),
    ]);
  }

  async assertLoginErrorVisible() {
    await selectors.login.errorMessage(this.page).first().waitFor({ state: 'visible' });
  }
}

module.exports = { LoginPage };
