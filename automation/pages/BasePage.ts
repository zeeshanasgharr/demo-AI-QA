import { expect, type Locator, type Page, type Response } from '@playwright/test';
import { isSecret, type InputValue } from '../utils/secret';
import { enterValue, typeValue } from '../utils/secretInput';

/**
 * Shared navigation, waits and helpers for every page object.
 *
 * Rules (docs/automation-framework.md): page objects own all locators; specs never hold raw
 * locators. Only web-first assertions or expect.poll are used for waiting; there is no fixed sleep.
 * Helpers that take an InputValue never print a Secret (see utils/secret.ts).
 */
export abstract class BasePage {
  constructor(readonly page: Page) {}

  /** Navigates to an absolute URL or a path relative to the project's baseURL. */
  async open(urlOrPath: string): Promise<Response | null> {
    return this.page.goto(urlOrPath);
  }

  currentUrl(): string {
    return this.page.url();
  }

  async expectUrl(url: string, message: string): Promise<void> {
    await expect(this.page, message).toHaveURL(url);
  }

  async expectUrlNot(url: string, message: string): Promise<void> {
    await expect(this.page, message).not.toHaveURL(url);
  }

  /** Enters a value: fill() for plain data, a non-logging insert for secrets (utils/secretInput.ts). */
  protected async enter(field: Locator, value: InputValue): Promise<void> {
    await enterValue(this.page, field, value);
  }

  /** Types a value key by key (plain data) or inserts it without logging (secrets). */
  protected async type(field: Locator, value: InputValue): Promise<void> {
    await typeValue(this.page, field, value);
  }

  /** Visible text of the whole page (document.body.innerText). */
  async visibleText(): Promise<string> {
    return this.page.locator('body').innerText();
  }

  /** True when the value is readable in the visible page text. The value itself is never printed. */
  async isReadableOnPage(value: InputValue): Promise<boolean> {
    const text = await this.visibleText();
    return isSecret(value) ? value.occursIn(text) : value.length > 0 && text.includes(value);
  }

  /**
   * True when the value appears in the value of any input/textarea that is not a password input.
   * Values are compared in Node, so a secret is never sent to the page.
   */
  async isValueInNonPasswordFields(value: InputValue): Promise<boolean> {
    const values = await this.page
      .locator('input:not([type="password"]), textarea')
      .evaluateAll((els) => els.map((el) => (el as HTMLInputElement | HTMLTextAreaElement).value));
    return values.some((v) => (isSecret(value) ? value.occursIn(v) : value.length > 0 && v.includes(value)));
  }

  /** True when the input renders its characters as mask characters (type=password or CSS text-security). */
  async rendersMasked(input: Locator): Promise<boolean> {
    return input.evaluate((el) => {
      const field = el as HTMLInputElement;
      const style = window.getComputedStyle(field) as CSSStyleDeclaration & { webkitTextSecurity?: string };
      const textSecurity = style.getPropertyValue('-webkit-text-security') || style.webkitTextSecurity || 'none';
      return field.type === 'password' || ['disc', 'circle', 'square'].includes(textSecurity);
    });
  }

  /** Texts of all headings currently in the DOM. Does not wait; used for recording only. */
  async headingTexts(): Promise<string[]> {
    return (await this.page.getByRole('heading').allInnerTexts()).map((t) => t.trim()).filter((t) => t !== '');
  }
}
