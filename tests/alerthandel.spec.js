import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  await page.locator("//button[text()='Click for JS Alert']").click();
  page.on('dialog', async dialog => {
    expect(d.type()).toContain("alert");
    expect(d.message()).toContain("I am a JS Alert");
    await d.accept();



  });
  await expect(page.locator('#result')).toBeVisible('You successfully clicked an alert');
});

test('test-1', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

 // await page.locator("//button[text()='Click for JS Alert']").click();
  //page.on('dialog', async dialog => {
   // expect(d.type()).toContain("alert");
   //// console.log(d.message());
   // await d.accept();

  //});

  page.on('dialog', async (dialogWindow) => {
  expect(dialogWindow.type()).toContain("prompt")

  expect(dialogWindow.message()).toContain("I am a JS prompt")

  await dialogWindow.accept("Chiranjeet")
});
    


await page.locator("//button[text()='Click for JS Prompt']").click()

await page.waitForTimeout(5000)

});