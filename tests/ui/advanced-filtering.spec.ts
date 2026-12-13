import { test, expect } from '../fixtures/quickpizza';

test.describe('Advanced pizza filtering', () => {
    test.beforeEach(async ({ homepage }) => {
        await homepage.navigate();
    });

    test('Reveals the available filters when Advanced is enabled', async ({ homepage }) => {
        await expect(homepage.maxCalories).toBeHidden();
        await homepage.enableAdvancedOptions();

        await expect(homepage.advancedToggle).toBeChecked();
        await expect(homepage.maxCalories).toBeVisible();
        await expect(homepage.minToppings).toBeVisible();
        await expect(homepage.maxToppings).toBeVisible();
        await expect(homepage.excludedTools).toBeVisible();
        await expect(homepage.vegetarianCheckbox).toBeVisible();
        await expect(homepage.customPizzaName).toBeVisible();
    });

    test('Generates a custom pizza using advanced options', async ({ page, homepage }) => {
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
                homepage.pizzaButton.click()
            ]);
            expect(request.postDataJSON()).toMatchObject(restrictions);
        });

        await expect(homepage.recommendedName).toHaveText(`Name: ${restrictions.customName}`);
        const tool = homepage.recommendation.getByText(/^Tool: \S/);
        await expect(tool).toBeVisible();
        for (const excludedTool of restrictions.excludedTools) {
            await expect(tool).not.toHaveText(`Tool: ${excludedTool}`);
        }
        const calories = homepage.recommendation.getByText(/^Calories per slice: \d+$/);
        await expect(calories).toBeVisible();
        const text = await calories.innerText();
        expect(Number(text.split(':')[1]), text).toBeLessThanOrEqual(restrictions.maxCaloriesPerSlice);
    });
});
