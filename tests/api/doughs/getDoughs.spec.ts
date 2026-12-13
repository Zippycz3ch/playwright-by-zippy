import { test } from '@playwright/test';
import { apiToken } from '../../../interface/api/common/accounts';
import { getDoughs } from '../../../interface/api/ep/doughs/getDoughs';

test('GET /api/doughs returns the authenticated dough catalog', { tag: '@api' }, async () => {
    await getDoughs(apiToken);
});