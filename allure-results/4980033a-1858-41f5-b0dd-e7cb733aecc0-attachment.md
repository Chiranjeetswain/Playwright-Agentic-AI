# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scrum-6.spec.js >> SCRUM-6 OrangeHRM End-to-End Coverage >> Update profile details and verify dashboard shortcuts
- Location: tests\scrum-6.spec.js:253:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByLabel('Marital Status')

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
          - heading "PIM" [level=6] [ref=e114]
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
          - button "" [ref=e133] [cursor=pointer]:
            - generic [ref=e134]: 
  - generic [ref=e135]:
    - generic [ref=e139]:
      - generic [ref=e140]:
        - generic [ref=e141]:
          - heading "Jay Rajale" [level=6] [ref=e143]
          - img "profile picture" [ref=e146] [cursor=pointer]
        - tablist [ref=e147]:
          - tab "Personal Details" [ref=e148]:
            - link "Personal Details" [ref=e149] [cursor=pointer]:
              - /url: /web/index.php/pim/viewPersonalDetails/empNumber/7
          - tab "Contact Details" [ref=e150]:
            - link "Contact Details" [ref=e151] [cursor=pointer]:
              - /url: /web/index.php/pim/contactDetails/empNumber/7
          - tab "Emergency Contacts" [ref=e152]:
            - link "Emergency Contacts" [ref=e153] [cursor=pointer]:
              - /url: /web/index.php/pim/viewEmergencyContacts/empNumber/7
          - tab "Dependents" [ref=e154]:
            - link "Dependents" [ref=e155] [cursor=pointer]:
              - /url: /web/index.php/pim/viewDependents/empNumber/7
          - tab "Immigration" [ref=e156]:
            - link "Immigration" [ref=e157] [cursor=pointer]:
              - /url: /web/index.php/pim/viewImmigration/empNumber/7
          - tab "Job" [ref=e158]:
            - link "Job" [ref=e159] [cursor=pointer]:
              - /url: /web/index.php/pim/viewJobDetails/empNumber/7
          - tab "Salary" [ref=e160]:
            - link "Salary" [ref=e161] [cursor=pointer]:
              - /url: /web/index.php/pim/viewSalaryList/empNumber/7
          - tab "Report-to" [ref=e162]:
            - link "Report-to" [ref=e163] [cursor=pointer]:
              - /url: /web/index.php/pim/viewReportToDetails/empNumber/7
          - tab "Qualifications" [ref=e164]:
            - link "Qualifications" [ref=e165] [cursor=pointer]:
              - /url: /web/index.php/pim/viewQualifications/empNumber/7
          - tab "Memberships" [ref=e166]:
            - link "Memberships" [ref=e167] [cursor=pointer]:
              - /url: /web/index.php/pim/viewMemberships/empNumber/7
      - generic [ref=e168]:
        - generic [ref=e169]:
          - heading "Personal Details" [level=6] [ref=e170]
          - separator [ref=e171]
          - generic [ref=e172]:
            - generic [ref=e176]:
              - generic [ref=e178]: Employee Full Name*
              - generic [ref=e179]:
                - textbox "First Name" [ref=e182]: Jay
                - textbox "Middle Name" [ref=e185]: Narayan
                - textbox "Last Name" [ref=e188]: Rajale
            - separator [ref=e189]
            - generic [ref=e190]:
              - generic [ref=e191]:
                - generic [ref=e193]:
                  - generic [ref=e195]: Employee Id
                  - textbox [ref=e197]: Jay101
                - generic [ref=e199]:
                  - generic [ref=e201]: Other Id
                  - textbox [ref=e203]: jay102
              - generic [ref=e204]:
                - generic [ref=e206]:
                  - generic [ref=e208]: Driver's License Number
                  - textbox [ref=e210]: iuuotb87t9t9n
                - generic [ref=e212]:
                  - generic [ref=e214]: License Expiry Date
                  - generic [ref=e217]:
                    - textbox "yyyy-dd-mm" [ref=e218]: 2026-02-03
                    - generic [ref=e219] [cursor=pointer]: 
            - separator [ref=e220]
            - generic [ref=e221]:
              - generic [ref=e222]:
                - generic [ref=e224]:
                  - generic [ref=e226]: Nationality
                  - generic [ref=e229] [cursor=pointer]:
                    - generic [ref=e230]: Indian
                    - generic [ref=e232]: 
                - generic [ref=e234]:
                  - generic [ref=e236]: Marital Status
                  - generic [ref=e239] [cursor=pointer]:
                    - generic [ref=e240]: Single
                    - generic [ref=e242]: 
              - generic [ref=e243]:
                - generic [ref=e245]:
                  - generic [ref=e247]: Date of Birth
                  - generic [ref=e250]:
                    - textbox "yyyy-dd-mm" [ref=e251]: 2003-07-06
                    - generic [ref=e252] [cursor=pointer]: 
                - generic [ref=e254]:
                  - generic [ref=e256]: Gender
                  - generic [ref=e257]:
                    - generic [ref=e261] [cursor=pointer]:
                      - radio "Male" [ref=e262]
                      - text: Male
                    - generic [ref=e267] [cursor=pointer]:
                      - radio "Female" [checked] [ref=e268]
                      - text: Female
            - separator [ref=e270]
            - generic [ref=e271]:
              - paragraph [ref=e272]: "* Required"
              - button "Save" [ref=e273] [cursor=pointer]
        - generic [ref=e274]:
          - separator [ref=e275]
          - generic [ref=e276]:
            - heading "Custom Fields" [level=6] [ref=e277]
            - separator [ref=e278]
            - generic [ref=e279]:
              - generic [ref=e281]:
                - generic [ref=e283]:
                  - generic [ref=e285]: Blood Type
                  - generic [ref=e288] [cursor=pointer]:
                    - generic [ref=e289]: A+
                    - generic [ref=e291]: 
                - generic [ref=e293]:
                  - generic [ref=e295]: Test_Field
                  - textbox [ref=e297]: "445"
              - separator [ref=e298]
              - button "Save" [ref=e300] [cursor=pointer]
        - generic [ref=e301]:
          - separator [ref=e302]
          - generic [ref=e304]:
            - heading "Attachments" [level=6] [ref=e305]
            - button " Add" [ref=e306] [cursor=pointer]:
              - generic [ref=e307]: 
              - text: Add
          - generic [ref=e308]:
            - separator [ref=e309]
            - generic [ref=e311]: No Records Found
          - table [ref=e313]:
            - rowgroup [ref=e314]:
              - row " File Name Description Size Type Date Added Added By Actions" [ref=e315]:
                - columnheader "" [ref=e316]:
                  - generic [ref=e318] [cursor=pointer]:
                    - checkbox "" [ref=e319]
                    - generic [ref=e321]: 
                - columnheader "File Name" [ref=e322]
                - columnheader "Description" [ref=e323]
                - columnheader "Size" [ref=e324]
                - columnheader "Type" [ref=e325]
                - columnheader "Date Added" [ref=e326]
                - columnheader "Added By" [ref=e327]
                - columnheader "Actions" [ref=e328]
            - rowgroup
    - generic [ref=e329]:
      - paragraph [ref=e330]: OrangeHRM OS 5.8
      - paragraph [ref=e331]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=e332] [cursor=pointer]:
          - /url: http://www.orangehrm.com
        - text: . All rights reserved.
```

# Test source

```ts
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
  206 |     await page.getByLabel('Candidate Name').fill(candidateName);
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
> 259 |     await page.getByLabel('Marital Status').click();
      |                                             ^ Error: locator.click: Test timeout of 30000ms exceeded.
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