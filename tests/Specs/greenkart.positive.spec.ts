import { test, expect } from '../Fixtures/fixtures';
import data from '../TestData/testData.json';

test('@positive valid search filters product', async ({ homePage }) => {
  await homePage.search(data.validSearch);
  await expect(homePage.products()).toHaveCount(1);
  await expect(homePage.products().first()).toContainText(data.validSearch);
});

test('@positive add multiple items verify cart total', async ({ homePage }) => {
  for (const p of data.products) {
    await homePage.addProduct(p.name, p.qty);
  }
  expect(await homePage.cartSummary()).toEqual(data.expectedCart);
});

test('@positive E2E order with valid promo', async ({ page, homePage, checkoutPage }) => {
  await homePage.search(data.e2e.product);
  await homePage.addProduct(data.e2e.product, data.e2e.qty);
  await homePage.proceedToCheckout();

  expect(await checkoutPage.applyPromo(data.promo.valid))
    .toMatch(/Code applied/i);

  expect(await checkoutPage.totals()).toEqual({
    total: data.e2e.total,
    discount: data.e2e.discount,
    discounted: data.e2e.discounted
  });

  await checkoutPage.placeOrder();
  await checkoutPage.selectCountry(data.e2e.country);
  await checkoutPage.agree();
  await checkoutPage.proceed();

  await expect(page.locator('.wrapperTwo'))
    .toContainText(/order has been placed successfully/i);
});

test('@positive partial search shows multiple products', async ({ homePage }) => {
  await homePage.search(data.partialSearch);
  expect(await homePage.products().count()).toBeGreaterThan(1);
});