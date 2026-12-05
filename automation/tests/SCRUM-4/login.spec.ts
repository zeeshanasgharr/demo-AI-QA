/**
 * SCRUM-4: User Login Functionality.
 * Source of requirements: test-cases/SCRUM-4-test-cases.md v1.1 (Lead-approved).
 * Migrated into the shared framework from tests/login.spec.ts (approved in SCRUM-4 automation review r2):
 * titles, Jira keys and assertions are unchanged. Inputs come from data/SCRUM-4.json via the fixture.
 *
 * Exactly one test() per Jira test-case key (SCRUM-5 .. SCRUM-17). 13 tests.
 * Not automated: TC-SCRUM4-002, 003, 004, 007, 008 (BLOCKED) and 014, 015 (RETIRED).
 *
 * Rules applied:
 * - Message text is never asserted (Q-03); only that a message is displayed.
 * - "TO BE CONFIRMED" items are never asserted; they are recorded as 'tbc' annotations.
 * - Dashboard identity (Q-04) is asserted only when SCRUM4_DASHBOARD_URL_PATTERN is configured,
 *   otherwise it is recorded as 'tbc'.
 */
import { expect, recordObservation, recordTbc, recordValidationMechanism, test, traceAnnotations } from '../../fixtures/test';
import { checkDashboard, expectNotLoggedIn } from '../../utils/scrum4';

