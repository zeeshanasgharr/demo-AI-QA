import { expect, type Locator } from '@playwright/test';
import { EXPECT_TIMEOUT_MS } from '../config/env';
import { isSecret, type InputValue } from '../utils/secret';
import { BasePage } from './BasePage';

/** The two fields of a login form: the account identifier (email or username) and the password. */
export type LoginField = 'identifier' | 'password';

export type SubmissionOutcome = 'message' | 'url-changed' | 'form-hidden' | 'no-visible-reaction';

/**
 * Behaviour shared by every login page (one identifier field, one password field, one submit control).
 *
 * Subclasses provide the locators and the application-specific detection of a field-level
 * validation message. Everything else (entering values, waiting for the submission outcome,
 * "form displayed" checks, error/validation/masking assertions) lives here once.
 *
 * Message TEXT is never asserted anywhere in this class; only visibility.
 */
export abstract class BaseLoginPage extends BasePage {
  abstract readonly identifierInput: Locator;
  abstract readonly passwordInput: Locator;
  abstract readonly loginButton: Locator;

  /** Human name of each field, used in assertion messages and recorded observations. */
  protected abstract readonly fieldNames: Record<LoginField, string>;

  /**
   * Returns a label for the mechanism of a validation message tied to this specific field,
   * or null when the field shows none. Application specific.
   */
  abstract fieldSpecificMechanism(field: LoginField): Promise<string | null>;

  /** Visible role="alert" elements: the page-level error message. Text is never asserted. */
  get visibleAlerts(): Locator {
    return this.page.getByRole('alert').filter({ visible: true });
  }

  input(field: LoginField): Locator {
    return field === 'identifier' ? this.identifierInput : this.passwordInput;
  }

  // ---------------------------------------------------------------- actions

  async fillIdentifier(value: InputValue): Promise<void> {
    await this.enter(this.identifierInput, value);
  }

  async fillPassword(value: InputValue): Promise<void> {
    await this.enter(this.passwordInput, value);
  }

  /** Types into the password field key by key (secrets are inserted without logging). */
  async typePassword(value: InputValue): Promise<void> {
    await this.type(this.passwordInput, value);
  }

  async clearIdentifier(): Promise<void> {
    await this.identifierInput.clear();
  }

  async clearPassword(): Promise<void> {
    await this.passwordInput.clear();
  }

  async submit(): Promise<void> {
    await this.loginButton.click();
  }

  /** Fills both fields (an empty string leaves that field empty) and clicks the Login button. */
  async login(identifier: InputValue, password: InputValue): Promise<void> {
    await this.fillIdentifier(identifier);
    await this.fillPassword(password);
    await this.submit();
  }

  // ---------------------------------------------------------------- state queries (no assertions)

  async identifierValue(): Promise<string> {
    return this.identifierInput.inputValue();
  }

  async passwordValue(): Promise<string> {
    return this.passwordInput.inputValue();
  }

  async passwordTypeAttribute(): Promise<string | null> {
    return this.passwordInput.getAttribute('type');
  }

  /** PNG of the password field only (evidence of masking). */
  async passwordFieldScreenshot(): Promise<Buffer> {
    return this.passwordInput.screenshot();
  }

  async visibleAlertCount(): Promise<number> {
    return this.visibleAlerts.count();
  }

  async hasVisibleAlert(): Promise<boolean> {
    return (await this.visibleAlertCount()) > 0;
  }

  /** Texts of the visible error messages. For recording only (TBC), never asserted. */
  async visibleAlertTexts(): Promise<string[]> {
    return (await this.visibleAlerts.allInnerTexts()).map((t) => t.trim());
  }

  async hasFieldSpecificValidation(field: LoginField): Promise<boolean> {
    if ((await this.input(field).count()) === 0) return false;
    return (await this.fieldSpecificMechanism(field)) !== null;
  }

  /** Any message at all: a page-level error or a field-level validation message on either field. */
  async hasAnyMessage(): Promise<boolean> {
    return (
      (await this.hasVisibleAlert()) ||
      (await this.hasFieldSpecificValidation('identifier')) ||
      (await this.hasFieldSpecificValidation('password'))
    );
  }

