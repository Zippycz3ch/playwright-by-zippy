import { allureBehavior, allureSeverity } from '../allure';
import { test, expect } from '../fixtures/quickpizza';

test.describe('Pizza recommendations', allureBehavior({ layer: 'e2e', epic: 'Ordering' }), () => {
    test.beforeEach(async ({ homepage }) => {
        await homepage.navigate();
    });

    test('Shows recommendation details and rating controls', allureSeverity('critical', { feature: 'Pizza recommendation', story: 'Recommend a pizza' }), async ({ homepage }) => {
        await homepage.requestRecommendation();

        await test.step('Verify the recommendation details', async () => {
            await expect(homepage.recommendationHeading, 'Heading "Our recommendation:" is visible').toBeVisible();
            await expect(homepage.recommendedName, 'Recommendation shows a pizza name').toHaveText(/^Name: \S/);
            await expect(homepage.recommendation.getByText(/^Dough: \S/), 'Recommendation shows the dough').toBeVisible();
            await expect(homepage.recommendation.getByRole('listitem').first(), 'Recommendation lists at least one ingredient').toBeVisible();
            await expect(homepage.recommendation.getByText(/^Tool: \S/), 'Recommendation shows the tool').toBeVisible();
            await expect(homepage.recommendation.getByText(/^Calories per slice: \d+/), 'Recommendation shows calories per slice').toBeVisible();
        });

        await test.step('Verify the rating controls', async () => {
            await expect(homepage.noThanksButton, '"No thanks" button is visible').toBeVisible();
            await expect(homepage.loveItButton, '"Love it!" button is visible').toBeVisible();
        });
    });

    test('Can request another recommendation after an anonymous rating attempt', allureSeverity('normal', { feature: 'Pizza ratings', story: 'Anonymous rating' }), async ({ homepage }) => {
        await homepage.enableAdvancedOptions();

        await test.step('Generate and decline the first recommendation', async () => {
            await homepage.customPizzaName.fill('First pizza');
            await homepage.requestRecommendation();
            await expect(homepage.recommendedName, 'Recommendation is named "First pizza"').toHaveText('Name: First pizza');
            await homepage.declineRecommendation();
            await expect(homepage.ratingResult, 'Anonymous rating asks the user to log in').toHaveText('Please log in first.');
        });

        await test.step('Verify a new recommendation replaces the first', async () => {
            await homepage.customPizzaName.fill('Second pizza');
            await homepage.requestRecommendation();
            await expect(homepage.recommendedName, 'Recommendation is renamed to "Second pizza"').toHaveText('Name: Second pizza');
        });
    });
});
