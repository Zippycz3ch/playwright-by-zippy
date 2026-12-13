import { test, expect } from '../fixtures/quickpizza';

test.describe('Navigation and footer', () => {
    test('Shows footer information and links', async ({ homepage }) => {
        await homepage.navigate();

        await expect(homepage.footerText).toBeVisible();
        await expect(homepage.visitorId).toBeVisible();
        await expect(homepage.adminLink).toBeVisible();
        await expect(homepage.githubLink).toBeVisible();
        await expect(homepage.githubLink).toHaveAttribute('href', 'https://github.com/grafana/quickpizza');
    });

    test('Navigates to the admin page through the footer', async ({ page, homepage }) => {
        await homepage.navigate();
        await homepage.adminLink.click();

        await expect(page).toHaveURL('/admin');
        await expect(page.getByRole('heading', { name: 'QuickPizza Administration' })).toBeVisible();
    });

    test('Navigates back to the homepage from login', async ({ page, homepage, loginPage }) => {
        await loginPage.navigate();
        await loginPage.backToMainPage.click();

        await expect(page).toHaveURL('/');
        await expect(homepage.mainHeading).toBeVisible();
    });
});
