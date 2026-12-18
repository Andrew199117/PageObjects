
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  userNameInput: Locator;
  passwordInput: Locator;
  loginButton: Locator;
  errorMessage: Locator;

  constructor(private page: Page) {
    this.userNameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async goTo() {
    await this.page.goto('/');
  }

  async logIn(name: string, password: string) {
    await this.userNameInput.fill(name);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async open() {
    await this.goTo();
  }

  async login(name: string, password: string) {
    await this.logIn(name, password);
  }

  async verifyLoginError(message: string) {
    await expect(this.errorMessage).toContainText(message);
  }
}
