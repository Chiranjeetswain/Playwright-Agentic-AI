# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: code.spec.js >> test
- Location: tests\code.spec.js:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test', async ({ page }) => {
> 4  |   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
     |              ^ Error: page.goto: Test timeout of 30000ms exceeded.
  5  |   await expect(page.getByRole('img', { name: 'company-branding' })).toBeVisible();
  6  | 
  7  |   await page.getByRole('textbox', { name: 'Username' }).click();
  8  |   await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  9  |   await page.getByRole('textbox', { name: 'Password' }).click();
  10 |   await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  11 |   await page.getByRole('button', { name: 'Login' }).click();
  12 |   await expect(page.locator('div').filter({ hasText: /^Dashboard$/ })).toBeVisible();
  13 |   await page.getByRole('link', { name: 'Admin' }).click();
  14 |   await expect(page.getByRole('heading', { name: '/ User Management' })).toBeVisible();
  15 | });
```