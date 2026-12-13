import * as allure from 'allure-js-commons';
import { demoCredentials, setupNewUser, uniqueUsername } from '../../interface/api/actions/userHelpers';
import { expectLoginUnauthorized, postUsersTokenLogin } from '../../interface/api/ep/users/postUsersTokenLogin';
import { test, expect } from '../fixtures/quickpizza';

const rejectedCredentials = [
    { description: 'an unknown username', getUsername: async () => uniqueUsername() },
    { description: 'a wrong password for a registered user', getUsername: async () => (await setupNewUser()).username }
];

test.describe('User registration and login', { tag: '@scenario' }, () => {
    test.beforeEach(async () => {
        await allure.severity('critical');
    });

    test('Logs in with the demo account via API', async () => {
        await postUsersTokenLogin(demoCredentials);
    });

    test('Logs in with the demo account via UI', async ({ loginPage }) => {
        await loginPage.navigate();
        await loginPage.signIn(demoCredentials);
        await loginPage.expectSignedIn();
    });

    test('Registers a new user and logs in via API', async () => {
        const credentials = await setupNewUser();
        await postUsersTokenLogin(credentials);
    });

    test('Registers a new user and logs in via UI', async ({ loginPage }) => {
        const credentials = await setupNewUser();
        await loginPage.navigate();
        await loginPage.signIn(credentials);
        await loginPage.expectSignedIn();
    });

    for (const { description, getUsername } of rejectedCredentials) {
        test(`Rejects ${description} via API`, async () => {
            await expectLoginUnauthorized({ username: await getUsername(), password: 'wrong-password' });
        });

        test(`Rejects ${description} via UI and keeps the login form`, async ({ loginPage }) => {
            const username = await getUsername();
            await loginPage.navigate();
            await loginPage.signIn({ username, password: 'wrong-password' });

            await expect(loginPage.unauthorizedMessage).toBeVisible();
            await expect(loginPage.signInButton).toBeVisible();
            await expect(loginPage.logoutButton).toBeHidden();
        });
    }
});
