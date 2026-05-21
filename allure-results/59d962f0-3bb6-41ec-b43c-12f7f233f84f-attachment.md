# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: iframehandel.spec.js >> test
- Location: tests\iframehandel.spec.js:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//a[text()=\'java.awt\']')

```

# Page snapshot

```yaml
- generic "Documentation frame" [active] [ref=e1]:
  - generic "Left frames" [ref=e2]:
    - generic "All Packages" [ref=e3]
    - generic "All classes and interfaces (except non-static nested types)" [ref=e4]
  - generic "Package, class and interface descriptions" [ref=e5]
```

# Test source

```ts
  1 | import { test, expect } from '@playwright/test';
  2 | 
  3 | test('test', async ({ page }) => {
  4 |   await page.goto('https://docs.oracle.com/javase/8/docs/api/');
> 5 |   await page.locator("//a[text()='java.awt']").click();
    |                                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  6 | });
  7 | 
```