
import { Page, Locator, expect } from '@playwright/test';

export class CheckoutCompletePage {
  successMessage: Locator;

  constructor(private page: Page) {
    this.successMessage = page.locator('.complete-header');
  }

  async verifyOrderCompleted() {
    await expect(this.page).toHaveURL(/checkout-complete\.html/);

    await expect(this.successMessage).toHaveText(
      'Thank you for your order!'
    );
  }
}
