
import { test, expect } from '@playwright/test';

test('admin approves a pending enrollment', async ({ page }) => {
  await page.goto('/admin');

  console.log('Current URL:', page.url());
  console.log('Page title:', await page.title());

  await page.screenshot({
    path: 'test-results/admin-page.png',
    fullPage: true,
  });

  await expect(
    page.getByRole('heading', {
      name: /command center/i,
    })
  ).toBeVisible();

  await page.goto('/enrollments');

  const firstApprove = page
    .getByRole('button', { name: 'Approve' })
    .first();

  await expect(firstApprove).toBeVisible();

  await firstApprove.click();

  await expect(
    page.getByText('Approved').first()
  ).toBeVisible();
});

