import { test as base } from '@playwright/test';
import { QuickPizzaHomepage } from '../../interface/ui/homepage';
import { QuickPizzaLoginPage } from '../../interface/ui/loginpage';

export { expect } from '@playwright/test';

export const test = base.extend<{ homepage: QuickPizzaHomepage; loginPage: QuickPizzaLoginPage }>({
    homepage: async ({ page }, use) => {
        await use(new QuickPizzaHomepage(page));
    },
    loginPage: async ({ page }, use) => {
        await use(new QuickPizzaLoginPage(page));
    }
});
