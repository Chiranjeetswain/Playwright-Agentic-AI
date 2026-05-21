# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: codegen.spec.js >> test
- Location: tests\codegen.spec.js:3:5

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
  1 | import { test, expect } from '@playwright/test';
  2 | 
  3 | test('test', async ({ page }) => {
> 4 |   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    |              ^ Error: page.goto: Test timeout of 30000ms exceeded.
  5 | });
```