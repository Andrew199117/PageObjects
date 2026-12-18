
import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  private cartItems: Locator;
  private checkoutButton: Locator;

  constructor(private page: Page) {
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('#checkout');
  }

  private product(name: string): Locator {
    return this.cartItems.filter({
      has: this.page.locator('.inventory_item_name', {
        hasText: name,
      }),
    });
  }

  async verifyProduct(name: string) {
    await expect(this.product(name)).toBeVisible();
  }

  async verifyProductRemoved(name: string) {
    await expect(this.product(name)).toHaveCount(0);
  }

  async removeProduct(name: string) {
    await this.product(name)
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async verifyItemsCount(count: number) {
    await expect(this.cartItems).toHaveCount(count);
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
