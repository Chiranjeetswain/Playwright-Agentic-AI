import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://docs.oracle.com/javase/8/docs/api/');
  await page.locator("//a[text()='java.awt']").click();
});
