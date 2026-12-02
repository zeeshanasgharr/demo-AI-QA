/**
 * SCRUM-18: Verify Login Functionality in OrangeHRM. Invalid credentials (AC7, AC5 negative).
 * Source: test-cases/SCRUM-18-test-cases.md v1.0. Traceability: traceability/SCRUM-18.md.
 *
 * TC-008, 009 and 010 share steps and expected results; they are generated from the
 * `invalidCredentials` rows of data/SCRUM-18.json (one row = one Jira key = one test).
 * The error message TEXT is never asserted (Q-03); only its visibility.
 */
import { recordTbc, scrum18Data, test, traceAnnotations, traceTitle } from '../../fixtures/test';
import { describeInput, redactSecrets } from '../../utils/secret';

test.describe('SCRUM-18 Invalid credentials', () => {
  for (const row of scrum18Data.invalidCredentials) {
    test(
      traceTitle(row, row.scenario),
      { annotation: traceAnnotations(row) },
      async ({ orangeHrmLoginPage: loginPage, orangeHrmInput }, testInfo) => {
        const username = orangeHrmInput(row.username);
        const password = orangeHrmInput(row.password);

        const loginUrl = await test.step('1. Open the application URL and note the URL', () => loginPage.goto());

        await test.step(`2-4. Enter username ${describeInput(username)} and password ${describeInput(password)}, click Login`, () =>
          loginPage.login(username, password),
        );

        await test.step('ER1 (AC7): an error message is displayed on the login page', () =>
          loginPage.expectErrorMessageVisible(),
        );

        await test.step('ER2 (AC7): the Username and Password fields are still displayed (not logged in)', () =>
          loginPage.expectFieldsDisplayed(),
        );

        await test.step('ER3 (AC5 negative): the URL is the one noted in step 1 (no redirect)', () =>
          loginPage.expectUrl(loginUrl, 'URL should be unchanged after a failed login'),
        );

        if ((row.tbc ?? []).length > 0) {
          const texts = redactSecrets(JSON.stringify(await loginPage.visibleAlertTexts()), [username, password]);
          recordTbc(testInfo, `Q-03 error message text observed for ${row.testcase}: ${texts}`);
        }
      },
    );
  }

  test(
    '[SCRUM-43][TC-SCRUM18-012] Username and password containing SQL-injection-style strings are treated as invalid credentials',
    { annotation: traceAnnotations({ jira: 'SCRUM-43', testcase: 'TC-SCRUM18-012', ac: 'AC7' }) },
    async ({ orangeHrmLoginPage: loginPage, scrum18Data: data }) => {
      const injection = data.values.sqlInjection;

      const loginUrl = await test.step('1. Open the application URL and note the URL', () => loginPage.goto());

      await test.step('2-4. Enter the SQL-injection-style string in both fields, click Login', () =>
        loginPage.login(injection, injection),
      );

      await test.step('ER2 (AC7): an error message is displayed', () => loginPage.expectErrorMessageVisible());

      await test.step('ER1 (AC7): not logged in: both fields still displayed and the URL is unchanged', () =>
        loginPage.expectNotLoggedIn(loginUrl),
      );

      await test.step('ER3: no database, server or stack-trace error text is shown on the page', () =>
        loginPage.expectNoServerErrorText(data.serverErrorPatterns),
      );
    },
  );
});
