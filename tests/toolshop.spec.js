import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');
  await expect(page.locator('app-header')).toContainText('Practice Black Box Testing & Bug Hunting');
  await expect(page.locator('[data-test="product-01KARQ3G35WFB7EX9QY0TVMY55"] [data-test="product-name"]')).toContainText('Pliers');
  await page.locator('[data-test="product-01KARQ3G35WFB7EX9QY0TVMY55"]').click();
  await expect(page.locator('[data-test="product-name"]')).toContainText('Pliers');
});