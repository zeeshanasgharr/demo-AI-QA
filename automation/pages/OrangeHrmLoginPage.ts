import { expect, type Locator, type Page } from '@playwright/test';
import { BaseLoginPage, type LoginField } from './BaseLoginPage';

/**
 * OrangeHRM login page (story SCRUM-18). "Login page" = the page that shows the Username and
 * Password fields (TC conventions, AC2).
 *
 * LOCATORS (accessible first; fallbacks documented):
 *  L18-01 Username field : getByPlaceholder('Username'). The visible "Username" label is not
 *                          programmatically associated with the input, so getByLabel cannot be used;
 *                          the placeholder is the accessible identification (TC-001 "by its visible
 *                          label or placeholder").
 *  L18-02 Password field : getByPlaceholder('Password'), same reason as L18-01.
 *  L18-03 Login button   : getByRole('button', { name: 'Login' }) (A-04: the story does not name it).
 *  L18-04 Error message  : visible role="alert" element (BaseLoginPage.visibleAlerts). Text never asserted (Q-03).
 *  L18-05 Field validation message (AC8): CSS FALLBACK. OrangeHRM renders the message as a
 *         `.oxd-input-field-error-message` element inside the field's `.oxd-input-group` container,
 *         with no role, label or ARIA link, so no accessible locator exists. The message is located
 *         inside the group that contains the field, which ties it to that field. Text never asserted (Q-09).
 */
export class OrangeHrmLoginPage extends BaseLoginPage {
  readonly identifierInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  protected readonly fieldNames = { identifier: 'Username', password: 'Password' } as const;

  /** @param appUrl the application URL from the story (BASE_URL). */
  constructor(
    page: Page,
    private readonly appUrl: string,
  ) {
    super(page);
    this.identifierInput = page.getByPlaceholder('Username', { exact: true }); // L18-01
    this.passwordInput = page.getByPlaceholder('Password', { exact: true }); // L18-02
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true }); // L18-03
  }

  /** TC conventions: "logged in" = the Username AND Password fields are no longer displayed. */
  protected override fieldsHiddenWhenLoggedIn(): LoginField[] {
    return ['identifier', 'password'];
  }

  /** L18-05: visible, non-empty validation message inside the field's own input group. */
  private fieldMessage(field: LoginField): Locator {
    return this.page
      .locator('.oxd-input-group')
      .filter({ has: this.input(field) })
      .locator('.oxd-input-field-error-message')
      .filter({ visible: true, hasText: /\S/ });
  }

  async fieldSpecificMechanism(field: LoginField): Promise<'inline-field-message' | null> {
    return (await this.fieldMessage(field).count()) > 0 ? 'inline-field-message' : null;
  }

  /** Texts of the visible field validation messages. For recording only (Q-09), never asserted. */
  async fieldMessageTexts(field: LoginField): Promise<string[]> {
    return (await this.fieldMessage(field).allInnerTexts()).map((t) => t.trim());
  }

  /**
   * Enters the application URL and waits for the load event. Returns the HTTP status of the main
   * document (null if none). A connection or DNS failure is rethrown with a clear message (TC-001 ER1).
   */
  async openApplication(): Promise<number | null> {
    try {
      const response = await this.open(this.appUrl);
      return response ? response.status() : null;
    } catch (err) {
      throw new Error(`The application URL (BASE_URL) could not be loaded: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  /** Opens the application URL and returns the URL noted once the login page (both fields) is displayed. */
  async goto(): Promise<string> {
    await this.openApplication();
    await this.expectFieldsDisplayed();
    return this.currentUrl();
  }

  /** TC-001 ER1: the page loaded without an HTTP error page. */
  expectLoadedWithoutHttpError(status: number | null): void {
    expect(status, 'the application URL should return a document response').not.toBeNull();
    expect(status as number, 'the application URL should load without an HTTP error (status < 400)').toBeLessThan(400);
  }

  /** Both fields are enabled and take focus when clicked (TC-001 item 4). */
  async expectFieldsEnabledAndFocusable(): Promise<void> {
    for (const field of ['identifier', 'password'] as const) {
      const input = this.input(field);
      await expect(input, `${this.fieldNames[field]} field should be enabled`).toBeEnabled();
      await input.click();
      await expect(input, `${this.fieldNames[field]} field should take focus when clicked`).toBeFocused();
    }
  }

  /** "Not logged in": the Username and Password fields are still displayed and the URL is unchanged. */
  async expectNotLoggedIn(urlBeforeSubmit: string): Promise<void> {
    await this.expectFieldsDisplayed();
    await this.expectUrl(urlBeforeSubmit, 'URL should be unchanged from the one noted before submitting (no redirect)');
  }

  /** TC-012 item 3: no database, server or stack-trace error text is visible on the page. */
  async expectNoServerErrorText(patterns: readonly RegExp[]): Promise<void> {
    const text = await this.visibleText();
    const matched = patterns.filter((p) => p.test(text)).map((p) => p.source);
    expect(matched, 'no database, server or stack-trace error text should be shown on the page').toEqual([]);
  }
}
