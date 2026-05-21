# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scrum-6.spec.js >> SCRUM-6 OrangeHRM End-to-End Coverage >> Delete an employee record
- Location: tests\scrum-6.spec.js:132:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Personal Details' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Personal Details' })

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
          - listitem [ref=e132] [cursor=pointer]:
            - generic [ref=e133]:
              - text: Configuration
              - generic [ref=e134]: 
          - listitem [ref=e135] [cursor=pointer]:
            - link "Employee List" [ref=e136]:
              - /url: "#"
          - listitem [ref=e137] [cursor=pointer]:
            - link "Add Employee" [ref=e138]:
              - /url: "#"
          - listitem [ref=e139] [cursor=pointer]:
            - link "Reports" [ref=e140]:
              - /url: "#"
          - button "" [ref=e142] [cursor=pointer]:
            - generic [ref=e143]: 
  - generic [ref=e144]:
    - generic [ref=e148]:
      - generic [ref=e149]:
        - generic [ref=e150]:
          - heading "Del1778826025404 Target" [level=6] [ref=e152]
          - img "profile picture" [ref=e155] [cursor=pointer]
        - tablist [ref=e156]:
          - tab "Personal Details" [ref=e157]:
            - link "Personal Details" [ref=e158] [cursor=pointer]:
              - /url: /web/index.php/pim/viewPersonalDetails/empNumber/474
          - tab "Contact Details" [ref=e159]:
            - link "Contact Details" [ref=e160] [cursor=pointer]:
              - /url: /web/index.php/pim/contactDetails/empNumber/474
          - tab "Emergency Contacts" [ref=e161]:
            - link "Emergency Contacts" [ref=e162] [cursor=pointer]:
              - /url: /web/index.php/pim/viewEmergencyContacts/empNumber/474
          - tab "Dependents" [ref=e163]:
            - link "Dependents" [ref=e164] [cursor=pointer]:
              - /url: /web/index.php/pim/viewDependents/empNumber/474
          - tab "Immigration" [ref=e165]:
            - link "Immigration" [ref=e166] [cursor=pointer]:
              - /url: /web/index.php/pim/viewImmigration/empNumber/474
          - tab "Job" [ref=e167]:
            - link "Job" [ref=e168] [cursor=pointer]:
              - /url: /web/index.php/pim/viewJobDetails/empNumber/474
          - tab "Salary" [ref=e169]:
            - link "Salary" [ref=e170] [cursor=pointer]:
              - /url: /web/index.php/pim/viewSalaryList/empNumber/474
          - tab "Report-to" [ref=e171]:
            - link "Report-to" [ref=e172] [cursor=pointer]:
              - /url: /web/index.php/pim/viewReportToDetails/empNumber/474
          - tab "Qualifications" [ref=e173]:
            - link "Qualifications" [ref=e174] [cursor=pointer]:
              - /url: /web/index.php/pim/viewQualifications/empNumber/474
          - tab "Memberships" [ref=e175]:
            - link "Memberships" [ref=e176] [cursor=pointer]:
              - /url: /web/index.php/pim/viewMemberships/empNumber/474
      - generic [ref=e177]:
        - generic [ref=e178]:
          - heading "Personal Details" [level=6] [ref=e179]
          - separator [ref=e180]
          - generic [ref=e181]:
            - generic [ref=e188]:
              - generic [ref=e190]: Employee Full Name*
              - generic [ref=e191]:
                - textbox "First Name" [ref=e194]: Del1778826025404
                - textbox "Middle Name" [ref=e197]: M
                - textbox "Last Name" [ref=e200]: Target
            - separator [ref=e201]
            - generic [ref=e202]:
              - generic [ref=e203]:
                - generic [ref=e205]:
                  - generic [ref=e207]: Employee Id
                  - textbox [ref=e209]: "0667"
                - generic [ref=e211]:
                  - generic [ref=e213]: Other Id
                  - textbox [ref=e215]
              - generic [ref=e216]:
                - generic [ref=e218]:
                  - generic [ref=e220]: Driver's License Number
                  - textbox [ref=e222]
                - generic [ref=e224]:
                  - generic [ref=e226]: License Expiry Date
                  - generic [ref=e229]:
                    - textbox "yyyy-dd-mm" [ref=e230]
                    - generic [ref=e231] [cursor=pointer]: 
            - separator [ref=e232]
            - generic [ref=e233]:
              - generic [ref=e234]:
                - generic [ref=e236]:
                  - generic [ref=e238]: Nationality
                  - generic [ref=e241] [cursor=pointer]:
                    - generic [ref=e242]: "-- Select --"
                    - generic [ref=e244]: 
                - generic [ref=e246]:
                  - generic [ref=e248]: Marital Status
                  - generic [ref=e251] [cursor=pointer]:
                    - generic [ref=e252]: "-- Select --"
                    - generic [ref=e254]: 
              - generic [ref=e255]:
                - generic [ref=e257]:
                  - generic [ref=e259]: Date of Birth
                  - generic [ref=e262]:
                    - textbox "yyyy-dd-mm" [ref=e263]
                    - generic [ref=e264] [cursor=pointer]: 
                - generic [ref=e266]:
                  - generic [ref=e268]: Gender
                  - generic [ref=e269]:
                    - generic [ref=e273] [cursor=pointer]:
                      - radio "Male" [ref=e274]
                      - text: Male
                    - generic [ref=e279] [cursor=pointer]:
                      - radio "Female" [ref=e280]
                      - text: Female
            - separator [ref=e282]
            - generic [ref=e283]:
              - paragraph [ref=e284]: "* Required"
              - button "Save" [ref=e285] [cursor=pointer]
        - generic [ref=e286]:
          - separator [ref=e287]
          - generic [ref=e288]:
            - heading "Custom Fields" [level=6] [ref=e289]
            - separator [ref=e290]
            - generic [ref=e291]:
              - generic [ref=e293]:
                - generic [ref=e295]:
                  - generic [ref=e297]: Blood Type
                  - generic [ref=e300] [cursor=pointer]:
                    - generic [ref=e301]: "-- Select --"
                    - generic [ref=e303]: 
                - generic [ref=e305]:
                  - generic [ref=e307]: Test_Field
                  - textbox [ref=e309]
              - separator [ref=e310]
              - button "Save" [ref=e312] [cursor=pointer]
        - generic [ref=e313]:
          - separator [ref=e314]
          - generic [ref=e316]:
            - heading "Attachments" [level=6] [ref=e317]
            - button " Add" [ref=e318] [cursor=pointer]:
              - generic [ref=e319]: 
              - text: Add
          - generic [ref=e320]:
            - separator [ref=e321]
            - generic [ref=e323]: No Records Found
          - table [ref=e325]:
            - rowgroup [ref=e326]:
              - row " File Name Description Size Type Date Added Added By Actions" [ref=e327]:
                - columnheader "" [ref=e328]:
                  - generic [ref=e330] [cursor=pointer]:
                    - checkbox "" [ref=e331]
                    - generic [ref=e333]: 
                - columnheader "File Name" [ref=e334]
                - columnheader "Description" [ref=e335]
                - columnheader "Size" [ref=e336]
                - columnheader "Type" [ref=e337]
                - columnheader "Date Added" [ref=e338]
                - columnheader "Added By" [ref=e339]
                - columnheader "Actions" [ref=e340]
            - rowgroup
    - generic [ref=e341]:
      - paragraph [ref=e342]: OrangeHRM OS 5.8
      - paragraph [ref=e343]:
        - text: © 2005 - 2026
        - link "OrangeHRM, Inc" [ref=e344] [cursor=pointer]:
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
> 37  |   await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();
      |                                                                         ^ Error: expect(locator).toBeVisible() failed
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
  53  |   await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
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
```