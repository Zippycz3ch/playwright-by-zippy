import { expect, type Page } from '@playwright/test';
import type { CreateUserRequest } from '../api/models/UserData';

export class QuickPizzaLoginPage {
    constructor(private readonly page: Page) {}

    navigate() {
        return this.page.goto('/login');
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

    async signIn({ username, password }: CreateUserRequest) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.signInButton.click();
    }

    async expectSignedIn() {
        await expect(this.ratingsHeading).toBeVisible();
        await expect(this.logoutButton).toBeVisible();
    }
}
