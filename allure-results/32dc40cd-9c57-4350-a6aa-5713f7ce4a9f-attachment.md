# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scrum-6.spec.js >> SCRUM-6 OrangeHRM End-to-End Coverage >> Create user, assign role, reset password
- Location: tests\scrum-6.spec.js:233:7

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
- generic [ref=e3]:
  - generic:
    - complementary [ref=e4]:
      - navigation "Sidepanel" [ref=e5]:
        - generic [ref=e6]:
          - link "client brand banner" [ref=e7] [cursor=pointer]:
            - /url: https://www.orangehrm.com/
            - img "client brand banner" [ref=e9]
          - text: 
        - generic [ref=e10]:
          - generic [ref=e11]:
            - generic [ref=e12]:
              - textbox "Search" [ref=e15]
              - button "" [ref=e16] [cursor=pointer]:
                - generic [ref=e17]: 
            - separator [ref=e18]
          - list [ref=e19]:
            - listitem [ref=e20]:
              - link "Admin" [ref=e21] [cursor=pointer]:
                - /url: /web/index.php/admin/viewAdminModule
                - generic [ref=e24]: Admin
            - listitem [ref=e25]:
              - link "PIM" [ref=e26] [cursor=pointer]:
                - /url: /web/index.php/pim/viewPimModule
                - generic [ref=e40]: PIM
            - listitem [ref=e41]:
              - link "Leave" [ref=e42] [cursor=pointer]:
                - /url: /web/index.php/leave/viewLeaveModule
                - generic [ref=e45]: Leave
            - listitem [ref=e46]:
              - link "Time" [ref=e47] [cursor=pointer]:
                - /url: /web/index.php/time/viewTimeModule
                - generic [ref=e53]: Time
            - listitem [ref=e54]:
              - link "Recruitment" [ref=e55] [cursor=pointer]:
                - /url: /web/index.php/recruitment/viewRecruitmentModule
                - generic [ref=e61]: Recruitment
            - listitem [ref=e62]:
              - link "My Info" [ref=e63] [cursor=pointer]:
                - /url: /web/index.php/pim/viewMyDetails
                - generic [ref=e69]: My Info
            - listitem [ref=e70]:
              - link "Performance" [ref=e71] [cursor=pointer]:
                - /url: /web/index.php/performance/viewPerformanceModule
                - generic [ref=e79]: Performance
            - listitem [ref=e80]:
              - link "Dashboard" [ref=e81] [cursor=pointer]:
                - /url: /web/index.php/dashboard/index
                - generic [ref=e84]: Dashboard
            - listitem [ref=e85]:
              - link "Directory" [ref=e86] [cursor=pointer]:
                - /url: /web/index.php/directory/viewDirectory
                - generic [ref=e89]: Directory
            - listitem [ref=e90]:
              - link "Maintenance" [ref=e91] [cursor=pointer]:
                - /url: /web/index.php/maintenance/viewMaintenanceModule
                - generic [ref=e95]: Maintenance
            - listitem [ref=e96]:
              - link "Claim" [ref=e97] [cursor=pointer]:
                - /url: /web/index.php/claim/viewClaimModule
                - img [ref=e100]
                - generic [ref=e104]: Claim
            - listitem [ref=e105]:
              - link "Buzz" [ref=e106] [cursor=pointer]:
                - /url: /web/index.php/buzz/viewBuzz
                - generic [ref=e109]: Buzz
    - banner [ref=e110]:
      - generic [ref=e111]:
        - generic [ref=e112]:
          - text: 
          - heading "Admin" [level=6] [ref=e114]
        - link "Upgrade" [ref=e116]:
          - /url: https://orangehrm.com/open-source/upgrade-to-advanced
          - button "Upgrade" [ref=e117] [cursor=pointer]: Upgrade
        - list [ref=e123]:
          - listitem [ref=e124]:
            - generic [ref=e125] [cursor=pointer]:
              - img "profile picture" [ref=e126]
              - paragraph [ref=e127]: Jay Rajale
              - generic [ref=e128]: 
      - navigation "Topbar Menu" [ref=e130]:
        - list [ref=e131]:
          - listitem [ref=e132] [cursor=pointer]:
            - generic [ref=e133]:
              - text: User Management
              - generic [ref=e134]: 
          - listitem [ref=e135] [cursor=pointer]:
            - generic [ref=e136]:
              - text: Job
              - generic [ref=e137]: 
          - listitem [ref=e138] [cursor=pointer]:
            - generic [ref=e139]:
              - text: Organization
              - generic [ref=e140]: 
          - listitem [ref=e141] [cursor=pointer]:
            - generic [ref=e142]:
              - text: Qualifications
              - generic [ref=e143]: 
          - listitem [ref=e144] [cursor=pointer]:
            - link "Nationalities" [ref=e145]:
              - /url: "#"
          - listitem [ref=e146] [cursor=pointer]:
            - link "Corporate Branding" [ref=e147]:
              - /url: "#"
          - listitem [ref=e148] [cursor=pointer]:
            - generic [ref=e149]:
              - text: Configuration
              - generic [ref=e150]: 
          - button "" [ref=e152] [cursor=pointer]:
            - generic [ref=e153]: 
  - generic [ref=e154]:
    - generic [ref=e157]:
      - heading "Add User" [level=6] [ref=e158]
      - separator [ref=e159]
      - generic [ref=e160]:
        - generic [ref=e162]:
          - generic [ref=e164]:
            - generic [ref=e166]: User Role*
            - generic [ref=e169] [cursor=pointer]:
              - generic [ref=e170]: "-- Select --"
              - generic [ref=e172]: 
          - generic [ref=e174]:
            - generic [ref=e176]: Employee Name*
            - textbox "Type for hints..." [ref=e180]
          - generic [ref=e182]:
            - generic [ref=e184]: Status*
            - generic [ref=e187] [cursor=pointer]:
              - generic [ref=e188]: "-- Select --"
              - generic [ref=e190]: 
          - generic [ref=e192]:
            - generic [ref=e194]: Username*
            - textbox [ref=e196]
        - generic [ref=e198]:
          - generic [ref=e199]:
            - generic [ref=e200]:
              - generic [ref=e202]: Password*
              - textbox [ref=e204]
            - paragraph [ref=e205]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
          - generic [ref=e207]:
            - generic [ref=e209]: Confirm Password*
            - textbox [ref=e211]
        - separator [ref=e212]
        - generic [ref=e213]:
          - paragraph [ref=e214]: "* Required"
          - button "Cancel" [ref=e215] [cursor=pointer]
          - button "Save" [ref=e216] [cursor=pointer]
    - generic [ref=e217]:
      - paragraph [ref=e218]: OrangeHRM OS 5.8
      - paragraph [ref=e219]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=e220] [cursor=pointer]:
          - /url: http://www.orangehrm.com
        - text: . All rights reserved.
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
  13  |   await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  14  |   await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  15  |   await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
  16  |   await page.getByRole('textbox', { name: 'Username' }).fill(username);
  17  |   await page.getByRole('textbox', { name: 'Password' }).fill(password);
  18  |   await page.getByRole('button', { name: 'Login' }).click();
  19  |   await expect(page).toHaveURL(/(dashboard|viewSystemUsers|viewEmployeeList|viewLeaveModule|viewRecruitmentModule|viewMyDetails)/);
  20  | };
  21  | 
  22  | const logout = async (page) => {
  23  |   await page.goto(logoutUrl);
  24  |   await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  25  | };
  26  | 
  27  | const addEmployee = async (page, firstName, lastName, employeeId = '') => {
  28  |   await page.goto(`${baseURL}/pim/addEmployee`);
  29  |   await expect(page.getByRole('textbox', { name: 'First Name' })).toBeVisible();
  30  |   await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
  31  |   await page.getByRole('textbox', { name: 'Middle Name' }).fill('M');
  32  |   await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
  33  |   if (employeeId) {
  34  |     await page.locator('input[placeholder="Employee Id"]').first().fill(employeeId);
  35  |   }
  36  |   await page.getByRole('button', { name: 'Save' }).click();
  37  |   await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();
  38  | };
  39  | 
  40  | const selectEmployeeListRow = async (page, fullName) => {
  41  |   await page.goto(`${baseURL}/pim/viewEmployeeList`);
  42  |   await expect(page.getByLabel('Employee Name')).toBeVisible();
  43  |   await page.getByLabel('Employee Name').fill(fullName);
  44  |   await page.getByRole('button', { name: 'Search' }).click();
  45  |   const row = page.locator('div[role="row"]', { hasText: fullName }).first();
  46  |   await expect(row).toBeVisible();
  47  |   return row;
  48  | };
  49  | 
  50  | const addAdminUser = async (page, username, employeeName) => {
  51  |   await page.goto(`${baseURL}/admin/viewSystemUsers`);
  52  |   await page.getByRole('button', { name: 'Add' }).click();
> 53  |   await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
      |                                                                 ^ Error: expect(locator).toBeVisible() failed
  54  |   await page.getByRole('combobox', { name: 'User Role' }).selectOption({ label: 'ESS' });
  55  |   await page.getByRole('textbox', { name: 'Employee Name' }).fill(employeeName);
  56  |   await page.getByRole('textbox', { name: 'Username' }).fill(username);
  57  |   await page.getByRole('combobox', { name: 'Status' }).selectOption({ label: 'Enabled' });
  58  |   await page.getByRole('button', { name: 'Save' }).click();
  59  |   await expect(page.getByText(username)).toBeVisible();
  60  | };
  61  | 
  62  | test.describe('SCRUM-6 OrangeHRM End-to-End Coverage', () => {
  63  |   test('Valid login using correct credentials', async ({ page }) => {
  64  |     // Navigate to the OrangeHRM login page.
  65  |     await page.goto(loginUrl);
  66  | 
  67  |     // expect: Login page loads successfully.
  68  |     await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  69  |     await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  70  |     await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
  71  | 
  72  |     // Enter valid credentials and submit the login form.
  73  |     await page.getByRole('textbox', { name: 'Username' }).fill(adminUser);
  74  |     await page.getByRole('textbox', { name: 'Password' }).fill(adminPass);
  75  |     await page.getByRole('button', { name: 'Login' }).click();
  76  | 
  77  |     // expect: Dashboard or home page is displayed.
  78  |     await expect(page).toHaveURL(/(dashboard|viewSystemUsers|viewEmployeeList)/);
  79  |   });
  80  | 
  81  |   test('Invalid login credentials show an error', async ({ page }) => {
  82  |     // Navigate to the OrangeHRM login page.
  83  |     await page.goto(loginUrl);
  84  | 
  85  |     // Enter invalid credentials and submit the form.
  86  |     await page.getByRole('textbox', { name: 'Username' }).fill('BadUser');
  87  |     await page.getByRole('textbox', { name: 'Password' }).fill('BadPass');
  88  |     await page.getByRole('button', { name: 'Login' }).click();
  89  | 
  90  |     // expect: A clear invalid credentials error message is displayed.
  91  |     await expect(page.getByText('Invalid credentials')).toBeVisible();
  92  |     await expect(page).toHaveURL(loginUrl);
  93  |   });
  94  | 
  95  |   test('Secure logout returns to login page', async ({ page }) => {
  96  |     // Login with valid credentials.
  97  |     await login(page);
  98  | 
  99  |     // Click the logout action.
  100 |     await logout(page);
  101 | 
  102 |     // expect: The application redirects to the login page.
  103 |     await expect(page).toHaveURL(loginUrl);
  104 |   });
  105 | 
  106 |   test('Add and edit employee record', async ({ page }) => {
  107 |     // Login as HR Admin and navigate to employee management.
  108 |     await login(page);
  109 | 
  110 |     const firstName = `Test${Date.now()}`;
  111 |     const lastName = 'Employee';
  112 |     const fullName = `${firstName} ${lastName}`;
  113 | 
  114 |     // Add a new employee, save the record.
  115 |     await addEmployee(page, firstName, lastName);
  116 | 
  117 |     // expect: New employee record is created.
  118 |     await expect(page.getByText('Personal Details')).toBeVisible();
  119 | 
  120 |     // Search and edit details.
  121 |     const row = await selectEmployeeListRow(page, fullName);
  122 |     await row.locator('button').nth(0).click();
  123 | 
  124 |     const updatedLastName = `${lastName}-Updated`;
  125 |     await page.getByRole('textbox', { name: 'Last Name' }).fill(updatedLastName);
  126 |     await page.getByRole('button', { name: 'Save' }).click();
  127 | 
  128 |     // expect: Edited employee details are saved and visible.
  129 |     await expect(page.getByText(updatedLastName)).toBeVisible();
  130 |   });
  131 | 
  132 |   test('Delete an employee record', async ({ page }) => {
  133 |     // Login as HR Admin and create a record for deletion.
  134 |     await login(page);
  135 |     const firstName = `Del${Date.now()}`;
  136 |     const lastName = 'Target';
  137 |     const fullName = `${firstName} ${lastName}`;
  138 |     await addEmployee(page, firstName, lastName);
  139 | 
  140 |     // Locate the employee record eligible for deletion.
  141 |     const row = await selectEmployeeListRow(page, fullName);
  142 |     await row.locator('button').nth(1).click();
  143 | 
  144 |     // Confirm the delete action.
  145 |     await page.getByRole('button', { name: 'Yes, Delete' }).click();
  146 |     await page.getByRole('button', { name: 'Search' }).click();
  147 | 
  148 |     // expect: Employee record is removed from the list.
  149 |     await expect(page.locator('div[role="row"]', { hasText: fullName })).toHaveCount(0);
  150 |   });
  151 | 
  152 |   test('Search employee by ID or name', async ({ page }) => {
  153 |     // Navigate to employee search in employee management.
```