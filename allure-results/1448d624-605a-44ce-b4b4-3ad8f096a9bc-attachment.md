# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scrum-6.spec.js >> SCRUM-6 OrangeHRM End-to-End Coverage >> Apply for leave and view leave balance
- Location: tests\scrum-6.spec.js:174:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('My Leave')
Expected: visible
Error: strict mode violation: getByText('My Leave') resolved to 2 elements:
    1) <a href="#" class="oxd-topbar-body-nav-tab-item">My Leave</a> aka getByRole('link', { name: 'My Leave' })
    2) <h5 data-v-7b563373="" data-v-b4b62742="" class="oxd-text oxd-text--h5 oxd-table-filter-title">My Leave List</h5> aka getByRole('heading', { name: 'My Leave List' })

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('My Leave')

```

# Page snapshot

```yaml
- generic [ref=e2]:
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
            - heading "Leave" [level=6] [ref=e114]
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
              - link "Apply" [ref=e133]:
                - /url: "#"
            - listitem [ref=e134] [cursor=pointer]:
              - link "My Leave" [ref=e135]:
                - /url: "#"
            - listitem [ref=e136] [cursor=pointer]:
              - generic [ref=e137]:
                - text: Entitlements
                - generic [ref=e138]: 
            - listitem [ref=e139] [cursor=pointer]:
              - generic [ref=e140]:
                - text: Reports
                - generic [ref=e141]: 
            - listitem [ref=e142] [cursor=pointer]:
              - generic [ref=e143]:
                - text: Configure
                - generic [ref=e144]: 
            - listitem [ref=e145] [cursor=pointer]:
              - link "Leave List" [ref=e146]:
                - /url: "#"
            - listitem [ref=e147] [cursor=pointer]:
              - link "Assign Leave" [ref=e148]:
                - /url: "#"
            - button "" [ref=e150] [cursor=pointer]:
              - generic [ref=e151]: 
    - generic [ref=e152]:
      - generic [ref=e154]:
        - generic [ref=e155]:
          - generic [ref=e156]:
            - heading "My Leave List" [level=5] [ref=e158]
            - button "" [ref=e161] [cursor=pointer]:
              - generic [ref=e162]: 
          - separator [ref=e163]
          - generic [ref=e165]:
            - generic [ref=e167]:
              - generic [ref=e169]:
                - generic [ref=e171]: From Date
                - generic [ref=e174]:
                  - textbox "yyyy-dd-mm" [ref=e175]: 2026-01-01
                  - generic [ref=e176] [cursor=pointer]: 
              - generic [ref=e178]:
                - generic [ref=e180]: To Date
                - generic [ref=e183]:
                  - textbox "yyyy-dd-mm" [ref=e184]: 2026-31-12
                  - generic [ref=e185] [cursor=pointer]: 
              - generic [ref=e187]:
                - generic [ref=e189]: Show Leave with Status*
                - generic [ref=e191]:
                  - generic [ref=e192] [cursor=pointer]:
                    - generic [ref=e193]: Select
                    - generic [ref=e195]: 
                  - generic [ref=e196]:
                    - generic [ref=e197]:
                      - text: Rejected
                      - generic [ref=e198] [cursor=pointer]: 
                    - generic [ref=e199]:
                      - text: Cancelled
                      - generic [ref=e200] [cursor=pointer]: 
                    - generic [ref=e201]:
                      - text: Pending Approval
                      - generic [ref=e202] [cursor=pointer]: 
                    - generic [ref=e203]:
                      - text: Scheduled
                      - generic [ref=e204] [cursor=pointer]: 
                    - generic [ref=e205]:
                      - text: Taken
                      - generic [ref=e206] [cursor=pointer]: 
              - generic [ref=e208]:
                - generic [ref=e210]: Leave Type
                - generic [ref=e213] [cursor=pointer]:
                  - generic [ref=e214]: "-- Select --"
                  - generic [ref=e216]: 
            - separator [ref=e217]
            - generic [ref=e218]:
              - paragraph [ref=e219]: "* Required"
              - button "Reset" [ref=e220] [cursor=pointer]
              - button "Search" [ref=e221] [cursor=pointer]
        - generic [ref=e222]:
          - generic [ref=e224]: No Records Found
          - table [ref=e226]:
            - rowgroup [ref=e227]:
              - row " Date Employee Name Leave Type Leave Balance (Days) Number of Days Status Comments Actions" [ref=e228]:
                - columnheader "" [ref=e229]:
                  - generic [ref=e231] [cursor=pointer]:
                    - checkbox "" [ref=e232]
                    - generic [ref=e234]: 
                - columnheader "Date" [ref=e235]
                - columnheader "Employee Name" [ref=e236]
                - columnheader "Leave Type" [ref=e237]
                - columnheader "Leave Balance (Days)" [ref=e238]
                - columnheader "Number of Days" [ref=e239]
                - columnheader "Status" [ref=e240]
                - columnheader "Comments" [ref=e241]
                - columnheader "Actions" [ref=e242]
            - rowgroup
      - generic [ref=e244]:
        - paragraph [ref=e245]: OrangeHRM OS 5.8
        - paragraph [ref=e246]:
          - text: © 2005 - 2026
          - link "OrangeHRM, Inc" [ref=e247] [cursor=pointer]:
            - /url: http://www.orangehrm.com
          - text: . All rights reserved.
  - generic [ref=e249] [cursor=pointer]:
    - generic [ref=e250]:
      - generic [ref=e253]: 
      - generic [ref=e254]:
        - paragraph [ref=e255]: Info
        - paragraph [ref=e256]: No Records Found
    - button "×" [ref=e258]
