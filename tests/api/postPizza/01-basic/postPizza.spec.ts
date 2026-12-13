import { test } from '@playwright/test';
import { apiToken } from '../../../../interface/api/common/accounts';
import { postPizza } from '../../../../interface/api/ep/pizza/postPizza';

test('POST /api/pizza returns a recommendation (helper)', { tag: '@api' }, async () => {
    await postPizza(apiToken);
});
