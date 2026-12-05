# SCRUM-18 Automation Traceability

| Field | Value |
|---|---|
| Story | SCRUM-18, Verify Login Functionality in OrangeHRM HR Management System |
| Requirements source | `test-cases/SCRUM-18-test-cases.md` v1.0 (approved, `reviews/SCRUM-18-test-case-review-r1.md`) |
| Assignment | `reports/SCRUM-18-automation-assignment.md` |
| Playwright project | `orangehrm` (base URL from `BASE_URL`) |
| Data file | `automation/data/SCRUM-18.json` |
| Page objects | `pages/OrangeHrmLoginPage.ts` (extends `BaseLoginPage` / `BasePage`), `pages/OrangeHrmDashboardPage.ts`, `pages/OrangeHrmUserMenu.ts` |
| Jira test-case keys | 17 (SCRUM-36 to SCRUM-52) |
| Playwright tests | 17 (one per key, 0 extras) |
| Not automated | BLOCKED, never published: TC-SCRUM18-004 (Q-08), 005 (Q-06), 006 (Q-07), 007 (Q-06), 022 (Q-12), 023 (Q-04, Q-13). RETIRED: none. |

"ER" = Expected Result item of the approved test case. TBC items are recorded as `tbc` annotations and never asserted. Message texts (AC7, AC8) are never asserted; only visibility.

