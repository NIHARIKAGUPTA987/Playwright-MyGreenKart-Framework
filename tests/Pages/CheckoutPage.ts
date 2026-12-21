import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async applyPromo(code: string) {
    await this.page.locator('.promoCode').fill(code);
    await this.page.locator('.promoBtn').click();
    await expect(this.page.locator('.promoInfo')).toBeVisible({ timeout: 10000 });
    return this.page.locator('.promoInfo').innerText();
  }

  async totals() {
    return {
      total: parseInt(await this.page.locator('.totAmt').innerText()),
      discount: await this.page.locator('.discountPerc').innerText(),
      discounted: await this.page.locator('.discountAmt').innerText()
    };
  }

  async placeOrder() {
    await this.page.getByRole('button', { name: /Place Order/i }).click();
  }

  async selectCountry(country: string) {
    await this.page.locator('select').selectOption({ label: country });
  }

  async agree() {
    await this.page.locator('.chkAgree').check();
  }

  async proceed() {
    await this.page.getByRole('button', { name: /^Proceed$/ }).click();
  }
}