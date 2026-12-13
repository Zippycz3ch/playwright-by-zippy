import { allureBehavior, allureSeverity } from '../allure';
import { test, expect } from '../fixtures/quickpizza';

test.describe('Navigation and footer', allureBehavior({ layer: 'e2e', epic: 'Storefront', feature: 'Navigation' }), () => {
    test('Shows footer information and links', allureSeverity('minor', { story: 'Footer' }), async ({ homepage }) => {
        await homepage.navigate();

        await test.step('Verify the footer content', async () => {
            await expect(homepage.footerText, 'Footer credits QuickPizza Labs').toBeVisible();
            await expect(homepage.visitorId, 'Footer shows the WebSocket visitor ID').toBeVisible();
            await expect(homepage.adminLink, 'Footer shows the admin link').toBeVisible();
            await expect(homepage.githubLink, 'Footer shows the GitHub link').toBeVisible();
            await expect(homepage.githubLink, 'GitHub link points to grafana/quickpizza').toHaveAttribute('href', 'https://github.com/grafana/quickpizza');
        });
    });

    test('Navigates to the admin page through the footer', allureSeverity('minor', { story: 'Footer' }), async ({ page, homepage }) => {
        await homepage.navigate();
        await homepage.openAdminPage();

        await test.step('Verify the admin page is displayed', async () => {
            await expect(page, 'Browser is on the /admin page').toHaveURL('/admin');
            await expect(page.getByRole('heading', { name: 'QuickPizza Administration' }), 'Heading "QuickPizza Administration" is visible').toBeVisible();
        });
    });

    test('Navigates back to the homepage from login', allureSeverity('minor', { story: 'Page navigation' }), async ({ page, homepage, loginPage }) => {
        await loginPage.navigate();
        await loginPage.returnToHomepage();

        await test.step('Verify the homepage is displayed', async () => {
            await expect(page, 'Browser is on the / page').toHaveURL('/');
            await expect(homepage.mainHeading, 'Homepage main heading is visible').toBeVisible();
        });
    });
});
