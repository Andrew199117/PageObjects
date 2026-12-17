import { test, expect } from '@playwright/test';
import { PageFactory } from '../pages/PageFactory';

test('successful login', async ({ page }) => {
    const loginPage = PageFactory.login(page);
    const inventoryPage = PageFactory.inventory(page);

    await loginPage.goTo();

    await loginPage.logIn('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.pageHeader).toBeVisible();
    await expect(inventoryPage.pageHeader).toHaveText('Products');
});