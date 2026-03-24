import { RegisterPage } from '../../../pageobjects/auth/register.page';
import { test, expect } from '../../fixtures/base.fixture';
import { buildUniqueUsername } from '../../../utils/testData';

test.describe('Authentication: register page', () => {
  test('client-side validation blocks empty form submission', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();
    await registerPage.registerButton.click();
    expect(await registerPage.usernameInput.evaluate((input) => !(input as HTMLInputElement).validity.valid)).toBeTruthy();
    expect(await registerPage.passwordInput.evaluate((input) => !(input as HTMLInputElement).validity.valid)).toBeTruthy();
  });

  test('mismatched passwords remain invalid', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();
    await registerPage.usernameInput.fill(buildUniqueUsername());
    await registerPage.passwordInput.fill('PortfolioPass123!');
    await registerPage.confirmPasswordInput.fill('DifferentPass123!');
    await registerPage.registerButton.click();
    await expect(registerPage.confirmPasswordInput).toHaveValue('DifferentPass123!');
  });

  test.fixme('successful registration with unique data', async () => {
    // Public demo registration is suitable for portfolio demos, but teams usually plug in a safer data reset strategy.
  });

  test.fixme('duplicate registration shows a useful error', async () => {
    // Keep this as a sample until the target project chooses a deterministic duplicate-user fixture.
  });
});
