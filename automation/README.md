# QA Team Playwright Framework (TypeScript)

The shared automation framework described in `../docs/automation-framework.md`. It uses the Page Object Model, fixtures, data-driven test data per story, env-var configuration, and HTML, JUnit and JSON reporters.

| Story | Application (Playwright project) | Tests | Traceability |
|---|---|---|---|
| SCRUM-4 | `scrum4-login-app` (`SCRUM4_BASE_URL`; environment not yet provided, SCRUM-4 Q-02) | 13 (SCRUM-5..SCRUM-17) | `traceability/SCRUM-4.md` |
| SCRUM-18 | `orangehrm` (`BASE_URL`) | 17 (SCRUM-36..SCRUM-52) | `traceability/SCRUM-18.md` |

## Layout
```
automation/
  package.json            scripts: test, test:story, typecheck, list, report
  playwright.config.ts    one project per application (config/apps.ts); reporters: list, html, junit, json
  .env.example            placeholders only (copy to .env, which is git-ignored)
  config/env.ts           typed env access; fails fast (MissingEnvError) when a test needs a missing value
  config/apps.ts          application registry: project name, base URL env var, stories
  pages/BasePage.ts       shared navigation, masking and page-text helpers
  pages/BaseLoginPage.ts  shared login-form behaviour (enter values, outcome wait, error/validation/masking checks)
  pages/Scrum4LoginPage.ts, OrangeHrmLoginPage.ts, OrangeHrmDashboardPage.ts, OrangeHrmUserMenu.ts
  fixtures/test.ts        extended test: page objects, credentials, story data, annotation helpers
  data/{JIRA-ID}.json     non-secret inputs per story; credentials referenced by env var NAME only
  tests/{JIRA-ID}/*.spec.ts   one test per published Jira test-case key
  traceability/{JIRA-ID}.md   Jira key -> TC-ID -> AC -> spec -> title -> asserted items
  utils/                  annotations, Secret wrapper, secret-safe input, story-data loader/validator
```

## Setup
Requires Node.js 20.12 or later (`process.loadEnvFile`).
```bash
cd automation
npm install
cp .env.example .env               # then fill in the values locally (never commit .env)
npx playwright install chromium    # first run on a machine only: a download, needs the user's OK
```

## Environment variables
| Variable | Project | Required | Notes |
|---|---|---|---|
| `BASE_URL` | orangehrm | every SCRUM-18 test | Application URL from the story. |
| `ORANGEHRM_USERNAME`, `ORANGEHRM_PASSWORD` | orangehrm | tests using valid credentials | Names come from `data/SCRUM-18.json`. |
| `SCRUM4_BASE_URL` | scrum4-login-app | every SCRUM-4 test | Absolute http(s) origin. |
| `SCRUM4_LOGIN_PATH` | scrum4-login-app | no (default `/`) | SCRUM-4 Q-04. |
| `SCRUM4_USER_EMAIL`, `SCRUM4_USER_PASSWORD` | scrum4-login-app | REG_USER tests | |
| `SCRUM4_UNREGISTERED_EMAIL` | scrum4-login-app | TC-018, 019 | Approved value `not.registered.scrum4@example.com`. |
| `SCRUM4_DASHBOARD_URL_PATTERN` | scrum4-login-app | no | Regex, only once SCRUM-4 Q-04 is answered. |
| `PW_TRACE` | all | no (default `off`) | `retain-on-failure` etc. for local debugging only. |

Each project validates its own base URL in an auto fixture before the browser starts. Credentials are validated only by the tests that use them. A missing value **fails** the test with a message that names the variable; nothing is skipped.

## Running
```bash
npm run typecheck                        # tsc --noEmit
npm run list                             # playwright test --list (30 tests: 17 SCRUM-18 + 13 SCRUM-4)
npx playwright test tests/SCRUM-18       # one story
npm run report                           # open the HTML report
```
Outputs (all git-ignored): `playwright-report/` (HTML), `reports/raw/junit.xml`, `reports/raw/results.json`, and `test-results/` (screenshots of failures).

Execution mode: `workers: 1`, `fullyParallel: false`. Each application has one shared account that several tests use for failed attempts, and lockout is undefined. `describe.serial` is not used, so one failure never stops the others.

## Secret handling
- Credentials are wrapped in `Secret` (`utils/secret.ts`). Its string form is a placeholder, so it cannot reach annotations, assertion messages or logs.
- Playwright titles `fill`/`type` steps with the typed value (`Fill "<value>"`). Secrets are therefore inserted through the Chromium DevTools `Input.insertText` command (`utils/secretInput.ts`). The browser treats this as real text input, and the step title does not contain the value. This requires Chromium; all projects use Desktop Chrome.
- Assertions on secret values compare lengths and booleans, so failure messages never print the value.
- Traces record call parameters, including inserted text, so tracing is off by default. Screenshots of failures can show the Username field's plain text, because only the password is masked by the browser.

## Adding a story
1. Add the Jira ID to an application in `config/apps.ts`, or add a new application with its own base URL env var.
2. Add `data/{JIRA-ID}.json` and a typed loader in `utils/storyData.ts`.
3. Add or extend page objects. Shared login behaviour belongs in `BaseLoginPage`.
4. Add `tests/{JIRA-ID}/*.spec.ts`, with one test per Jira key, titled `[JIRA-KEY][TC-ID] <scenario>`, using `traceAnnotations()`.
5. Write `traceability/{JIRA-ID}.md`, then run `npm run typecheck` and `npm run list`.
