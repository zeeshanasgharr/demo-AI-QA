# SCRUM-18 Test Cases: Verify Login Functionality in OrangeHRM HR Management System

| Field | Value |
|---|---|
| Jira Story ID | SCRUM-18 |
| Summary | Verify Login Functionality in OrangeHRM HR Management System |
| Source of requirements | `stories/SCRUM-18.md` (Lead-provided story file, retrieved 2026-12-02). No other source was used. |
| Story priority | Medium (Jira field). Test case priorities below are relative to each other only. |
| Application URL (from story) | https://opensource-demo.orangehrmlive.com/ |
| Author | QA Engineer |
| Version | 1.0 |
| Status | SUBMITTED FOR REVIEW. Not approved; approval rests with the QA Team Lead. |

**User story (verbatim):** As an HR Administrator, I want to log in to the OrangeHRM application using valid credentials so that I can securely access the HR dashboard and manage employee-related activities.

**Preconditions (verbatim):** OrangeHRM application is accessible. User has valid login credentials.

**Acceptance criteria (verbatim, numbering by the Lead):**

- AC1: The user should be able to access the OrangeHRM login page using the application URL.
- AC2: The login page should display Username and Password fields.
- AC3: The user should be able to enter a valid username and password.
- AC4: The system should authenticate the user successfully with valid credentials.
- AC5: After successful login, the user should be redirected to the HRM Dashboard.
- AC6: The dashboard should display the available HRM modules.
- AC7: The system should display an appropriate error message when an invalid username or password is entered.
- AC8: The system should display validation messages when mandatory fields are left empty.
- AC9: The password field should mask the entered password.
- AC10: The user should be able to log out successfully and return to the login page.

**Conventions used in this document**

- **Credentials:** the real demo username and password are never written here. `<ORANGEHRM_USERNAME>` and `<ORANGEHRM_PASSWORD>` are placeholders for the values in the Jira story. Invalid data uses clearly fake values (`InvalidUser_SCRUM18`, `WrongPass#123`).
- **"Login page"** means the page that shows the Username and Password fields (AC2). **"Login button"** means the login page's submit control; the story does not name it (A-04).
- **"Not logged in"** is measured as: the Username and Password fields are still displayed and the URL is unchanged from the one noted before submitting.
- **Message text:** the story gives no text for the AC7 error message or the AC8 validation messages (Q-03, Q-09). Cases assert that a message is displayed; the text is never part of the pass criterion.
- **"TO BE CONFIRMED"** marks an outcome the story does not define. It is always labelled **"recorded only"** and is never a pass/fail criterion.
- **Execution Status** (every test case has one):
  - **EXECUTABLE**: every Expected Result item is measurable from the story as written.
  - **EXECUTABLE (partial: Q-xx open)**: at least one measurable assertion the story supports; the case is run for pass/fail on those assertions only. TO BE CONFIRMED items are recorded only until Q-xx is answered.
  - **BLOCKED – pending Q-xx**: the story supports no measurable outcome. Do not execute for pass/fail and do not automate until Q-xx is answered and the case is updated and re-approved.
- Every case also depends on A-01 and A-02 (availability of the public demo site and validity of the demo credentials, Q-01).

---

## 1. Traceability Matrix

### 1.1 Coverage by acceptance criterion

| AC | Acceptance criterion | Positive | Negative | Boundary | Edge | Executable | Executable (partial) | Blocked |
|---|---|---|---|---|---|---|---|---|
| AC1 | Access the login page using the application URL | TC-SCRUM18-001 | - | - | - | 001 | - | - |
| AC2 | Login page displays Username and Password fields | TC-SCRUM18-001 | - | - | - | 001 | - | - |
| AC3 | User can enter a valid username and password | TC-SCRUM18-002 | - | - | - | 002 | - | - |
| AC4 | Authenticate successfully with valid credentials | TC-SCRUM18-003, TC-SCRUM18-011, TC-SCRUM18-021 | - | - | TC-SCRUM18-004, TC-SCRUM18-005, TC-SCRUM18-006, TC-SCRUM18-007 | 011, 021 | 003 | 004, 005, 006, 007 |
| AC5 | Redirect to the HRM Dashboard after successful login | TC-SCRUM18-003 | TC-SCRUM18-008, TC-SCRUM18-009 | - | - | 008 | 003, 009 | - |
| AC6 | Dashboard displays the available HRM modules | TC-SCRUM18-003 | - | - | - | - | 003 | - |
| AC7 | Error message for invalid username or password | - | TC-SCRUM18-008, TC-SCRUM18-009, TC-SCRUM18-010, TC-SCRUM18-011 | TC-SCRUM18-016, TC-SCRUM18-017, TC-SCRUM18-018 | TC-SCRUM18-005, TC-SCRUM18-006, TC-SCRUM18-007, TC-SCRUM18-012 | 008, 010, 011, 012 | 009, 016, 017, 018 | 005, 006, 007 |
| AC8 | Validation messages when mandatory fields are empty | - | TC-SCRUM18-013, TC-SCRUM18-014 | TC-SCRUM18-015, TC-SCRUM18-016, TC-SCRUM18-017, TC-SCRUM18-018 | - | 013, 014 | 015, 016, 017, 018 | - |
| AC9 | Password field masks the entered password | TC-SCRUM18-002 | - | - | TC-SCRUM18-019 | 002 | 019 | - |
| AC10 | Log out successfully and return to the login page | TC-SCRUM18-020, TC-SCRUM18-021 | - | - | TC-SCRUM18-022, TC-SCRUM18-023 | 020, 021 | - | 022, 023 |

