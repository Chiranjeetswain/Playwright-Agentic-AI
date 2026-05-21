# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: uploadauto.spec.js >> test
- Location: tests\uploadauto.spec.js:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://the-internet.herokuapp.com/upload", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test', async ({ page }) => {
> 4  |   await page.goto('https://the-internet.herokuapp.com/upload');
     |              ^ Error: page.goto: Test timeout of 30000ms exceeded.
  5  |   await expect(page.getByRole('img', { name: 'Fork me on GitHub' })).toBeVisible();
  6  | 
  7  |   await page.locator('#file-upload').setInputFiles('C:\\Users\\LENOVO\\Downloads\\playwright-Test\\uploads\\image1.jpg');
  8  |   await page.locator('#file-submit').click();
  9  |   await expect(page.locator('//h3')).toBeVisible('File Uploaded!');
  10 |   await page.waitForTimeout(1500);
  11 | });
```