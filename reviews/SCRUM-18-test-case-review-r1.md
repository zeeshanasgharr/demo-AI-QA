# Test Case Review: SCRUM-18, Round 1

| Field | Value |
|---|---|
| Jira ID | SCRUM-18, Verify Login Functionality in OrangeHRM HR Management System |
| Artifact | test-cases/SCRUM-18-test-cases.md (v1.0) |
| Author | qa-engineer |
| Reviewer | QA Team Lead (independent review) |
| Requirements baseline | stories/SCRUM-18.md (retrieved from Jira 2026-12-02) |
| Date | 2026-12-02 |
| **Decision** | **PASS: APPROVED** |

## 1. Acceptance criteria coverage (verified independently)
| AC | Criterion (verbatim) | Measurable now | Partial | Blocked | Result |
|---|---|---|---|---|---|
| AC1 | Access the login page using the application URL | 001 | - | - | PASS |
| AC2 | Login page displays Username and Password fields | 001 | - | - | PASS |
| AC3 | User can enter a valid username and password | 002 | - | - | PASS |
| AC4 | Authenticate successfully with valid credentials | 011, 021 | 003 | 004–007 | PASS |
| AC5 | Redirect to the HRM Dashboard | 008 (negative) | 003, 009 | - | PASS. URL change is measurable now; dashboard identity waits on Q-04 |
| AC6 | Dashboard displays the available HRM modules | - | 003 | - | PASS. "At least one module" is measurable; the full list waits on Q-05 |
| AC7 | Error message for an invalid username or password | 008, 010, 011, 012 | 009, 016–018 | 005–007 | PASS |
| AC8 | Validation messages for empty mandatory fields | 013, 014 | 015–018 | - | PASS |
| AC9 | Password field masks the entered password | 002 | 019 | - | PASS |
| AC10 | Log out and return to the login page | 020, 021 | - | 022, 023 | PASS |

All 10 ACs match the story word for word. No acceptance criteria or application behaviour was invented.

## 2. Checklist (CLAUDE.md Stage 5)
| Check | Result | Notes |
|---|---|---|
| AC coverage | PASS | 10/10, each AC with at least one measurable case |
| Positive / negative / boundary | PASS | Invalid username (008), invalid password (009), both invalid (010), empty fields (013–015), whitespace-only fields (016–018) |
| Expected results measurable | PASS | TBC items are always "recorded only". 016–018 use assertions that hold either way, and I checked the logic: whitespace → AC8 or AC7 → a message is shown and the user is not logged in |
| Preconditions | PASS | Stated in full in every case, including credentials and the A-03/A-05 dependencies |
| Test data / secrets | PASS | A grep finds 0 occurrences of the real password. Only the placeholders `<ORANGEHRM_USERNAME>` and `<ORANGEHRM_PASSWORD>` and clearly fake values are used |
| Traceability | PASS | Every case maps to ACs, and the matrix and summary counts are consistent (10 + 7 + 6 = 23) |
| Duplicates | PASS | No two cases share identical steps and data. Closest pairs: 009 vs 019 (019 adds the masking observation and a re-type step), and 020 vs 021 (021 adds the re-login) |
| Execution Status | PASS | Present on all 23 cases |

## 3. Lead decisions on borderline items (no change required)
- **TC-012 item 3** ("no database, server or stack-trace error text") is accepted as derived from AC7's word "appropriate". A raw server error is not an appropriate error message.
- **TC-020 item 3 / TC-003 item 3**: a URL change as evidence of a redirect or return relies on A-08. Accepted; it is listed as an assumption.

## 4. Conditions
- **Publish to Jira:** only the 17 EXECUTABLE and partial cases (001–003, 008–021). The 6 BLOCKED cases (004–007, 022, 023) are not published.
- **Open questions for the Product Owner:**
  - Q-01: the shared public demo site
  - Q-03: whether the invalid-username and invalid-password errors differ (a username-enumeration risk)
  - Q-04 / Q-05: how to identify the dashboard, and which modules it should show
  - Q-12 / Q-13: behaviour after logout

## 5. Next action
Status → **TEST_CASES_APPROVED**, then publish to Jira as authorized by the user's choice of SCRUM-18.
