import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://freelance-learn-automation.vercel.app/login');
  await page.getByPlaceholder('Enter Email').type("chiranjeetswain@gmail.com");
  await page.getByPlaceholder('Enter Password').type("14789654");
  await page.locator("button[type='submit']").click();
  await page.locator("//span[text()='Manage']").hover({force:true});
  await page.locator("//a[normalize-space()='Manage Courses']").click()

});