```

# Test source

```ts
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
  171 |     await expect(page.locator('div[role="row"]', { hasText: 'Alex Wilson' })).toBeVisible();
  172 |   });
  173 | 
  174 |   test('Apply for leave and view leave balance', async ({ page }) => {
  175 |     // Login as an employee and open the leave apply page.
  176 |     await login(page);
  177 |     await page.goto(`${baseURL}/leave/applyLeave`);
  178 | 
  179 |     // expect: Apply Leave page loads and leave balance information is shown.
  180 |     await expect(page.getByText('Apply Leave')).toBeVisible();
  181 |     await expect(page.getByText('No Leave Types with Leave Balance')).toBeVisible();
  182 | 
  183 |     // Open leave balance page and verify available totals.
  184 |     await page.getByRole('link', { name: 'My Leave' }).click();
> 185 |     await expect(page.getByText('My Leave')).toBeVisible();
      |                                              ^ Error: expect(locator).toBeVisible() failed
  186 |   });
  187 | 
  188 |   test('Approve or reject leave requests', async ({ page }) => {
  189 |     // Login as a manager and open pending leave requests.
  190 |     await login(page);
  191 |     await page.goto(`${baseURL}/leave/viewLeaveList`);
  192 |     await expect(page.getByRole('button', { name: 'Approve' }).first()).toBeVisible();
  193 | 
  194 |     // Approve one request and reject another.
  195 |     await page.getByRole('button', { name: 'Approve' }).first().click();
  196 |     await page.getByRole('button', { name: 'Reject' }).first().click();
  197 | 
  198 |     // expect: Approval and rejection controls were exercised.
  199 |     await expect(page.getByText(/Status|Approved|Rejected|Pending/i)).toBeVisible();
  200 |   });
  201 | 
  202 |   test('Add candidate, upload resume, schedule interview', async ({ page }) => {
  203 |     // Login as a recruiter and open recruitment candidate creation.
  204 |     await login(page);
  205 |     await page.goto(`${baseURL}/recruitment/addCandidate`);
  206 | 
  207 |     const candidateName = `AutoCandidate ${Date.now()}`;
  208 |     const candidateEmail = `autocandidate${Date.now()}@example.com`;
  209 | 
  210 |     // Fill candidate profile details.
  211 |     await page.getByLabel('Candidate Name').fill(candidateName);
  212 |     await page.getByLabel('Email').fill(candidateEmail);
  213 |     await page.getByLabel('Contact Number').fill('5551234567');
  214 |     await page.getByLabel('Vacancy').click();
  215 |     await page.getByText('Payroll Administrator').click();
  216 |     await page.setInputFiles('input[type=file]', resumeFile);
  217 |     await page.getByRole('button', { name: 'Save' }).click();
  218 | 
  219 |     // expect: Candidate is added and visible in the recruitment list.
  220 |     await expect(page.getByText(candidateName)).toBeVisible();
  221 |   });
  222 | 
  223 |   test('Punch in/out and view attendance records', async ({ page }) => {
  224 |     // Login as an employee and open the Time module.
  225 |     await login(page);
  226 |     await page.goto(`${baseURL}/time/viewTimeModule`);
  227 | 
  228 |     // Open Punch In/Out from the Attendance menu.
  229 |     await page.getByText('Attendance').click();
  230 |     await page.getByRole('menuitem', { name: 'Punch In/Out' }).click();
  231 |     await expect(page.getByText('Punch In/Out')).toBeVisible();
  232 | 
  233 |     // view employee attendance records as a manager.
  234 |     await page.getByRole('menuitem', { name: 'Employee Records' }).click();
  235 |     await expect(page.getByText('Employee Records')).toBeVisible();
  236 |   });
  237 | 
  238 |   test('Create user, assign role, reset password', async ({ page }) => {
  239 |     // Login as an admin and create a new system user.
  240 |     await login(page);
  241 |     const username = `user${Date.now()}`;
  242 |     const employeeName = 'Derrick Bennett';
  243 | 
  244 |     await addAdminUser(page, username, employeeName);
  245 | 
  246 |     // Assign a role and perform a password reset.
  247 |     const row = page.locator('div[role="row"]', { hasText: username }).first();
  248 |     await expect(row).toBeVisible();
  249 |     await row.locator('button').nth(1).click();
  250 |     await page.locator('input[type="checkbox"]').check();
  251 |     const passwordInputs = page.locator('input[type="password"]');
  252 |     await passwordInputs.nth(0).fill('NewPass123!');
  253 |     await passwordInputs.nth(1).fill('NewPass123!');
  254 |     await page.getByRole('button', { name: 'Save' }).click();
  255 |     await expect(page.getByText(username)).toBeVisible();
  256 |   });
  257 | 
  258 |   test('Update profile details and verify dashboard shortcuts', async ({ page }) => {
  259 |     // Login as an employee and open My Info.
  260 |     await login(page);
  261 |     await page.goto(`${baseURL}/pim/viewMyDetails`);
  262 | 
  263 |     // Update profile details.
  264 |     await page.getByLabel('Marital Status').click();
  265 |     await page.getByText('Single').click();
  266 |     await page.getByRole('button', { name: 'Save' }).click();
  267 | 
  268 |     // Open dashboard and verify quick access shortcuts.
  269 |     await page.getByRole('link', { name: 'Dashboard' }).click();
  270 |     await expect(page.getByText('Assign Leave')).toBeVisible();
  271 |     await expect(page.getByText('Leave List')).toBeVisible();
  272 |     await expect(page.getByText('Timesheets')).toBeVisible();
  273 |     await expect(page.getByText('Apply Leave')).toBeVisible();
  274 |     await expect(page.getByText('My Leave')).toBeVisible();
  275 |     await expect(page.getByText('My Timesheet')).toBeVisible();
  276 |   });
  277 | });
  278 | 
```