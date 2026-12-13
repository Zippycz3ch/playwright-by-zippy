import { test } from '@playwright/test';
import { apiToken } from '../../../../interface/api/common/accounts';
import { postPizza } from '../../../../interface/api/ep/pizza/postPizza';
import { allureSeverity } from '../../../allure';

test('POST /api/pizza returns a recommendation (helper)', { tag: '@api', ...allureSeverity('blocker', { layer: 'integration', epic: 'Ordering', feature: 'Pizza recommendation', story: 'Recommend a pizza' }) }, async () => {
    await postPizza(apiToken);
});
