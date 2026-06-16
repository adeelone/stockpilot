import { expect, test } from '@playwright/test';

test('searches a symbol and places a paper order', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Search symbol').fill('AAPL');
  await page.getByLabel('Search symbol').press('Enter');
  await expect(page.getByRole('heading', { name: /apple/i })).toBeVisible();
  await page.getByRole('button', { name: '1M' }).click();
  await page.getByRole('button', { name: /review paper order/i }).click();
  await page.getByRole('button', { name: /confirm paper order/i }).click();
  await page.goto('/orders');
  await expect(page.getByText('AAPL')).toBeVisible();
  await page.goto('/portfolio');
  await expect(page.getByRole('heading', { name: 'Portfolio' })).toBeVisible();
});

test('settings theme controls remain accessible on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/settings');
  await page.getByLabel('Theme').selectOption('black');
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();
});
