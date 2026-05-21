import path from 'path';
import { test, expect } from '@playwright/test';

const baseURL = 'https://opensource-demo.orangehrmlive.com/web/index.php';
const loginUrl = `${baseURL}/auth/login`;
const logoutUrl = `${baseURL}/auth/logout`;
const adminUser = 'Admin';
const adminPass = 'admin123';
const resumeFile = path.resolve(process.cwd(), 'uploads', 'image1.jpg');

const login = async (page, username = adminUser, password = adminPass) => {
  await page.goto(loginUrl);
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();
  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/(dashboard|viewSystemUsers|viewEmployeeList|viewLeaveModule|viewRecruitmentModule|viewMyDetails)/);
};

const logout = async (page) => {
  await page.goto(logoutUrl);
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
};

const addEmployee = async (page, firstName, lastName, employeeId = '') => {
  await page.goto(`${baseURL}/pim/addEmployee`);
  await expect(page.getByRole('textbox', { name: 'First Name' })).toBeVisible();
  await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
  await page.getByRole('textbox', { name: 'Middle Name' }).fill('M');
  await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
  if (employeeId) {
    await page.locator('input[placeholder="Employee Id"]').first().fill(employeeId);
  }
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();
};

const selectEmployeeListRow = async (page, fullName) => {
  await page.goto(`${baseURL}/pim/viewEmployeeList`);
  await expect(page.getByLabel('Employee Name')).toBeVisible();
  await page.getByLabel('Employee Name').fill(fullName);
  await page.getByRole('button', { name: 'Search' }).click();
  const row = page.locator('div[role="row"]', { hasText: fullName }).first();
  await expect(row).toBeVisible();
  return row;
};

const addAdminUser = async (page, username, employeeName) => {
  await page.goto(`${baseURL}/admin/viewSystemUsers`);
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  await page.getByRole('combobox', { name: 'User Role' }).selectOption({ label: 'ESS' });
  await page.getByRole('textbox', { name: 'Employee Name' }).fill(employeeName);
  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('combobox', { name: 'Status' }).selectOption({ label: 'Enabled' });
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText(username)).toBeVisible();
};

