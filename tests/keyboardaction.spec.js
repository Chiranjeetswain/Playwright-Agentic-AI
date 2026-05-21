import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/?zx=1776754487742');
  await expect(page.getByRole('link', { name: 'Search for Images' })).toBeVisible();
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.locator('textarea[name="q"]').type('Chiranjeet Swain');
  await page.keyboard.press("Enter");



});