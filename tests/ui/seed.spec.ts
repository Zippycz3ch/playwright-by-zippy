import { test, expect } from '@playwright/test';
import { allureSeverity } from '../allure';

test('seed', allureSeverity('trivial', { layer: 'e2e', epic: 'Storefront', feature: 'Homepage', story: 'Smoke check' }), async ({ page }) => {
    await test.step('Open the homepage', async () => {
        await page.goto('/');
    });
    await expect(page, 'Page title is "QuickPizza"').toHaveTitle('QuickPizza');
});
