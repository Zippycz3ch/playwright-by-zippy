import { test, expect } from '@playwright/test';
import { apiToken } from '../../../../interface/api/common/accounts';
import { postPizza } from '../../../../interface/api/ep/pizza/postPizza';
import { expectCaloriesAtMost, expectToppingCount } from '../pizzaAssertions';

test.describe('POST /api/pizza - Restrictions', { tag: '@api' }, () => {
    test('Creates a vegetarian pizza', async () => {
        const { pizza, vegetarian } = await postPizza(apiToken, { mustBeVegetarian: true });
        expect(vegetarian).toBe(true);
        for (const ingredient of pizza.ingredients) {
            expect(ingredient.vegetarian, `${ingredient.name} should be vegetarian`).toBe(true);
        }
    });

    test('Limits the total calories per slice', async () => {
        const maxCaloriesPerSlice = 600;
        const recommendation = await postPizza(apiToken, { maxCaloriesPerSlice, minNumberOfToppings: 1 });
        expectCaloriesAtMost(recommendation, maxCaloriesPerSlice);
    });

    test('Returns exactly one topping when both limits are one', async () => {
        const { pizza } = await postPizza(apiToken, { minNumberOfToppings: 1, maxNumberOfToppings: 1 });
        expectToppingCount(pizza.ingredients, 1, 1);
    });

    test('Excludes ingredients by their catalog names', async () => {
        const excludedIngredients = ['Bacon', 'Mushrooms'];
        const { pizza } = await postPizza(apiToken, { excludedIngredients });
        for (const name of excludedIngredients) {
            expect(pizza.ingredients.map(ingredient => ingredient.name)).not.toContain(name);
        }
    });

    test('Excludes tools by their catalog names', async () => {
        const excludedTools = ['Knife'];
        const { pizza } = await postPizza(apiToken, { excludedTools });
        expect(excludedTools).not.toContain(pizza.tool);
    });

    test('Applies combined restrictions', async () => {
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
        expect(vegetarian).toBe(true);
        for (const ingredient of pizza.ingredients) {
            expect(ingredient.vegetarian, `${ingredient.name} should be vegetarian`).toBe(true);
        }
        expectCaloriesAtMost(recommendation, restrictions.maxCaloriesPerSlice);
        expect(restrictions.excludedTools).not.toContain(pizza.tool);
        expect(pizza.ingredients.map(ingredient => ingredient.name)).not.toContain('Mushrooms');
        expectToppingCount(pizza.ingredients, restrictions.minNumberOfToppings, restrictions.maxNumberOfToppings);
    });
});
