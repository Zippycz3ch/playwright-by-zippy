import { allureBehavior, allureSeverity } from '../allure';
import { test, expect } from '../fixtures/quickpizza';

test.describe('Homepage with a page object', allureBehavior({ layer: 'e2e', epic: 'Storefront', feature: 'Homepage' }), () => {
    test.beforeEach(async ({ homepage }) => {
        await homepage.navigate();
    });

    test('Shows branding, headings, and the pizza action', allureSeverity('normal', { story: 'Branding' }), async ({ page, homepage }) => {
        await test.step('Verify the homepage branding and headings', async () => {
            await expect(page, 'Page title is "QuickPizza"').toHaveTitle('QuickPizza');
            await expect(homepage.logo, 'Logo is visible').toBeVisible();
            await expect(homepage.brand, 'QuickPizza brand name is visible').toBeVisible();
            await expect(homepage.mainHeading, 'Main heading is visible').toBeVisible();
            await expect(homepage.subheading, 'Subheading is visible').toBeVisible();
            await expect(homepage.pizzaButton, '"Pizza, Please!" button is visible').toBeVisible();
        });
    });

    test('Shows a pizza quote', allureSeverity('trivial', { story: 'Pizza quotes' }), async ({ homepage }) => {
        await expect(homepage.quote, 'A quoted pizza saying is visible').toBeVisible();
    });
});
