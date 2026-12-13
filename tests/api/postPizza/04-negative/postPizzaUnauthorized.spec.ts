import { test } from '@playwright/test';
import { expectPizzaUnauthorized } from '../../../../interface/api/ep/pizza/postPizza';
import type { PizzaRestrictions } from '../../../../interface/api/models/PizzaRestrictions';
import { allureBehavior, allureSeverity } from '../../../allure';

const cases: { name: string; restrictions?: PizzaRestrictions }[] = [
    { name: 'No credentials - no restrictions' },
    { name: 'No credentials - with vegetarian restriction', restrictions: { mustBeVegetarian: true } },
    { name: 'No credentials - with calorie restriction', restrictions: { maxCaloriesPerSlice: 300 } }
];

test.describe('POST /api/pizza - Unauthorized (401)', { tag: '@api', ...allureBehavior({ layer: 'integration', epic: 'Ordering', feature: 'Pizza recommendation', story: 'API authorization' }) }, () => {
    for (const { name, restrictions } of cases) {
        test(name, allureSeverity('blocker'), async () => {
            await expectPizzaUnauthorized(restrictions);
        });
    }
});
