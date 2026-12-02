# Automation Code Review: SCRUM-18, round 1

| Field | Value |
|---|---|
| Reviewer | QA Team Lead |
| Author | playwright-engineer |
| Date | 2026-12-02 |
| Scope | First framework build in `automation/` (POM, fixtures, data-driven, env config, reporters), SCRUM-4 migration, and 17 SCRUM-18 tests (SCRUM-36..SCRUM-52) |
| Sources | `reports/SCRUM-18-automation-assignment.md`, `test-cases/SCRUM-18-test-cases.md` v1.0, `docs/automation-framework.md` |
| **Decision** | **PASS. Approved for execution** |

## Independent verification (re-run by the Lead)
| Check | Result |
|---|---|
| `npx tsc --noEmit` | exit 0 |
| `npx playwright test --list` | 30 tests in 7 files: `orangehrm` 17 (SCRUM-36..52, each once) and `scrum4-login-app` 13 (SCRUM-5..17) |
| `skip` / `only` / `fixme` / `fail` / `waitForTimeout` / `describe.serial` in code | none |
| Demo credential values in code or data | none (grep) |
| Report output left in the folder | none (listing output deleted) |

## Checklist
| Criterion | Verdict | Evidence |
|---|---|---|
| 1:1 traceability to Jira keys | PASS | 17 tests for 17 keys, titles `[KEY][TC-ID]`, `jira`/`testcase`/`ac` annotations on every test. `traceability/SCRUM-18.md` maps each key to its spec, title, asserted ER items and recorded-only items. Data rows are checked for duplicate keys at load time. |
| POM, no duplicated logic | PASS | `BasePage` → `BaseLoginPage` (shared once) → `OrangeHrmLoginPage` / `Scrum4LoginPage`; plus `OrangeHrmDashboardPage` and `OrangeHrmUserMenu`. Specs hold no raw locators. |
| Data-driven, nothing hardcoded in specs | PASS | Inputs come from `data/SCRUM-18.json`. TC-008/009/010, 013/014 and 016/017/018 are generated from rows. Credentials are referenced by env var name only. |
| Stable, accessible locators and web-first waits | PASS | Placeholder, role and name locators are used. The two CSS fallbacks (AC8 inline message, user-menu trigger) are documented with reasons. Waiting uses `expect` / `expect.poll` only. |
| Meaningful assertions | PASS | Every asserted item maps to an Expected Result item. Message texts are never asserted (Q-03/Q-09). TBC items (Q-03, 04, 05, 09, 10, 11, 14) are recorded only. |
| Error handling | PASS | Missing env vars fail fast with a clear message. A bad data file fails at load. Navigation failures are rethrown with context. |
| Secrets only via env | PASS, and better than required | A `Secret` wrapper never prints the value. CDP `Input.insertText` keeps credentials out of the HTML report step titles. Secret checks compare length and true/false only. Tracing is off by default. |
| SCRUM-4 migration | PASS | Same 13 keys and titles, inputs moved to `data/SCRUM-4.json`, old files removed and not duplicated. Env vars now carry a `SCRUM4_` prefix (documented in `.env.example`). |
| Reporters | PASS | list, html (`playwright-report/`), junit (`reports/raw/junit.xml`) and json (`reports/raw/results.json`). `.gitignore` covers `.env`, `node_modules`, `test-results`, `playwright-report` and `reports/raw`. |

## Decisions on the engineer's open points
1. **TC-002 ER3 checked on the field, not page-wide:** accepted. ER3's sentence is about the Password field, and the demo login page shows a public credential hint, so a page-wide check would fail for reasons unrelated to masking. TC-019 ER2 stays page-wide, as its test case specifies.
2. **Waits that are not Expected Result items** (TC-019 error message, TC-020 modules, TC-021 fields gone): accepted. They are step preconditions taken from the test case wording, not extra assertions.
3. **`serverErrorPatterns` for TC-012 ER3:** accepted as written. If a pattern turns out to match legitimate page text during execution, that is classified as a test issue and goes back through Stage 9.
4. **TC-009 ER4 comparison:** done in the execution report from the recorded annotations of SCRUM-39 and SCRUM-40.
5. **Failure screenshots may show the username:** accepted. Report output is never committed. Note also that the OrangeHRM demo login page itself displays its public demo credentials.
6. **SCRUM-4 env rename:** accepted and documented.

## Notes for execution (not findings)
- **Runtime-only risks** (to be classified at Stage 10 if they occur): CDP `insertText` with the OrangeHRM form; `role="alert"` on the OrangeHRM error banner; the Sidepanel navigation landmark name.
- **First run needs:**
  - the Chromium browser for Playwright (a download, needs the QA Head's OK);
  - `automation/.env` with `BASE_URL`, `ORANGEHRM_USERNAME` and `ORANGEHRM_PASSWORD`.
- **Command:** `npx playwright test tests/SCRUM-18` (project `orangehrm` only).

Status → **AUTOMATION_APPROVED**.