Notes:
- Cases mapped to more than one AC appear in more than one row but are each one test case: 001 (AC1 + AC2), 002 (AC3 + AC9), 003 (AC4 + AC5 + AC6), 008 and 009 (AC7 + AC5 negative), 011 (AC7 + AC4), 016/017/018 (AC8 + AC7), 021 (AC10 + AC4). 005, 006 and 007 map to AC4 and AC7 because the story does not say which of the two applies (that is why they are blocked).
- AC4, AC5 and AC6 share one set of steps (a valid login), so they are verified by one merged case (003) rather than three cases with identical steps and data.
- For AC7 and AC8 the AC itself describes a rejection, so verifying the AC means verifying the rejection. The positive login path is TC-SCRUM18-003.
- Every AC has at least one case that can be run for pass/fail (EXECUTABLE or EXECUTABLE (partial)). AC coverage: 10/10. AC6 is covered only by a partial case because the module list is undefined (Q-05).

### 1.2 Execution status summary

| Execution Status | Count | Test cases |
|---|---|---|
| EXECUTABLE | 10 | 001, 002, 008, 010, 011, 012, 013, 014, 020, 021 |
| EXECUTABLE (partial: Q-xx open) | 7 | 003 (Q-04, Q-05), 009 (Q-03), 015 (Q-09), 016 (Q-10), 017 (Q-10), 018 (Q-10), 019 (Q-11) |
| **Total executable** | **17** | |
| BLOCKED – pending Q-xx | 6 | 004 (Q-08), 005 (Q-06), 006 (Q-07), 007 (Q-06), 022 (Q-12), 023 (Q-04, Q-13) |
| **Total test cases** | **23** | |

Automation note: only executable cases are candidates for automation, and only once approved by the Lead. Partial cases may automate only their measurable assertions, never a TO BE CONFIRMED item. Blocked cases must not be automated.

---

## 2. Test Cases

### TC-SCRUM18-001

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-001 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC1: The user should be able to access the OrangeHRM login page using the application URL; AC2: The login page should display Username and Password fields |
| Scenario | Opening the application URL displays the login page with Username and Password fields |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL given in the story. 2. A new browser session is used, with no existing OrangeHRM session (the user is not logged in). (No credentials are used.) |
| Test Steps | 1. In the browser address bar, enter the application URL and press Enter. 2. Wait for the page to finish loading. 3. Observe the page content. |
| Test Data | URL: `https://opensource-demo.orangehrmlive.com/` |
| Expected Result | 1. The page loads without a browser error (no connection, DNS or HTTP error page). (AC1) 2. A field identified as Username (by its visible label or placeholder) is displayed. (AC2) 3. A field identified as Password (by its visible label or placeholder) is displayed. (AC2) 4. Both fields are enabled and accept focus when clicked. (AC1, AC2) |
| Priority | High |
| Test Type | Functional-Positive / UI |
| Execution Status | EXECUTABLE |

### TC-SCRUM18-002

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-002 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC3: The user should be able to enter a valid username and password; AC9: The password field should mask the entered password |
| Scenario | Valid username and password can be typed into the fields, and the password is shown masked (form not submitted) |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo credentials `<ORANGEHRM_USERNAME>` / `<ORANGEHRM_PASSWORD>` from the Jira story are available to the tester. 3. The user is not logged in. |
| Test Steps | 1. Open the application URL. 2. Click into the Username field and type the valid username. 3. Click into the Password field and type the valid password. 4. Do not submit. Observe both fields on screen. 5. Count the characters shown in the Password field. 6. (Secondary/implementation check) Inspect the Password field element type. |
| Test Data | Username: `<ORANGEHRM_USERNAME>`; Password: `<ORANGEHRM_PASSWORD>` (length N, noted by the tester before the test) |
| Expected Result | Primary (pass/fail): 1. The Username field displays exactly `<ORANGEHRM_USERNAME>` as typed (no characters lost, added or altered). (AC3) 2. The Password field accepted input: it is non-empty and shows N characters. (AC3) 3. Every character in the Password field is shown as a mask character (e.g. a dot or asterisk); none of the typed password characters is readable on screen. (AC9) Secondary/implementation check (informational, does NOT decide the verdict): 4. The field is a password-type input (e.g. HTML `type="password"`). If item 4 is not met but items 1 to 3 are, the case passes and the finding is recorded as an observation. |
| Priority | High |
| Test Type | Functional-Positive / UI-Security |
| Execution Status | EXECUTABLE |