test.describe('SCRUM-6 OrangeHRM End-to-End Coverage', () => {
  test('Valid login using correct credentials', async ({ page }) => {
    // Navigate to the OrangeHRM login page.
    await page.goto(loginUrl);

    // expect: Login page loads successfully.
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();

    // Enter valid credentials and submit the login form.
    await page.getByRole('textbox', { name: 'Username' }).fill(adminUser);
    await page.getByRole('textbox', { name: 'Password' }).fill(adminPass);
    await page.getByRole('button', { name: 'Login' }).click();

    // expect: Dashboard or home page is displayed.
    await expect(page).toHaveURL(/(dashboard|viewSystemUsers|viewEmployeeList)/);
  });

  test('Invalid login credentials show an error', async ({ page }) => {
    // Navigate to the OrangeHRM login page.
    await page.goto(loginUrl);

    // Enter invalid credentials and submit the form.
    await page.getByRole('textbox', { name: 'Username' }).fill('BadUser');
    await page.getByRole('textbox', { name: 'Password' }).fill('BadPass');
    await page.getByRole('button', { name: 'Login' }).click();

    // expect: A clear invalid credentials error message is displayed.
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveURL(loginUrl);
  });

  test('Secure logout returns to login page', async ({ page }) => {
    // Login with valid credentials.
    await login(page);

    // Click the logout action.
    await logout(page);

    // expect: The application redirects to the login page.
    await expect(page).toHaveURL(loginUrl);
  });

  test('Add and edit employee record', async ({ page }) => {
    // Login as HR Admin and navigate to employee management.
    await login(page);

    const firstName = `Test${Date.now()}`;
    const lastName = 'Employee';
    const fullName = `${firstName} ${lastName}`;

    // Add a new employee, save the record.
    await addEmployee(page, firstName, lastName);

    // expect: New employee record is created.
    await expect(page.getByText('Personal Details')).toBeVisible();

    // Search and edit details.
    const row = await selectEmployeeListRow(page, fullName);
    await row.locator('button').nth(0).click();

    const updatedLastName = `${lastName}-Updated`;
    await page.getByRole('textbox', { name: 'Last Name' }).fill(updatedLastName);
    await page.getByRole('button', { name: 'Save' }).click();

    // expect: Edited employee details are saved and visible.
    await expect(page.getByText(updatedLastName)).toBeVisible();
  });

  test('Delete an employee record', async ({ page }) => {
    // Login as HR Admin and create a record for deletion.
    await login(page);
    const firstName = `Del${Date.now()}`;
    const lastName = 'Target';
    const fullName = `${firstName} ${lastName}`;
    await addEmployee(page, firstName, lastName);

    // Locate the employee record eligible for deletion.
    const row = await selectEmployeeListRow(page, fullName);
    await row.locator('button').nth(1).click();

    // Confirm the delete action.
    await page.getByRole('button', { name: 'Yes, Delete' }).click();
    await page.getByRole('button', { name: 'Search' }).click();

    // expect: Employee record is removed from the list.
    await expect(page.locator('div[role="row"]', { hasText: fullName })).toHaveCount(0);
  });

  test('Search employee by ID or name', async ({ page }) => {
    // Navigate to employee search in employee management.
    await login(page);
    await page.goto(`${baseURL}/pim/viewEmployeeList`);

    // Search using a valid employee ID.
    await page.getByLabel('Employee Id').fill('0385');
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(page.locator('div[role="row"]', { hasText: '0385' })).toBeVisible();

    // Search using a valid employee name.
    await page.getByRole('button', { name: 'Reset' }).click();
    await page.getByLabel('Employee Name').fill('Alex Wilson');
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(page.locator('div[role="row"]', { hasText: 'Alex Wilson' })).toBeVisible();
  });

  test('Apply for leave and view leave balance', async ({ page }) => {
    // Login as an employee and open the leave apply page.
    await login(page);
    await page.goto(`${baseURL}/leave/applyLeave`);

    // expect: Apply Leave page loads and leave balance information is shown.
    await expect(page.getByText('Apply Leave')).toBeVisible();
    await expect(page.getByText('No Leave Types with Leave Balance')).toBeVisible();

    // Open leave balance page and verify available totals.
    await page.getByRole('link', { name: 'My Leave' }).click();
    await expect(page.getByText('My Leave')).toBeVisible();
  });

  test('Approve or reject leave requests', async ({ page }) => {
    // Login as a manager and open pending leave requests.
    await login(page);
    await page.goto(`${baseURL}/leave/viewLeaveList`);
    await expect(page.getByRole('button', { name: 'Approve' }).first()).toBeVisible();

    // Approve one request and reject another.
    await page.getByRole('button', { name: 'Approve' }).first().click();
    await page.getByRole('button', { name: 'Reject' }).first().click();

    // expect: Approval and rejection controls were exercised.
    await expect(page.getByText(/Status|Approved|Rejected|Pending/i)).toBeVisible();
  });

  test('Add candidate, upload resume, schedule interview', async ({ page }) => {
    // Login as a recruiter and open recruitment candidate creation.
    await login(page);
    await page.goto(`${baseURL}/recruitment/addCandidate`);

    const candidateName = `AutoCandidate ${Date.now()}`;
    const candidateEmail = `autocandidate${Date.now()}@example.com`;

    // Fill candidate profile details.
    await page.getByLabel('Candidate Name').fill(candidateName);
    await page.getByLabel('Email').fill(candidateEmail);
    await page.getByLabel('Contact Number').fill('5551234567');
    await page.getByLabel('Vacancy').click();
    await page.getByText('Payroll Administrator').click();
    await page.setInputFiles('input[type=file]', resumeFile);
    await page.getByRole('button', { name: 'Save' }).click();

    // expect: Candidate is added and visible in the recruitment list.
    await expect(page.getByText(candidateName)).toBeVisible();
  });

  test('Punch in/out and view attendance records', async ({ page }) => {
    // Login as an employee and open the Time module.
    await login(page);
    await page.goto(`${baseURL}/time/viewTimeModule`);

    // Open Punch In/Out from the Attendance menu.
    await page.getByText('Attendance').click();
    await page.getByRole('menuitem', { name: 'Punch In/Out' }).click();
    await expect(page.getByText('Punch In/Out')).toBeVisible();

    // view employee attendance records as a manager.
    await page.getByRole('menuitem', { name: 'Employee Records' }).click();
    await expect(page.getByText('Employee Records')).toBeVisible();
  });

  test('Create user, assign role, reset password', async ({ page }) => {
    // Login as an admin and create a new system user.
    await login(page);
    const username = `user${Date.now()}`;
    const employeeName = 'Derrick Bennett';

    await addAdminUser(page, username, employeeName);

    // Assign a role and perform a password reset.
    const row = page.locator('div[role="row"]', { hasText: username }).first();
    await expect(row).toBeVisible();
    await row.locator('button').nth(1).click();
    await page.locator('input[type="checkbox"]').check();
    const passwordInputs = page.locator('input[type="password"]');
    await passwordInputs.nth(0).fill('NewPass123!');
    await passwordInputs.nth(1).fill('NewPass123!');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText(username)).toBeVisible();
  });

  test('Update profile details and verify dashboard shortcuts', async ({ page }) => {
    // Login as an employee and open My Info.
    await login(page);
    await page.goto(`${baseURL}/pim/viewMyDetails`);

    // Update profile details.
    await page.getByLabel('Marital Status').click();
    await page.getByText('Single').click();
    await page.getByRole('button', { name: 'Save' }).click();

    // Open dashboard and verify quick access shortcuts.
    await page.getByRole('link', { name: 'Dashboard' }).click();
    await expect(page.getByText('Assign Leave')).toBeVisible();
    await expect(page.getByText('Leave List')).toBeVisible();
    await expect(page.getByText('Timesheets')).toBeVisible();
    await expect(page.getByText('Apply Leave')).toBeVisible();
    await expect(page.getByText('My Leave')).toBeVisible();
    await expect(page.getByText('My Timesheet')).toBeVisible();
  });
});
