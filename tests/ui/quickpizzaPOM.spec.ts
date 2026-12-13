import { test, expect } from '../fixtures/quickpizza';

test.describe('Homepage with a page object', () => {
    test.beforeEach(async ({ homepage }) => {
        await homepage.navigate();
    });

    test('Shows branding, headings, and the pizza action', async ({ page, homepage }) => {
        await expect(page).toHaveTitle('QuickPizza');
        await expect(homepage.logo).toBeVisible();
        await expect(homepage.brand).toBeVisible();
        await expect(homepage.mainHeading).toBeVisible();
        await expect(homepage.subheading).toBeVisible();
        await expect(homepage.pizzaButton).toBeVisible();
    });

    test('Shows a pizza quote', async ({ homepage }) => {
        await expect(homepage.quote).toBeVisible();
    });
});
