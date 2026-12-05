/**
 * SCRUM-18: Verify Login Functionality in OrangeHRM. Mandatory fields and whitespace-only input (AC8, AC7).
 * Source: test-cases/SCRUM-18-test-cases.md v1.0. Traceability: traceability/SCRUM-18.md.
 *
 * - TC-013/014 are generated from the `emptyField` rows of data/SCRUM-18.json.
 * - TC-016/017/018 are generated from the `whitespaceOnly` rows.
 * - One row = one Jira key = one test. Message TEXT is never asserted (Q-09, Q-10); only visibility.
 */
import { recordTbc, recordValidationMechanism, scrum18Data, test, traceAnnotations, traceTitle } from '../../fixtures/test';
import { describeInput } from '../../utils/secret';

test.describe('SCRUM-18 Mandatory fields', () => {
  for (const row of scrum18Data.emptyField) {
    test(
      traceTitle(row, row.scenario),
      { annotation: traceAnnotations(row) },
      async ({ orangeHrmLoginPage: loginPage, orangeHrmInput }, testInfo) => {
        const username = orangeHrmInput(row.username);
        const password = orangeHrmInput(row.password);
        const fieldName = row.validatedField === 'identifier' ? 'Username' : 'Password';

        const loginUrl = await test.step('1. Open the application URL and note the URL', () => loginPage.goto());

        await test.step(`2-4. Enter username ${describeInput(username)} and password ${describeInput(password)}, click Login`, () =>
          loginPage.login(username, password),
        );

        await test.step(`ER1 (AC8): a validation message associated with the ${fieldName} field is displayed`, async () => {
          recordValidationMechanism(testInfo, fieldName, await loginPage.expectFieldValidation(row.validatedField));
        });

        await test.step('ER2: not logged in: both fields still displayed and the URL is unchanged', () =>
          loginPage.expectNotLoggedIn(loginUrl),
        );

        recordTbc(testInfo, `Q-09 ${fieldName} validation message text observed: ${JSON.stringify(await loginPage.fieldMessageTexts(row.validatedField))}`);
      },
    );
  }

  test(
    '[SCRUM-46][TC-SCRUM18-015] Both Username and Password left empty',
    {
      annotation: traceAnnotations({
        jira: 'SCRUM-46',
        testcase: 'TC-SCRUM18-015',
        ac: 'AC8',
        tbc: ['ER4 (Q-09): whether both messages appear at the same time after step 4, or only after a further submission; recorded only'],
      }),
    },
    async ({ orangeHrmLoginPage: loginPage, scrum18Data: data }, testInfo) => {
      const empty = data.values.empty;

      const loginUrl = await test.step('1. Open the application URL and note the URL', () => loginPage.goto());

      await test.step('2-4. Leave both fields empty, click Login', () => loginPage.login(empty, empty));

      await test.step('ER1 (AC8): a validation message associated with the Username field is displayed', async () => {
        recordValidationMechanism(testInfo, 'Username', await loginPage.expectFieldValidation('identifier'));
      });

      // Execution Status of TC-015: if the messages appear one at a time, item 2 is checked after
      // clicking Login again, and that sequence is recorded against Q-09.
      const shownTogether = await loginPage.hasDistinctValidationForBothFields();
      if (!shownTogether) {
        await test.step('Q-09: Password message not yet shown, click Login again', () => loginPage.submit());
      }

      await test.step('ER2 (AC8): a validation message associated with the Password field is displayed', async () => {
        recordValidationMechanism(testInfo, 'Password', await loginPage.expectFieldValidation('password'));
      });

      await test.step('ER3: not logged in: both fields still displayed and the URL is unchanged', () =>
        loginPage.expectNotLoggedIn(loginUrl),
      );

      recordTbc(
        testInfo,
        `Q-09 ${shownTogether ? 'both messages displayed after the first click' : 'Password message displayed only after a second click'}; ` +
          `messages: ${await loginPage.describeMessages()}`,
      );
    },
  );
});

test.describe('SCRUM-18 Whitespace-only input', () => {
  for (const row of scrum18Data.whitespaceOnly) {
    test(
      traceTitle(row, row.scenario),
      { annotation: traceAnnotations(row) },
      async ({ orangeHrmLoginPage: loginPage, orangeHrmInput }, testInfo) => {
        const username = orangeHrmInput(row.username);
        const password = orangeHrmInput(row.password);

        const loginUrl = await test.step('1. Open the application URL and note the URL', () => loginPage.goto());

        await test.step(`2-4. Enter username ${describeInput(username)} and password ${describeInput(password)}, click Login`, () =>
          loginPage.login(username, password),
        );

        await test.step('ER2 (AC8 or AC7): a message is displayed', () => loginPage.expectAnyMessage());

        await test.step('ER1: not logged in: both fields still displayed and the URL is unchanged', () =>
          loginPage.expectNotLoggedIn(loginUrl),
        );

        recordTbc(testInfo, `Q-10 messages shown: ${await loginPage.describeMessages()}`);
      },
    );
  }
});
