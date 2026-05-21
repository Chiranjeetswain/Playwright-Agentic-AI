# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scrum-6.spec.js >> SCRUM-6 OrangeHRM End-to-End Coverage >> Add candidate, upload resume, schedule interview
- Location: tests\scrum-6.spec.js:197:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByLabel('Candidate Name')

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
          - heading "Recruitment" [level=6] [ref=e114]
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
            - link "Candidates" [ref=e133]:
              - /url: "#"
          - listitem [ref=e134] [cursor=pointer]:
            - link "Vacancies" [ref=e135]:
              - /url: "#"
          - button "" [ref=e137] [cursor=pointer]:
            - generic [ref=e138]: 
  - generic [ref=e139]:
    - generic [ref=e142]:
      - heading "Add Candidate" [level=6] [ref=e143]
      - separator [ref=e144]
      - generic [ref=e145]:
        - generic [ref=e149]:
          - generic [ref=e151]: Full Name*
          - generic [ref=e152]:
            - textbox "First Name" [ref=e155]
            - textbox "Middle Name" [ref=e158]
            - textbox "Last Name" [ref=e161]
        - generic [ref=e165]:
          - generic [ref=e167]: Vacancy
          - generic [ref=e170] [cursor=pointer]:
            - generic [ref=e171]: "-- Select --"
            - generic [ref=e173]: 
        - generic [ref=e175]:
          - generic [ref=e177]:
            - generic [ref=e179]: Email*
            - textbox "Type here" [ref=e181]
          - generic [ref=e183]:
            - generic [ref=e185]: Contact Number
            - textbox "Type here" [ref=e187]
        - generic [ref=e191]:
          - generic [ref=e192]:
            - generic [ref=e194]: Resume
            - generic [ref=e195]:
              - button "Choose File"
              - generic [ref=e196]:
                - generic [ref=e197] [cursor=pointer]: Browse
                - generic [ref=e198]: No file selected
                - generic [ref=e199] [cursor=pointer]: 
          - paragraph [ref=e200]: Accepts .docx, .doc, .odt, .pdf, .rtf, .txt up to 1MB
        - generic [ref=e202]:
          - generic [ref=e204]:
            - generic [ref=e206]: Keywords
            - textbox "Enter comma seperated words..." [ref=e208]
          - generic [ref=e210]:
            - generic [ref=e212]: Date of Application
            - generic [ref=e215]:
              - textbox "yyyy-dd-mm" [ref=e216]: 2026-15-05
              - generic [ref=e217] [cursor=pointer]: 
        - generic [ref=e221]:
          - generic [ref=e223]: Notes
          - textbox "Type here" [ref=e225]
        - generic [ref=e229]:
          - generic [ref=e231]: Consent to keep data
          - generic [ref=e234] [cursor=pointer]:
            - checkbox "" [ref=e235]
            - generic [ref=e237]: 
        - separator [ref=e238]
        - generic [ref=e239]:
          - paragraph [ref=e240]: "* Required"
          - button "Cancel" [ref=e241] [cursor=pointer]
          - button "Save" [ref=e242] [cursor=pointer]
    - generic [ref=e243]:
      - paragraph [ref=e244]: OrangeHRM OS 5.8
      - paragraph [ref=e245]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=e246] [cursor=pointer]:
          - /url: http://www.orangehrm.com
        - text: . All rights reserved.