### TC-SCRUM18-003

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-003 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC4: The system should authenticate the user successfully with valid credentials; AC5: After successful login, the user should be redirected to the HRM Dashboard; AC6: The dashboard should display the available HRM modules |
| Scenario | HR Administrator logs in with valid credentials, is redirected to the dashboard, and HRM modules are displayed |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo credentials `<ORANGEHRM_USERNAME>` / `<ORANGEHRM_PASSWORD>` from the Jira story are current and the account is active. 3. The user is not logged in. |
| Test Steps | 1. Open the application URL and note the URL shown once the login page is displayed. 2. Enter the valid username in the Username field. 3. Enter the valid password in the Password field. 4. Click the Login button. 5. Wait for the page to finish loading, without navigating manually. 6. Observe the URL and the page content. |
| Test Data | Username: `<ORANGEHRM_USERNAME>`; Password: `<ORANGEHRM_PASSWORD>` |
| Expected Result | 1. No error message and no validation message is displayed. (AC4) 2. The Username and Password fields are no longer displayed (the user is logged in). (AC4) 3. The URL differs from the one noted in step 1, with no manual navigation by the tester. (AC5) 4. At least one HRM module is displayed on the page (e.g. as a named navigation or menu entry). (AC6) 5. TO BE CONFIRMED (Q-04), recorded only: that the page is the HRM Dashboard, checked against the dashboard URL / identifying element once Q-04 is answered. Record the URL and the page heading observed. 6. TO BE CONFIRMED (Q-05), recorded only: the full list of HRM modules displayed. Record every module name observed; do not compare it with any expected list. |
| Priority | High |
| Test Type | Functional-Positive |
| Execution Status | EXECUTABLE (partial: Q-04, Q-05 open). Items 1 to 4 are measurable now. |

### TC-SCRUM18-004

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-004 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC4: The system should authenticate the user successfully with valid credentials |
| Scenario | Valid credentials submitted with the Enter key instead of clicking the Login button |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo credentials `<ORANGEHRM_USERNAME>` / `<ORANGEHRM_PASSWORD>` are current and the account is active. 3. The user is not logged in. |
| Test Steps | 1. Open the application URL and note the URL. 2. Enter the valid username. 3. Enter the valid password. 4. With focus in the Password field, press Enter (do not click the Login button). 5. Observe the URL and page content. |
| Test Data | Username: `<ORANGEHRM_USERNAME>`; Password: `<ORANGEHRM_PASSWORD>`; Key: Enter |
| Expected Result | TO BE CONFIRMED (Q-08), recorded only. The story does not say whether keyboard submission is supported, so it cannot be asserted that pressing Enter submits the form. Record whether the user was logged in. |
| Priority | Low |
| Test Type | Edge |
| Execution Status | BLOCKED – pending Q-08 |

### TC-SCRUM18-005

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-005 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC4: The system should authenticate the user successfully with valid credentials; AC7: The system should display an appropriate error message when an invalid username or password is entered |
| Scenario | Valid username entered with the case of every letter inverted, valid password |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo credentials `<ORANGEHRM_USERNAME>` / `<ORANGEHRM_PASSWORD>` are current and the account is active. 3. `<ORANGEHRM_USERNAME>` contains at least one letter. 4. The user is not logged in. |
| Test Steps | 1. Open the application URL and note the URL. 2. Enter the valid username with the case of every letter inverted. 3. Enter the valid password. 4. Click the Login button. 5. Observe the URL and page content. |
| Test Data | Username: `<ORANGEHRM_USERNAME with letter case inverted>`; Password: `<ORANGEHRM_PASSWORD>` |
| Expected Result | TO BE CONFIRMED (Q-06), recorded only. The story does not say whether the username is case-sensitive, so neither "authenticated" (AC4) nor "error message shown" (AC7) can be asserted. Record the outcome. |
| Priority | Medium |
| Test Type | Edge |
| Execution Status | BLOCKED – pending Q-06 |

### TC-SCRUM18-006

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-006 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC4: The system should authenticate the user successfully with valid credentials; AC7: The system should display an appropriate error message when an invalid username or password is entered |
| Scenario | Valid username entered with leading and trailing spaces, valid password |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo credentials `<ORANGEHRM_USERNAME>` / `<ORANGEHRM_PASSWORD>` are current and the account is active. 3. The user is not logged in. |
| Test Steps | 1. Open the application URL and note the URL. 2. Enter the valid username with 2 leading and 2 trailing spaces. 3. Enter the valid password. 4. Click the Login button. 5. Observe the URL and page content. |
| Test Data | Username: `"  <ORANGEHRM_USERNAME>  "` (2 spaces before and after); Password: `<ORANGEHRM_PASSWORD>` |
| Expected Result | TO BE CONFIRMED (Q-07), recorded only. The story does not say whether surrounding whitespace is trimmed, so neither "authenticated" (AC4) nor "error message shown" (AC7) can be asserted. Record the outcome. |
| Priority | Medium |
| Test Type | Edge |
| Execution Status | BLOCKED – pending Q-07 |

