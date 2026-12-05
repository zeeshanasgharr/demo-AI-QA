# SCRUM-4 Automation Traceability

| Field | Value |
|---|---|
| Story | SCRUM-4, User Login Functionality |
| Requirements source | `test-cases/SCRUM-4-test-cases.md` v1.1 (Lead-approved) |
| Code approval | `reviews/SCRUM-4-automation-review-r2.md` (PASS, conditional; execution pending SCRUM-4 Q-02) |
| Playwright project | `scrum4-login-app` (base URL from `SCRUM4_BASE_URL`) |
| Spec file | `automation/tests/SCRUM-4/login.spec.ts` |
| Data file | `automation/data/SCRUM-4.json` |
| Page object | `automation/pages/Scrum4LoginPage.ts` (extends `BaseLoginPage` / `BasePage`) |
| Jira test-case keys | 13 (SCRUM-5 to SCRUM-17) |
| Playwright tests | 13 |
| Extra tests (no Jira key) | 0 |
| Not automated | TC-SCRUM4-002, 003, 004, 007, 008 (BLOCKED); TC-SCRUM4-014, 015 (RETIRED) |

## Migration note (framework build for SCRUM-18)
Migrated from `tests/login.spec.ts`, `pages/LoginPage.ts`, `fixtures/config.ts`, `data/testData.ts` and `TRACEABILITY.md`, which were removed. **Jira keys, test titles and assertions are unchanged.** What changed:
- Non-secret inputs moved from `data/testData.ts` to `data/SCRUM-4.json` and reach the spec through the `scrum4Data` fixture.
- Env vars are namespaced so SCRUM-4 does not share `BASE_URL` with OrangeHRM: `BASE_URL` → `SCRUM4_BASE_URL`, `LOGIN_PATH` → `SCRUM4_LOGIN_PATH`, `TEST_USER_EMAIL` → `SCRUM4_USER_EMAIL`, `TEST_USER_PASSWORD` → `SCRUM4_USER_PASSWORD`, `UNREGISTERED_EMAIL` → `SCRUM4_UNREGISTERED_EMAIL`, `DASHBOARD_URL_PATTERN` → `SCRUM4_DASHBOARD_URL_PATTERN`.
- Fixtures renamed: `loginPage` → `scrum4LoginPage`, `registeredUser` → `scrum4User`, `unregisteredEmail` → `scrum4UnregisteredEmail`, `dashboardUrlPattern` → `scrum4DashboardUrlPattern` (the spec keeps its local variable names).
- Logic shared with other login pages (waiting for a submission outcome, form/error/masking checks) moved to `BaseLoginPage`; the SCRUM-4 locators L-01..L-06 and the A-01 validation rules stay in `Scrum4LoginPage`.
- REG_USER credentials are typed without appearing in report step titles (`utils/secretInput.ts`). Tracing is off by default (`PW_TRACE`).

"ER" = Expected Result item number in the approved test case. TBC items are recorded as `tbc` annotations and are never asserted.

