import { test } from '@playwright/test';
import { apiToken } from '../../../../interface/api/common/accounts';
import { postPizza } from '../../../../interface/api/ep/pizza/postPizza';
import { pizzaExpectations } from './pizzaExpectations';

test.describe('POST /api/pizza - Data Driven', { tag: '@api' }, () => {
    for (const { name, restrictions, validate } of pizzaExpectations) {
        test(name, async () => {
            const pizza = await postPizza(apiToken, restrictions);
            if (validate) {
                await test.step('Verify response matches expectations', () => validate(pizza));
            }
        });
    }
});
