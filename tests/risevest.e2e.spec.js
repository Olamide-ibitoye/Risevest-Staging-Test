const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../src/pages/LoginPage');
const { WalletPage } = require('../src/pages/WalletPage');
const { PlansPage } = require('../src/pages/PlansPage');
const { CreatePlanPage } = require('../src/pages/CreatePlanPage');

const validUser = {
  email: 'test+qa@gmail.com',
  password: 'password',
};

test.describe('Risevest Web App - required user flows', () => {
  test.describe('Login', () => {
    const invalidCredentials = [
      {
        title: 'invalid email',
        email: 'wrong-email@example.com',
        password: validUser.password,
      },
      {
        title: 'invalid password',
        email: validUser.email,
        password: 'wrong-password',
      },
    ];

    for (const data of invalidCredentials) {
      test(`shows error for ${data.title}`, async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(data.email, data.password);
        await loginPage.assertLoginErrorVisible();
      });
    }

    test('successfully logs in with valid credentials', async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.loginAndWait(validUser.email, validUser.password);

      // Generic post-login assertion: URL should no longer contain /login
      await expect(page).not.toHaveURL(/\/login/i);
    });
  });

  test('View Wallet: wallet section accessible and balance displayed', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAndWait(validUser.email, validUser.password);

    const walletPage = new WalletPage(page);
    await walletPage.gotoFromNav();
    await walletPage.assertBalanceVisible();
  });

  test('Show/Hide Wallet Balance: toggles visibility', async ({ page }) => {
    test.setTimeout(120_000);
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAndWait(validUser.email, validUser.password);

    const walletPage = new WalletPage(page);
    await walletPage.gotoFromNav();
    await walletPage.assertBalanceVisible();

    await walletPage.assertBalanceShown();

    await walletPage.toggleBalanceVisibility();
    await walletPage.assertBalanceHidden();

    // Toggle back (best effort) and assert balance visible again
    await walletPage.toggleBalanceVisibility();
    await walletPage.assertBalanceVisible();
    await walletPage.assertBalanceShown();
  });

  test('View Plans: existing plans section displays', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAndWait(validUser.email, validUser.password);

    const plansPage = new PlansPage(page);
    await plansPage.gotoFromNav();
    await plansPage.assertPlansSectionVisible();
  });

  test('Create a Plan: completes creation flow and verifies plan appears', async ({ page }) => {
    test.setTimeout(120_000);
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAndWait(validUser.email, validUser.password);

    const plansPage = new PlansPage(page);
    await plansPage.gotoFromNav();
    await plansPage.assertPlansSectionVisible();

    await plansPage.openCreatePlan();

    const createPlanPage = new CreatePlanPage(page);
    const planName = `QA Plan ${Date.now()}`;

    await createPlanPage.fillPlanBasics({
      name: planName,
      amount: 5000,
    });
    await createPlanPage.chooseInvestmentType();
    await createPlanPage.submit();

    await createPlanPage.assertPlanCreated(planName);
  });
});
