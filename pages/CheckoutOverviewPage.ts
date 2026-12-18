
import { Page, Locator, expect } from '@playwright/test';

export class CheckoutOverviewPage {
  productName: Locator;
  productQuantity: Locator;
  subtotal: Locator;
  finishButton: Locator;

  constructor(private page: Page) {
    this.productName = page.locator('.cart_item .inventory_item_name');
    this.productQuantity = page.locator('.cart_quantity');
    this.subtotal = page.locator('.summary_subtotal_label');
    this.finishButton = page.locator('#finish');
  }

  async verifyProduct(name: string) {
    await expect(this.productName).toHaveText(name);
  }

  async verifyQuantity(quantity: number) {
    await expect(this.productQuantity).toHaveText(String(quantity));
  }

  async verifySubtotal(price: string) {
    await expect(this.subtotal).toHaveText(`Item total: $${price}`);
  }

  async finish() {
    await this.finishButton.click();
  }
}
