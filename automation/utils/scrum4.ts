import { expect, type TestInfo } from '@playwright/test';
import type { Scrum4LoginPage } from '../pages/Scrum4LoginPage';
import { recordTbc } from './annotations';

/**
 * SCRUM-4 dashboard identity (SCRUM-4 Q-04). Migrated unchanged from the approved fixtures/test.ts.
 * - Pattern configured (SCRUM4_DASHBOARD_URL_PATTERN): assert the URL matches / does not match.
 * - Not configured: record as 'tbc' and assert nothing.
 */
export async function checkDashboard(
  loginPage: Scrum4LoginPage,
  pattern: RegExp | undefined,
  expectDashboard: boolean,
  testInfo: TestInfo,
): Promise<void> {
  if (!pattern) {
    recordTbc(
      testInfo,
      `dashboard identity not verified: SCRUM4_DASHBOARD_URL_PATTERN unset (Q-04). Current URL: ${loginPage.currentUrl()}`,
    );
    return;
  }
  if (expectDashboard) {
    await expect(loginPage.page, 'the dashboard should be displayed (Q-04 identifier)').toHaveURL(pattern);
  } else {
    await expect(loginPage.page, 'the dashboard should not be displayed (Q-04 identifier)').not.toHaveURL(pattern);
  }
}

/** "The user is not logged in: the login form is still displayed and the dashboard is not displayed." */
export async function expectNotLoggedIn(
  loginPage: Scrum4LoginPage,
  pattern: RegExp | undefined,
  testInfo: TestInfo,
): Promise<void> {
  await loginPage.expectFormDisplayed();
  await checkDashboard(loginPage, pattern, false, testInfo);
}
