import { test, expect } from '@playwright/test';

test.describe('Trang chủ & Điều hướng', () => {
  test('SMOKE-01 — trang chủ tải được, hiển thị menu chính và lưới sản phẩm @readonly', async ({ page }) => {
    const response = await page.goto('/');

    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/E-Commerce/);
    await expect(page.getByRole('link', { name: 'Shop', exact: true }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Blog', exact: true }).first()).toBeVisible();
    await expect(page.locator('.products li.product').first()).toBeVisible();
  });
});
