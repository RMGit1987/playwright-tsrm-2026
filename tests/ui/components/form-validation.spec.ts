import { test, expect } from '../../fixtures/base.fixture';

test.describe('UI components: form validation', () => {
  test('required fields remain invalid when blank', async ({ page }) => {
    await page.goto('/form-validation');
    await page.getByRole('button', { name: /register/i }).click();
    const contactName = page.getByLabel(/contact name/i);
    expect(await contactName.evaluate((input) => !(input as HTMLInputElement).validity.valid)).toBeTruthy();
  });

  test('valid form values can be submitted', async ({ page }) => {
    await page.goto('/form-validation');
    await page.getByLabel(/contact name/i).fill('Portfolio User');
    await page.getByLabel(/contact number/i).fill('1234567890');
    await page.getByLabel(/pickup date/i).fill('2026-04-01');
    await page.getByLabel(/payment method/i).selectOption({ label: 'card' });
    await page.getByRole('button', { name: /register/i }).click();
    await expect(page.getByText(/success|registered|submitted/i).first()).toBeVisible();
  });
});
