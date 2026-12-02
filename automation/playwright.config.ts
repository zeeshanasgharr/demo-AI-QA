import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, devices } from '@playwright/test';
import { APP_TARGETS, specPatternFor } from './config/apps';
import { EXPECT_TIMEOUT_MS } from './config/env';
import type { FrameworkOptions } from './fixtures/test';

// Load a local .env file when present (Node >= 20.12). Values already set in the shell win.
// No secret is stored in this repository; see .env.example.
const envFile = path.resolve(__dirname, '.env');
if (fs.existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

type TraceMode = 'off' | 'on' | 'retain-on-failure' | 'on-first-retry';
const TRACE_MODES: readonly TraceMode[] = ['off', 'on', 'retain-on-failure', 'on-first-retry'];
// Traces record every call parameter, including credentials typed into the browser, so tracing is
// OFF by default. Enable it locally (PW_TRACE=retain-on-failure) only for debugging, and never share
// a trace produced with real credentials.
const traceMode = (process.env.PW_TRACE ?? 'off') as TraceMode;
if (!TRACE_MODES.includes(traceMode)) {
  throw new Error(`PW_TRACE must be one of ${TRACE_MODES.join(', ')}; got "${process.env.PW_TRACE}"`);
}

export default defineConfig<FrameworkOptions>({
  testDir: './tests',
  // Tests share one account per application and several make failed login attempts on it.
  // Lockout is undefined (SCRUM-4 A-04, SCRUM-18 A-05/Q-15), and the OrangeHRM site is a shared
  // public demo (Q-01). Run one test at a time. describe.serial is deliberately NOT used:
  // one failure must not stop the remaining tests.
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  timeout: 60_000,
  expect: { timeout: EXPECT_TIMEOUT_MS },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'reports/raw/junit.xml' }],
    ['json', { outputFile: 'reports/raw/results.json' }],
  ],
  use: {
    trace: traceMode,
    screenshot: 'only-on-failure',
    video: 'off',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },
  // One project per application under test (config/apps.ts). Each project runs only the specs of
  // its stories (tests/{JIRA-ID}/) and reads its base URL from its own env var. The URL may be
  // unset at list/typecheck time; every test validates it at runtime and fails fast if missing.
  projects: APP_TARGETS.map((app) => ({
    name: app.project,
    testMatch: specPatternFor(app.stories),
    use: {
      ...devices['Desktop Chrome'],
      baseURL: process.env[app.baseUrlEnv]?.trim() || undefined,
      baseUrlEnv: app.baseUrlEnv,
    },
  })),
});
