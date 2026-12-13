import { allureBehavior, allureSeverity } from '../allure';
import { test, expect } from '../fixtures/quickpizza';

test.describe('Advanced pizza filtering', allureBehavior({ layer: 'e2e', epic: 'Ordering', feature: 'Pizza recommendation', story: 'Recommendation restrictions' }), () => {
    test.beforeEach(async ({ homepage }) => {
        await homepage.navigate();
    });

    test('Reveals the available filters when Advanced is enabled', allureSeverity('normal'), async ({ homepage }) => {
        await expect(homepage.maxCalories, 'Advanced filters are hidden by default').toBeHidden();
        await homepage.enableAdvancedOptions();

        await test.step('Verify all advanced filters are shown', async () => {
            await expect(homepage.advancedToggle, 'Advanced toggle is checked').toBeChecked();
            await expect(homepage.maxCalories, 'Max Calories per Slice input is visible').toBeVisible();
            await expect(homepage.minToppings, 'Min Number of Toppings input is visible').toBeVisible();
            await expect(homepage.maxToppings, 'Max Number of Toppings input is visible').toBeVisible();
            await expect(homepage.excludedTools, 'Excluded tools list is visible').toBeVisible();
            await expect(homepage.vegetarianCheckbox, 'Must be vegetarian checkbox is visible').toBeVisible();
            await expect(homepage.customPizzaName, 'Custom Pizza Name input is visible').toBeVisible();
        });
    });

    test('Generates a custom pizza using advanced options', allureSeverity('critical'), async ({ page, homepage }) => {
        const restrictions = {
            customName: 'My Custom Pizza',
            maxCaloriesPerSlice: 600,
            minNumberOfToppings: 1,
            maxNumberOfToppings: 4,
            excludedTools: ['Knife'],
            mustBeVegetarian: true
        };

        await test.step('Set recommendation options', async () => {
            await homepage.enableAdvancedOptions();
            await homepage.maxCalories.fill(String(restrictions.maxCaloriesPerSlice));
            await homepage.minToppings.fill(String(restrictions.minNumberOfToppings));
            await homepage.maxToppings.fill(String(restrictions.maxNumberOfToppings));
            await homepage.excludedTools.selectOption(restrictions.excludedTools);
            await homepage.vegetarianCheckbox.check();
            await homepage.customPizzaName.fill(restrictions.customName);
        });

        await test.step('Verify the browser sends every selected filter', async () => {
            const [request] = await Promise.all([
                page.waitForRequest(request => request.method() === 'POST' && new URL(request.url()).pathname === '/api/pizza'),
                homepage.requestRecommendation()
            ]);
            expect(request.postDataJSON(), 'POST /api/pizza body contains every selected filter').toMatchObject(restrictions);
        });

        await test.step('Verify the recommendation respects the filters', async () => {
            await expect(homepage.recommendedName, `Recommendation is named "${restrictions.customName}"`).toHaveText(`Name: ${restrictions.customName}`);
            const tool = homepage.recommendation.getByText(/^Tool: \S/);
            await expect(tool, 'Recommendation shows the tool').toBeVisible();
            for (const excludedTool of restrictions.excludedTools) {
                await expect(tool, `Tool is not the excluded "${excludedTool}"`).not.toHaveText(`Tool: ${excludedTool}`);
            }
            const calories = homepage.recommendation.getByText(/^Calories per slice: \d+$/);
            await expect(calories, 'Recommendation shows calories per slice').toBeVisible();
            const text = await calories.innerText();
            expect(Number(text.split(':')[1]), `${text} is at most ${restrictions.maxCaloriesPerSlice}`).toBeLessThanOrEqual(restrictions.maxCaloriesPerSlice);
        });
    });
});