  /**
   * A separate message per field (SCRUM-4 review finding A-01): both fields show field-specific
   * validation, or at least 2 distinct visible alerts exist. One shared alert never counts for both.
   */
  async hasDistinctValidationForBothFields(): Promise<boolean> {
    const bothSpecific =
      (await this.hasFieldSpecificValidation('identifier')) && (await this.hasFieldSpecificValidation('password'));
    return bothSpecific || (await this.visibleAlertCount()) >= 2;
  }

  async describeValidationEvidence(): Promise<string> {
    const id = (await this.hasFieldSpecificValidation('identifier'))
      ? await this.fieldSpecificMechanism('identifier')
      : 'none';
    const pw = (await this.hasFieldSpecificValidation('password'))
      ? await this.fieldSpecificMechanism('password')
      : 'none';
    return (
      `${this.fieldNames.identifier} field-specific=${id}; ${this.fieldNames.password} field-specific=${pw}; ` +
      `visible role=alert count=${await this.visibleAlertCount()}`
    );
  }

  /** Describes which kind of message is currently shown. Used only to record TBC observations. */
  async describeMessages(): Promise<string> {
    const parts: string[] = [];
    if (await this.hasVisibleAlert()) parts.push('role=alert message visible');
    if (await this.hasFieldSpecificValidation('identifier')) parts.push(`${this.fieldNames.identifier} field-level validation`);
    if (await this.hasFieldSpecificValidation('password')) parts.push(`${this.fieldNames.password} field-level validation`);
    return parts.length > 0 ? parts.join('; ') : 'no message detected';
  }

  protected async passwordFieldGone(): Promise<boolean> {
    return (await this.passwordInput.count()) === 0 || !(await this.passwordInput.isVisible());
  }

  /**
   * Waits until a submission produces an observable reaction: a message, a URL change, or the
   * login form disappearing. Event-driven (expect.poll), not a fixed sleep. Returns
   * 'no-visible-reaction' if nothing reacts within EXPECT_TIMEOUT_MS so the caller can still
   * assert the "not logged in" state.
   */
  async waitForSubmissionOutcome(urlBeforeSubmit: string): Promise<SubmissionOutcome> {
    try {
      await expect
        .poll(
          async () =>
            this.page.url() !== urlBeforeSubmit || (await this.passwordFieldGone()) || (await this.hasAnyMessage()),
          { timeout: EXPECT_TIMEOUT_MS },
        )
        .toBe(true);
    } catch {
      return 'no-visible-reaction';
    }
    if (this.page.url() !== urlBeforeSubmit) return 'url-changed';
    if (await this.passwordFieldGone()) return 'form-hidden';
    return 'message';
  }

  // ---------------------------------------------------------------- assertions

  /**
   * Fields whose disappearance means "logged in". Default: the password field only
   * (SCRUM-4 L-06). Subclasses override when their test cases name more fields.
   */
  protected fieldsHiddenWhenLoggedIn(): LoginField[] {
    return ['password'];
  }

  /** The identifier and password fields are displayed. */
  async expectFieldsDisplayed(): Promise<void> {
    await expect(this.identifierInput, `${this.fieldNames.identifier} field should be visible`).toBeVisible();
    await expect(this.passwordInput, `${this.fieldNames.password} field should be visible`).toBeVisible();
  }

  /** The login form is displayed: identifier field, password field and Login button visible. */
  async expectFormDisplayed(): Promise<void> {
    await this.expectFieldsDisplayed();
    await expect(this.loginButton, 'Login button should be visible').toBeVisible();
  }

  /** The login form is no longer displayed (see fieldsHiddenWhenLoggedIn). */
  async expectFormNotDisplayed(): Promise<void> {
    for (const field of this.fieldsHiddenWhenLoggedIn()) {
      await expect(this.input(field), `${this.fieldNames[field]} field should no longer be displayed`).toBeHidden();
    }
  }