### TC-SCRUM18-007

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-007 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC4: The system should authenticate the user successfully with valid credentials; AC7: The system should display an appropriate error message when an invalid username or password is entered |
| Scenario | Valid username, valid password entered with the case of every letter inverted |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo credentials `<ORANGEHRM_USERNAME>` / `<ORANGEHRM_PASSWORD>` are current and the account is active. 3. `<ORANGEHRM_PASSWORD>` contains at least one letter. 4. The user is not logged in. |
| Test Steps | 1. Open the application URL and note the URL. 2. Enter the valid username. 3. Enter the valid password with the case of every letter inverted. 4. Click the Login button. 5. Observe the URL and page content. |
| Test Data | Username: `<ORANGEHRM_USERNAME>`; Password: `<ORANGEHRM_PASSWORD with letter case inverted>` |
| Expected Result | TO BE CONFIRMED (Q-06), recorded only. The story does not say the password is case-sensitive, so it cannot be asserted that this value counts as an "invalid password" (AC7). Record the outcome. |
| Priority | Medium |
| Test Type | Edge |
| Execution Status | BLOCKED – pending Q-06 |

### TC-SCRUM18-008

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-008 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC7: The system should display an appropriate error message when an invalid username or password is entered; AC5: After successful login, the user should be redirected to the HRM Dashboard (negative: no redirect on failure) |
| Scenario | Invalid (non-existent) username with the valid password shows an error and does not log the user in |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo password `<ORANGEHRM_PASSWORD>` is available (used as test data). 3. No account with username `InvalidUser_SCRUM18` exists on the demo site (A-03). 4. The user is not logged in. |
| Test Steps | 1. Open the application URL and note the URL. 2. Enter the invalid username. 3. Enter the valid password. 4. Click the Login button. 5. Observe the URL and page content. |
| Test Data | Username: `InvalidUser_SCRUM18`; Password: `<ORANGEHRM_PASSWORD>` |
| Expected Result | 1. An error message is displayed on the login page. (AC7; exact text not specified, Q-03, and not part of the pass criterion. Record the text observed.) 2. The Username and Password fields are still displayed; the user is not logged in. (AC7) 3. The URL is the one noted in step 1; no redirect has occurred. (AC5 negative) |
| Priority | High |
| Test Type | Functional-Negative |
| Execution Status | EXECUTABLE |

### TC-SCRUM18-009

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-009 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC7: The system should display an appropriate error message when an invalid username or password is entered; AC5: After successful login, the user should be redirected to the HRM Dashboard (negative: no redirect on failure) |
| Scenario | Valid username with an invalid password shows an error and does not log the user in |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo username `<ORANGEHRM_USERNAME>` is available (used as test data) and the account is active. 3. `WrongPass#123` is not the account's password. 4. A single failed attempt does not lock the account (A-05). 5. The user is not logged in. |
| Test Steps | 1. Open the application URL and note the URL. 2. Enter the valid username. 3. Enter the invalid password. 4. Click the Login button. 5. Observe the URL and page content. |
| Test Data | Username: `<ORANGEHRM_USERNAME>`; Password: `WrongPass#123` |
| Expected Result | 1. An error message is displayed on the login page. (AC7; exact text not specified, Q-03, and not part of the pass criterion. Record the text observed.) 2. The Username and Password fields are still displayed; the user is not logged in. (AC7) 3. The URL is the one noted in step 1; no redirect has occurred. (AC5 negative) 4. TO BE CONFIRMED (Q-03), recorded only: whether the error text is identical to the text recorded for an invalid username (TC-SCRUM18-008). The story does not say whether the two errors differ. |
| Priority | High |
| Test Type | Functional-Negative |
| Execution Status | EXECUTABLE (partial: Q-03 open). Items 1 to 3 are measurable now. |

### TC-SCRUM18-010

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-010 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC7: The system should display an appropriate error message when an invalid username or password is entered |
| Scenario | Both username and password invalid |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. No account with username `InvalidUser_SCRUM18` exists on the demo site (A-03). 3. The user is not logged in. (No valid credentials are used.) |
| Test Steps | 1. Open the application URL and note the URL. 2. Enter the invalid username. 3. Enter the invalid password. 4. Click the Login button. 5. Observe the URL and page content. |
| Test Data | Username: `InvalidUser_SCRUM18`; Password: `WrongPass#123` |
| Expected Result | 1. An error message is displayed on the login page. (AC7; text not part of the pass criterion, Q-03.) 2. The Username and Password fields are still displayed; the user is not logged in. 3. The URL is the one noted in step 1. |
| Priority | High |
| Test Type | Functional-Negative |
| Execution Status | EXECUTABLE |

