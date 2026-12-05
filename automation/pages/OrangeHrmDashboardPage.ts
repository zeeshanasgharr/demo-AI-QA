import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * The OrangeHRM page shown after a successful login (story SCRUM-18).
 *
 * Dashboard identity is NOT asserted: the story does not say how the HRM Dashboard is identified
 * (Q-04). The URL and headings are only recorded. No dashboard path is hardcoded.
 *
 * LOCATORS:
 *  L18-06 HRM modules (AC6): links with visible text inside the navigation landmark named
 *         "Sidepanel" (getByRole('navigation', { name: 'Sidepanel' })). Links without text (the
 *         brand logo) are excluded. Which modules are "available" is not defined (Q-05): only
 *         "at least one" is asserted and the names are recorded.
 */
export class OrangeHrmDashboardPage extends BasePage {
  readonly moduleNavigation: Locator;
  readonly moduleLinks: Locator;

  constructor(page: Page) {
    super(page);
    this.moduleNavigation = page.getByRole('navigation', { name: 'Sidepanel' });
    this.moduleLinks = this.moduleNavigation.getByRole('link').filter({ hasText: /\S/ });
  }

  /** At least one HRM module is displayed (TC-003 item 4, TC-021 item 3). */
  async expectAtLeastOneModuleDisplayed(): Promise<void> {
    await expect(this.moduleLinks.first(), 'at least one HRM module should be displayed').toBeVisible();
  }

  /** Names of the visible HRM modules. For recording (Q-05) and for the logout check. */
  async moduleNames(): Promise<string[]> {
    return (await this.moduleLinks.filter({ visible: true }).allInnerTexts()).map((t) => t.trim()).filter((t) => t);
  }

  /** TC-020 item 4: none of the modules observed while logged in is displayed any more. */
  async expectModulesNoLongerDisplayed(observedNames: readonly string[]): Promise<void> {
    await expect(this.moduleLinks, 'the HRM module navigation should no longer be displayed').toHaveCount(0);
    for (const name of observedNames) {
      await expect(
        this.page.getByRole('link', { name, exact: true }),
        `HRM module "${name}" should no longer be displayed`,
      ).toBeHidden();
    }
  }
}
