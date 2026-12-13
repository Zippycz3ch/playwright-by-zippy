import { expect, type Page } from '@playwright/test';
import type { CreateUserRequest } from '../api/models/UserData';
import { uiStep } from './step';

export class QuickPizzaLoginPage {
    constructor(private readonly page: Page) {}

    navigate() {
        return uiStep('Open the login page', () => this.page.goto('/login'));
    }

    returnToHomepage() {
        return uiStep('Return to the homepage via "Back to main page"', () => this.backToMainPage.click());
    }

    get usernameInput() {
        return this.page.getByLabel(/^Username\b/);
    }

    get passwordInput() {
        return this.page.getByLabel(/^Password\b/);
    }

    get signInButton() {
        return this.page.getByRole('button', { name: 'Sign in' });
    }

    get loginHeading() {
        return this.page.getByRole('heading', { name: 'QuickPizza User Login' });
    }

    get backToMainPage() {
        return this.page.getByRole('link', { name: 'Back to main page' });
    }

    get helpText() {
        return this.page.getByText(/Tip: You can create a new user via the/);
    }

    get ratingsHeading() {
        return this.page.getByRole('heading', { name: 'Your Pizza Ratings:' });
    }

    get ratings() {
        return this.page.getByRole('listitem').filter({ hasText: /^Rating ID:/ });
    }

    get clearRatingsButton() {
        return this.page.getByRole('button', { name: 'Clear Ratings' });
    }

    get logoutButton() {
        return this.page.getByRole('button', { name: 'Logout' });
    }

    get unauthorizedMessage() {
        return this.page.getByText('Login failed: Unauthorized', { exact: true });
    }

    signIn({ username, password }: CreateUserRequest) {
        return uiStep('Sign in with username and password', async () => {
            await this.usernameInput.fill(username);
            await this.passwordInput.fill(password);
            await this.signInButton.click();
        });
    }

    expectSignedIn() {
        return uiStep('Verify the user is signed in', async () => {
            await expect(this.ratingsHeading, 'Profile shows the "Your Pizza Ratings:" heading').toBeVisible();
            await expect(this.logoutButton, 'Profile shows the Logout button').toBeVisible();
        });
    }
}