### TC-SCRUM18-011

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-011 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC7: The system should display an appropriate error message when an invalid username or password is entered; AC4: The system should authenticate the user successfully with valid credentials |
| Scenario | After a failed attempt with an invalid password, the user logs in successfully with the valid password |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo credentials `<ORANGEHRM_USERNAME>` / `<ORANGEHRM_PASSWORD>` are current and the account is active. 3. A single failed attempt does not lock the account (A-05). 4. The user is not logged in. |
| Test Steps | 1. Open the application URL. 2. Enter the valid username and the invalid password. 3. Click the Login button. 4. Observe the page. 5. Clear both fields, then enter the valid username and the valid password. 6. Click the Login button. 7. Observe the page. |
| Test Data | Username: `<ORANGEHRM_USERNAME>`; Invalid password: `WrongPass#123`; Valid password: `<ORANGEHRM_PASSWORD>` |
| Expected Result | 1. After step 3: an error message is displayed and the Username and Password fields are still displayed. (AC7) 2. After step 6: no error or validation message is displayed and the Username and Password fields are no longer displayed (the user is logged in). (AC4) |
| Priority | Medium |
| Test Type | Functional-Positive (recovery after failure) |
| Execution Status | EXECUTABLE |

### TC-SCRUM18-012

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-012 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC7: The system should display an appropriate error message when an invalid username or password is entered |
| Scenario | Username and password containing SQL-injection-style strings are treated as invalid credentials |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. No account with the test username exists on the demo site (A-03). 3. The user is not logged in. (No valid credentials are used.) |
| Test Steps | 1. Open the application URL and note the URL. 2. Enter the test string in the Username field. 3. Enter the test string in the Password field. 4. Click the Login button. 5. Observe the URL and page content. |
| Test Data | Username: `' OR '1'='1' --`; Password: `' OR '1'='1' --` |
| Expected Result | 1. The user is not logged in: the Username and Password fields are still displayed and the URL is the one noted in step 1. (AC7: these values are not valid credentials.) 2. An error message is displayed. (AC7; text not part of the pass criterion, Q-03.) 3. No database, server or stack-trace error text is shown on the page. |
| Priority | High |
| Test Type | Edge / Security |
| Execution Status | EXECUTABLE |

### TC-SCRUM18-013

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-013 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC8: The system should display validation messages when mandatory fields are left empty |
| Scenario | Username left empty, valid password entered |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo password `<ORANGEHRM_PASSWORD>` is available (used as test data). 3. Username and Password are the mandatory fields (A-06). 4. The user is not logged in. |
| Test Steps | 1. Open the application URL and note the URL. 2. Leave the Username field empty. 3. Enter the valid password. 4. Click the Login button. 5. Observe the page. |
| Test Data | Username: `""` (empty); Password: `<ORANGEHRM_PASSWORD>` |
| Expected Result | 1. A validation message associated with the Username field is displayed. (AC8; exact text and placement not specified, Q-09, and not part of the pass criterion. Record the text observed.) 2. The user is not logged in: the Username and Password fields are still displayed and the URL is the one noted in step 1. |
| Priority | High |
| Test Type | Functional-Negative |
| Execution Status | EXECUTABLE |

### TC-SCRUM18-014

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-014 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC8: The system should display validation messages when mandatory fields are left empty |
| Scenario | Valid username entered, Password left empty |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo username `<ORANGEHRM_USERNAME>` is available (used as test data). 3. Username and Password are the mandatory fields (A-06). 4. The user is not logged in. |
| Test Steps | 1. Open the application URL and note the URL. 2. Enter the valid username. 3. Leave the Password field empty. 4. Click the Login button. 5. Observe the page. |
| Test Data | Username: `<ORANGEHRM_USERNAME>`; Password: `""` (empty) |
| Expected Result | 1. A validation message associated with the Password field is displayed. (AC8; exact text and placement not specified, Q-09, and not part of the pass criterion. Record the text observed.) 2. The user is not logged in: the Username and Password fields are still displayed and the URL is the one noted in step 1. |
| Priority | High |
| Test Type | Functional-Negative |
| Execution Status | EXECUTABLE |

### TC-SCRUM18-015

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-015 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC8: The system should display validation messages when mandatory fields are left empty |
| Scenario | Both Username and Password left empty |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. Username and Password are the mandatory fields (A-06). 3. The user is not logged in. (No credentials are used.) |
| Test Steps | 1. Open the application URL and note the URL. 2. Leave the Username field empty. 3. Leave the Password field empty. 4. Click the Login button. 5. Observe the page. |
| Test Data | Username: `""`; Password: `""` |
| Expected Result | 1. A validation message associated with the Username field is displayed. (AC8) 2. A validation message associated with the Password field is displayed. (AC8) 3. The user is not logged in: the Username and Password fields are still displayed and the URL is the one noted in step 1. 4. TO BE CONFIRMED (Q-09), recorded only: whether both messages appear at the same time after step 4, or only after a further submission. |
| Priority | High |
| Test Type | Boundary |
| Execution Status | EXECUTABLE (partial: Q-09 open). If the messages appear one at a time, item 2 is checked after clicking Login again; that sequence is recorded against Q-09. |

