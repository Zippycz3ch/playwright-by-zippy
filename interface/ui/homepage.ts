import type { Page } from '@playwright/test';
import { uiStep } from './step';

export class QuickPizzaHomepage {
    constructor(private readonly page: Page) {}

    navigate() {
        return uiStep('Open the homepage', () => this.page.goto('/'));
    }

    openLoginPage() {
        return uiStep('Open the login page from the header', () => this.loginLink.click());
    }

    openProfilePage() {
        return uiStep('Open the profile page from the header', () => this.profileLink.click());
    }

    openAdminPage() {
        return uiStep('Open the admin page from the footer', () => this.adminLink.click());
    }

    requestRecommendation() {
        return uiStep('Click "Pizza, Please!" to request a recommendation', () => this.pizzaButton.click());
    }

    loveRecommendation() {
        return uiStep('Rate the recommendation with "Love it!"', () => this.loveItButton.click());
    }

    declineRecommendation() {
        return uiStep('Decline the recommendation with "No thanks"', () => this.noThanksButton.click());
    }

    get logo() {
        return this.page.getByRole('link', { name: 'logo' });
    }

    get brand() {
        return this.page.getByRole('paragraph').filter({ hasText: /^QuickPizza$/ });
    }

    get mainHeading() {
        return this.page.getByRole('heading', { name: 'Looking to break out of your pizza routine?' });
    }

    get subheading() {
        return this.page.getByRole('heading', { name: 'QuickPizza has your back!' });
    }

    get loginLink() {
        return this.page.getByRole('link', { name: 'Login', exact: true });
    }

    get profileLink() {
        return this.page.getByRole('link', { name: 'Profile', exact: true });
    }

    get quote() {
        return this.page.getByText(/"[^"]+"/);
    }

    get pizzaButton() {
        return this.page.getByRole('button', { name: 'Pizza, Please!' });
    }

    get recommendation() {
        return this.page.locator('#recommendations');
    }

    get recommendationHeading() {
        return this.recommendation.getByRole('heading', { name: 'Our recommendation:' });
    }

    get recommendedName() {
        return this.recommendation.getByText(/^Name:/);
    }

    get noThanksButton() {
        return this.page.getByRole('button', { name: 'No thanks' });
    }

    get loveItButton() {
        return this.page.getByRole('button', { name: 'Love it!' });
    }

    get ratingResult() {
        return this.page.locator('#rate-result');
    }

    get advancedToggle() {
        return this.page.getByRole('checkbox', { name: 'Advanced', exact: true });
    }

    enableAdvancedOptions() {
        return uiStep('Enable advanced options', async () => {
            if (!(await this.advancedToggle.isChecked())) {
                await this.page.getByText('Advanced', { exact: true }).click();
            }
        });
    }

    get vegetarianCheckbox() {
        return this.page.getByRole('checkbox', { name: 'Must be vegetarian' });
    }

    get excludedTools() {
        return this.page.getByRole('listbox');
    }

    get customPizzaName() {
        return this.page.getByRole('textbox', { name: /Custom Pizza Name/ });
    }

    get maxCalories() {
        return this.advancedNumberInput('Max Calories per Slice');
    }

    get minToppings() {
        return this.advancedNumberInput('Min Number of Toppings');
    }

    get maxToppings() {
        return this.advancedNumberInput('Max Number of Toppings');
    }

    private advancedNumberInput(label: string) {
        // QuickPizza reuses the same input ID for all three labels.
        return this.page.getByText(label, { exact: true }).locator('..').getByRole('spinbutton');
    }

    private get footer() {
        return this.page.getByRole('contentinfo');
    }

    get footerText() {
        return this.footer.getByText(/Made with .* by QuickPizza Labs/);
    }

    get visitorId() {
        return this.footer.getByText(/WebSocket visitor ID:/);
    }

    get adminLink() {
        return this.footer.getByRole('link', { name: 'Click here' });
    }

    get githubLink() {
        return this.footer.getByRole('link', { name: 'GitHub' });
    }
}
