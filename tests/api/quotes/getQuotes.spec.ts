import { test } from '@playwright/test';
import { getQuotes } from '../../../interface/api/ep/quotes/getQuotes';
import { allureSeverity } from '../../allure';

test('GET /api/quotes returns quotes without credentials', { tag: '@api', ...allureSeverity('trivial', { layer: 'integration', epic: 'Storefront', feature: 'Homepage', story: 'Pizza quotes' }) }, async () => {
    await getQuotes();
});
