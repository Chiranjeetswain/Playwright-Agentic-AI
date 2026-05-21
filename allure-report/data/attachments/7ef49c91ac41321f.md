# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: mousehover.spec.js >> test
- Location: tests\mousehover.spec.js:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.hover: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//span[text()=\'Manage\']')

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
  - generic [ref=e20]:
    - img "Login" [ref=e22]
    - generic [ref=e23]:
      - generic [ref=e25]:
        - heading "Sign In" [level=2] [ref=e26]
        - textbox "Enter Email" [ref=e27]: chiranjeetswain@gmail.com
        - textbox "Enter Password" [ref=e28]: "14789654"
        - heading "error Something went wrong" [level=2] [ref=e29]:
          - img "error" [ref=e30]
          - text: Something went wrong
        - button "Sign in" [active] [ref=e31] [cursor=pointer]
        - link "New user? Signup" [ref=e32] [cursor=pointer]:
          - /url: /signup
      - generic [ref=e33]:
        - heading "Connect with us" [level=2] [ref=e34]
        - generic [ref=e35] [cursor=pointer]:
          - link [ref=e36]:
            - /url: https://youtube.com/MukeshOtwani
            - img [ref=e37]
          - link [ref=e40]:
            - /url: https://twitter.com/MukeshOtwani
            - img [ref=e41]
          - link [ref=e43]:
            - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
            - img [ref=e44]
          - link [ref=e46]:
            - /url: https://www.facebook.com/groups/256655817858291
            - img [ref=e47]
          - link [ref=e49]:
            - /url: https://learn-automation/reddit
            - img [ref=e50]
  - generic [ref=e64]:
    - generic [ref=e65]:
      - heading "Learn Automation By Mukesh Otwani" [level=3] [ref=e66]
      - heading "©2023 All rights reserved" [level=2] [ref=e67]
    - generic [ref=e68] [cursor=pointer]:
      - link [ref=e69]:
        - /url: https://youtube.com/MukeshOtwani
        - img [ref=e70]
      - link [ref=e73]:
        - /url: https://twitter.com/MukeshOtwani
        - img [ref=e74]
      - link [ref=e76]:
        - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
        - img [ref=e77]
      - link [ref=e79]:
        - /url: https://www.facebook.com/groups/256655817858291
        - img [ref=e80]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test', async ({ page }) => {
  4  |   await page.goto('https://freelance-learn-automation.vercel.app/login');
  5  |   await page.getByPlaceholder('Enter Email').type("chiranjeetswain@gmail.com");
  6  |   await page.getByPlaceholder('Enter Password').type("14789654");
  7  |   await page.locator("button[type='submit']").click();
> 8  |   await page.locator("//span[text()='Manage']").hover({force:true});
     |                                                 ^ Error: locator.hover: Test timeout of 30000ms exceeded.
  9  |   await page.locator("//a[normalize-space()='Manage Courses']").click()
  10 | 
  11 | });
  12 | 
```