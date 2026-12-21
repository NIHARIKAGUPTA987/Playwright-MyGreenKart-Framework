import { Page, expect } from '@playwright/test';

export class HomePage {
 private page: Page;
  constructor(page: Page) {
this.page = page;
  }

  async goto() {
    await this.page.goto('./');
    await expect(this.page).toHaveTitle(/GreenKart/);
  }

  async search(term: string) {
    await this.page.locator('.search-keyword').fill(term);
    await this.page.waitForTimeout(800);
  }

  products() {
    return this.page.locator('.products .product');
  }

  async addProduct(name: string, qty = 1) {
    const card = this.products().filter({ hasText: name }).first();
    await expect(card).toBeVisible();
    if (qty !== 1) {
      await card.locator('input.quantity').fill(String(qty));
    }
    await card.getByRole('button', { name: /ADD TO CART/i }).click();
  }

  async cartSummary() {
    const info = this.page.locator('.cart-info');
    return {
      items: await info.locator('tr').nth(0).locator('strong').innerText(),
      price: await info.locator('tr').nth(1).locator('strong').innerText()
    };
  }

  async openCart() {
    await this.page.locator('a.cart-icon').click();
  }

  async proceedToCheckout() {
    await this.openCart();
    await this.page.getByRole('button', { name: "PROCEED TO CHECKOUT" }).click();
  }
}