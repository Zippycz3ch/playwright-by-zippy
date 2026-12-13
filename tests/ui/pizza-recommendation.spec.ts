import { test, expect } from '../fixtures/quickpizza';

test.describe('Pizza recommendations', () => {
    test.beforeEach(async ({ homepage }) => {
        await homepage.navigate();
    });

    test('Shows recommendation details and rating controls', async ({ homepage }) => {
        await homepage.pizzaButton.click();

        await expect(homepage.recommendationHeading).toBeVisible();
        await expect(homepage.recommendedName).toHaveText(/^Name: \S/);
        await expect(homepage.recommendation.getByText(/^Dough: \S/)).toBeVisible();
        await expect(homepage.recommendation.getByRole('listitem').first()).toBeVisible();
        await expect(homepage.recommendation.getByText(/^Tool: \S/)).toBeVisible();
        await expect(homepage.recommendation.getByText(/^Calories per slice: \d+/)).toBeVisible();
        await expect(homepage.noThanksButton).toBeVisible();
        await expect(homepage.loveItButton).toBeVisible();
    });

    test('Can request another recommendation after an anonymous rating attempt', async ({ homepage }) => {
        await homepage.enableAdvancedOptions();

        await test.step('Generate and decline the first recommendation', async () => {
            await homepage.customPizzaName.fill('First pizza');
            await homepage.pizzaButton.click();
            await expect(homepage.recommendedName).toHaveText('Name: First pizza');
            await homepage.noThanksButton.click();
            await expect(homepage.ratingResult).toHaveText('Please log in first.');
        });

        await test.step('Verify a new recommendation replaces the first', async () => {
            await homepage.customPizzaName.fill('Second pizza');
            await homepage.pizzaButton.click();
            await expect(homepage.recommendedName).toHaveText('Name: Second pizza');
        });
    });
});