### TC-SCRUM18-016

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-016 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC8: The system should display validation messages when mandatory fields are left empty; AC7: The system should display an appropriate error message when an invalid username or password is entered |
| Scenario | Username contains only whitespace, valid password entered |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo password `<ORANGEHRM_PASSWORD>` is available (used as test data). 3. No account with a whitespace-only username exists (A-03). 4. The user is not logged in. |
| Test Steps | 1. Open the application URL and note the URL. 2. Enter three spaces in the Username field. 3. Enter the valid password. 4. Click the Login button. 5. Observe the page. |
| Test Data | Username: `"   "` (3 spaces); Password: `<ORANGEHRM_PASSWORD>` |
| Expected Result | 1. The user is not logged in: the Username and Password fields are still displayed and the URL is the one noted in step 1. 2. A message is displayed. (Supported either way: if whitespace is treated as empty, AC8 requires a validation message; if it is treated as a value, it is an invalid username and AC7 requires an error message.) 3. TO BE CONFIRMED (Q-10), recorded only: whether the message is the AC8 validation message or the AC7 error message. |
| Priority | Medium |
| Test Type | Boundary |
| Execution Status | EXECUTABLE (partial: Q-10 open). Items 1 and 2 are measurable now. |

### TC-SCRUM18-017

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-017 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC8: The system should display validation messages when mandatory fields are left empty; AC7: The system should display an appropriate error message when an invalid username or password is entered |
| Scenario | Valid username entered, Password contains only whitespace |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo username `<ORANGEHRM_USERNAME>` is available (used as test data) and the account is active. 3. `<ORANGEHRM_PASSWORD>` is not all spaces. 4. A single failed attempt does not lock the account (A-05). 5. The user is not logged in. |
| Test Steps | 1. Open the application URL and note the URL. 2. Enter the valid username. 3. Enter three spaces in the Password field. 4. Click the Login button. 5. Observe the page. |
| Test Data | Username: `<ORANGEHRM_USERNAME>`; Password: `"   "` (3 spaces) |
| Expected Result | 1. The user is not logged in: the Username and Password fields are still displayed and the URL is the one noted in step 1. 2. A message is displayed. (Supported either way: if whitespace is treated as empty, AC8 requires a validation message; if it is treated as a value, it is an invalid password and AC7 requires an error message.) 3. TO BE CONFIRMED (Q-10), recorded only: whether the message is the AC8 validation message or the AC7 error message. |
| Priority | Medium |
| Test Type | Boundary |
| Execution Status | EXECUTABLE (partial: Q-10 open). Items 1 and 2 are measurable now. |

### TC-SCRUM18-018

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-018 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC8: The system should display validation messages when mandatory fields are left empty; AC7: The system should display an appropriate error message when an invalid username or password is entered |
| Scenario | Both Username and Password contain only whitespace |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. No account with a whitespace-only username exists (A-03). 3. The user is not logged in. (No valid credentials are used.) |
| Test Steps | 1. Open the application URL and note the URL. 2. Enter three spaces in the Username field. 3. Enter three spaces in the Password field. 4. Click the Login button. 5. Observe the page. |
| Test Data | Username: `"   "` (3 spaces); Password: `"   "` (3 spaces) |
| Expected Result | 1. The user is not logged in: the Username and Password fields are still displayed and the URL is the one noted in step 1. 2. At least one message is displayed. (Supported either way: whitespace treated as empty → AC8 validation messages; treated as values → invalid credentials → AC7 error message.) 3. TO BE CONFIRMED (Q-10), recorded only: which message(s) are shown and for which field(s). |
| Priority | Medium |
| Test Type | Boundary |
| Execution Status | EXECUTABLE (partial: Q-10 open). Items 1 and 2 are measurable now. |

### TC-SCRUM18-019

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-019 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC9: The password field should mask the entered password |
| Scenario | Password remains masked after a failed login attempt |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo username `<ORANGEHRM_USERNAME>` is available (used as test data) and the account is active. 3. A single failed attempt does not lock the account (A-05). 4. The user is not logged in. |
| Test Steps | 1. Open the application URL. 2. Enter the valid username and the invalid password. 3. Click the Login button. 4. After the error message appears, observe the Password field and the whole page. 5. If the Password field was cleared, type `WrongPass#123` into it again and observe it. |
| Test Data | Username: `<ORANGEHRM_USERNAME>`; Password: `WrongPass#123` |
| Expected Result | 1. Any value present in the Password field (after step 4, or after step 5 if it was cleared) is shown only as mask characters. (AC9) 2. The text `WrongPass#123` is not readable anywhere on the page, including in the error message. (AC9) 3. TO BE CONFIRMED (Q-11), recorded only: whether the Password field (and the Username field) is cleared after a failed attempt. |
| Priority | Medium |
| Test Type | Edge / Security |
| Execution Status | EXECUTABLE (partial: Q-11 open). Items 1 and 2 are measurable now. |

