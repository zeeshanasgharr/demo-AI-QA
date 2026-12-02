# Automation Assignment: SCRUM-18

| Field | Value |
|---|---|
| Assigned to | playwright-engineer |
| Assigned by | QA Team Lead |
| Date | 2026-12-02 |
| Story under test | **SCRUM-18**: Verify Login Functionality in OrangeHRM HR Management System (Story, 10 ACs). Source: `stories/SCRUM-18.md` |
| Approved test cases | `test-cases/SCRUM-18-test-cases.md` v1.0 (approved in `reviews/SCRUM-18-test-case-review-r1.md`) |
| Jira publish record | `reports/SCRUM-18-jira-publish.json` (re-published 2026-12-02 as SCRUM-36..SCRUM-52) |
| Framework standard | `docs/automation-framework.md` |
| Workflow status | AUTOMATION_IN_PROGRESS |

## Scope: first framework build
This is the **first story under the new workflow**, so build the shared framework in `automation/` as described in `docs/automation-framework.md`:
- POM in `pages/`
- fixtures in `fixtures/`
- data-driven test data in `data/SCRUM-18.json`
- env-based config (`config/env.ts`, `.env.example`)
- HTML, JUnit and JSON reporters

The existing SCRUM-4 project in `automation/` (`pages/LoginPage.ts`, `fixtures/`, `data/testData.ts`, `tests/login.spec.ts`, `TRACEABILITY.md`) must be **migrated into the framework, not duplicated**:
- Move its tests to `tests/SCRUM-4/`, with data in `data/SCRUM-4.json` and traceability in `traceability/SCRUM-4.md`.
- Keep its 13 Jira keys (SCRUM-5..SCRUM-17) and test titles exactly as they are.
- Do not change what the SCRUM-4 tests assert.

## Required 1:1 traceability (17 Jira test cases → 17 Playwright tests)

| # | Jira key | Test case | AC | Exec status | Assert (Expected Result items) | Record only (TBC / informational) |
|---|---|---|---|---|---|---|
| 1 | SCRUM-36 | TC-SCRUM18-001 | AC1, AC2 | full | 1–4 | – |
| 2 | SCRUM-37 | TC-SCRUM18-002 | AC3, AC9 | full | 1–3 | 4 (input type, informational; does not decide the verdict) |
| 3 | SCRUM-38 | TC-SCRUM18-003 | AC4, AC5, AC6 | partial | 1–4 | 5 (Q-04 dashboard URL/heading), 6 (Q-05 module names) |
| 4 | SCRUM-39 | TC-SCRUM18-008 | AC7, AC5 | full | 1–3 | error text observed (Q-03) |
| 5 | SCRUM-40 | TC-SCRUM18-009 | AC7, AC5 | partial | 1–3 | 4 (Q-03: is the text identical to 008's?) |
| 6 | SCRUM-41 | TC-SCRUM18-010 | AC7 | full | 1–3 | – |
| 7 | SCRUM-42 | TC-SCRUM18-011 | AC7, AC4 | full | 1–2 | – |
| 8 | SCRUM-43 | TC-SCRUM18-012 | AC7 | full | 1–3 | – |
| 9 | SCRUM-44 | TC-SCRUM18-013 | AC8 | full | 1–2 | validation text observed (Q-09) |
| 10 | SCRUM-45 | TC-SCRUM18-014 | AC8 | full | 1–2 | validation text observed (Q-09) |
| 11 | SCRUM-46 | TC-SCRUM18-015 | AC8 | partial | 1–3 | 4 (Q-09: shown together, or only after a resubmit) |
| 12 | SCRUM-47 | TC-SCRUM18-016 | AC8, AC7 | partial | 1–2 | 3 (Q-10: which kind of message) |
| 13 | SCRUM-48 | TC-SCRUM18-017 | AC8, AC7 | partial | 1–2 | 3 (Q-10) |
| 14 | SCRUM-49 | TC-SCRUM18-018 | AC8, AC7 | partial | 1–2 | 3 (Q-10) |
| 15 | SCRUM-50 | TC-SCRUM18-019 | AC9 | partial | 1–2 | 3 (Q-11: are the fields cleared after a failure?) |
| 16 | SCRUM-51 | TC-SCRUM18-020 | AC10 | full | 1–4 | Logout option location (Q-14) |
| 17 | SCRUM-52 | TC-SCRUM18-021 | AC10, AC4 | full | 1–3 | – |

**Never automate:**
- BLOCKED (never published to Jira): TC-SCRUM18-004 (Q-08), 005 (Q-06), 006 (Q-07), 007 (Q-06), 022 (Q-12), 023 (Q-04, Q-13).
- RETIRED: none for this story.

## Traceability rules
1. Exactly one Playwright `test()` per Jira key: 17 tests in `tests/SCRUM-18/`, no more and no fewer.
2. Each test title starts with `[<JIRA-KEY>][<TC-ID>]`, for example `[SCRUM-36][TC-SCRUM18-001] Login page shows Username and Password fields`.
3. Each test carries these annotations: `{type:'jira'}`, `{type:'testcase'}` and `{type:'ac'}`.
4. Write `automation/traceability/SCRUM-18.md`, mapping Jira key → TC-ID → AC → spec file → test title.
5. TO BE CONFIRMED items are **never asserted**. Record them as `tbc` annotations through `test.info().annotations`, using the observed value and the Q-ID.
6. Message texts (AC7 and AC8) are not specified (Q-03, Q-09). Assert that a message is **visible**; never assert its wording.
7. "Logged in" and "not logged in" follow the test case wording: the Username and Password fields are no longer shown, or are still shown. Use the URL checks from the test case ("URL differs" / "URL unchanged"); do not hardcode a dashboard path (Q-04).

## Environment
- **Base URL:** `https://opensource-demo.orangehrmlive.com/`, from the story, set through `BASE_URL` in `.env.example`.
- **Credentials:** `ORANGEHRM_USERNAME` and `ORANGEHRM_PASSWORD`, as env vars only. The user fills in `automation/.env`. Never put the values in code, data files, annotations or reports.
- **Non-secret negative data** (`InvalidUser_SCRUM18`, `WrongPass#123`, the SQL-injection string, whitespace values) goes in `data/SCRUM-18.json`.
- The site is a shared public demo (Q-01), so keep the default timeouts reasonable and use no `waitForTimeout`.

## Deliverables (Stage 8)
- Framework per `docs/automation-framework.md`, with SCRUM-4 migrated.
- `pages/` objects added or extended (login page, plus a header or user menu for logout).
- `data/SCRUM-18.json`, `tests/SCRUM-18/*.spec.ts` and `traceability/SCRUM-18.md`.
- Evidence that `npx tsc --noEmit` and `npx playwright test --list` pass, with 17 tests listed for SCRUM-18 and 13 for SCRUM-4.
- **Do not run the tests** and do not install browsers. Execution waits for code approval (Stage 10). No git and no push.
