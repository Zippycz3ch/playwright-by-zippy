import { setupNewUser } from '../../interface/api/actions/userHelpers';
import { compileSchema } from '../../interface/api/common/checks';
import { pizzaSchema } from '../../interface/api/schemas/pizza';
import { allureBehavior, allureSeverity } from '../allure';
import { test, expect } from '../fixtures/quickpizza';

const isPizzaRecommendation = compileSchema(pizzaSchema);

test.describe('User authentication', allureBehavior({ layer: 'e2e', }), () => {
    test('Opens the login form from the homepage', allureSeverity('critical', { epic: 'Accounts', feature: 'Login', story: 'Login form' }), async ({ page, homepage, loginPage }) => {
        await homepage.navigate();
        await homepage.openLoginPage();

        await test.step('Verify the login form is displayed', async () => {
            await expect(page, 'Browser is on the /login page').toHaveURL('/login');
            await expect(loginPage.loginHeading, 'Heading "QuickPizza User Login" is visible').toBeVisible();
            await expect(loginPage.usernameInput, 'Username input is visible').toBeVisible();
            await expect(loginPage.passwordInput, 'Password input is visible').toBeVisible();
            await expect(loginPage.signInButton, 'Sign in button is visible').toBeVisible();
            await expect(loginPage.helpText, 'Tip about creating a user is visible').toBeVisible();
            await expect(loginPage.backToMainPage, 'Back to main page link is visible').toBeVisible();
        });
    });

    test('Persists a five-star rating for the recommended pizza to the signed-in user profile', allureSeverity('critical', { epic: 'Ordering', feature: 'Pizza ratings', story: 'Rate a pizza' }), async ({ page, homepage, loginPage }) => {
        const credentials = await setupNewUser();
        await loginPage.navigate();
        await loginPage.signIn(credentials);
        await loginPage.expectSignedIn();
        await expect(loginPage.ratings, 'New user has no ratings yet').toHaveCount(0);

        const pizzaId = await test.step('Rate a pizza from the homepage', async () => {
            await loginPage.returnToHomepage();
            const [response] = await Promise.all([
                page.waitForResponse(response => response.request().method() === 'POST' && new URL(response.url()).pathname === '/api/pizza'),
                homepage.requestRecommendation()
            ]);
            expect(response.status(), 'POST /api/pizza responds with HTTP 200').toBe(200);
            const recommendation: unknown = await response.json();
            if (!isPizzaRecommendation(recommendation)) {
                throw new Error('Cannot identify the recommended pizza: response did not match the pizza schema.');
            }
            await homepage.loveRecommendation();
            await expect(homepage.ratingResult, 'Rating confirmation shows "Rated!"').toHaveText('Rated!');
            return recommendation.pizza.id;
        });

        await test.step('Open the profile and verify the saved rating', async () => {
            await homepage.openProfilePage();
            await loginPage.expectSignedIn();
            await expect(loginPage.clearRatingsButton, 'Clear Ratings button is visible').toBeVisible();
            await expect(loginPage.ratings, `Profile lists one 5-star rating for pizza ${pizzaId}`).toHaveText([new RegExp(`^Rating ID: \\d+ \\(stars=5, pizza_id=${pizzaId}\\)$`)]);
        });
    });
});