test.describe('SCRUM-4 User Login Functionality', () => {
  // 1 ---------------------------------------------------------------------------------------
  test(
    '[SCRUM-5][TC-SCRUM4-006] Registered email with an incorrect password shows an error and does not redirect',
    {
      annotation: traceAnnotations({ jira: 'SCRUM-5', testcase: 'TC-SCRUM4-006', ac: 'AC2, AC5' }),
    },
    async ({ scrum4Data, scrum4LoginPage: loginPage, scrum4User: registeredUser, scrum4DashboardUrlPattern: dashboardUrlPattern }, testInfo) => {
      const loginUrl = await test.step('1. Open the login page and note the URL', () => loginPage.goto());

      await test.step('2-4. Enter registered email and incorrect password, click Login', () =>
        loginPage.login(registeredUser.email, scrum4Data.values.wrongPassword),
      );

      await test.step('ER1 (AC2): an error message is displayed', () => loginPage.expectErrorMessageVisible());

      await test.step('ER2 (AC5): the URL is unchanged', async () => {
        await expect(loginPage.page).toHaveURL(loginUrl);
      });

      await test.step('ER3 (AC2, AC5): login form still displayed, dashboard not displayed', () =>
        expectNotLoggedIn(loginPage, dashboardUrlPattern, testInfo),
      );
    },
  );

  // 2 ---------------------------------------------------------------------------------------
  test(
    '[SCRUM-6][TC-SCRUM4-001] Registered user logs in with the correct email and password and is redirected to the dashboard',
    {
      annotation: traceAnnotations({
        jira: 'SCRUM-6',
        testcase: 'TC-SCRUM4-001',
        ac: 'AC1, AC5',
        tbc: ['ER3 (Q-04): the page displayed is the dashboard; asserted only when SCRUM4_DASHBOARD_URL_PATTERN is set'],
      }),
    },
    async ({ scrum4LoginPage: loginPage, scrum4User: registeredUser, scrum4DashboardUrlPattern: dashboardUrlPattern }, testInfo) => {
      const loginUrl = await test.step('1. Open the login page and note the URL', () => loginPage.goto());

      await test.step('2-4. Enter registered email and correct password, click Login', () =>
        loginPage.login(registeredUser.email, registeredUser.password),
      );

      await test.step('ER2 (AC1, AC5): URL differs from the login URL and the form is gone', async () => {
        await expect(loginPage.page, 'URL should change without manual navigation').not.toHaveURL(loginUrl);
        await loginPage.expectFormNotDisplayed();
      });

      await test.step('ER1 (AC1): no error or validation message is displayed', () =>
        loginPage.expectNoErrorOrValidationMessage(),
      );

      await test.step('ER3 (AC5, Q-04): dashboard identity', () =>
        checkDashboard(loginPage, dashboardUrlPattern, true, testInfo),
      );
    },
  );

  // 3 ---------------------------------------------------------------------------------------
  test(
    '[SCRUM-7][TC-SCRUM4-005] After a failed attempt with an incorrect password, the user logs in successfully with the correct password',
    {
      annotation: traceAnnotations({ jira: 'SCRUM-7', testcase: 'TC-SCRUM4-005', ac: 'AC1, AC2' }),
    },
    async ({ scrum4Data, scrum4LoginPage: loginPage, scrum4User: registeredUser }) => {
      await test.step('1. Open the login page', () => loginPage.goto());

      await test.step('2-3. Enter registered email and incorrect password, click Login', () =>
        loginPage.login(registeredUser.email, scrum4Data.values.wrongPassword),
      );

      await test.step('4 / ER1 (AC2): error message displayed and login form still displayed', async () => {
        await loginPage.expectErrorMessageVisible();
        await loginPage.expectFormDisplayed();
      });

      await test.step('5. Clear the password, enter the correct one (re-enter email if cleared)', async () => {
        if ((await loginPage.emailValue()) === '') {
          await loginPage.fillEmail(registeredUser.email);
        }
        await loginPage.clearPassword();
        await loginPage.fillPassword(registeredUser.password);
      });

      await test.step('6. Click Login', () => loginPage.submit());

      await test.step('ER2 (AC1): login form no longer displayed and no error/validation message', async () => {
        await loginPage.expectFormNotDisplayed();
        await loginPage.expectNoErrorOrValidationMessage();
      });
    },
  );

  // 4 ---------------------------------------------------------------------------------------
  test(
    '[SCRUM-8][TC-SCRUM4-009] Email left empty, valid password entered',
    {
      annotation: traceAnnotations({ jira: 'SCRUM-8', testcase: 'TC-SCRUM4-009', ac: 'AC3' }),
    },
    async ({ scrum4LoginPage: loginPage, scrum4User: registeredUser, scrum4DashboardUrlPattern: dashboardUrlPattern }, testInfo) => {
      await test.step('1. Open the login page', () => loginPage.goto());

      await test.step('2-4. Leave email empty, enter correct password, click Login', () =>
        loginPage.login('', registeredUser.password),
      );

      await test.step('ER1 (AC3): a validation message related to the email field is displayed', async () => {
        recordValidationMechanism(testInfo, 'email', await loginPage.expectValidationMessageFor('email'));
      });

      await test.step('ER2: user not logged in (form displayed, dashboard not displayed)', () =>
        expectNotLoggedIn(loginPage, dashboardUrlPattern, testInfo),
      );
    },
  );

  // 5 ---------------------------------------------------------------------------------------
  test(
    '[SCRUM-9][TC-SCRUM4-010] Email contains only whitespace, valid password entered',
    {
      annotation: traceAnnotations({
        jira: 'SCRUM-9',
        testcase: 'TC-SCRUM4-010',
        ac: 'AC3',
        tbc: ['ER2 (Q-08): which message is shown, if any (recorded only)'],
      }),
    },
    async ({ scrum4Data, scrum4LoginPage: loginPage, scrum4User: registeredUser, scrum4DashboardUrlPattern: dashboardUrlPattern }, testInfo) => {
      const loginUrl = await test.step('1. Open the login page', () => loginPage.goto());

      await test.step('2-4. Enter three spaces as email, correct password, click Login', () =>
        loginPage.login(scrum4Data.values.threeSpaces, registeredUser.password),
      );

      const outcome = await test.step('Wait for the submission outcome', () =>
        loginPage.waitForSubmissionOutcome(loginUrl),
      );

      await test.step('ER1: user not logged in (form displayed, dashboard not displayed)', () =>
        expectNotLoggedIn(loginPage, dashboardUrlPattern, testInfo),
      );

      await test.step('ER2 (Q-08): record which message is shown', async () => {
        recordTbc(
          testInfo,
          `Q-08 submission outcome=${outcome}; messages: ${await loginPage.describeMessages()}; ` +
            `email field value length after entry=${(await loginPage.emailValue()).length}`,
        );
      });
    },
  );

  // 6 ---------------------------------------------------------------------------------------
  test(
    '[SCRUM-10][TC-SCRUM4-011] Registered email entered, password left empty',
    {
      annotation: traceAnnotations({ jira: 'SCRUM-10', testcase: 'TC-SCRUM4-011', ac: 'AC4' }),
    },
    async ({ scrum4LoginPage: loginPage, scrum4User: registeredUser, scrum4DashboardUrlPattern: dashboardUrlPattern }, testInfo) => {
      await test.step('1. Open the login page', () => loginPage.goto());

      await test.step('2-4. Enter registered email, leave password empty, click Login', () =>
        loginPage.login(registeredUser.email, ''),
      );

      await test.step('ER1 (AC4): a validation message related to the password field is displayed', async () => {
        recordValidationMechanism(testInfo, 'password', await loginPage.expectValidationMessageFor('password'));
      });

      await test.step('ER2: user not logged in (form displayed, dashboard not displayed)', () =>
        expectNotLoggedIn(loginPage, dashboardUrlPattern, testInfo),
      );
    },
  );

  // 7 ---------------------------------------------------------------------------------------
  test(
    '[SCRUM-11][TC-SCRUM4-012] Registered email entered, password contains only whitespace',
    {
      annotation: traceAnnotations({
        jira: 'SCRUM-11',
        testcase: 'TC-SCRUM4-012',
        ac: 'AC4',
        tbc: ['ER3 (Q-08): whether the message is the AC4 validation message or the AC2 error message (recorded only)'],
      }),
    },
    async ({ scrum4Data, scrum4LoginPage: loginPage, scrum4User: registeredUser, scrum4DashboardUrlPattern: dashboardUrlPattern }, testInfo) => {
      await test.step('1. Open the login page', () => loginPage.goto());

      await test.step('2-4. Enter registered email, three spaces as password, click Login', () =>
        loginPage.login(registeredUser.email, scrum4Data.values.threeSpaces),
      );

      await test.step('ER2: a message is displayed (AC4 validation or AC2 error)', async () => {
        recordValidationMechanism(testInfo, 'password', await loginPage.expectAnyMessageFor('password'));
      });

      await test.step('ER1: user not logged in (form displayed, dashboard not displayed)', () =>
        expectNotLoggedIn(loginPage, dashboardUrlPattern, testInfo),
      );

      await test.step('ER3 (Q-08): record which kind of message is shown', async () => {
        recordTbc(testInfo, `Q-08 messages: ${await loginPage.describeMessages()}`);
      });
    },
  );

  // 8 ---------------------------------------------------------------------------------------
  test(
    '[SCRUM-12][TC-SCRUM4-013] Both email and password left empty',
    {
      annotation: traceAnnotations({
        jira: 'SCRUM-12',
        testcase: 'TC-SCRUM4-013',
        ac: 'AC3, AC4',
        tbc: ['ER4 (Q-09): whether both messages appear together after the first click or only after a further submission (recorded only)'],
      }),
    },
    async ({ scrum4LoginPage: loginPage, scrum4DashboardUrlPattern: dashboardUrlPattern }, testInfo) => {
      await test.step('1. Open the login page', () => loginPage.goto());

      await test.step('2-4. Leave both fields empty, click Login', () => loginPage.login('', ''));

      await test.step('ER1 (AC3): a validation message for the empty email is displayed', async () => {
        recordValidationMechanism(testInfo, 'email', await loginPage.expectValidationMessageFor('email'));
      });

      // Per the test case Execution Status: if the messages appear in sequence, item 2 is
      // checked after Login is clicked again, and that is recorded against Q-09.
      // A-01: "shown together" means a separate message per field is already present
      // (field-specific on both fields, or at least 2 distinct alerts), not one shared alert.
      const shownTogether = await loginPage.hasDistinctValidationForBothFields();
      if (!shownTogether) {
        await test.step('Q-09: separate password message not yet shown, click Login again', () => loginPage.submit());
      }

      await test.step('ER2 (AC4): a validation message for the empty password is displayed', async () => {
        recordValidationMechanism(testInfo, 'password', await loginPage.expectValidationMessageFor('password'));
      });

      await test.step('ER1 + ER2 (A-01): one message per field, a single generic alert does not count for both', async () => {
        await loginPage.expectDistinctValidationForBothFields('TC-013 ER1/ER2');
        recordValidationMechanism(testInfo, 'email+password evidence', await loginPage.describeValidationEvidence());
      });

      await test.step('ER3: user not logged in (form displayed, dashboard not displayed)', () =>
        expectNotLoggedIn(loginPage, dashboardUrlPattern, testInfo),
      );

      recordTbc(
        testInfo,
        `Q-09 ${shownTogether ? 'both messages detected after the first click' : 'password message detected only after a second click'}; ` +
          `messages: ${await loginPage.describeMessages()}`,
      );
    },
  );

  // 9 ---------------------------------------------------------------------------------------
  test(
    '[SCRUM-13][TC-SCRUM4-016] Characters typed into the password field are masked',
    {
      annotation: traceAnnotations({ jira: 'SCRUM-13', testcase: 'TC-SCRUM4-016', ac: 'AC6' }),
    },
    async ({ scrum4Data, scrum4LoginPage: loginPage }, testInfo) => {
      await test.step('1. Open the login page', () => loginPage.goto());

      await test.step('2-3. Click into the password field and type the test password', () =>
        loginPage.typePassword(scrum4Data.values.maskingPassword),
      );

      await test.step('ER1-ER2 (AC6): characters masked and mask count equals 9', async () => {
        await loginPage.expectPasswordMasked(scrum4Data.values.maskingPassword);
        await testInfo.attach('password-field.png', {
          body: await loginPage.passwordFieldScreenshot(),
          contentType: 'image/png',
        });
      });

      await test.step('ER3 (informational, does not decide AC6): password field type', async () => {
        const type = await loginPage.passwordTypeAttribute();
        recordObservation(
          testInfo,
          `TC-016 item 3: password field type attribute = "${type}" (${type === 'password' ? 'met' : 'NOT met, record as observation'})`,
        );
      });
    },
  );

  // 10 --------------------------------------------------------------------------------------
  test(
    '[SCRUM-14][TC-SCRUM4-017] Password remains masked after a failed login attempt',
    {
      annotation: traceAnnotations({
        jira: 'SCRUM-14',
        testcase: 'TC-SCRUM4-017',
        ac: 'AC6',
        tbc: ['ER2 (Q-11): whether the password field is cleared after a failed attempt (recorded only)'],
      }),
    },
    async ({ scrum4Data, scrum4LoginPage: loginPage, scrum4User: registeredUser }, testInfo) => {
      const loginUrl = await test.step('1. Open the login page', () => loginPage.goto());

      await test.step('2-3. Enter registered email and incorrect password, click Login', () =>
        loginPage.login(registeredUser.email, scrum4Data.values.wrongPassword),
      );

      const outcome = await test.step('4. Wait for the failed-attempt outcome', () =>
        loginPage.waitForSubmissionOutcome(loginUrl),
      );

      const cleared = await test.step('4. Observe the password field', async () =>
        (await loginPage.passwordValue()) === '',
      );
      recordTbc(testInfo, `Q-11 submission outcome=${outcome}; password field cleared after failed attempt: ${cleared}`);

      if (cleared) {
        await test.step('5. Field was cleared: type the incorrect password again', () =>
          loginPage.typePassword(scrum4Data.values.wrongPassword),
        );
      }

      await test.step('ER1 (AC6): value shown only as mask characters, not readable on the page', () =>
        loginPage.expectPasswordMasked(scrum4Data.values.wrongPassword),
      );
    },
  );

  // 11 --------------------------------------------------------------------------------------
  test(
    '[SCRUM-15][TC-SCRUM4-018] Login attempt with a well-formed email that is not registered',
    {
      annotation: traceAnnotations({
        jira: 'SCRUM-15',
        testcase: 'TC-SCRUM4-018',
        ac: 'AC7',
        tbc: ['ER2 (Q-12): whether an error message is shown and whether it differs from the incorrect-password error (recorded only)'],
      }),
    },
    async ({ scrum4Data, scrum4LoginPage: loginPage, scrum4UnregisteredEmail: unregisteredEmail, scrum4DashboardUrlPattern: dashboardUrlPattern }, testInfo) => {
      const loginUrl = await test.step('1. Open the login page', () => loginPage.goto());

      await test.step('2-4. Enter unregistered email and any non-empty password, click Login', () =>
        loginPage.login(unregisteredEmail, scrum4Data.values.anyPassword),
      );

      const outcome = await test.step('Wait for the submission outcome', () =>
        loginPage.waitForSubmissionOutcome(loginUrl),
      );

      await test.step('ER1 (AC7): user not logged in (form displayed, dashboard not displayed)', () =>
        expectNotLoggedIn(loginPage, dashboardUrlPattern, testInfo),
      );

      recordTbc(testInfo, `Q-12 submission outcome=${outcome}; messages: ${await loginPage.describeMessages()}`);
    },
  );

  // 12 --------------------------------------------------------------------------------------
  test(
    '[SCRUM-16][TC-SCRUM4-019] Unregistered email used with the password of an existing registered account',
    {
      annotation: traceAnnotations({ jira: 'SCRUM-16', testcase: 'TC-SCRUM4-019', ac: 'AC7' }),
    },
    async ({ scrum4LoginPage: loginPage, scrum4User: registeredUser, scrum4UnregisteredEmail: unregisteredEmail, scrum4DashboardUrlPattern: dashboardUrlPattern }, testInfo) => {
      const loginUrl = await test.step('1. Open the login page', () => loginPage.goto());

      await test.step("2-4. Enter unregistered email and REG_USER's correct password, click Login", () =>
        loginPage.login(unregisteredEmail, registeredUser.password),
      );

      const outcome = await test.step('Wait for the submission outcome', () =>
        loginPage.waitForSubmissionOutcome(loginUrl),
      );
      // A-03: keep the outcome visible in the report (e.g. 'no-visible-reaction' could hide a slow success).
      recordObservation(testInfo, `TC-019 submission outcome=${outcome}`);

      await test.step('ER1 (AC7): user not logged in (form displayed, dashboard not displayed)', () =>
        expectNotLoggedIn(loginPage, dashboardUrlPattern, testInfo),
      );
    },
  );

  // 13 --------------------------------------------------------------------------------------
  test(
    '[SCRUM-17][TC-SCRUM4-020] Email value in an invalid format (missing "@")',
    {
      annotation: traceAnnotations({
        jira: 'SCRUM-17',
        testcase: 'TC-SCRUM4-020',
        ac: 'AC7',
        tbc: ['ER2 (Q-13): whether a format validation message is shown or the attempt is handled as an unregistered email (recorded only)'],
      }),
    },
    async ({ scrum4Data, scrum4LoginPage: loginPage, scrum4DashboardUrlPattern: dashboardUrlPattern }, testInfo) => {
      const loginUrl = await test.step('1. Open the login page', () => loginPage.goto());

      await test.step('2-4. Enter an email without "@" and any non-empty password, click Login', () =>
        loginPage.login(scrum4Data.values.emailWithoutAt, scrum4Data.values.anyPassword),
      );

      const outcome = await test.step('Wait for the submission outcome', () =>
        loginPage.waitForSubmissionOutcome(loginUrl),
      );

      await test.step('ER1 (AC7): user not logged in (form displayed, dashboard not displayed)', () =>
        expectNotLoggedIn(loginPage, dashboardUrlPattern, testInfo),
      );

      recordTbc(testInfo, `Q-13 submission outcome=${outcome}; messages: ${await loginPage.describeMessages()}`);
    },
  );
});
