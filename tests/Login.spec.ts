// @ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from "../pages/LoginOage";
import { InventoryPage } from "../pages/InventoryPage";

test('successfull login', async ({ page }) => {
 const loginPage = new LoginPage(page);
 const inventoryPage = new InventoryPage(page)
 await loginPage.goTo();
 await loginPage.logIn('user.standard.username','users.standard.password');
 await expect(page).toHaveURL(/inventory/);
 await expect(inventoryPage.pageHeader).toBeVisible();
 await expect(inventoryPage.pageHeader).toHaveText("Products");
});
