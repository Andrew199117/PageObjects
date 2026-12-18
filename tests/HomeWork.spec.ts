
import 'dotenv/config';
import { test, expect } from '../fixtures/pages';
import { users } from '../configs/users';

test.describe ('Homework 26 - SauceDemo', () => {

  test('E2E: Complete checkout with one product', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {

    // Step 1: Login as standard_user
    await loginPage.open();
    await loginPage.login(
  users.standard.username,
  users.standard.password
);

    await expect(page).toHaveURL(/inventory\.html/);

    // Step 2: Add two products to cart
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.addProduct('Sauce Labs Bike Light');

    await inventoryPage.verifyCartCount(2);

    // Step 3: Open shopping cart
    await inventoryPage.openCart();

    await expect(page).toHaveURL(/cart\.html/);

    // Step 4: Verify both products in cart
    await cartPage.verifyProduct('Sauce Labs Backpack');
    await cartPage.verifyProduct('Sauce Labs Bike Light');
    await cartPage.verifyItemsCount(2);

    // Step 5: Remove one product
    await cartPage.removeProduct('Sauce Labs Backpack');

    await cartPage.verifyProductRemoved('Sauce Labs Backpack');
    await cartPage.verifyProduct('Sauce Labs Bike Light');
    await cartPage.verifyItemsCount(1);

    // Step 6: Proceed to checkout
    await cartPage.checkout();

    await expect(page).toHaveURL(/checkout-step-one\.html/);

    // Step 7: Enter customer information
    await checkoutPage.fillCustomerInformation(
      'John',
      'Doe',
      '12345'
    );

    await checkoutPage.continue();

    // Step 8: Verify order overview
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    await checkoutOverviewPage.verifyProduct('Sauce Labs Bike Light');
    await checkoutOverviewPage.verifyQuantity(1);
    await checkoutOverviewPage.verifySubtotal('9.99');

    // Step 9: Complete checkout
    await checkoutOverviewPage.finish();

    // Step 10: Verify successful order
    await checkoutCompletePage.verifyOrderCompleted();
  });

  
test('Negative: locked_out_user cannot login', async ({
  page,
  loginPage,
}) => {
  await loginPage.open();

  await loginPage.login(
    users.locked.username,
    users.locked.password
  );

  await loginPage.verifyLoginError(
    'Sorry, this user has been locked out.'
  );

  await expect(page).toHaveURL('https://www.saucedemo.com/');
});
});