import { setupNewUser } from '../../interface/api/actions/userHelpers';
import { compileSchema } from '../../interface/api/common/checks';
import { pizzaSchema } from '../../interface/api/schemas/pizza';
import { test, expect } from '../fixtures/quickpizza';

const isPizzaRecommendation = compileSchema(pizzaSchema);

test.describe('User authentication', () => {
    test('Opens the login form from the homepage', async ({ page, homepage, loginPage }) => {
        await homepage.navigate();
        await homepage.loginLink.click();

        await expect(page).toHaveURL('/login');
        await expect(loginPage.loginHeading).toBeVisible();
        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.signInButton).toBeVisible();
        await expect(loginPage.helpText).toBeVisible();
        await expect(loginPage.backToMainPage).toBeVisible();
    });

    test('Persists a five-star rating for the recommended pizza to the signed-in user profile', async ({ page, homepage, loginPage }) => {
        const credentials = await setupNewUser();
        await loginPage.navigate();
        await loginPage.signIn(credentials);
        await loginPage.expectSignedIn();
        await expect(loginPage.ratings).toHaveCount(0);

        const pizzaId = await test.step('Rate a pizza from the homepage', async () => {
            await loginPage.backToMainPage.click();
            const [response] = await Promise.all([
                page.waitForResponse(response => response.request().method() === 'POST' && new URL(response.url()).pathname === '/api/pizza'),
                homepage.pizzaButton.click()
            ]);
            expect(response.status()).toBe(200);
            const recommendation: unknown = await response.json();
            if (!isPizzaRecommendation(recommendation)) {
                throw new Error('Cannot identify the recommended pizza: response did not match the pizza schema.');
            }
            await homepage.loveItButton.click();
            await expect(homepage.ratingResult).toHaveText('Rated!');
            return recommendation.pizza.id;
        });

        await test.step('Open the profile and verify the saved rating', async () => {
            await homepage.profileLink.click();
            await loginPage.expectSignedIn();
            await expect(loginPage.clearRatingsButton).toBeVisible();
            await expect(loginPage.ratings).toHaveText([new RegExp(`^Rating ID: \\d+ \\(stars=5, pizza_id=${pizzaId}\\)$`)]);
        });
    });
});