### TC-SCRUM18-020

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-020 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC10: The user should be able to log out successfully and return to the login page |
| Scenario | Logged-in user logs out and is returned to the login page |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo credentials `<ORANGEHRM_USERNAME>` / `<ORANGEHRM_PASSWORD>` are current and the account is active. 3. The user starts not logged in. |
| Test Steps | 1. Open the application URL. 2. Log in with the valid username and password and click the Login button. 3. Confirm the Username and Password fields are no longer displayed (logged in), and note the URL. 4. Locate and activate the Logout option. (The story does not say where it is; record its location, Q-14.) 5. Observe the URL and page content. |
| Test Data | Username: `<ORANGEHRM_USERNAME>`; Password: `<ORANGEHRM_PASSWORD>` |
| Expected Result | 1. A Logout option is available to the logged-in user and can be activated. (AC10) 2. After step 4, the login page is displayed: a field identified as Username and a field identified as Password are displayed. (AC10, with the login page identified as in AC2) 3. The URL differs from the logged-in URL noted in step 3. (AC10) 4. The HRM modules observed while logged in are no longer displayed. (AC10) |
| Priority | High |
| Test Type | Functional-Positive |
| Execution Status | EXECUTABLE |

### TC-SCRUM18-021

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-021 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC10: The user should be able to log out successfully and return to the login page; AC4: The system should authenticate the user successfully with valid credentials |
| Scenario | After logging out, the user can log in again from the login page they were returned to |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo credentials `<ORANGEHRM_USERNAME>` / `<ORANGEHRM_PASSWORD>` are current and the account is active. 3. The user starts not logged in. |
| Test Steps | 1. Open the application URL. 2. Log in with the valid username and password. 3. Activate the Logout option. 4. On the login page that is displayed, enter the valid username and password again. 5. Click the Login button. 6. Observe the page. |
| Test Data | Username: `<ORANGEHRM_USERNAME>`; Password: `<ORANGEHRM_PASSWORD>` (used twice) |
| Expected Result | 1. After step 3: the Username and Password fields are displayed. (AC10) 2. After step 5: no error or validation message is displayed and the Username and Password fields are no longer displayed (the user is logged in again). (AC4, AC10: the returned page is a working login page.) 3. At least one HRM module is displayed. (AC4/AC6 consistency with TC-SCRUM18-003) |
| Priority | Medium |
| Test Type | Functional-Positive |
| Execution Status | EXECUTABLE |

### TC-SCRUM18-022

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-022 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC10: The user should be able to log out successfully and return to the login page |
| Scenario | Browser Back button pressed after logout |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo credentials `<ORANGEHRM_USERNAME>` / `<ORANGEHRM_PASSWORD>` are current and the account is active. 3. The user starts not logged in. |
| Test Steps | 1. Open the application URL. 2. Log in with the valid credentials. 3. Activate the Logout option and confirm the login page is displayed. 4. Click the browser Back button. 5. Observe the page; if any logged-in page content is shown, try to open one HRM module. |
| Test Data | Username: `<ORANGEHRM_USERNAME>`; Password: `<ORANGEHRM_PASSWORD>` |
| Expected Result | TO BE CONFIRMED (Q-12), recorded only. The story does not define Back-button behaviour after logout (the Lead notes list it as unspecified), so neither "login page stays displayed" nor any other outcome can be asserted. Record what is displayed and whether any HRM module can be opened. |
| Priority | Medium |
| Test Type | Edge / Security |
| Execution Status | BLOCKED – pending Q-12 |

### TC-SCRUM18-023

| Field | Value |
|---|---|
| Test Case ID | TC-SCRUM18-023 |
| Jira Story ID | SCRUM-18 |
| Acceptance Criterion | AC10: The user should be able to log out successfully and return to the login page |
| Scenario | Dashboard URL opened directly in the address bar after logout |
| Preconditions | 1. The OrangeHRM demo application is reachable at the application URL. 2. The valid demo credentials `<ORANGEHRM_USERNAME>` / `<ORANGEHRM_PASSWORD>` are current and the account is active. 3. The user starts not logged in. |
| Test Steps | 1. Open the application URL. 2. Log in with the valid credentials and copy the URL of the page displayed after login. 3. Activate the Logout option and confirm the login page is displayed. 4. Paste the copied URL into the address bar and press Enter. 5. Observe the page. |
| Test Data | Username: `<ORANGEHRM_USERNAME>`; Password: `<ORANGEHRM_PASSWORD>`; URL: the post-login URL captured in step 2 |
| Expected Result | TO BE CONFIRMED (Q-04, Q-13), recorded only. The story gives no dashboard URL and does not define access control for unauthenticated users, so it cannot be asserted that the dashboard is refused. Record what is displayed. |
| Priority | Medium |
| Test Type | Edge / Security |
| Execution Status | BLOCKED – pending Q-04, Q-13 |

---

## 3. Assumptions & Open Questions

### Assumptions (to be validated by the Lead / Product Owner)

