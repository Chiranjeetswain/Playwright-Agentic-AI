# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: alerthandel.spec.js >> test-1
- Location: tests\alerthandel.spec.js:18:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e4]:
    - link "Fork me on GitHub":
      - /url: https://github.com/tourdedave/the-internet
      - img "Fork me on GitHub" [ref=e5] [cursor=pointer]
    - generic [ref=e7]:
      - heading "JavaScript Alerts" [level=3] [ref=e8]
      - paragraph [ref=e9]: Here are some examples of different JavaScript alerts which can be troublesome for automation
      - list [ref=e10]:
        - listitem [ref=e11]:
          - button "Click for JS Alert" [ref=e12] [cursor=pointer]
        - listitem [ref=e13]:
          - button "Click for JS Confirm" [ref=e14] [cursor=pointer]
        - listitem [ref=e15]:
          - button "Click for JS Prompt" [active] [ref=e16] [cursor=pointer]
      - heading "Result:" [level=4] [ref=e17]
      - paragraph [ref=e18]: "You entered: Chiranjeet"
  - generic [ref=e20]:
    - separator [ref=e21]
    - generic [ref=e22]:
      - text: Powered by
      - link "Elemental Selenium" [ref=e23] [cursor=pointer]:
        - /url: http://elementalselenium.com/
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test', async ({ page }) => {
  4  |   await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  5  | 
  6  |   await page.locator("//button[text()='Click for JS Alert']").click();
  7  |   page.on('dialog', async dialog => {
  8  |     expect(d.type()).toContain("alert");
  9  |     expect(d.message()).toContain("I am a JS Alert");
  10 |     await d.accept();
  11 | 
  12 | 
  13 | 
  14 |   });
  15 |   await expect(page.locator('#result')).toBeVisible('You successfully clicked an alert');
  16 | });
  17 | 
  18 | test('test-1', async ({ page }) => {
  19 |   await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  20 | 
  21 |  // await page.locator("//button[text()='Click for JS Alert']").click();
  22 |   //page.on('dialog', async dialog => {
  23 |    // expect(d.type()).toContain("alert");
  24 |    //// console.log(d.message());
  25 |    // await d.accept();
  26 | 
  27 |   //});
  28 | 
  29 |   page.on('dialog', async (dialogWindow) => {
  30 |   expect(dialogWindow.type()).toContain("prompt")
  31 | 
  32 |   expect(dialogWindow.message()).toContain("I am a JS prompt")
  33 | 
  34 |   await dialogWindow.accept("Chiranjeet")
  35 | });
  36 |     
  37 | 
  38 | 
  39 | await page.locator("//button[text()='Click for JS Prompt']").click()
  40 | 
> 41 | await page.waitForTimeout(5000)
     |            ^ Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
  42 | 
  43 | });
```