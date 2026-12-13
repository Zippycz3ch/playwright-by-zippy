import { expect } from '@playwright/test';
import type { Ingredient, PizzaResponse } from '../../../interface/api/models/PizzaResponse';

export function expectCaloriesAtMost({ calories, pizza }: PizzaResponse, limit: number): void {
    const ingredientCalories = pizza.ingredients.reduce((total, ingredient) => total + ingredient.caloriesPerSlice, 0);
    expect(calories, 'Reported calories must match the sum of ingredients').toBe(ingredientCalories);
    expect(ingredientCalories, 'Total calories per slice').toBeLessThanOrEqual(limit);
}

export function expectToppingCount(ingredients: Ingredient[], min: number, max: number): void {
    // QuickPizza adds one oil, tomato, and mozzarella before any toppings.
    const count = ingredients.length - 3;
    const names = ingredients.map(ingredient => ingredient.name).join(', ');
    const message = `Expected ${min}-${max} toppings, got ${count}. Ingredients: [${names}]`;

    expect(count, message).toBeGreaterThanOrEqual(min);
    expect(count, message).toBeLessThanOrEqual(max);
}
