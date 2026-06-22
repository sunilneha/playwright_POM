const { test } = require('@playwright/test');
const LoginPage = require('./Pages/LoginPage');
const InventoryPage = require('./Pages/InventoryPage');
const CartPage = require('./Pages/CartPage');

test('Verify Cart Items', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );

    await inventoryPage.addProductToCart(
        'Sauce Labs Backpack'
    );

    await inventoryPage.addProductToCart(
        'Sauce Labs Bike Light'
    );

    await inventoryPage.openCart();

    // Verify Total Items
    await cartPage.verifyCartItemCount(2);

    // Verify Product Names
    await cartPage.verifyProductInCart(
        'Sauce Labs Backpack'
    );

    await cartPage.verifyProductInCart(
        'Sauce Labs Bike Light'
    );

    // Checkout
    await cartPage.clickCheckout();
});