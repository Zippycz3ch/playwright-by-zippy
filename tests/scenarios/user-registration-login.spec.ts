import { demoCredentials, setupNewUser, uniqueUsername } from '../../interface/api/actions/userHelpers';
import { expectLoginUnauthorized, postUsersTokenLogin } from '../../interface/api/ep/users/postUsersTokenLogin';
import { allureBehavior, allureSeverity } from '../allure';
import { test, expect } from '../fixtures/quickpizza';

const rejectedCredentials = [
    { description: 'an unknown username', getUsername: async () => uniqueUsername() },
    { description: 'a wrong password for a registered user', getUsername: async () => (await setupNewUser()).username }
];

test.describe('User registration and login', { tag: '@scenario', ...allureBehavior({ epic: 'Accounts' }) }, () => {
    test('Logs in with the demo account via API', allureSeverity('critical', { layer: 'integration', feature: 'Login', story: 'Demo account login' }), async () => {
        await postUsersTokenLogin(demoCredentials);
    });

    test('Logs in with the demo account via UI', allureSeverity('critical', { layer: 'e2e', feature: 'Login', story: 'Demo account login' }), async ({ loginPage }) => {
        await loginPage.navigate();
        await loginPage.signIn(demoCredentials);
        await loginPage.expectSignedIn();
    });

    test('Registers a new user and logs in via API', allureSeverity('critical', { layer: 'integration', feature: 'Registration', story: 'Register and log in' }), async () => {
        const credentials = await setupNewUser();
        await postUsersTokenLogin(credentials);
    });

    test('Registers a new user and logs in via UI', allureSeverity('critical', { layer: 'e2e', feature: 'Registration', story: 'Register and log in' }), async ({ loginPage }) => {
        const credentials = await setupNewUser();
        await loginPage.navigate();
        await loginPage.signIn(credentials);
        await loginPage.expectSignedIn();
    });

    for (const { description, getUsername } of rejectedCredentials) {
        test(`Rejects ${description} via API`, allureSeverity('blocker', { layer: 'integration', feature: 'Login', story: 'Rejected login' }), async () => {
            await expectLoginUnauthorized({ username: await getUsername(), password: 'wrong-password' });
        });

        test(`Rejects ${description} via UI and keeps the login form`, allureSeverity('critical', { layer: 'e2e', feature: 'Login', story: 'Rejected login' }), async ({ loginPage }) => {
            const username = await getUsername();
            await loginPage.navigate();
            await loginPage.signIn({ username, password: 'wrong-password' });

            await test.step('Verify the login is rejected', async () => {
                await expect(loginPage.unauthorizedMessage, 'Error "Login failed: Unauthorized" is shown').toBeVisible();
                await expect(loginPage.signInButton, 'Sign in button is still visible').toBeVisible();
                await expect(loginPage.logoutButton, 'Logout button is not shown').toBeHidden();
            });
        });
    }
});
