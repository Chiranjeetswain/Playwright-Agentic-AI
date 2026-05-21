import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://freelance-learn-automation.vercel.app/signup');
  await expect(page.getByRole('img', { name: 'logo' })).toBeVisible();


  await page.getByRole('textbox', { name: 'Name' }).fill('chiranjeet');
 
  await page.getByRole('textbox', { name: 'Email' }).fill('chiranjeetswain@gmail.com');
  await page.getByRole('textbox', { name: 'Password must be atleast 6' }).click();
  await page.getByRole('textbox', { name: 'Password must be atleast 6' }).fill('14789654');
  await page.getByRole('checkbox', { name: 'SQL', exact: true }).check();
  await page.getByRole('checkbox', { name: 'JavaScript' }).check();
  await page.getByRole('checkbox', { name: 'AWS' }).check();
  await page.locator('#gender2').check();
  await page.locator('#gender1').check();
  await page.locator('#state').selectOption({ value: 'Odisha' });
  await page.waitForTimeout(5000);
  await page.locator('#hobbies').selectOption([ 'Dancing', 'Playing' ]);
  await page.getByRole('button', { name: 'Sign up' }).click();
  await expect(page.getByRole('heading', { name: 'Learn Automation Courses' })).toBeVisible(); 
  await page.waitForTimeout(5000);
 //const value = await page.locator('#state').textContent();
  //console.log("Selected state: " + value);
  //await expect(value.includes('Odisha')).toBeTruthy();
  

});
test.skip('verify selected state', async ({ page }) => {
  const value = await page.locator('#state').textContent();
  console.log("Selected state: " + value);
  await expect(value.includes('Odisha')).toBeTruthy();
});