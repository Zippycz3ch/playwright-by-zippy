import { test } from '@playwright/test';
import { apiToken } from '../../../interface/api/common/accounts';
import { getDoughs } from '../../../interface/api/ep/doughs/getDoughs';
import { allureSeverity } from '../../allure';

test('GET /api/doughs returns the authenticated dough catalog', { tag: '@api', ...allureSeverity('normal', { layer: 'integration', epic: 'Ordering', feature: 'Dough catalog', story: 'List doughs' }) }, async () => {
    await getDoughs(apiToken);
});