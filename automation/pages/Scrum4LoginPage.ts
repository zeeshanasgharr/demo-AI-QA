import { expect, type Locator, type Page } from '@playwright/test';
import { EXPECT_TIMEOUT_MS } from '../config/env';
import type { InputValue } from '../utils/secret';
import { BaseLoginPage, type LoginField } from './BaseLoginPage';

/** SCRUM-4 test cases name the fields "email" and "password". */
export type Field = 'email' | 'password';

/** Which mechanism satisfied a validation-message assertion (SCRUM-4 review finding A-01). */
export type ValidationMechanism = 'native' | 'aria' | 'generic-alert';

function toLoginField(field: Field): LoginField {
  return field === 'email' ? 'identifier' : 'password';
}

/**
 * Login page of the SCRUM-4 application (environment not yet provided: SCRUM-4 Q-02).
 *
 * Migrated unchanged in behaviour from the approved pages/LoginPage.ts (SCRUM-4 automation review r2).
 * Shared logic now lives in BaseLoginPage; this class keeps only the SCRUM-4 locators and the
 * SCRUM-4 validation rules.
 *
 * LOCATOR ASSUMPTIONS (no labels, URLs or message texts are known yet: SCRUM-4 Q-02, Q-03, Q-04).
 *  L-01 Email field    : an <input> whose accessible label contains "email" or "e-mail" (case-insensitive).
 *  L-02 Password field : an <input> (not a checkbox) whose accessible label contains "password".
 *                        Restricting to non-checkbox inputs avoids a "Show password" toggle or a
 *                        "Forgot password?" link.
 *  L-03 Login button   : a button whose accessible name is exactly "Log in", "Login", "Sign in" or "Signin".
 *  L-04 Error message  : any visible role="alert" element (BaseLoginPage.visibleAlerts). Text never asserted.
 *  L-05 Field-level validation message is detected by any of:
 *        a) native HTML5 constraint validation: the input is :invalid with a non-empty validationMessage;
 *        b) ARIA: aria-invalid="true" and a visible, non-empty element referenced by
 *           aria-errormessage or aria-describedby;
 *        c) a visible role="alert" element (generic; cannot be tied to one field).
 *  L-06 "Login form displayed" = email field, password field and Login button visible.
 *       "Login form no longer displayed" = the password field is hidden or detached.
 */
export class Scrum4LoginPage extends BaseLoginPage {
  readonly identifierInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  protected readonly fieldNames = { identifier: 'email', password: 'password' } as const;

  constructor(
    page: Page,
    private readonly loginPath: string,
  ) {
    super(page);
    // L-01
    this.identifierInput = page.locator('input').and(page.getByLabel(/e-?mail/i));
    // L-02
    this.passwordInput = page.locator('input:not([type="checkbox"])').and(page.getByLabel(/password/i));
    // L-03
    this.loginButton = page.getByRole('button', { name: /^\s*(log\s?in|sign\s?in)\s*$/i });
  }

  get emailInput(): Locator {
    return this.identifierInput;
  }

  /** Opens the login page (SCRUM4_BASE_URL + SCRUM4_LOGIN_PATH) and returns the URL noted after load. */
  async goto(): Promise<string> {
    await this.open(this.loginPath);
    await this.expectFormDisplayed();
    return this.currentUrl();
  }

  async fillEmail(value: InputValue): Promise<void> {
    await this.fillIdentifier(value);
  }

  async emailValue(): Promise<string> {
    return this.identifierValue();
  }

  /** L-05 a) + b). */
  async fieldSpecificMechanism(field: LoginField): Promise<'native' | 'aria' | null> {
    const input = this.input(field);
    if ((await input.count()) === 0) return null;
    return input.evaluate((el) => {
      const inputEl = el as HTMLInputElement;
      if (inputEl.matches(':invalid') && inputEl.validationMessage.trim() !== '') return 'native' as const;
      if (inputEl.getAttribute('aria-invalid') !== 'true') return null;
      const ids = [inputEl.getAttribute('aria-errormessage'), inputEl.getAttribute('aria-describedby')]
        .filter((v): v is string => !!v)
        .flatMap((v) => v.split(/\s+/));
      const linkedVisible = ids.some((id) => {
        const target = document.getElementById(id);
        if (!target) return false;
        const style = window.getComputedStyle(target);
        const rect = target.getBoundingClientRect();
        const visible = style.visibility !== 'hidden' && style.display !== 'none' && rect.width > 0 && rect.height > 0;
        return visible && (target.textContent ?? '').trim() !== '';
      });
      return linkedVisible ? ('aria' as const) : null;
    });
  }

  /**
   * L-05 a), b) or c): the mechanism that satisfies "a validation message for <field> is displayed",
   * in order of preference native > aria > generic-alert, or null if none.
   */
  async validationMechanism(field: Field): Promise<ValidationMechanism | null> {
    const specific = await this.fieldSpecificMechanism(toLoginField(field));
    if (specific) return specific;
    return (await this.hasVisibleAlert()) ? 'generic-alert' : null;
  }

  async hasValidationFor(field: Field): Promise<boolean> {
    return (await this.validationMechanism(field)) !== null;
  }

  /** AC3/AC4: a validation message for the field is displayed (L-05). Returns the mechanism (A-01). */
  async expectValidationMessageFor(field: Field): Promise<ValidationMechanism> {
    await expect
      .poll(() => this.hasValidationFor(field), {
        message: `a validation message for the ${field} field should be displayed (role=alert, ARIA field error, or native HTML5 validation)`,
        timeout: EXPECT_TIMEOUT_MS,
      })
      .toBe(true);
    return (await this.validationMechanism(field)) ?? 'generic-alert';
  }

  /** TC-012 item 2: some message is displayed (AC4 validation or AC2 error). Returns the mechanism (A-01). */
  async expectAnyMessageFor(field: Field): Promise<ValidationMechanism> {
    await expect
      .poll(() => this.hasValidationFor(field), {
        message: 'a message (error or validation) should be displayed',
        timeout: EXPECT_TIMEOUT_MS,
      })
      .toBe(true);
    return (await this.validationMechanism(field)) ?? 'generic-alert';
  }
}