  /** A page-level error message (role="alert") is displayed. Text is not asserted. */
  async expectErrorMessageVisible(): Promise<void> {
    await expect(this.visibleAlerts.first(), 'an error message (role=alert) should be displayed').toBeVisible();
  }

  /** A validation message tied to this field is displayed. Returns its mechanism. Text is not asserted. */
  async expectFieldValidation(field: LoginField): Promise<string> {
    await expect
      .poll(() => this.hasFieldSpecificValidation(field), {
        message: `a validation message for the ${this.fieldNames[field]} field should be displayed`,
        timeout: EXPECT_TIMEOUT_MS,
      })
      .toBe(true);
    return (await this.fieldSpecificMechanism(field)) ?? 'unknown';
  }

  /** At least one message (page-level error or field-level validation) is displayed. */
  async expectAnyMessage(): Promise<void> {
    await expect
      .poll(() => this.hasAnyMessage(), {
        message: 'a message (error or validation) should be displayed',
        timeout: EXPECT_TIMEOUT_MS,
      })
      .toBe(true);
  }

  /** A separate validation message per field (A-01). */
  async expectDistinctValidationForBothFields(context: string): Promise<void> {
    try {
      await expect.poll(() => this.hasDistinctValidationForBothFields(), { timeout: EXPECT_TIMEOUT_MS }).toBe(true);
    } catch {
      throw new Error(
        `${context}: expected a separate validation message for the ${this.fieldNames.identifier} AND the ` +
          `${this.fieldNames.password} field. A single generic role="alert" cannot satisfy both. ` +
          `Found: ${await this.describeValidationEvidence()}`,
      );
    }
  }

  /** No error message and no field-level validation message is displayed. */
  async expectNoErrorOrValidationMessage(): Promise<void> {
    await expect(this.visibleAlerts, 'no error message (role=alert) should be displayed').toHaveCount(0);
    for (const field of ['identifier', 'password'] as const) {
      if ((await this.input(field).count()) > 0) {
        expect(
          await this.hasFieldSpecificValidation(field),
          `no ${this.fieldNames[field]} validation message should be displayed`,
        ).toBe(false);
      }
    }
  }

  /** The password field renders its value as mask characters (type=password or CSS text-security). */
  async expectPasswordRenderedMasked(): Promise<void> {
    expect(
      await this.rendersMasked(this.passwordInput),
      `${this.fieldNames.password} field should render its characters as mask characters`,
    ).toBe(true);
  }

  /**
   * The password field holds exactly the typed value (so the number of mask characters equals the
   * number typed). Compared without printing the value.
   */
  async expectPasswordHoldsTypedValue(value: InputValue): Promise<void> {
    await this.expectFieldHoldsTypedValue('password', value);
  }

  /** The field holds exactly the typed value: no character lost, added or altered. Never prints the value. */
  async expectFieldHoldsTypedValue(field: LoginField, value: InputValue): Promise<void> {
    const actual = await this.input(field).inputValue();
    const name = this.fieldNames[field];
    expect(actual.length, `${name} field should show ${value.length} characters`).toBe(value.length);
    const same = isSecret(value) ? value.matches(actual) : actual === value;
    expect(same, `${name} field should hold exactly the typed value`).toBe(true);
  }

  /** The value is not readable in any non-password field. */
  async expectValueNotInOtherFields(value: InputValue): Promise<void> {
    expect(
      await this.isValueInNonPasswordFields(value),
      'the typed password must not appear in any non-password field',
    ).toBe(false);
  }

  /** The value is not readable anywhere in the visible page text. */
  async expectValueNotReadableOnPage(value: InputValue): Promise<void> {
    expect(await this.isReadableOnPage(value), 'the typed password must not be readable on the page').toBe(false);
  }

  /**
   * Full masking check: rendered masked, holds exactly the typed value (mask count = typed count),
   * not readable in the page text and not copied into any other field.
   */
  async expectPasswordMasked(value: InputValue): Promise<void> {
    await this.expectPasswordRenderedMasked();
    await this.expectPasswordHoldsTypedValue(value);
    await this.expectValueNotReadableOnPage(value);
    await this.expectValueNotInOtherFields(value);
  }
}
