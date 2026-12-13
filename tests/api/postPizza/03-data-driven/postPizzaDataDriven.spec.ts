import { test } from '@playwright/test';
import { apiToken } from '../../../../interface/api/common/accounts';
import { postPizza } from '../../../../interface/api/ep/pizza/postPizza';
import { allureBehavior, allureSeverity } from '../../../allure';
import { pizzaExpectations } from './pizzaExpectations';

test.describe('POST /api/pizza - Data Driven', { tag: '@api', ...allureBehavior({ layer: 'integration', epic: 'Ordering', feature: 'Pizza recommendation', story: 'Recommendation restrictions' }) }, () => {
    for (const { name, severity, restrictions, validate } of pizzaExpectations) {
        test(name, allureSeverity(severity), async () => {
            const pizza = await postPizza(apiToken, restrictions);
            if (validate) {
                await test.step(`Expect recommendation to satisfy: ${name}`, () => validate(pizza));
            }
        });
    }
});