| # | Jira key | TC-ID | AC | Spec file | Test title | Asserted | Recorded only (annotation) |
|---|---|---|---|---|---|---|---|
| 1 | SCRUM-36 | TC-SCRUM18-001 | AC1, AC2 | tests/SCRUM-18/login-page.spec.ts | [SCRUM-36][TC-SCRUM18-001] Opening the application URL displays the login page with Username and Password fields | ER1 page loads (no connection/DNS error; main document status < 400); ER2 Username field visible; ER3 Password field visible; ER4 both enabled and focused when clicked | `observation`: login page URL (Q-02) |
| 2 | SCRUM-37 | TC-SCRUM18-002 | AC3, AC9 | tests/SCRUM-18/password-masking.spec.ts | [SCRUM-37][TC-SCRUM18-002] Valid username and password can be typed into the fields, and the password is shown masked (form not submitted) | ER1 Username field holds exactly the typed username (length + equality, value never printed); ER2 Password field non-empty with N characters (N = length of the env password); ER3 Password field renders mask characters (type=password or CSS text-security) and the password is not in any non-password field; screenshot of the field attached | `observation`: ER4 `type` attribute (informational, does not decide the verdict) |
| 3 | SCRUM-38 | TC-SCRUM18-003 | AC4, AC5, AC6 | tests/SCRUM-18/successful-login.spec.ts | [SCRUM-38][TC-SCRUM18-003] HR Administrator logs in with valid credentials, is redirected to the dashboard, and HRM modules are displayed | ER3 URL differs from the noted login URL; ER2 Username and Password fields no longer displayed; ER1 no error and no validation message; ER4 at least one HRM module link visible in the Sidepanel navigation | `tbc`: ER5 URL + page headings (Q-04); ER6 module names (Q-05) |
| 4 | SCRUM-39 | TC-SCRUM18-008 | AC7, AC5 | tests/SCRUM-18/invalid-credentials.spec.ts (row `invalidCredentials[0]`) | [SCRUM-39][TC-SCRUM18-008] Invalid (non-existent) username with the valid password shows an error and does not log the user in | ER1 error message visible; ER2 both fields still displayed; ER3 URL unchanged | `tbc`: error text observed (Q-03) |
| 5 | SCRUM-40 | TC-SCRUM18-009 | AC7, AC5 | tests/SCRUM-18/invalid-credentials.spec.ts (row `invalidCredentials[1]`) | [SCRUM-40][TC-SCRUM18-009] Valid username with an invalid password shows an error and does not log the user in | ER1 error message visible; ER2 both fields still displayed; ER3 URL unchanged | `tbc`: ER4 error text observed, to compare with SCRUM-39's recorded text (Q-03) |
| 6 | SCRUM-41 | TC-SCRUM18-010 | AC7 | tests/SCRUM-18/invalid-credentials.spec.ts (row `invalidCredentials[2]`) | [SCRUM-41][TC-SCRUM18-010] Both username and password invalid | ER1 error message visible; ER2 both fields still displayed; ER3 URL unchanged | none |
| 7 | SCRUM-42 | TC-SCRUM18-011 | AC7, AC4 | tests/SCRUM-18/successful-login.spec.ts | [SCRUM-42][TC-SCRUM18-011] After a failed attempt with an invalid password, the user logs in successfully with the valid password | ER1 after step 3: error message visible and both fields displayed; ER2 after step 6: fields no longer displayed and no error/validation message | none |
| 8 | SCRUM-43 | TC-SCRUM18-012 | AC7 | tests/SCRUM-18/invalid-credentials.spec.ts | [SCRUM-43][TC-SCRUM18-012] Username and password containing SQL-injection-style strings are treated as invalid credentials | ER2 error message visible; ER1 both fields displayed and URL unchanged; ER3 page text matches none of `serverErrorPatterns` (data file) | none |
| 9 | SCRUM-44 | TC-SCRUM18-013 | AC8 | tests/SCRUM-18/mandatory-fields.spec.ts (row `emptyField[0]`) | [SCRUM-44][TC-SCRUM18-013] Username left empty, valid password entered | ER1 validation message inside the Username field's own input group visible; ER2 both fields displayed and URL unchanged | `tbc`: validation text observed (Q-09); `validation-mechanism` |
| 10 | SCRUM-45 | TC-SCRUM18-014 | AC8 | tests/SCRUM-18/mandatory-fields.spec.ts (row `emptyField[1]`) | [SCRUM-45][TC-SCRUM18-014] Valid username entered, Password left empty | ER1 validation message inside the Password field's own input group visible; ER2 both fields displayed and URL unchanged | `tbc`: validation text observed (Q-09); `validation-mechanism` |
| 11 | SCRUM-46 | TC-SCRUM18-015 | AC8 | tests/SCRUM-18/mandatory-fields.spec.ts | [SCRUM-46][TC-SCRUM18-015] Both Username and Password left empty | ER1 Username validation message; ER2 Password validation message (checked after a second Login click if not yet shown, per the case's Execution Status); ER3 both fields displayed and URL unchanged | `tbc`: ER4 together vs in sequence (Q-09) |
| 12 | SCRUM-47 | TC-SCRUM18-016 | AC8, AC7 | tests/SCRUM-18/mandatory-fields.spec.ts (row `whitespaceOnly[0]`) | [SCRUM-47][TC-SCRUM18-016] Username contains only whitespace, valid password entered | ER2 a message (error alert or field validation) visible; ER1 both fields displayed and URL unchanged | `tbc`: ER3 which kind of message (Q-10) |
| 13 | SCRUM-48 | TC-SCRUM18-017 | AC8, AC7 | tests/SCRUM-18/mandatory-fields.spec.ts (row `whitespaceOnly[1]`) | [SCRUM-48][TC-SCRUM18-017] Valid username entered, Password contains only whitespace | ER2 a message visible; ER1 both fields displayed and URL unchanged | `tbc`: ER3 which kind of message (Q-10) |
| 14 | SCRUM-49 | TC-SCRUM18-018 | AC8, AC7 | tests/SCRUM-18/mandatory-fields.spec.ts (row `whitespaceOnly[2]`) | [SCRUM-49][TC-SCRUM18-018] Both Username and Password contain only whitespace | ER2 at least one message visible; ER1 both fields displayed and URL unchanged | `tbc`: ER3 which message(s), which field(s) (Q-10) |
| 15 | SCRUM-50 | TC-SCRUM18-019 | AC9 | tests/SCRUM-18/password-masking.spec.ts | [SCRUM-50][TC-SCRUM18-019] Password remains masked after a failed login attempt | ER1 Password field renders mask characters (after re-typing if it was cleared); ER2 `WrongPass#123` not in the visible page text and not in any non-password field | `tbc`: ER3 whether the fields were cleared (Q-11) |
| 16 | SCRUM-51 | TC-SCRUM18-020 | AC10 | tests/SCRUM-18/logout.spec.ts | [SCRUM-51][TC-SCRUM18-020] Logged-in user logs out and is returned to the login page | ER1 Logout option visible and enabled in the opened user menu; ER2 Username and Password fields displayed; ER3 URL differs from the logged-in URL; ER4 module navigation gone and every module name observed while logged in no longer visible as a link | `tbc`: Logout location (Q-14) |
| 17 | SCRUM-52 | TC-SCRUM18-021 | AC10, AC4 | tests/SCRUM-18/logout.spec.ts | [SCRUM-52][TC-SCRUM18-021] After logging out, the user can log in again from the login page they were returned to | ER1 fields displayed after logout; ER2 fields no longer displayed and no error/validation message after re-login; ER3 at least one HRM module visible | none |

**Totals: 17 rows, 17 tests, 0 extras.**

## Definitions
- **Login page / fields displayed**: the Username and Password fields are visible (TC conventions, AC2).
- **Not logged in**: both fields still displayed and the URL equals the URL noted before submitting.
- **Logged in**: both fields are no longer displayed. Dashboard identity is not asserted (Q-04); no dashboard path is hardcoded.
- **Error message (AC7)**: a visible `role="alert"` element.
- **Validation message (AC8)**: a visible, non-empty message inside the field's own input group (L18-05, CSS fallback). A page-level alert does not count as a field validation message.
- **"A message" (TC-016/017/018)**: an error alert or a field validation message on either field.

## Synchronisation points that are not Expected Result items
- TC-019 step 4 ("after the error message appears"): the test waits for the error message before observing the fields.
- TC-020 step 3: the test waits for at least one module to be visible, so ER4 has the "modules observed while logged in" to compare against.
- TC-021 step 2: the test waits for the fields to disappear before activating Logout.

## AC coverage
| AC | Jira keys |
|---|---|
| AC1 | SCRUM-36 |
| AC2 | SCRUM-36 |
| AC3 | SCRUM-37 |
| AC4 | SCRUM-38, SCRUM-42, SCRUM-52 |
| AC5 | SCRUM-38, SCRUM-39, SCRUM-40 |
| AC6 | SCRUM-38 |
| AC7 | SCRUM-39, SCRUM-40, SCRUM-41, SCRUM-42, SCRUM-43, SCRUM-47, SCRUM-48, SCRUM-49 |
| AC8 | SCRUM-44, SCRUM-45, SCRUM-46, SCRUM-47, SCRUM-48, SCRUM-49 |
| AC9 | SCRUM-37, SCRUM-50 |
| AC10 | SCRUM-51, SCRUM-52 |
