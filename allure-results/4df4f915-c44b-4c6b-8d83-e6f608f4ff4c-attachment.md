# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scrum-6.spec.ts >> SCRUM-6 OrangeHRM End-to-End Coverage >> Valid login using correct credentials
- Location: tests\scrum-6.spec.ts:68:7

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
> 70  |     await page.goto(loginUrl);
      |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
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
  159 |     await login(page);
  160 |     await page.goto(`${baseURL}/pim/viewEmployeeList`);
  161 | 
  162 |     // Search using a valid employee ID.
  163 |     await page.getByLabel('Employee Id').fill('0385');
  164 |     await page.getByRole('button', { name: 'Search' }).click();
  165 |     await expect(page.locator('div[role="row"]', { hasText: '0385' })).toBeVisible();
  166 | 
  167 |     // Search using a valid employee name.
  168 |     await page.getByRole('button', { name: 'Reset' }).click();
  169 |     await page.getByLabel('Employee Name').fill('Alex Wilson');
  170 |     await page.getByRole('button', { name: 'Search' }).click();
```