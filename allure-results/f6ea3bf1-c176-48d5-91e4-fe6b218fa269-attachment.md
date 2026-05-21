# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scrum-6.spec.js >> SCRUM-6 OrangeHRM End-to-End Coverage >> Update profile details and verify dashboard shortcuts
- Location: tests\scrum-6.spec.js:258:7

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
              - paragraph [ref=e127]: John R
              - generic [ref=e128]: 
      - navigation "Topbar Menu" [ref=e130]:
        - list [ref=e131]:
          - button "" [ref=e133] [cursor=pointer]:
            - generic [ref=e134]: 
  - generic [ref=e135]:
    - generic [ref=e139]:
      - generic [ref=e140]:
        - generic [ref=e141]:
          - heading "John R" [level=6] [ref=e143]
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
                - textbox "First Name" [ref=e182]: John
                - textbox "Middle Name" [ref=e185]
                - textbox "Last Name" [ref=e188]: R
            - separator [ref=e189]
            - generic [ref=e190]:
              - generic [ref=e191]:
                - generic [ref=e193]:
                  - generic [ref=e195]: Employee Id
                  - textbox [ref=e197]: muser2931
                - generic [ref=e199]:
                  - generic [ref=e201]: Other Id
                  - textbox [ref=e203]: "52643"
              - generic [ref=e204]:
                - generic [ref=e206]:
                  - generic [ref=e208]: Driver's License Number
                  - textbox [ref=e210]: "56788054565466121"
                - generic [ref=e212]:
                  - generic [ref=e214]: License Expiry Date
                  - generic [ref=e217]:
                    - textbox "yyyy-dd-mm" [ref=e218]: 2026-09-09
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
                    - generic [ref=e240]: Other
                    - generic [ref=e242]: 
              - generic [ref=e243]:
                - generic [ref=e245]:
                  - generic [ref=e247]: Date of Birth
                  - generic [ref=e250]:
                    - textbox "yyyy-dd-mm" [ref=e251]: 1999-22-05
                    - generic [ref=e252] [cursor=pointer]: 
                - generic [ref=e254]:
                  - generic [ref=e256]: Gender
                  - generic [ref=e257]:
                    - generic [ref=e261] [cursor=pointer]:
                      - radio "Male" [checked] [ref=e262]
                      - text: Male
                    - generic [ref=e267] [cursor=pointer]:
                      - radio "Female" [ref=e268]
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
            - generic [ref=e311]: (2) Records Found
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
            - rowgroup [ref=e329]:
              - row " Salem.pdf 6.57 kB application/pdf 2026-14-05 Admin   " [ref=e331]:
                - cell "" [ref=e332]:
                  - generic [ref=e335] [cursor=pointer]:
                    - checkbox "" [ref=e336]
                    - generic [ref=e338]: 
                - cell "Salem.pdf" [ref=e339]:
                  - generic [ref=e340]: Salem.pdf
                - cell [ref=e341]
                - cell "6.57 kB" [ref=e342]:
                  - generic [ref=e343]: 6.57 kB
                - cell "application/pdf" [ref=e344]:
                  - generic [ref=e345]: application/pdf
                - cell "2026-14-05" [ref=e346]:
                  - generic [ref=e347]: 2026-14-05
                - cell "Admin" [ref=e348]:
                  - generic [ref=e349]: Admin
                - cell "  " [ref=e350]:
                  - generic [ref=e351]:
                    - button "" [ref=e352] [cursor=pointer]:
                      - generic [ref=e353]: 
                    - button "" [ref=e354] [cursor=pointer]:
                      - generic [ref=e355]: 
                    - button "" [ref=e356] [cursor=pointer]:
                      - generic [ref=e357]: 
              - row " Salem.pdf 6.57 kB application/pdf 2026-14-05 Admin   " [ref=e359]:
                - cell "" [ref=e360]:
                  - generic [ref=e363] [cursor=pointer]:
                    - checkbox "" [ref=e364]
                    - generic [ref=e366]: 
                - cell "Salem.pdf" [ref=e367]:
                  - generic [ref=e368]: Salem.pdf
                - cell [ref=e369]
                - cell "6.57 kB" [ref=e370]:
                  - generic [ref=e371]: 6.57 kB
                - cell "application/pdf" [ref=e372]:
                  - generic [ref=e373]: application/pdf
                - cell "2026-14-05" [ref=e374]:
                  - generic [ref=e375]: 2026-14-05
                - cell "Admin" [ref=e376]:
                  - generic [ref=e377]: Admin
                - cell "  " [ref=e378]:
                  - generic [ref=e379]:
                    - button "" [ref=e380] [cursor=pointer]:
                      - generic [ref=e381]: 
                    - button "" [ref=e382] [cursor=pointer]:
                      - generic [ref=e383]: 
                    - button "" [ref=e384] [cursor=pointer]:
                      - generic [ref=e385]: 
    - generic [ref=e386]:
      - paragraph [ref=e387]: OrangeHRM OS 5.8
      - paragraph [ref=e388]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=e389] [cursor=pointer]:
          - /url: http://www.orangehrm.com
        - text: . All rights reserved.
```

# Test source

```ts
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
  185 |     await expect(page.getByText('My Leave')).toBeVisible();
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
> 264 |     await page.getByLabel('Marital Status').click();
      |                                             ^ Error: locator.click: Test timeout of 30000ms exceeded.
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