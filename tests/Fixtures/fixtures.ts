import { test as base } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { CheckoutPage } from '../Pages/CheckoutPage';

type MyFixtures = {
  homePage: HomePage;
  checkoutPage: CheckoutPage;
};
export const test = base.extend<MyFixtures>({
  homePage: async ({ page }, use) => { //Playwright se browser ka page maanga
    const hp = new HomePage(page); //HomePage ka object banaya us page ke saath
    await hp.goto();
    await use(hp);
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

export { expect } from '@playwright/test';