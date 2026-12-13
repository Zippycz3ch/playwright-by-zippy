import { expect } from '@playwright/test';
import type { PizzaRestrictions } from '../../../../interface/api/models/PizzaRestrictions';
import type { PizzaResponse } from '../../../../interface/api/models/PizzaResponse';
import { expectCaloriesAtMost, expectToppingCount } from '../pizzaAssertions';

interface PizzaTestCase {
    name: string;
    restrictions?: PizzaRestrictions;
    validate?: (data: PizzaResponse) => void;
}

export const pizzaExpectations: PizzaTestCase[] = [
    { name: 'Basic - no restrictions' },
    {
        name: 'Vegetarian pizza',
        restrictions: { mustBeVegetarian: true },
        validate: ({ vegetarian, pizza }) => {
            expect(vegetarian).toBe(true);
            for (const ingredient of pizza.ingredients) {
                expect(ingredient.vegetarian, `${ingredient.name} should be vegetarian`).toBe(true);
            }
        }
    },
    {
        name: 'Calorie restriction',
        restrictions: { maxCaloriesPerSlice: 600, minNumberOfToppings: 1 },
        validate: (recommendation) => expectCaloriesAtMost(recommendation, 600)
    },
    {
        name: 'Topping count parameters',
        restrictions: { minNumberOfToppings: 1, maxNumberOfToppings: 1 },
        validate: ({ pizza }) => expectToppingCount(pizza.ingredients, 1, 1)
    },
    {
        name: 'Excluded ingredients',
        restrictions: { excludedIngredients: ['Bacon', 'Mushrooms'] },
        validate: ({ pizza }) => {
            for (const name of ['Bacon', 'Mushrooms']) {
                expect(pizza.ingredients.map(ingredient => ingredient.name)).not.toContain(name);
            }
        }
    },
    {
        name: 'Excluded tools',
        restrictions: { excludedTools: ['Knife'] },
        validate: ({ pizza }) => expect(pizza.tool).not.toBe('Knife')
    },
    {
        name: 'Combined restrictions',
        restrictions: {
            maxCaloriesPerSlice: 800,
            mustBeVegetarian: true,
            excludedIngredients: ['Mushrooms'],
            excludedTools: ['Knife'],
            minNumberOfToppings: 1,
            maxNumberOfToppings: 4
        },
        validate: (recommendation) => {
            const { pizza, vegetarian } = recommendation;
            expect(vegetarian).toBe(true);
            for (const ingredient of pizza.ingredients) {
                expect(ingredient.vegetarian, `${ingredient.name} should be vegetarian`).toBe(true);
            }
            expectCaloriesAtMost(recommendation, 800);
            expect(pizza.tool).not.toBe('Knife');
            expect(pizza.ingredients.map(ingredient => ingredient.name)).not.toContain('Mushrooms');
            expectToppingCount(pizza.ingredients, 1, 4);
        }
    }
];
