# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dropdown.spec.js >> test
- Location: tests\dropdown.spec.js:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Name' })

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6] [cursor=pointer]:
        - img "logo" [ref=e7]
        - heading "Learn Automation Courses" [level=1] [ref=e8]
      - generic [ref=e9]:
        - img "menu" [ref=e10] [cursor=pointer]
        - generic [ref=e11]:
          - generic [ref=e12]:
            - text: Learn Automation Courses
            - img "delete" [ref=e13] [cursor=pointer]
          - generic [ref=e14]:
            - link "Home" [ref=e15] [cursor=pointer]:
              - /url: /
              - generic [ref=e16]: Home
            - link "Practise" [ref=e17] [cursor=pointer]:
              - /url: /practise
              - generic [ref=e18]: Practise
            - button "Log in" [ref=e19] [cursor=pointer]
  - img "Login" [ref=e27]
  - generic [ref=e29]:
    - generic [ref=e30]:
      - heading "Learn Automation By Mukesh Otwani" [level=3] [ref=e31]
      - heading "©2023 All rights reserved" [level=2] [ref=e32]
    - generic [ref=e33] [cursor=pointer]:
      - link [ref=e34]:
        - /url: https://youtube.com/MukeshOtwani
        - img [ref=e35]
      - link [ref=e38]:
        - /url: https://twitter.com/MukeshOtwani
        - img [ref=e39]
      - link [ref=e41]:
        - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
        - img [ref=e42]
      - link [ref=e44]:
        - /url: https://www.facebook.com/groups/256655817858291
        - img [ref=e45]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test', async ({ page }) => {
  4  |   await page.goto('https://freelance-learn-automation.vercel.app/signup');
  5  |   await expect(page.getByRole('img', { name: 'logo' })).toBeVisible();
  6  | 
  7  | 
> 8  |   await page.getByRole('textbox', { name: 'Name' }).fill('chiranjeet');
     |                                                     ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  9  |  
  10 |   await page.getByRole('textbox', { name: 'Email' }).fill('chiranjeetswain@gmail.com');
  11 |   await page.getByRole('textbox', { name: 'Password must be atleast 6' }).click();
  12 |   await page.getByRole('textbox', { name: 'Password must be atleast 6' }).fill('14789654');
  13 |   await page.getByRole('checkbox', { name: 'SQL', exact: true }).check();
  14 |   await page.getByRole('checkbox', { name: 'JavaScript' }).check();
  15 |   await page.getByRole('checkbox', { name: 'AWS' }).check();
  16 |   await page.locator('#gender2').check();
  17 |   await page.locator('#gender1').check();
  18 |   await page.locator('#state').selectOption({ value: 'Odisha' });
  19 |   await page.waitForTimeout(5000);
  20 |   await page.locator('#hobbies').selectOption([ 'Dancing', 'Playing' ]);
  21 |   await page.getByRole('button', { name: 'Sign up' }).click();
  22 |   await expect(page.getByRole('heading', { name: 'Learn Automation Courses' })).toBeVisible(); 
  23 |   await page.waitForTimeout(5000);
  24 |  //const value = await page.locator('#state').textContent();
  25 |   //console.log("Selected state: " + value);
  26 |   //await expect(value.includes('Odisha')).toBeTruthy();
  27 |   
  28 | 
  29 | });
  30 | test.skip('verify selected state', async ({ page }) => {
  31 |   const value = await page.locator('#state').textContent();
  32 |   console.log("Selected state: " + value);
  33 |   await expect(value.includes('Odisha')).toBeTruthy();
  34 | });
```