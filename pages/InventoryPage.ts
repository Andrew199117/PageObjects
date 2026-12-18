
import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  pageHeader: Locator;
  cartButton: Locator;
  cartBadge: Locator;

  constructor(private page: Page) {
    this.pageHeader = page.locator('[data-test="title"]');
    this.cartButton = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async addProduct(productName: string) {
    const product = this.page
      .locator('.inventory_item')
      .filter({
        has: this.page.locator('.inventory_item_name', {
          hasText: productName,
        }),
      });

    await product
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async verifyCartCount(count: number) {
    await expect(this.cartBadge).toHaveText(String(count));
  }

  async openCart() {
    await this.cartButton.click();
  }
}
