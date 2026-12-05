/**
 * SCRUM-18: Verify Login Functionality in OrangeHRM. Login page display (AC1, AC2).
 * Source: test-cases/SCRUM-18-test-cases.md v1.0. Traceability: traceability/SCRUM-18.md.
 */
import { recordObservation, test, traceAnnotations } from '../../fixtures/test';

test.describe('SCRUM-18 Login page', () => {
  test(
    '[SCRUM-36][TC-SCRUM18-001] Opening the application URL displays the login page with Username and Password fields',
    { annotation: traceAnnotations({ jira: 'SCRUM-36', testcase: 'TC-SCRUM18-001', ac: 'AC1, AC2' }) },
    async ({ orangeHrmLoginPage: loginPage }, testInfo) => {
      const status = await test.step('1-2. Enter the application URL and wait for the page to load', () =>
        loginPage.openApplication(),
      );

      await test.step('ER1 (AC1): the page loads without a browser or HTTP error', () => {
        loginPage.expectLoadedWithoutHttpError(status);
      });

      await test.step('ER2-ER3 (AC2): a Username field and a Password field are displayed', () =>
        loginPage.expectFieldsDisplayed(),
      );

      await test.step('ER4 (AC1, AC2): both fields are enabled and take focus when clicked', () =>
        loginPage.expectFieldsEnabledAndFocusable(),
      );

      // Q-02 (not asserted): the login page URL reached from the application URL.
      recordObservation(testInfo, `Q-02 login page URL after opening the application URL: ${loginPage.currentUrl()}`);
    },
  );
});
