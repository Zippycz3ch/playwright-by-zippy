import { test, expect } from '@playwright/test';
import { allureSeverity } from '../allure';

test('Requests a pizza with Playwright locators directly', allureSeverity('blocker', { layer: 'e2e', epic: 'Ordering', feature: 'Pizza recommendation', story: 'Recommend a pizza' }), async ({ page }) => {
    await test.step('Open the homepage', async () => {
        await page.goto('/');
    });
    await test.step('Click "Pizza, Please!" to request a recommendation', async () => {
        await page.getByRole('button', { name: 'Pizza, Please!' }).click();
    });

    await expect(page.getByRole('heading', { name: 'Our recommendation:' }), 'Heading "Our recommendation:" is visible').toBeVisible();
});

test.describe('Mobile homepage', () => {
    test.use({ viewport: { width: 375, height: 667 } });

    test('Shows navigation and the pizza action on a narrow viewport', allureSeverity('normal', { layer: 'e2e', epic: 'Storefront', feature: 'Homepage', story: 'Responsive layout' }), async ({ page }) => {
        await test.step('Open the homepage', async () => {
            await page.goto('/');
        });

        await test.step('Verify the mobile layout', async () => {
            await expect(page, 'Page title is "QuickPizza"').toHaveTitle('QuickPizza');
            await expect(page.getByRole('link', { name: 'Login' }), 'Login link is visible').toBeVisible();
            await expect(page.getByRole('button', { name: 'Pizza, Please!' }), '"Pizza, Please!" button is visible').toBeVisible();
        });
    });
});
