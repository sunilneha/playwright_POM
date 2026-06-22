const { test } = require('@playwright/test');
const LoginPage = require('./Pages/LoginPage');
const InventoryPage = require('./Pages/InventoryPage');
const CartPage = require('./Pages/CartPage');
const CheckoutPage = require('./Pages/CheckoutPage');

test('Verify Cart Items', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Login
    await loginPage.navigateToLoginPage();

    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );

    // Add Products
    await inventoryPage.addProductToCart(
        'Sauce Labs Backpack'
    );

    await inventoryPage.addProductToCart(
        'Sauce Labs Bike Light'
    );

    // Open Cart
    await inventoryPage.openCart();

    // Verify Cart Items
    await cartPage.verifyCartItemCount(2);

    await cartPage.verifyProductInCart(
        'Sauce Labs Backpack'
    );

    await cartPage.verifyProductInCart(
        'Sauce Labs Bike Light'
    );

    // Checkout
    await cartPage.clickCheckout();

    // Enter Customer Details
    await checkoutPage.fillCheckoutInformation(
        'Sunil',
        'Singh',
        '201306'
    );

    await checkoutPage.clickContinue();
});