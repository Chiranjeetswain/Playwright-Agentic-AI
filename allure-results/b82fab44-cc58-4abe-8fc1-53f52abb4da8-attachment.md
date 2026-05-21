# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scrum-6.spec.ts >> SCRUM-6 OrangeHRM End-to-End Coverage >> Update profile details and verify dashboard shortcuts
- Location: tests\scrum-6.spec.ts:258:7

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
  7   | const adminUser = 'Admin';
  8   | const adminPass = 'admin123';
  9   | const resumeFile = path.resolve(process.cwd(), 'uploads', 'image1.jpg');
  10  | 
  11  | const login = async (page, username = adminUser, password = adminPass) => {
  12  |   await page.goto(loginUrl);
> 13  |   await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
      |                                                                 ^ Error: expect(locator).toBeVisible() failed
  14  |   await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  15  |   await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
  16  |   await page.getByRole('textbox', { name: 'Username' }).fill(username);
  17  |   await page.getByRole('textbox', { name: 'Password' }).fill(password);
  18  |   await page.getByRole('button', { name: 'Login' }).click();
  19  |   await expect(page).toHaveURL(/(dashboard|viewSystemUsers|viewEmployeeList|viewLeaveModule|viewRecruitmentModule|viewMyDetails)/);
  20  | };
  21  | 
  22  | const logout = async (page) => {
  23  |   try {
  24  |     await page.getByText('Derrick Bennett').click();
  25  |     await page.getByRole('link', { name: 'Logout' }).click();
  26  |   } catch {
  27  |     await page.goto(logoutUrl);
  28  |   }
  29  |   await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  30  | };
  31  | 
  32  | const addEmployee = async (page, firstName, lastName, employeeId = '') => {
  33  |   await page.goto(`${baseURL}/pim/addEmployee`);
  34  |   await expect(page.getByRole('textbox', { name: 'First Name' })).toBeVisible();
  35  |   await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
  36  |   await page.getByRole('textbox', { name: 'Middle Name' }).fill('M');
  37  |   await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
  38  |   if (employeeId) {
  39  |     await page.locator('input[placeholder="Employee Id"]').first().fill(employeeId);
  40  |   }
  41  |   await page.getByRole('button', { name: 'Save' }).click();
  42  |   await expect(page.getByText('Personal Details')).toBeVisible();
  43  | };
  44  | 
  45  | const selectEmployeeListRow = async (page, fullName) => {
  46  |   await page.goto(`${baseURL}/pim/viewEmployeeList`);
  47  |   await expect(page.getByLabel('Employee Name')).toBeVisible();
  48  |   await page.getByLabel('Employee Name').fill(fullName);
  49  |   await page.getByRole('button', { name: 'Search' }).click();
  50  |   const row = page.locator('div[role="row"]', { hasText: fullName }).first();
  51  |   await expect(row).toBeVisible();
  52  |   return row;
  53  | };
  54  | 
  55  | const addAdminUser = async (page, username, employeeName) => {
  56  |   await page.goto(`${baseURL}/admin/viewSystemUsers`);
  57  |   await page.getByRole('button', { name: 'Add' }).click();
  58  |   await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  59  |   await page.getByRole('combobox', { name: 'User Role' }).selectOption({ label: 'ESS' });
  60  |   await page.getByRole('textbox', { name: 'Employee Name' }).fill(employeeName);
  61  |   await page.getByRole('textbox', { name: 'Username' }).fill(username);
  62  |   await page.getByRole('combobox', { name: 'Status' }).selectOption({ label: 'Enabled' });
  63  |   await page.getByRole('button', { name: 'Save' }).click();
  64  |   await expect(page.getByText(username)).toBeVisible();
  65  | };
  66  | 
  67  | test.describe('SCRUM-6 OrangeHRM End-to-End Coverage', () => {
  68  |   test('Valid login using correct credentials', async ({ page }) => {
  69  |     // Navigate to the OrangeHRM login page.
  70  |     await page.goto(loginUrl);
  71  | 
  72  |     // expect: Login page loads successfully.
  73  |     await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  74  |     await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  75  |     await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
  76  | 
  77  |     // Enter valid credentials and submit the login form.
  78  |     await page.getByRole('textbox', { name: 'Username' }).fill(adminUser);
  79  |     await page.getByRole('textbox', { name: 'Password' }).fill(adminPass);
  80  |     await page.getByRole('button', { name: 'Login' }).click();
  81  | 
  82  |     // expect: Dashboard or home page is displayed.
  83  |     await expect(page).toHaveURL(/(dashboard|viewSystemUsers|viewEmployeeList)/);
  84  |   });
  85  | 
  86  |   test('Invalid login credentials show an error', async ({ page }) => {
  87  |     // Navigate to the OrangeHRM login page.
  88  |     await page.goto(loginUrl);
  89  | 
  90  |     // Enter invalid credentials and submit the form.
  91  |     await page.getByRole('textbox', { name: 'Username' }).fill('BadUser');
  92  |     await page.getByRole('textbox', { name: 'Password' }).fill('BadPass');
  93  |     await page.getByRole('button', { name: 'Login' }).click();
  94  | 
  95  |     // expect: A clear invalid credentials error message is displayed.
  96  |     await expect(page.getByText('Invalid credentials')).toBeVisible();
  97  |     await expect(page).toHaveURL(loginUrl);
  98  |   });
  99  | 
  100 |   test('Secure logout returns to login page', async ({ page }) => {
  101 |     // Login with valid credentials.
  102 |     await login(page);
  103 | 
  104 |     // Click the logout action.
  105 |     await logout(page);
  106 | 
  107 |     // expect: The application redirects to the login page.
  108 |     await expect(page).toHaveURL(loginUrl);
  109 |   });
  110 | 
  111 |   test('Add and edit employee record', async ({ page }) => {
  112 |     // Login as HR Admin and navigate to employee management.
  113 |     await login(page);
```