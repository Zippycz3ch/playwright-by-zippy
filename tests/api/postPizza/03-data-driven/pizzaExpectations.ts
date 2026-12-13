import { expect } from '@playwright/test';
import type { PizzaRestrictions } from '../../../../interface/api/models/PizzaRestrictions';
import type { PizzaResponse } from '../../../../interface/api/models/PizzaResponse';
import type { SeverityLevel } from '../../../allure';
import { expectCaloriesAtMost, expectToppingCount } from '../pizzaAssertions';

interface PizzaTestCase {
    name: string;
    severity: SeverityLevel;
    restrictions?: PizzaRestrictions;
    validate?: (data: PizzaResponse) => void;
}

export const pizzaExpectations: PizzaTestCase[] = [
    { name: 'Basic - no restrictions', severity: 'blocker' },
    {
        name: 'Vegetarian pizza',
        severity: 'critical',
        restrictions: { mustBeVegetarian: true },
        validate: ({ vegetarian, pizza }) => {
            expect(vegetarian, 'Recommendation must be marked as vegetarian').toBe(true);
            for (const ingredient of pizza.ingredients) {
                expect(ingredient.vegetarian, `${ingredient.name} should be vegetarian`).toBe(true);
            }
        }
    },
    {
        name: 'Calorie restriction',
        severity: 'normal',
        restrictions: { maxCaloriesPerSlice: 600, minNumberOfToppings: 1 },
        validate: (recommendation) => expectCaloriesAtMost(recommendation, 600)
    },
    {
        name: 'Topping count parameters',
        severity: 'normal',
        restrictions: { minNumberOfToppings: 1, maxNumberOfToppings: 1 },
        validate: ({ pizza }) => expectToppingCount(pizza.ingredients, 1, 1)
    },
    {
        name: 'Excluded ingredients',
        severity: 'critical',
        restrictions: { excludedIngredients: ['Bacon', 'Mushrooms'] },
        validate: ({ pizza }) => {
            for (const name of ['Bacon', 'Mushrooms']) {
                expect(pizza.ingredients.map(ingredient => ingredient.name), `Pizza must exclude ${name}`).not.toContain(name);
            }
        }
    },
    {
        name: 'Excluded tools',
        severity: 'normal',
        restrictions: { excludedTools: ['Knife'] },
        validate: ({ pizza }) => expect(pizza.tool, 'Recommended tool must not be Knife').not.toBe('Knife')
    },
    {
        name: 'Combined restrictions',
        severity: 'critical',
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
            expect(vegetarian, 'Recommendation must be marked as vegetarian').toBe(true);
            for (const ingredient of pizza.ingredients) {
                expect(ingredient.vegetarian, `${ingredient.name} should be vegetarian`).toBe(true);
            }
            expectCaloriesAtMost(recommendation, 800);
            expect(pizza.tool, 'Recommended tool must not be Knife').not.toBe('Knife');
            expect(pizza.ingredients.map(ingredient => ingredient.name), 'Pizza must exclude Mushrooms').not.toContain('Mushrooms');
            expectToppingCount(pizza.ingredients, 1, 4);
        }
    }
];
