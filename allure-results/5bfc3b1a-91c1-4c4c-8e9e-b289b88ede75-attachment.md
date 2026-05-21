# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scrum-6.spec.js >> SCRUM-6 OrangeHRM End-to-End Coverage >> Create user, assign role, reset password
- Location: tests\scrum-6.spec.js:246:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('textbox', { name: 'Username' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('textbox', { name: 'Username' })

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img "company-branding" [ref=e8]
    - generic [ref=e9]:
      - heading "Login" [level=5] [ref=e10]
      - generic [ref=e11]:
        - generic [ref=e13]:
          - paragraph [ref=e14]: "Username : Admin"
          - paragraph [ref=e15]: "Password : admin123"
        - generic [ref=e16]:
          - generic [ref=e18]:
            - generic [ref=e19]:
              - generic [ref=e20]: 
              - generic [ref=e21]: Username
            - textbox "Username" [active] [ref=e23]
          - generic [ref=e25]:
            - generic [ref=e26]:
              - generic [ref=e27]: 
              - generic [ref=e28]: Password
            - textbox "Password" [ref=e30]
          - button "Login" [ref=e32] [cursor=pointer]
          - paragraph [ref=e34] [cursor=pointer]: Forgot your password?
      - generic [ref=e35]:
        - generic [ref=e36]:
          - link [ref=e37] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e40] [cursor=pointer]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e43] [cursor=pointer]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e46] [cursor=pointer]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e49]:
          - paragraph [ref=e50]: OrangeHRM OS 5.8
          - paragraph [ref=e51]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e52] [cursor=pointer]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - img "orangehrm-logo" [ref=e54]
```

# Test source

```ts
  1   | import path from 'path';
  2   | import { test, expect } from '@playwright/test';
  3   | 
  4   | const baseURL = 'https://opensource-demo.orangehrmlive.com/web/index.php';
  5   | const loginUrl = `${baseURL}/auth/login`;
  6   | const logoutUrl = `${baseURL}/auth/logout`;
  7   | const adminUser = 'admin';
  8   | const adminPass = 'admin123';
  9   | const resumeFile = path.resolve(process.cwd(), 'uploads', 'resume.txt');
  10  | 
  11  | const login = async (page, username = adminUser, password = adminPass) => {
  12  |   await page.goto(loginUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
> 13  |   await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
      |                                                                 ^ Error: expect(locator).toBeVisible() failed
  14  |   await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  15  |   await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
  16  |   await page.getByRole('textbox', { name: 'Username' }).fill(username);
  17  |   await page.getByRole('textbox', { name: 'Password' }).fill(password);
  18  |   await page.getByRole('button', { name: 'Login' }).click();
  19  |   await page.waitForURL(/(dashboard|viewSystemUsers|viewEmployeeList|viewLeaveModule|viewRecruitmentModule|viewMyDetails)/, { timeout: 15000 });
  20  | };
  21  | 
  22  | const logout = async (page) => {
  23  |   await page.locator('.oxd-userdropdown-name').click();
  24  |   await page.getByRole('menuitem', { name: 'Logout' }).click();
  25  |   await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  26  | };
  27  | 
  28  | const addEmployee = async (page, firstName, lastName, employeeId = '') => {
  29  |   await page.goto(`${baseURL}/pim/addEmployee`);
  30  |   await expect(page.getByRole('textbox', { name: 'First Name' })).toBeVisible();
  31  |   await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
  32  |   await page.getByRole('textbox', { name: 'Middle Name' }).fill('M');
  33  |   await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
  34  |   if (employeeId) {
  35  |     await page.locator('input[placeholder="Employee Id"]').first().fill(employeeId);
  36  |   }
  37  |   await page.getByRole('button', { name: 'Save' }).click();
  38  |   await expect(page.getByText(/Personal/i)).toBeVisible();
  39  | };
  40  | 
  41  | const selectEmployeeListRow = async (page, fullName) => {
  42  |   await page.goto(`${baseURL}/pim/viewEmployeeList`);
  43  |   await expect(page.getByLabel('Employee Name')).toBeVisible();
  44  |   await page.getByLabel('Employee Name').fill(fullName);
  45  |   await page.getByRole('button', { name: 'Search' }).click();
  46  |   const row = page.locator('div[role="row"]', { hasText: fullName }).first();
  47  |   await expect(row).toBeVisible();
  48  |   return row;
  49  | };
  50  | 
  51  | const addAdminUser = async (page, username, employeeName) => {
  52  |   await page.goto(`${baseURL}/admin/viewSystemUsers`);
  53  |   await page.getByRole('button', { name: 'Add' }).click();
  54  |   await expect(page.getByRole('combobox', { name: /User Role/i })).toBeVisible();
  55  |   await page.getByRole('combobox', { name: /User Role/i }).click();
  56  |   await page.getByText('ESS', { exact: true }).click();
  57  |   await page.getByRole('combobox', { name: /Employee Name/i }).fill(employeeName);
  58  |   await page.getByRole('textbox', { name: /Username/i }).fill(username);
  59  |   await page.getByRole('combobox', { name: /Status/i }).click();
  60  |   await page.getByText('Enabled', { exact: true }).click();
  61  |   await page.getByRole('button', { name: 'Save' }).click();
  62  |   await expect(page.getByText(username)).toBeVisible();
  63  | };
  64  | 
  65  | test.describe('SCRUM-6 OrangeHRM End-to-End Coverage', () => {
  66  |   test('Valid login using correct credentials', async ({ page }) => {
  67  |     // Navigate to the OrangeHRM login page.
  68  |     await page.goto(loginUrl);
  69  | 
  70  |     // expect: Login page loads successfully.
  71  |     await expect(page.getByPlaceholder('Username')).toBeVisible();
  72  |     await expect(page.getByPlaceholder('Password')).toBeVisible();
  73  |     await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
  74  | 
  75  |     // Enter valid credentials and submit the login form.
  76  |     await page.getByPlaceholder('Username').fill(adminUser);
  77  |     await page.getByPlaceholder('Password').fill(adminPass);
  78  |     await page.getByRole('button', { name: 'Login' }).click();
  79  | 
  80  |     // expect: Dashboard or home page is displayed.
  81  |     await expect(page).toHaveURL(/(dashboard|viewSystemUsers|viewEmployeeList)/);
  82  |   });
  83  | 
  84  |   test('Invalid login credentials show an error', async ({ page }) => {
  85  |     // Navigate to the OrangeHRM login page.
  86  |     await page.goto(loginUrl);
  87  | 
  88  |     // Enter invalid credentials and submit the form.
  89  |     await page.getByPlaceholder('Username').fill('BadUser');
  90  |     await page.getByPlaceholder('Password').fill('BadPass');
  91  |     await page.getByRole('button', { name: 'Login' }).click();
  92  | 
  93  |     // expect: A clear invalid credentials error message is displayed.
  94  |     await expect(page.getByText(/Invalid/i)).toBeVisible();
  95  |     await expect(page).toHaveURL(loginUrl);
  96  |   });
  97  | 
  98  |   test('Secure logout returns to login page', async ({ page }) => {
  99  |     // Login with valid credentials.
  100 |     await login(page);
  101 | 
  102 |     // Click the logout action.
  103 |     await logout(page);
  104 | 
  105 |     // expect: The application redirects to the login page.
  106 |     await expect(page).toHaveURL(loginUrl);
  107 |   });
  108 | 
  109 |   test.fixme('Add and edit employee record', async ({ page }) => {
  110 |     // Login as HR Admin and navigate to employee management.
  111 |     await login(page);
  112 | 
  113 |     const firstName = `Test${Date.now()}`;
```