# SCRUM-6 OrangeHRM User Story Test Plan

## Application Overview

Comprehensive test plan for Jira user story SCRUM-6 covering OrangeHRM login, employee management, leave management, recruitment, attendance, admin, personal info, dashboard, performance, time, directory, and claim modules.

## Test Scenarios

### 1. SCRUM-6 OrangeHRM End-to-End Coverage

**Seed:** `tests/seed.spec.ts`

#### 1.1. Valid login using correct credentials

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Navigate to the OrangeHRM login page.
    - expect: Login page loads successfully.
    - expect: Username and password fields are visible.
    - expect: Login button is enabled.
  2. Enter valid credentials and submit the login form.
    - expect: User is authenticated.
    - expect: Dashboard or home page is displayed.
    - expect: No error message is shown.

#### 1.2. Invalid login credentials show an error

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Navigate to the OrangeHRM login page.
    - expect: Login page loads successfully.
  2. Enter invalid credentials and submit the form.
    - expect: Login fails.
    - expect: A clear invalid credentials error message is displayed.
    - expect: The user remains on the login page.

#### 1.3. Secure logout returns to login page

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Login with valid credentials.
    - expect: User is on the dashboard or authenticated home page.
  2. Click the logout action.
    - expect: User session ends.
    - expect: The application redirects to the login page.
    - expect: No authenticated dashboard content is accessible after logout.

#### 1.4. Add and edit employee record

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Login as HR Admin and navigate to employee management.
    - expect: Employee management page loads.
  2. Add a new employee, save the record, then edit details and save again.
    - expect: New employee record is created.
    - expect: Edited employee details are saved and visible.

#### 1.5. Delete an employee record

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Login as HR Admin and locate an employee record eligible for deletion.
    - expect: Employee record is visible in the list.
  2. Delete the employee record and confirm the action.
    - expect: Employee record is removed from the list.
    - expect: A deletion confirmation message is displayed.

#### 1.6. Search employee by ID or name

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Navigate to employee search in employee management.
    - expect: Search input is visible.
  2. Search using a valid employee ID and name.
    - expect: Matching employee records are returned.
    - expect: Search results are filtered correctly.

#### 1.7. Apply for leave and view leave balance

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Login as an employee and submit a leave request with valid details.
    - expect: Leave request is created.
    - expect: A success message or pending status is shown.
  2. Open leave balance page and verify available leave totals.
    - expect: Leave balance details display correctly.
    - expect: No errors appear in leave balance information.

#### 1.8. Approve or reject leave requests

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Login as a manager and open pending leave requests.
    - expect: Pending leave requests are visible.
  2. Approve one request and reject another.
    - expect: Approved request status updates correctly.
    - expect: Rejected request status updates correctly.

#### 1.9. Add candidate, upload resume, schedule interview

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Login as a recruiter and add a new candidate with profile details.
    - expect: Candidate is added to the recruitment list.
  2. Upload a resume and schedule an interview for the candidate.
    - expect: Resume upload succeeds.
    - expect: Interview is scheduled and appears in the candidate timeline.

#### 1.10. Punch in/out and view attendance records

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Login as an employee and punch in, then punch out in attendance module.
    - expect: Punch actions are recorded.
    - expect: Attendance entries show correct timestamps.
  2. Login as a manager and view employee attendance records.
    - expect: Attendance records display correctly.
    - expect: Working hours are visible.

#### 1.11. Create user, assign role, reset password

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Login as an admin and create a new system user.
    - expect: New user is created.
    - expect: User appears in the user list.
  2. Assign a role to the user and perform a password reset.
    - expect: User role is updated.
    - expect: Password reset confirmation is displayed.

#### 1.12. Update profile details and verify dashboard shortcuts

**File:** `tests/seed.spec.ts`

**Steps:**
  1. Login as an employee and update personal info, then upload a profile picture.
    - expect: Personal details are saved.
    - expect: Profile picture is uploaded successfully.
  2. Open dashboard and use quick access shortcuts to navigate modules.
    - expect: Dashboard widgets load correctly.
    - expect: Shortcuts navigate to the expected pages.