| ID | Assumption | Affects |
|---|---|---|
| A-01 | The public demo site at the story's application URL is reachable during execution. It is shared and outside our control (Lead note). | All |
| A-02 | The demo credentials in the Jira story (`<ORANGEHRM_USERNAME>` / `<ORANGEHRM_PASSWORD>`) are current and belong to an active account with HR Administrator access. | All cases using valid credentials |
| A-03 | No account named `InvalidUser_SCRUM18`, `' OR '1'='1' --` or a whitespace-only username exists on the demo site. | TC-008, 010, 012, 016, 018 |
| A-04 | The login page has one Username field, one Password field and one submit control (the "Login button"). The story does not name the submit control. | All |
| A-05 | A single failed login attempt does not lock the account. Lockout is not defined in the story. | TC-009, 011, 017, 019 |
| A-06 | The "mandatory fields" in AC8 are Username and Password. The story does not list them. | TC-013 to TC-018 |
| A-07 | "Mask" (AC9) means each typed character is shown as a mask character, as in a standard password input. | TC-002, TC-019 |
| A-08 | A "redirect" (AC5) changes the URL shown in the address bar. | TC-003 |

### Open Questions

| ID | Question | Related tests | Blocks |
|---|---|---|---|
| Q-01 | The site is a public shared demo. Can a stable environment or dedicated account be provided, and what should happen if the demo credentials change or the site is unavailable? | All | None (execution risk only) |
| Q-02 | What is the expected login page URL after opening the application URL (does it redirect to a specific path)? | TC-001 | None (not asserted) |
| Q-03 | What is the exact AC7 error message text and placement? Is the same message shown for an invalid username and an invalid password? | TC-008, 009, 010, 011, 012 | TC-009 item 4 (recorded only) |
| Q-04 | How is the HRM Dashboard identified (URL, page heading or unique element)? | TC-003, TC-023 | TC-003 item 5 (recorded only); TC-023 |
| Q-05 | Which HRM modules are "available" on the dashboard (AC6), and does the list depend on the user's role? | TC-003 | TC-003 item 6 (recorded only) |
| Q-06 | Are the username and the password case-sensitive? | TC-005, TC-007 | TC-005, TC-007 |
| Q-07 | Are leading/trailing spaces trimmed from the username (and password)? | TC-006 | TC-006 |
| Q-08 | Can the login form be submitted with the Enter key? | TC-004 | TC-004 |
| Q-09 | What is the AC8 validation message text and placement? When both fields are empty, are both messages shown together? | TC-013, 014, 015 | TC-015 item 4 (recorded only) |
| Q-10 | Is whitespace-only input treated as empty (AC8 validation) or as a value (AC7 error)? | TC-016, 017, 018 | Recorded items only |
| Q-11 | Are the Password and Username fields cleared after a failed login? | TC-019 | TC-019 item 3 (recorded only) |
| Q-12 | What should happen when the browser Back button is pressed after logout? | TC-022 | TC-022 |
| Q-13 | What should happen when an unauthenticated user (e.g. after logout) opens a logged-in page URL directly? | TC-023 | TC-023 |
| Q-14 | Where is the Logout option located? | TC-020, 021, 022, 023 | None (tester locates and records it) |
| Q-15 | Is there an account lockout or rate limit after repeated failed attempts? Repeated runs on a shared demo site could trigger it. | TC-009, 011, 017, 019 | None (covered by A-05) |
| Q-16 | Which fields are mandatory (AC8)? | TC-013 to TC-018 | None (covered by A-06) |

---

## 4. Missing Requirements

The following are not defined in SCRUM-18 and were not turned into test cases with invented expected results. They should be clarified or tracked separately:

1. Exact text and placement of the AC7 error message and the AC8 validation messages.
2. Whether the invalid-username and invalid-password errors are distinct (user-enumeration concern).
3. How the HRM Dashboard is identified (URL, heading, element) and the expected login page URL.
4. The list of "available HRM modules" (AC6) and whether it depends on role.
5. Which fields are mandatory (AC8).
6. Username and password case sensitivity.
7. Whitespace trimming for username and password, and whether whitespace-only input counts as empty.
8. Account lockout / rate limiting after repeated failed attempts.
9. Session timeout and "remember me" behaviour.
10. Browser Back-button behaviour after logout and after login.
11. Access control for logged-in pages after logout or without login (direct URL access).
12. Location of the Logout option and any logout confirmation.
13. Keyboard support (Enter to submit, tab order) and other accessibility requirements.
14. Field length limits and allowed characters for username and password.
15. Show/hide password toggle (present or not).
16. Transport security (HTTPS, credentials not sent in the URL).
17. Behaviour for inactive or disabled accounts, and for non-administrator users.
18. Supported browsers and devices.
19. Environment stability: the story depends on a public shared demo site and shared credentials outside the team's control.

---

## 5. Change Log

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-12-02 | Initial submission: 23 test cases (10 executable, 7 partial, 6 blocked). Submitted for review by the QA Team Lead. |

Lessons applied from the SCRUM-4 reviews (r1 F-01 to F-03): cases with identical steps and data were merged from the start (AC1+AC2 in 001, AC3+AC9 in 002, AC4+AC5+AC6 in 003); every case has an Execution Status; every TO BE CONFIRMED item is "recorded only"; every case states its credential preconditions explicitly; the element-type masking check is labelled secondary and non-deciding.
