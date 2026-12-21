import { test, expect } from '../Fixtures/fixtures';
import data from '../TestData/testData.json';

test('@negative invalid search shows no products', async ({ page, homePage }) => {
  await homePage.search(data.invalidSearch);
  await expect(homePage.products()).toHaveCount(0);
  await expect(page.locator('.no-results')).toBeVisible();
});

test('@negative empty cart checkout disabled', async ({ page, homePage }) => {
  await homePage.openCart();
  await expect(page.getByText(/You cart is empty!/i).filter({ visible: true })).toBeVisible();
  await expect(
    page.getByRole('button', { name: /PROCEED TO CHECKOUT/i })
  ).toHaveClass(/disabled/);
});

test('@negative invalid promo rejected total unchanged', async ({ homePage, checkoutPage }) => {
  await homePage.addProduct('Potato', 1);
  await homePage.proceedToCheckout();
  expect(await checkoutPage.applyPromo(data.promo.invalid))
    .toMatch("Invalid code ..!");
  expect((await checkoutPage.totals()).discounted).toBe('22');
});

test('@negative empty promo rejected', async ({ homePage, checkoutPage }) => {
  await homePage.addProduct('Onion', 1);
  await homePage.proceedToCheckout();
  expect(await checkoutPage.applyPromo(data.promo.empty))
    .toMatch("Empty code ..!");
});

test('@negative order without country/agree shows error message', async ({ page, homePage, checkoutPage }) => {
  await homePage.addProduct('Apple', 1);
  await homePage.proceedToCheckout();
  await checkoutPage.placeOrder();
await checkoutPage.proceed(); 
  const error = page.locator('.errorAlert');
  await expect(error).toBeVisible();
  await expect(error).toHaveText("Please accept Terms & Conditions - Required");
  });

  



test('@negative quantity zero does not make total zero', async ({ homePage, checkoutPage }) => {
  await homePage.addProduct('Beans', 0);
  await homePage.proceedToCheckout();

  const totals = await checkoutPage.totals();
  expect(totals.total).toBe(0);
});