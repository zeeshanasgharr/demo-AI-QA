import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * OrangeHRM header user menu, which holds the Logout option (story SCRUM-18, AC10).
 * The story does not say where Logout is (Q-14); its location is recorded by the tests.
 *
 * LOCATORS:
 *  L18-07 Menu trigger : CSS FALLBACK `.oxd-userdropdown-tab`. The trigger is a plain element in the
 *                        page header with no role and no accessible name (it shows the user's display
 *                        name, which is account data and must not be hardcoded).
 *  L18-08 Logout option: getByRole('menuitem', { name: 'Logout' }).
 */
export class OrangeHrmUserMenu extends BasePage {
  readonly trigger: Locator;
  readonly logoutOption: Locator;

  /** Where the Logout option is located (L18-07 + L18-08). Recorded for Q-14; never asserted. */
  readonly location = 'page header, user dropdown menu, menu item "Logout"';

  constructor(page: Page) {
    super(page);
    this.trigger = page.locator('.oxd-userdropdown-tab'); // L18-07
    this.logoutOption = page.getByRole('menuitem', { name: 'Logout', exact: true }); // L18-08
  }

  /** Opens the user menu and asserts a Logout option is available (TC-020 item 1). */
  async openAndExpectLogoutOption(): Promise<void> {
    await this.trigger.click();
    await expect(this.logoutOption, 'a Logout option should be available to the logged-in user').toBeVisible();
    await expect(this.logoutOption, 'the Logout option should be enabled').toBeEnabled();
  }

  /** Activates the Logout option of the already opened menu. */
  async activateLogout(): Promise<void> {
    await this.logoutOption.click();
  }

  /** Opens the menu and activates Logout. */
  async logout(): Promise<void> {
    await this.openAndExpectLogoutOption();
    await this.activateLogout();
  }
}
