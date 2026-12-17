// @ts-check
import { test, expect } from '@playwright/test';
import { PageFactory } from "../pages/PageFactory";
test('successfull login', async ({ page }) => {
 const loginPage = PageFactory.login(page);
 const inventoryPage = PageFactory.inventory(page)
 await loginPage.goTo();
 await loginPage.logIn('user.standard.username','users.standard.password');
 await expect(page).toHaveURL(/inventory/);
 await expect(inventoryPage.pageHeader).toBeVisible();
 await expect(inventoryPage.pageHeader).toHaveText("Products");
});