| # | Jira key | TC ID | AC | Spec file | Test title | Asserted items | TBC items (recorded only) |
|---|---|---|---|---|---|---|---|
| 1 | SCRUM-5 | TC-SCRUM4-006 | AC2, AC5 | tests/SCRUM-4/login.spec.ts | [SCRUM-5][TC-SCRUM4-006] Registered email with an incorrect password shows an error and does not redirect | ER1 error message visible; ER2 URL unchanged; ER3 login form still displayed, dashboard not displayed | Dashboard check only if SCRUM4_DASHBOARD_URL_PATTERN set (Q-04), otherwise recorded |
| 2 | SCRUM-6 | TC-SCRUM4-001 | AC1, AC5 | tests/SCRUM-4/login.spec.ts | [SCRUM-6][TC-SCRUM4-001] Registered user logs in with the correct email and password and is redirected to the dashboard | ER1 no error/validation message; ER2 URL differs from login URL and login form no longer displayed | ER3 dashboard identity (Q-04); asserted only if SCRUM4_DASHBOARD_URL_PATTERN is set |
| 3 | SCRUM-7 | TC-SCRUM4-005 | AC1, AC2 | tests/SCRUM-4/login.spec.ts | [SCRUM-7][TC-SCRUM4-005] After a failed attempt with an incorrect password, the user logs in successfully with the correct password | ER1 error message visible and form still displayed after step 3; ER2 form no longer displayed and no error/validation message after step 6 | None |
| 4 | SCRUM-8 | TC-SCRUM4-009 | AC3 | tests/SCRUM-4/login.spec.ts | [SCRUM-8][TC-SCRUM4-009] Email left empty, valid password entered | ER1 email validation message displayed (mechanism recorded as `validation-mechanism`); ER2 not logged in | Dashboard check only if SCRUM4_DASHBOARD_URL_PATTERN set (Q-04) |
| 5 | SCRUM-9 | TC-SCRUM4-010 | AC3 | tests/SCRUM-4/login.spec.ts | [SCRUM-9][TC-SCRUM4-010] Email contains only whitespace, valid password entered | ER1 not logged in | ER2 which message is shown, if any (Q-08) |
| 6 | SCRUM-10 | TC-SCRUM4-011 | AC4 | tests/SCRUM-4/login.spec.ts | [SCRUM-10][TC-SCRUM4-011] Registered email entered, password left empty | ER1 password validation message displayed (mechanism recorded as `validation-mechanism`); ER2 not logged in | Dashboard check only if SCRUM4_DASHBOARD_URL_PATTERN set (Q-04) |
| 7 | SCRUM-11 | TC-SCRUM4-012 | AC4 | tests/SCRUM-4/login.spec.ts | [SCRUM-11][TC-SCRUM4-012] Registered email entered, password contains only whitespace | ER1 not logged in; ER2 a message (validation or error) displayed (mechanism recorded as `validation-mechanism`) | ER3 AC4 validation vs AC2 error message (Q-08) |
| 8 | SCRUM-12 | TC-SCRUM4-013 | AC3, AC4 | tests/SCRUM-4/login.spec.ts | [SCRUM-12][TC-SCRUM4-013] Both email and password left empty | ER1 email validation message; ER2 password validation message (after a second click if shown in sequence); ER1+ER2 one message per field: both fields native/aria, or at least 2 distinct visible alerts (a single generic alert fails, A-01); ER3 not logged in. Mechanisms recorded as `validation-mechanism` | ER4 both messages together or in sequence (Q-09) |
| 9 | SCRUM-13 | TC-SCRUM4-016 | AC6 | tests/SCRUM-4/login.spec.ts | [SCRUM-13][TC-SCRUM4-016] Characters typed into the password field are masked | ER1 characters rendered masked, plain value not readable on page; ER2 mask count equals 9 typed characters | None. ER3 (`type="password"`) is informational: recorded as an `observation` annotation, not asserted |
| 10 | SCRUM-14 | TC-SCRUM4-017 | AC6 | tests/SCRUM-4/login.spec.ts | [SCRUM-14][TC-SCRUM4-017] Password remains masked after a failed login attempt | ER1 password value shown only as mask characters, `WrongPass#123` not readable on the page | ER2 whether the password field is cleared after a failed attempt (Q-11) |
| 11 | SCRUM-15 | TC-SCRUM4-018 | AC7 | tests/SCRUM-4/login.spec.ts | [SCRUM-15][TC-SCRUM4-018] Login attempt with a well-formed email that is not registered | ER1 not logged in | ER2 whether an error is shown and whether it differs from the incorrect-password error (Q-12) |
| 12 | SCRUM-16 | TC-SCRUM4-019 | AC7 | tests/SCRUM-4/login.spec.ts | [SCRUM-16][TC-SCRUM4-019] Unregistered email used with the password of an existing registered account | ER1 not logged in. Submission outcome recorded as `observation` (A-03) | Dashboard check only if SCRUM4_DASHBOARD_URL_PATTERN set (Q-04) |
| 13 | SCRUM-17 | TC-SCRUM4-020 | AC7 | tests/SCRUM-4/login.spec.ts | [SCRUM-17][TC-SCRUM4-020] Email value in an invalid format (missing "@") | ER1 not logged in | ER2 format validation message vs unregistered-email handling (Q-13) |

**Totals: 13 rows, 13 tests, 0 extras.**

## Definitions used in the "Asserted items" column
- **Not logged in** = the login form is still displayed (email field, password field and Login button visible). "Dashboard not displayed" is asserted as "URL does not match SCRUM4_DASHBOARD_URL_PATTERN" only when that variable is set; otherwise it is recorded as `tbc` (Q-04).
- **Error message** = a visible `role="alert"` element. Text is never asserted (Q-03).
- **Validation message** for a field (TC-009, 011, 012) = native HTML5 constraint validation, or an ARIA-linked field error, or a visible `role="alert"`. Text is never asserted. The mechanism used is recorded as a `validation-mechanism` annotation.
- **TC-013 (A-01)**: a single generic alert does not satisfy both fields.
- **Execution mode (A-02)**: `fullyParallel: false`, `workers: 1`.

## AC coverage by automated tests
| AC | Tests |
|---|---|
| AC1 | SCRUM-6, SCRUM-7 |
| AC2 | SCRUM-5, SCRUM-7 |
| AC3 | SCRUM-8, SCRUM-9, SCRUM-12 |
| AC4 | SCRUM-10, SCRUM-11, SCRUM-12 |
| AC5 | SCRUM-5, SCRUM-6 |
| AC6 | SCRUM-13, SCRUM-14 |
| AC7 | SCRUM-15, SCRUM-16, SCRUM-17 |
