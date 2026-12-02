/**
 * SCRUM-18: Verify Login Functionality in OrangeHRM. Successful login (AC4, AC5, AC6).
 * Source: test-cases/SCRUM-18-test-cases.md v1.0. Traceability: traceability/SCRUM-18.md.
 *
 * Dashboard identity is not asserted (Q-04): "redirected" is measured as "URL differs" only.
 * The module list is not compared with any expected list (Q-05): names are recorded.
 */
import { recordTbc, test, traceAnnotations } from '../../fixtures/test';

test.describe('SCRUM-18 Successful login', () => {
  test(
    '[SCRUM-38][TC-SCRUM18-003] HR Administrator logs in with valid credentials, is redirected to the dashboard, and HRM modules are displayed',
    {
      annotation: traceAnnotations({
        jira: 'SCRUM-38',
        testcase: 'TC-SCRUM18-003',
        ac: 'AC4, AC5, AC6',
        tbc: [
          'ER5 (Q-04): whether the page is the HRM Dashboard; URL and page heading recorded only',
          'ER6 (Q-05): full list of HRM modules displayed; names recorded only, not compared with any list',
        ],
      }),
    },
    async ({ orangeHrmLoginPage: loginPage, orangeHrmDashboard: dashboard, orangeHrmUser: user }, testInfo) => {
      const loginUrl = await test.step('1. Open the application URL and note the URL', () => loginPage.goto());

      await test.step('2-4. Enter the valid username and password, click Login', () =>
        loginPage.login(user.username, user.password),
      );

      await test.step('ER3 (AC5): the URL differs from the one noted in step 1 (no manual navigation)', () =>
        loginPage.expectUrlNot(loginUrl, 'URL should change after a successful login'),
      );

      await test.step('ER2 (AC4): the Username and Password fields are no longer displayed', () =>
        loginPage.expectFormNotDisplayed(),
      );

      await test.step('ER1 (AC4): no error message and no validation message is displayed', () =>
        loginPage.expectNoErrorOrValidationMessage(),
      );

      await test.step('ER4 (AC6): at least one HRM module is displayed', () =>
        dashboard.expectAtLeastOneModuleDisplayed(),
      );

      await test.step('ER5-ER6 (Q-04, Q-05): record URL, headings and module names', async () => {
        recordTbc(testInfo, `Q-04 URL after login: ${dashboard.currentUrl()}; headings: ${JSON.stringify(await dashboard.headingTexts())}`);
        recordTbc(testInfo, `Q-05 HRM modules displayed: ${JSON.stringify(await dashboard.moduleNames())}`);
      });
    },
  );

  test(
    '[SCRUM-42][TC-SCRUM18-011] After a failed attempt with an invalid password, the user logs in successfully with the valid password',
    { annotation: traceAnnotations({ jira: 'SCRUM-42', testcase: 'TC-SCRUM18-011', ac: 'AC7, AC4' }) },
    async ({ orangeHrmLoginPage: loginPage, orangeHrmUser: user, scrum18Data: data }) => {
      await test.step('1. Open the application URL', () => loginPage.goto());

      await test.step('2-3. Enter the valid username and the invalid password, click Login', () =>
        loginPage.login(user.username, data.values.invalidPassword),
      );

      await test.step('ER1 (AC7): an error message is displayed and both fields are still displayed', async () => {
        await loginPage.expectErrorMessageVisible();
        await loginPage.expectFieldsDisplayed();
      });

      await test.step('5-6. Clear both fields, enter the valid username and password, click Login', async () => {
        await loginPage.clearIdentifier();
        await loginPage.clearPassword();
        await loginPage.login(user.username, user.password);
      });

      await test.step('ER2 (AC4): the fields are no longer displayed and no error or validation message is shown', async () => {
        await loginPage.expectFormNotDisplayed();
        await loginPage.expectNoErrorOrValidationMessage();
      });
    },
  );
});
