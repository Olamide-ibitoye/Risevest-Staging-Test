// Central place to keep resilient selector strategies.
// If the app UI changes, update selectors here instead of across all tests.

module.exports = {
  login: {
    emailInput: (page) =>
      page
        .locator('input[type="email"]')
        .or(page.getByPlaceholder(/email\s*address/i))
        .or(page.getByLabel(/email/i))
        .or(page.getByRole('textbox', { name: /email/i }))
        .or(page.getByPlaceholder(/email/i)),
    passwordInput: (page) =>
      page
        .locator('input[type="password"]')
        .or(page.getByPlaceholder(/password/i))
        .or(page.getByLabel(/password/i))
        .or(page.getByRole('textbox', { name: /password/i }))
        .or(page.getByPlaceholder(/password/i)),
    submitButton: (page) => page.getByRole('button', { name: /log\s*in|sign\s*in/i }),
    errorMessage: (page) => page.getByText(/invalid|incorrect|wrong|unable|failed|error/i),
  },
  nav: {
    walletLink: (page) => page.locator('a[href="/wallet"]').or(page.getByRole('link', { name: /^wallet$/i })),
    plansLink: (page) => page.locator('a[href="/plans"]').or(page.getByRole('link', { name: /^plans$/i })),
  },
  wallet: {
    balanceValue: (page) => page.getByText(/₦|NGN|\$|USD/).first(),
    toggleBalance: (page) => page.getByRole('button', { name: /^(hide|show)\s+balance$/i }),
    hiddenBalanceMask: (page) => page.getByText(/\*\*\*|•••|hidden/i),
  },
  plans: {
    createPlanButton: (page) =>
      page
        .getByRole('button', { name: /create\s+plan|new\s+plan|add\s+plan/i })
        .or(page.getByText(/create\s+an\s+investment\s+plan/i)),
    plansList: (page) => page.locator('[data-testid="plans-list"]').or(page.locator('main')),
  },
  modals: {
    bankFundingTitle: (page) => page.getByText(/direct\s+bank\s+funding|fund\s+directly\s+from\s+your\s+bank\s+account/i),
    bankFundingClose: (page) => page.getByRole('button', { name: /^close$/i }).or(page.getByRole('button', { name: /×/i })),
    bankFundingLater: (page) =>
      page
        .getByRole('button', { name: /i'?ll\s+link\s+later(\s+from\s+account\s*&\s*cards)?/i })
        .or(page.getByText(/i'?ll\s+link\s+later(\s+from\s+account\s*&\s*cards)?/i)),
    bankFundingModalRoot: (page) => page.locator('.MuiModal-root').filter({ hasText: /fund\s+directly\s+from\s+your\s+bank\s+account|direct\s+bank\s+funding/i }),

    notificationsTitle: (page) => page.getByRole('heading', { name: /allow\s+notifications/i }),
    notificationsLater: (page) => page.getByRole('button', { name: /no,\s*maybe\s+later/i }),

    muiBackdrop: (page) => page.locator('.MuiBackdrop-root'),
  },
};
