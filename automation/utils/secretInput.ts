import type { Locator, Page } from '@playwright/test';
import { isSecret, type InputValue } from './secret';

/**
 * Enters a value into a field.
 *
 * - Plain test data: locator.fill() (normal Playwright action).
 * - Secret: Playwright titles fill/type/insertText steps with the typed value
 *   (e.g. `Fill "<value>"`), which would put credentials into the HTML report. Secrets are
 *   therefore inserted through the Chromium DevTools command Input.insertText, which the browser
 *   handles like real text input (it fires beforeinput/input events on the focused field) and whose
 *   step title does not contain the value.
 *
 * Limitation: Input.insertText needs a Chromium-based project (all projects in
 * playwright.config.ts are Desktop Chrome). Traces would still record the CDP parameters, so
 * tracing is off by default (PW_TRACE, see playwright.config.ts).
 */
export async function enterValue(page: Page, field: Locator, value: InputValue): Promise<void> {
  if (!isSecret(value)) {
    await field.fill(value);
    return;
  }
  await field.clear();
  await field.focus();
  if (value.length === 0) return;
  const cdp = await page.context().newCDPSession(page);
  try {
    await cdp.send('Input.insertText', { text: value.reveal() });
  } finally {
    await cdp.detach();
  }
}

/** Types a plain value key by key (used where a test case says "type" and the value is not secret). */
export async function typeValue(page: Page, field: Locator, value: InputValue): Promise<void> {
  if (isSecret(value)) {
    await enterValue(page, field, value);
    return;
  }
  await field.click();
  await field.pressSequentially(value);
}