```

# Test source

```ts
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
  154 |     await login(page);
  155 |     await page.goto(`${baseURL}/pim/viewEmployeeList`);
  156 | 
  157 |     // Search using a valid employee ID.
  158 |     await page.getByLabel('Employee Id').fill('0385');
  159 |     await page.getByRole('button', { name: 'Search' }).click();
  160 |     await expect(page.locator('div[role="row"]', { hasText: '0385' })).toBeVisible();
  161 | 
  162 |     // Search using a valid employee name.
  163 |     await page.getByRole('button', { name: 'Reset' }).click();
  164 |     await page.getByLabel('Employee Name').fill('Alex Wilson');
  165 |     await page.getByRole('button', { name: 'Search' }).click();
  166 |     await expect(page.locator('div[role="row"]', { hasText: 'Alex Wilson' })).toBeVisible();
  167 |   });
  168 | 
  169 |   test('Apply for leave and view leave balance', async ({ page }) => {
  170 |     // Login as an employee and open the leave apply page.
  171 |     await login(page);
  172 |     await page.goto(`${baseURL}/leave/applyLeave`);
  173 | 
  174 |     // expect: Apply Leave page loads and leave balance information is shown.
  175 |     await expect(page.getByText('Apply Leave')).toBeVisible();
  176 |     await expect(page.getByText('No Leave Types with Leave Balance')).toBeVisible();
  177 | 
  178 |     // Open leave balance page and verify available totals.
  179 |     await page.getByRole('link', { name: 'My Leave' }).click();
  180 |     await expect(page.getByText('My Leave')).toBeVisible();
  181 |   });
  182 | 
  183 |   test('Approve or reject leave requests', async ({ page }) => {
  184 |     // Login as a manager and open pending leave requests.
  185 |     await login(page);
  186 |     await page.goto(`${baseURL}/leave/viewLeaveList`);
  187 |     await expect(page.getByRole('button', { name: 'Approve' }).first()).toBeVisible();
  188 | 
  189 |     // Approve one request and reject another.
  190 |     await page.getByRole('button', { name: 'Approve' }).first().click();
  191 |     await page.getByRole('button', { name: 'Reject' }).first().click();
  192 | 
  193 |     // expect: Approval and rejection controls were exercised.
  194 |     await expect(page.getByText(/Status|Approved|Rejected|Pending/i)).toBeVisible();
  195 |   });
  196 | 
  197 |   test('Add candidate, upload resume, schedule interview', async ({ page }) => {
  198 |     // Login as a recruiter and open recruitment candidate creation.
  199 |     await login(page);
  200 |     await page.goto(`${baseURL}/recruitment/addCandidate`);
  201 | 
  202 |     const candidateName = `AutoCandidate ${Date.now()}`;
  203 |     const candidateEmail = `autocandidate${Date.now()}@example.com`;
  204 | 
  205 |     // Fill candidate profile details.
> 206 |     await page.getByLabel('Candidate Name').fill(candidateName);
      |                                             ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  207 |     await page.getByLabel('Email').fill(candidateEmail);
  208 |     await page.getByLabel('Contact Number').fill('5551234567');
  209 |     await page.getByLabel('Vacancy').click();
  210 |     await page.getByText('Payroll Administrator').click();
  211 |     await page.setInputFiles('input[type=file]', resumeFile);
  212 |     await page.getByRole('button', { name: 'Save' }).click();
  213 | 
  214 |     // expect: Candidate is added and visible in the recruitment list.
  215 |     await expect(page.getByText(candidateName)).toBeVisible();
  216 |   });
  217 | 
  218 |   test('Punch in/out and view attendance records', async ({ page }) => {
  219 |     // Login as an employee and open the Time module.
  220 |     await login(page);
  221 |     await page.goto(`${baseURL}/time/viewTimeModule`);
  222 | 
  223 |     // Open Punch In/Out from the Attendance menu.
  224 |     await page.getByText('Attendance').click();
  225 |     await page.getByRole('menuitem', { name: 'Punch In/Out' }).click();
  226 |     await expect(page.getByText('Punch In/Out')).toBeVisible();
  227 | 
  228 |     // view employee attendance records as a manager.
  229 |     await page.getByRole('menuitem', { name: 'Employee Records' }).click();
  230 |     await expect(page.getByText('Employee Records')).toBeVisible();
  231 |   });
  232 | 
  233 |   test('Create user, assign role, reset password', async ({ page }) => {
  234 |     // Login as an admin and create a new system user.
  235 |     await login(page);
  236 |     const username = `user${Date.now()}`;
  237 |     const employeeName = 'Derrick Bennett';
  238 | 
  239 |     await addAdminUser(page, username, employeeName);
  240 | 
  241 |     // Assign a role and perform a password reset.
  242 |     const row = page.locator('div[role="row"]', { hasText: username }).first();
  243 |     await expect(row).toBeVisible();
  244 |     await row.locator('button').nth(1).click();
  245 |     await page.locator('input[type="checkbox"]').check();
  246 |     const passwordInputs = page.locator('input[type="password"]');
  247 |     await passwordInputs.nth(0).fill('NewPass123!');
  248 |     await passwordInputs.nth(1).fill('NewPass123!');
  249 |     await page.getByRole('button', { name: 'Save' }).click();
  250 |     await expect(page.getByText(username)).toBeVisible();
  251 |   });
  252 | 
  253 |   test('Update profile details and verify dashboard shortcuts', async ({ page }) => {
  254 |     // Login as an employee and open My Info.
  255 |     await login(page);
  256 |     await page.goto(`${baseURL}/pim/viewMyDetails`);
  257 | 
  258 |     // Update profile details.
  259 |     await page.getByLabel('Marital Status').click();
  260 |     await page.getByText('Single').click();
  261 |     await page.getByRole('button', { name: 'Save' }).click();
  262 | 
  263 |     // Open dashboard and verify quick access shortcuts.
  264 |     await page.getByRole('link', { name: 'Dashboard' }).click();
  265 |     await expect(page.getByText('Assign Leave')).toBeVisible();
  266 |     await expect(page.getByText('Leave List')).toBeVisible();
  267 |     await expect(page.getByText('Timesheets')).toBeVisible();
  268 |     await expect(page.getByText('Apply Leave')).toBeVisible();
  269 |     await expect(page.getByText('My Leave')).toBeVisible();
  270 |     await expect(page.getByText('My Timesheet')).toBeVisible();
  271 |   });
  272 | });
  273 | 
```