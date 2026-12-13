import { test, expect } from '@playwright/test';

test('Requests a pizza with Playwright locators directly', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Pizza, Please!' }).click();

    await expect(page.getByRole('heading', { name: 'Our recommendation:' })).toBeVisible();
});

test.describe('Mobile homepage', () => {
    test.use({ viewport: { width: 375, height: 667 } });

    test('Shows navigation and the pizza action on a narrow viewport', async ({ page }) => {
        await page.goto('/');

        await expect(page).toHaveTitle('QuickPizza');
        await expect(page.getByRole('link', { name: 'Login' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Pizza, Please!' })).toBeVisible();
    });
});
