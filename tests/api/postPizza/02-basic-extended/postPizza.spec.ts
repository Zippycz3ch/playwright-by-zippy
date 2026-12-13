import { test, expect } from '@playwright/test';
import { apiToken } from '../../../../interface/api/common/accounts';
import { postPizza } from '../../../../interface/api/ep/pizza/postPizza';
import { allureBehavior, allureSeverity } from '../../../allure';
import { expectCaloriesAtMost, expectToppingCount } from '../pizzaAssertions';

test.describe('POST /api/pizza - Restrictions', { tag: '@api', ...allureBehavior({ layer: 'integration', epic: 'Ordering', feature: 'Pizza recommendation', story: 'Recommendation restrictions' }) }, () => {
    test('Creates a vegetarian pizza', allureSeverity('critical'), async () => {
        const { pizza, vegetarian } = await postPizza(apiToken, { mustBeVegetarian: true });
        expect(vegetarian, 'Recommendation must be marked as vegetarian').toBe(true);
        for (const ingredient of pizza.ingredients) {
            expect(ingredient.vegetarian, `${ingredient.name} should be vegetarian`).toBe(true);
        }
    });

    test('Limits the total calories per slice', allureSeverity('normal'), async () => {
        const maxCaloriesPerSlice = 600;
        const recommendation = await postPizza(apiToken, { maxCaloriesPerSlice, minNumberOfToppings: 1 });
        expectCaloriesAtMost(recommendation, maxCaloriesPerSlice);
    });

    test('Returns exactly one topping when both limits are one', allureSeverity('normal'), async () => {
        const { pizza } = await postPizza(apiToken, { minNumberOfToppings: 1, maxNumberOfToppings: 1 });
        expectToppingCount(pizza.ingredients, 1, 1);
    });

    test('Excludes ingredients by their catalog names', allureSeverity('critical'), async () => {
        const excludedIngredients = ['Bacon', 'Mushrooms'];
        const { pizza } = await postPizza(apiToken, { excludedIngredients });
        for (const name of excludedIngredients) {
            expect(pizza.ingredients.map(ingredient => ingredient.name), `Pizza must exclude ${name}`).not.toContain(name);
        }
    });

    test('Excludes tools by their catalog names', allureSeverity('normal'), async () => {
        const excludedTools = ['Knife'];
        const { pizza } = await postPizza(apiToken, { excludedTools });
        expect(excludedTools, 'Recommended tool must not be excluded').not.toContain(pizza.tool);
    });

    test('Applies combined restrictions', allureSeverity('critical'), async () => {
        const restrictions = {
            maxCaloriesPerSlice: 800,
            mustBeVegetarian: true,
            excludedIngredients: ['Mushrooms'],
            excludedTools: ['Knife'],
            minNumberOfToppings: 1,
            maxNumberOfToppings: 4
        };
        const recommendation = await postPizza(apiToken, restrictions);
        const { pizza, vegetarian } = recommendation;
        expect(vegetarian, 'Recommendation must be marked as vegetarian').toBe(true);
        for (const ingredient of pizza.ingredients) {
            expect(ingredient.vegetarian, `${ingredient.name} should be vegetarian`).toBe(true);
        }
        expectCaloriesAtMost(recommendation, restrictions.maxCaloriesPerSlice);
        expect(restrictions.excludedTools, 'Recommended tool must not be excluded').not.toContain(pizza.tool);
        expect(pizza.ingredients.map(ingredient => ingredient.name), 'Pizza must exclude Mushrooms').not.toContain('Mushrooms');
        expectToppingCount(pizza.ingredients, restrictions.minNumberOfToppings, restrictions.maxNumberOfToppings);
    });
});
