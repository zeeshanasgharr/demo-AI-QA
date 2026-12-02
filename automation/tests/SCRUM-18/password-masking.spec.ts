/**
 * SCRUM-18: Verify Login Functionality in OrangeHRM. Entering credentials and password masking (AC3, AC9).
 * Source: test-cases/SCRUM-18-test-cases.md v1.0. Traceability: traceability/SCRUM-18.md.
 */
import { recordObservation, recordTbc, test, traceAnnotations } from '../../fixtures/test';

test.describe('SCRUM-18 Password entry and masking', () => {
  test(
    '[SCRUM-37][TC-SCRUM18-002] Valid username and password can be typed into the fields, and the password is shown masked (form not submitted)',
    {
      annotation: traceAnnotations({
        jira: 'SCRUM-37',
        testcase: 'TC-SCRUM18-002',
        ac: 'AC3, AC9',
      }),
    },
    async ({ orangeHrmLoginPage: loginPage, orangeHrmUser: user }, testInfo) => {
      await test.step('1. Open the application URL', () => loginPage.goto());

      await test.step('2. Type the valid username into the Username field', () => loginPage.fillIdentifier(user.username));

      await test.step('3. Type the valid password into the Password field (not submitted)', () =>
        loginPage.typePassword(user.password),
      );

      await test.step('ER1 (AC3): the Username field displays exactly the typed username', () =>
        loginPage.expectFieldHoldsTypedValue('identifier', user.username),
      );

      await test.step('ER2 (AC3): the Password field is non-empty and shows N characters', () =>
        loginPage.expectPasswordHoldsTypedValue(user.password),
      );

      await test.step('ER3 (AC9): every character is shown as a mask character; none is readable', async () => {
        await loginPage.expectPasswordRenderedMasked();
        await loginPage.expectValueNotInOtherFields(user.password);
        await testInfo.attach('password-field.png', {
          body: await loginPage.passwordFieldScreenshot(),
          contentType: 'image/png',
        });
      });

      await test.step('ER4 (informational, does not decide the verdict): Password field type', async () => {
        const type = await loginPage.passwordTypeAttribute();
        recordObservation(
          testInfo,
          `TC-SCRUM18-002 item 4: Password field type attribute = "${type}" (${type === 'password' ? 'met' : 'NOT met, recorded as observation'})`,
        );
      });
    },
  );

  test(
    '[SCRUM-50][TC-SCRUM18-019] Password remains masked after a failed login attempt',
    {
      annotation: traceAnnotations({
        jira: 'SCRUM-50',
        testcase: 'TC-SCRUM18-019',
        ac: 'AC9',
        tbc: ['ER3 (Q-11): whether the Password field (and the Username field) is cleared after a failed attempt; recorded only'],
      }),
    },
    async ({ orangeHrmLoginPage: loginPage, orangeHrmUser: user, scrum18Data: data }, testInfo) => {
      const wrongPassword = data.values.invalidPassword;

      await test.step('1. Open the application URL', () => loginPage.goto());

      await test.step('2-3. Enter the valid username and the invalid password, click Login', () =>
        loginPage.login(user.username, wrongPassword),
      );

      // Step 4 starts "after the error message appears": this is the synchronisation point.
      await test.step('4. Wait for the error message to appear', () => loginPage.expectErrorMessageVisible());

      const cleared = await test.step('4. Observe the Password and Username fields', async () => ({
        password: (await loginPage.passwordValue()) === '',
        username: (await loginPage.identifierValue()) === '',
      }));
      recordTbc(
        testInfo,
        `Q-11 after a failed attempt: Password field cleared=${cleared.password}; Username field cleared=${cleared.username}`,
      );

      if (cleared.password) {
        await test.step('5. The Password field was cleared: type the invalid password again', () =>
          loginPage.typePassword(wrongPassword),
        );
      }

      await test.step('ER1 (AC9): the value in the Password field is shown only as mask characters', () =>
        loginPage.expectPasswordRenderedMasked(),
      );

      await test.step('ER2 (AC9): the invalid password is not readable anywhere on the page', async () => {
        await loginPage.expectValueNotReadableOnPage(wrongPassword);
        await loginPage.expectValueNotInOtherFields(wrongPassword);
      });
    },
  );
});
