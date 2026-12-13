import { test } from '@playwright/test';
import { getQuotes } from '../../../interface/api/ep/quotes/getQuotes';

test('GET /api/quotes returns quotes without credentials', { tag: '@api' }, async () => {
    await getQuotes();
});
