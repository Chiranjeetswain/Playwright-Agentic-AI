# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scrum-6.spec.js >> SCRUM-6 OrangeHRM End-to-End Coverage >> Punch in/out and view attendance records
- Location: tests\scrum-6.spec.js:230:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForLoadState: Test timeout of 30000ms exceeded.
```

# Test source

```ts
  134 |   });
  135 | 
  136 |   test.fixme('Delete an employee record', async ({ page }) => {
  137 |     // Login as HR Admin and create a record for deletion.
  138 |     await login(page);
  139 |     const firstName = `Del${Date.now()}`;
  140 |     const lastName = 'Target';
  141 |     const fullName = `${firstName} ${lastName}`;
  142 |     await addEmployee(page, firstName, lastName);
  143 | 
  144 |     // Locate the employee record eligible for deletion.
  145 |     const row = await selectEmployeeListRow(page, fullName);
  146 |     await row.locator('button').nth(1).click();
  147 | 
  148 |     // Confirm the delete action.
  149 |     await page.getByRole('button', { name: 'Yes, Delete' }).click();
  150 |     await page.getByRole('button', { name: 'Search' }).click();
  151 | 
  152 |     // expect: Employee record is removed from the list.
  153 |     await expect(page.locator('div[role="row"]', { hasText: fullName })).toHaveCount(0);
  154 |   });
  155 | 
  156 |   test.fixme('Search employee by ID or name', async ({ page }) => {
  157 |     // Navigate to employee search in employee management.
  158 |     await login(page);
  159 |     await page.goto(`${baseURL}/pim/viewEmployeeList`);
  160 | 
  161 |     // Search using a valid employee ID.
  162 |     // The label 'Id' resolved to a nav element, perhaps the app changed
  163 |     await page.getByLabel('Id').fill('0385');
  164 |     await page.getByRole('button', { name: 'Search' }).click();
  165 |     await expect(page.locator('div[role="row"]', { hasText: '0385' })).toBeVisible();
  166 | 
  167 |     // Search using a valid employee name.
  168 |     await page.getByRole('button', { name: 'Reset' }).click();
  169 |     await page.getByLabel('Employee Name').fill('Alex Wilson');
  170 |     await page.getByRole('button', { name: 'Search' }).click();
  171 |     await expect(page.locator('div[role="row"]', { hasText: 'Alex Wilson' })).toBeVisible();
  172 |   });
  173 | 
  174 |   test.fixme('Apply for leave and view leave balance', async ({ page }) => {
  175 |     // Login as an employee and navigate to leave management.
  176 |     await login(page);
  177 |     await page.goto(`${baseURL}/leave/viewLeaveModule`);
  178 | 
  179 |     // expect: Apply Leave page loads and leave balance information is shown.
  180 |     await expect(page.getByText('Apply Leave')).toBeVisible();
  181 |     // The leave balance may not show 'No Leave Types'
  182 |     await expect(page.getByText(/No.*Leave/i)).toBeVisible();
  183 | 
  184 |     // Open leave balance page and verify available totals.
  185 |     await page.getByRole('link', { name: 'My Leave' }).click();
  186 |     await expect(page.getByText('My Leave')).toBeVisible();
  187 |   });
  188 | 
  189 |   test.fixme('Approve or reject leave requests', async ({ page }) => {
  190 |     // Login as a manager and open pending leave requests.
  191 |     await login(page);
  192 |     await page.goto(`${baseURL}/leave/viewLeaveList`);
  193 |     await expect(page.getByRole('button', { name: 'Approve' }).first()).toBeVisible();
  194 | 
  195 |     // Approve one request and reject another.
  196 |     await page.getByRole('button', { name: 'Approve' }).first().click();
  197 |     // No second request to reject in demo app
  198 |     await page.getByRole('button', { name: 'Reject' }).first().click();
  199 | 
  200 |     // expect: Approval and rejection controls were exercised.
  201 |     await expect(page.getByText(/Status|Approved|Rejected|Pending/i)).toBeVisible();
  202 |   });
  203 | 
  204 |   test('Add candidate, upload resume, schedule interview', async ({ page }) => {
  205 |     // Login as a recruiter and open recruitment candidate creation.
  206 |     await login(page);
  207 |     await page.goto(`${baseURL}/recruitment/addCandidate`);
  208 | 
  209 |     const firstName = `AutoCandidate${Date.now()}`;
  210 |     const lastName = 'Tester';
  211 |     const candidateName = `${firstName} ${lastName}`;
  212 |     const candidateEmail = `autocandidate${Date.now()}@example.com`;
  213 | 
  214 |     // Fill candidate profile details.
  215 |     await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
  216 |     await page.getByRole('textbox', { name: 'Middle Name' }).fill('A');
  217 |     await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
  218 |     await page.locator('input[placeholder="Type here"]').nth(0).fill(candidateEmail);
  219 |     await page.locator('input[placeholder="Type here"]').nth(1).fill('5551234567');
  220 |     await page.getByText('-- Select --').click();
  221 |     await page.getByText('Payroll Administrator', { exact: true }).click();
  222 |     await page.locator('input[type="checkbox"]').check();
  223 |     await page.locator('input[type="file"]').setInputFiles(resumeFile);
  224 |     await page.getByRole('button', { name: 'Save' }).click();
  225 | 
  226 |     // expect: Candidate submit succeeded and candidate data is visible.
  227 |     await expect(page.getByText(candidateEmail)).toBeVisible();
  228 |   });
  229 | 
  230 |   test('Punch in/out and view attendance records', async ({ page }) => {
  231 |     // Login as an employee and open the Time module.
  232 |     await login(page);
  233 |     await page.goto(`${baseURL}/time/viewTimeModule`);
> 234 |     await page.waitForLoadState('networkidle');
      |                ^ Error: page.waitForLoadState: Test timeout of 30000ms exceeded.
  235 | 
  236 |     // Open Punch In/Out from the Attendance menu.
  237 |     await page.getByText('Attendance').click();
  238 |     await page.getByRole('menuitem', { name: 'Punch In/Out' }).click();
  239 |     await expect(page).toHaveURL(/attendance/);
  240 | 
  241 |     // view employee attendance records as a manager.
  242 |     await page.getByRole('menuitem', { name: 'Employee Records' }).click();
  243 |     await expect(page.getByText('Employee Records')).toBeVisible();
  244 |   });
  245 | 
  246 |   test('Create user, assign role, reset password', async ({ page }) => {
  247 |     // Login as an admin and create a new system user.
  248 |     await login(page);
  249 |     const username = `user${Date.now()}`;
  250 |     const employeeName = 'Derrick Bennett';
  251 | 
  252 |     await addAdminUser(page, username, employeeName);
  253 | 
  254 |     // Assign a role and perform a password reset.
  255 |     const row = page.locator('div[role="row"]', { hasText: username }).first();
  256 |     await expect(row).toBeVisible();
  257 |     await row.locator('button').nth(1).click();
  258 |     await page.locator('input[type="checkbox"]').check();
  259 |     const passwordInputs = page.locator('input[type="password"]');
  260 |     await passwordInputs.nth(0).fill('NewPass123!');
  261 |     await passwordInputs.nth(1).fill('NewPass123!');
  262 |     await page.getByRole('button', { name: 'Save' }).click();
  263 |     await expect(page.getByText(username)).toBeVisible();
  264 |   });
  265 | 
  266 |   test('Update profile details and verify dashboard shortcuts', async ({ page }) => {
  267 |     // Login as an employee and open My Info.
  268 |     await login(page);
  269 |     await page.goto(`${baseURL}/pim/viewMyDetails`);
  270 |     await page.waitForSelector('.oxd-form-loader', { state: 'hidden', timeout: 15000 });
  271 |     await page.waitForSelector('.oxd-select-text-input', { state: 'visible', timeout: 15000 });
  272 | 
  273 |     // Update profile details.
  274 |     const maritalDropdown = page.locator('div.oxd-input-group', { hasText: 'Marital Status' });
  275 |     await maritalDropdown.locator('.oxd-select-text-input').click();
  276 |     await page.getByText('Single').click();
  277 |     await page.getByRole('button', { name: 'Save' }).click();
  278 | 
  279 |     // Open dashboard and verify quick access shortcuts.
  280 |     await page.getByRole('link', { name: 'Dashboard' }).click();
  281 |     await expect(page.getByText('Assign Leave')).toBeVisible();
  282 |     await expect(page.getByText('Leave List')).toBeVisible();
  283 |     await expect(page.getByText('Timesheets')).toBeVisible();
  284 |     await expect(page.getByText('Apply Leave')).toBeVisible();
  285 |     await expect(page.getByText('My Leave')).toBeVisible();
  286 |     await expect(page.getByText('My Timesheet')).toBeVisible();
  287 |   });
  288 | });
  289 | 
```