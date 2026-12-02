# SCRUM-18 Execution Report

| Field | Value |
|---|---|
| Story | SCRUM-18, Verify Login Functionality in OrangeHRM HR Management System |
| Approved automation | `reviews/SCRUM-18-automation-review-r1.md` |
| Test cases | `test-cases/SCRUM-18-test-cases.md` v1.0 |
| Executed by | playwright-engineer, on the Lead's Stage 10 instruction |
| Run date | 2026-12-02. Started 22:25:32 (+10:30), which is 11:55:32Z |
| Command | `npx playwright test tests/SCRUM-18 --project=orangehrm` (from `automation/`), run once |
| Environment | `BASE_URL` = https://opensource-demo.orangehrmlive.com/ (public shared demo, Q-01). Credentials from `automation/.env`; their values are not reproduced here. |
| Playwright | 1.65.2 (`@playwright/test`) |
| Browser | Chromium 159.0.8154.6 (Playwright build chromium-1255), project `orangehrm` (Desktop Chrome) |
| Workers / retries | 1 worker; 0 retries (local run, config `retries: CI ? 1 : 0`) |
| Total duration | 242.0 s (about 4.0 min), as Playwright reports it |
| Exit code | 0 |

## Totals
| Status | Count |
|---|---|
| Passed | **17** |
| Failed | 0 |
| Skipped | 0 |
| Flaky | 0 |
| **Total** | **17** (one per Jira key SCRUM-36..SCRUM-52) |

## Results per Jira key
| Jira key | TC-ID | AC | Result | Duration |
|---|---|---|---|---|
| SCRUM-36 | TC-SCRUM18-001 | AC1, AC2 | passed | 7.6 s |
| SCRUM-37 | TC-SCRUM18-002 | AC3, AC9 | passed | 10.6 s |
| SCRUM-38 | TC-SCRUM18-003 | AC4, AC5, AC6 | passed | 19.1 s |
| SCRUM-39 | TC-SCRUM18-008 | AC7, AC5 | passed | 12.9 s |
| SCRUM-40 | TC-SCRUM18-009 | AC7, AC5 | passed | 11.2 s |
| SCRUM-41 | TC-SCRUM18-010 | AC7 | passed | 10.4 s |
| SCRUM-42 | TC-SCRUM18-011 | AC7, AC4 | passed | 25.7 s |
| SCRUM-43 | TC-SCRUM18-012 | AC7 | passed | 9.9 s |
| SCRUM-44 | TC-SCRUM18-013 | AC8 | passed | 11.6 s |
| SCRUM-45 | TC-SCRUM18-014 | AC8 | passed | 9.6 s |
| SCRUM-46 | TC-SCRUM18-015 | AC8 | passed | 8.6 s |
| SCRUM-47 | TC-SCRUM18-016 | AC8, AC7 | passed | 9.4 s |
| SCRUM-48 | TC-SCRUM18-017 | AC8, AC7 | passed | 9.8 s |
| SCRUM-49 | TC-SCRUM18-018 | AC8, AC7 | passed | 13.2 s |
| SCRUM-50 | TC-SCRUM18-019 | AC9 | passed | 14.4 s |
| SCRUM-51 | TC-SCRUM18-020 | AC10 | passed | 17.2 s |
| SCRUM-52 | TC-SCRUM18-021 | AC10, AC4 | passed | 18.1 s |

The durations are from `reports/raw/results.json`. Every key passed on its first attempt (retry 0).

## Failures
None. No test failed, was skipped or was retried, so there is nothing to classify (product defect, environment or test issue).

## TO BE CONFIRMED observations (recorded only, never asserted)
All values below come from the runtime annotations in `reports/raw/results.json` and the HTML report.

| Q-ID | Test (Jira key) | Observation |
|---|---|---|
| Q-02 | SCRUM-36 (TC-001) | Opening the application URL leads to the login page at `https://opensource-demo.orangehrmlive.com/web/index.php/auth/login` (an `observation` annotation). |
| Q-03 | SCRUM-39 (TC-008), invalid username | The error message text was "Invalid credentials". |
| Q-03 | SCRUM-40 (TC-009), invalid password | The error message text was "Invalid credentials". **Compared with TC-008: identical.** The application shows the same error for an invalid username and an invalid password. |
| Q-04 | SCRUM-38 (TC-003) | The URL after login was `https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index`. Headings found: `["Dashboard"]`. |
| Q-05 | SCRUM-38 (TC-003) | 12 HRM modules were displayed: Admin, PIM, Leave, Time, Recruitment, My Info, Performance, Dashboard, Directory, Maintenance, Claim, Buzz. They were not compared with any expected list. |
| Q-09 | SCRUM-44 (TC-013) | Username validation text: "Required", shown inline in the field group (mechanism `inline-field-message`). |
| Q-09 | SCRUM-45 (TC-014) | Password validation text: "Required", shown inline in the field group. |
| Q-09 | SCRUM-46 (TC-015) | Both validation messages appeared **together** after the first Login click. No second click was needed. |
| Q-10 | SCRUM-47 (TC-016) | A whitespace-only username gave a **Username field validation message** (AC8-style). No error alert was shown. |
| Q-10 | SCRUM-48 (TC-017) | A whitespace-only password gave a **Password field validation message** (AC8-style). No error alert was shown. |
| Q-10 | SCRUM-49 (TC-018) | With both fields whitespace-only, **both fields showed validation messages** (AC8-style). No error alert was shown. Whitespace-only input is treated as empty. |
| Q-11 | SCRUM-50 (TC-019) | After a failed attempt, **both the Password and Username fields were cleared**. Step 5 (re-type `WrongPass#123`) was therefore run before the masking checks. |
| Q-14 | SCRUM-51 (TC-020) | The Logout option is in the page header, in the user dropdown menu, as the menu item "Logout". |
| TC-002 item 4 | SCRUM-37 | The Password field's `type` attribute is `"password"` (met). This is informational only. |

Open questions for the Product Owner remain open. The observations above describe the demo's current behaviour, not confirmed requirements.

## Credential scan of the produced artifacts
See the section "Credential scan result" at the end of this report.

## Artifacts
- HTML report: `automation/playwright-report/index.html` (open with `npm run report` from `automation/`). The only attachment is the masked password-field screenshot from SCRUM-37, in `playwright-report/data/`.
- JUnit: `automation/reports/raw/junit.xml`
- JSON: `automation/reports/raw/results.json`
- Traceability: `automation/traceability/SCRUM-18.md`
- No traces were recorded (`PW_TRACE` is off by default). No failure screenshots were taken, because nothing failed.

## Credential scan result
The scan ran on 2026-12-02 after this run. It was a Python script that read the two values from `automation/.env` in memory, printed only counts, and matched case-sensitively. These artifacts were searched:
- `automation/reports/raw/results.json`
- `automation/reports/raw/junit.xml`
- `automation/playwright-report/index.html`, both the raw file and the 7 entries of its embedded base64 report archive
- `automation/playwright-report/data/*` (1 PNG)
- this execution report

| Value | Occurrences |
|---|---|
| `ORANGEHRM_USERNAME` value | **0** |
| `ORANGEHRM_PASSWORD` value | **0** |

No credential value was found in any produced artifact. The demo login page shows its credentials as on-page hint text, but that text never reached the artifacts, for three reasons:
- the tests record no page text other than error and validation messages and headings;
- no failure screenshots were taken;
- tracing was off.

The only screenshot is the SCRUM-37 password field, which shows mask characters.
