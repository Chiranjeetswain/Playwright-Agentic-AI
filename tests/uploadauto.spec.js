import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');
  await expect(page.getByRole('img', { name: 'Fork me on GitHub' })).toBeVisible();

  await page.locator('#file-upload').setInputFiles('C:\\Users\\LENOVO\\Downloads\\playwright-Test\\uploads\\image1.jpg');
  await page.locator('#file-submit').click();
  await expect(page.locator('//h3')).toBeVisible('File Uploaded!');
  await page.waitForTimeout(1500);
});