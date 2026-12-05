/**
 * SCRUM-18: Verify Login Functionality in OrangeHRM. Logout (AC10, AC4).
 * Source: test-cases/SCRUM-18-test-cases.md v1.0. Traceability: traceability/SCRUM-18.md.
 *
 * The story does not say where the Logout option is (Q-14): its location is recorded, not asserted.
 * Not automated (BLOCKED): TC-SCRUM18-022 (Q-12) and TC-SCRUM18-023 (Q-04, Q-13).
 */
import { recordTbc, test, traceAnnotations } from '../../fixtures/test';

test.describe('SCRUM-18 Logout', () => {
  test(
    '[SCRUM-51][TC-SCRUM18-020] Logged-in user logs out and is returned to the login page',
    {
      annotation: traceAnnotations({
        jira: 'SCRUM-51',
        testcase: 'TC-SCRUM18-020',
        ac: 'AC10',
        tbc: ['Step 4 (Q-14): location of the Logout option; recorded only'],
      }),
    },
    async (
      { orangeHrmLoginPage: loginPage, orangeHrmDashboard: dashboard, orangeHrmUserMenu: userMenu, orangeHrmUser: user },
      testInfo,
    ) => {
      await test.step('1. Open the application URL', () => loginPage.goto());

      await test.step('2. Log in with the valid username and password', () => loginPage.login(user.username, user.password));

      const { loggedInUrl, modules } = await test.step(
        '3. Confirm the fields are no longer displayed (logged in); note the URL and the modules displayed',
        async () => {
          await loginPage.expectFormNotDisplayed();
          // ER4 compares against "the HRM modules observed while logged in", so they are observed here.
          await dashboard.expectAtLeastOneModuleDisplayed();
          return { loggedInUrl: dashboard.currentUrl(), modules: await dashboard.moduleNames() };
        },
      );

      await test.step('ER1 (AC10): a Logout option is available and can be activated', async () => {
        await userMenu.openAndExpectLogoutOption();
        recordTbc(testInfo, `Q-14 Logout option location: ${userMenu.location}`);
      });

      await test.step('4. Activate the Logout option', () => userMenu.activateLogout());

      await test.step('ER2 (AC10): the login page is displayed (Username and Password fields)', () =>
        loginPage.expectFieldsDisplayed(),
      );

      await test.step('ER3 (AC10): the URL differs from the logged-in URL noted in step 3', () =>
        loginPage.expectUrlNot(loggedInUrl, 'URL should change after logout'),
      );

      await test.step('ER4 (AC10): the HRM modules observed while logged in are no longer displayed', () =>
        dashboard.expectModulesNoLongerDisplayed(modules),
      );
    },
  );

  test(
    '[SCRUM-52][TC-SCRUM18-021] After logging out, the user can log in again from the login page they were returned to',
    { annotation: traceAnnotations({ jira: 'SCRUM-52', testcase: 'TC-SCRUM18-021', ac: 'AC10, AC4' }) },
    async ({ orangeHrmLoginPage: loginPage, orangeHrmDashboard: dashboard, orangeHrmUserMenu: userMenu, orangeHrmUser: user }) => {
      await test.step('1. Open the application URL', () => loginPage.goto());

      await test.step('2. Log in with the valid username and password', async () => {
        await loginPage.login(user.username, user.password);
        await loginPage.expectFormNotDisplayed();
      });

      await test.step('3. Activate the Logout option', () => userMenu.logout());

      await test.step('ER1 (AC10): the Username and Password fields are displayed', () => loginPage.expectFieldsDisplayed());

      await test.step('4-5. Enter the valid username and password again, click Login', () =>
        loginPage.login(user.username, user.password),
      );

      await test.step('ER2 (AC4, AC10): the fields are no longer displayed and no error or validation message is shown', async () => {
        await loginPage.expectFormNotDisplayed();
        await loginPage.expectNoErrorOrValidationMessage();
      });

      await test.step('ER3 (AC4/AC6): at least one HRM module is displayed', () => dashboard.expectAtLeastOneModuleDisplayed());
    },
  );
});
