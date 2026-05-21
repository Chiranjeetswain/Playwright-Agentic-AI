# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scrum-6.spec.js >> SCRUM-6 OrangeHRM End-to-End Coverage >> Create user, assign role, reset password
- Location: tests\scrum-6.spec.js:238:7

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
              - paragraph [ref=e127]: John R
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
> 58  |   await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
      |                                                                 ^ Error: expect(locator).toBeVisible() failed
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
  114 | 
  115 |     const firstName = `Test${Date.now()}`;
  116 |     const lastName = 'Employee';
  117 |     const fullName = `${firstName} ${lastName}`;
  118 | 
  119 |     // Add a new employee, save the record.
  120 |     await addEmployee(page, firstName, lastName);
  121 | 
  122 |     // expect: New employee record is created.
  123 |     await expect(page.getByText('Personal Details')).toBeVisible();
  124 | 
  125 |     // Search and edit details.
  126 |     const row = await selectEmployeeListRow(page, fullName);
  127 |     await row.locator('button').nth(0).click();
  128 | 
  129 |     const updatedLastName = `${lastName}-Updated`;
  130 |     await page.getByRole('textbox', { name: 'Last Name' }).fill(updatedLastName);
  131 |     await page.getByRole('button', { name: 'Save' }).click();
  132 | 
  133 |     // expect: Edited employee details are saved and visible.
  134 |     await expect(page.getByText(updatedLastName)).toBeVisible();
  135 |   });
  136 | 
  137 |   test('Delete an employee record', async ({ page }) => {
  138 |     // Login as HR Admin and create a record for deletion.
  139 |     await login(page);
  140 |     const firstName = `Del${Date.now()}`;
  141 |     const lastName = 'Target';
  142 |     const fullName = `${firstName} ${lastName}`;
  143 |     await addEmployee(page, firstName, lastName);
  144 | 
  145 |     // Locate the employee record eligible for deletion.
  146 |     const row = await selectEmployeeListRow(page, fullName);
  147 |     await row.locator('button').nth(1).click();
  148 | 
  149 |     // Confirm the delete action.
  150 |     await page.getByRole('button', { name: 'Yes, Delete' }).click();
  151 |     await page.getByRole('button', { name: 'Search' }).click();
  152 | 
  153 |     // expect: Employee record is removed from the list.
  154 |     await expect(page.locator('div[role="row"]', { hasText: fullName })).toHaveCount(0);
  155 |   });
  156 | 
  157 |   test('Search employee by ID or name', async ({ page }) => {
  158 |     // Navigate to employee search in employee management.
```