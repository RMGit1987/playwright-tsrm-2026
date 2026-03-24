import { test, expect } from '../../fixtures/base.fixture';

test('UI components: browser information page detects the running browser', async ({ page, browserName }) => {
  await page.goto('/my-browser');
  await page.getByRole('button', { name: /show browser information/i }).click();
  await expect(page.getByText(new RegExp(browserName, 'i'))).toBeVisible();
});
