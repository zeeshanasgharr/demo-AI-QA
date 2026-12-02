import { test as base, expect } from '@playwright/test';
import { optionalEnv, optionalRegExp, requireCredentials, requireEnv, requireHttpUrl, type Credentials } from '../config/env';
import { OrangeHrmDashboardPage } from '../pages/OrangeHrmDashboardPage';
import { OrangeHrmLoginPage } from '../pages/OrangeHrmLoginPage';
import { OrangeHrmUserMenu } from '../pages/OrangeHrmUserMenu';
import { Scrum4LoginPage } from '../pages/Scrum4LoginPage';
import type { InputValue } from '../utils/secret';
import { scrum18Data, scrum4Data, type InputRef, type Scrum18Data, type Scrum4Data } from '../utils/storyData';

/**
 * Shared test fixture for every story.
 *
 * - Fixtures are lazy: a test validates only the env vars it uses. A missing value throws a
 *   MissingEnvError (fail fast); nothing is skipped.
 * - `baseUrlEnv` is a per-project option (playwright.config.ts / config/apps.ts) naming the env var
 *   that holds the application's base URL. The auto fixture validates it before the browser starts.
 */
export type FrameworkOptions = {
  /** Name of the env var holding this project's application base URL. */
  baseUrlEnv: string;
};

/** SCRUM-4 REG_USER account (both values are secrets). */
export interface Scrum4User {
  email: Credentials['username'];
  password: Credentials['password'];
}

type Fixtures = {
  /** The validated application URL of the current project. */
  appUrl: string;

  // ---- SCRUM-4 (application: scrum4-login-app)
  scrum4Data: Scrum4Data;
  scrum4LoginPage: Scrum4LoginPage;
  scrum4User: Scrum4User;
  scrum4UnregisteredEmail: string;
  scrum4DashboardUrlPattern: RegExp | undefined;

  // ---- SCRUM-18 (application: orangehrm)
  scrum18Data: Scrum18Data;
  orangeHrmLoginPage: OrangeHrmLoginPage;
  orangeHrmDashboard: OrangeHrmDashboardPage;
  orangeHrmUserMenu: OrangeHrmUserMenu;
  /** ORANGEHRM_USERNAME / ORANGEHRM_PASSWORD (names from data/SCRUM-18.json). */
  orangeHrmUser: Credentials;
  /** Resolves a data-row input reference; credentials are read from env only when referenced. */
  orangeHrmInput: (ref: InputRef) => InputValue;
};

export const test = base.extend<FrameworkOptions & Fixtures & { requireBaseUrl: void }>({
  baseUrlEnv: ['BASE_URL', { option: true }],

  // Validates the project's base URL before any other fixture (including the browser page).
  requireBaseUrl: [
    async ({ baseUrlEnv }, use) => {
      requireHttpUrl(baseUrlEnv, 'application under test');
      await use();
    },
    { auto: true },
  ],

  appUrl: async ({ baseUrlEnv }, use) => {
    await use(requireHttpUrl(baseUrlEnv, 'application under test'));
  },

  // ---------------------------------------------------------------- SCRUM-4
  // eslint-disable-next-line no-empty-pattern
  scrum4Data: async ({}, use) => {
    await use(scrum4Data);
  },
  scrum4LoginPage: async ({ page, scrum4Data }, use) => {
    // Login page path relative to the base URL (SCRUM-4 Q-04). Optional; defaults to "/".
    await use(new Scrum4LoginPage(page, optionalEnv(scrum4Data.env.loginPath) ?? '/'));
  },
  scrum4User: async ({ scrum4Data }, use) => {
    const creds = requireCredentials(
      scrum4Data.env.userEmail,
      scrum4Data.env.userPassword,
      'SCRUM-4 registered test account REG_USER',
    );
    await use({ email: creds.username, password: creds.password });
  },
  scrum4UnregisteredEmail: async ({ scrum4Data }, use) => {
    await use(requireEnv(scrum4Data.env.unregisteredEmail, 'SCRUM-4 email confirmed not registered in the test environment'));
  },
  scrum4DashboardUrlPattern: async ({ scrum4Data }, use) => {
    await use(optionalRegExp(scrum4Data.env.dashboardUrlPattern));
  },

  // ---------------------------------------------------------------- SCRUM-18 (OrangeHRM)
  // eslint-disable-next-line no-empty-pattern
  scrum18Data: async ({}, use) => {
    await use(scrum18Data);
  },
  orangeHrmLoginPage: async ({ page, appUrl }, use) => {
    await use(new OrangeHrmLoginPage(page, appUrl));
  },
  orangeHrmDashboard: async ({ page }, use) => {
    await use(new OrangeHrmDashboardPage(page));
  },
  orangeHrmUserMenu: async ({ page }, use) => {
    await use(new OrangeHrmUserMenu(page));
  },
  orangeHrmUser: async ({ scrum18Data }, use) => {
    await use(requireCredentials(scrum18Data.env.username, scrum18Data.env.password, 'OrangeHRM demo account (SCRUM-18)'));
  },
  orangeHrmInput: async ({ scrum18Data }, use) => {
    let creds: Credentials | undefined;
    await use((ref: InputRef) => {
      if ('value' in ref) return scrum18Data.values[ref.value];
      creds ??= requireCredentials(scrum18Data.env.username, scrum18Data.env.password, 'OrangeHRM demo account (SCRUM-18)');
      return creds[ref.credential];
    });
  },
});

export { expect };
export { scrum18Data, scrum4Data };
export * from '../utils/annotations';
