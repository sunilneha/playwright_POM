const { test } = require('@playwright/test');

const LoginPage = require('./Pages/LoginPage');
const InventoryPage = require('./Pages/InventoryPage');
const CartPage = require('./Pages/CartPage');
const CheckoutPage = require('./Pages/CheckoutPage');
const CheckoutOverviewPage = require('./Pages/CheckoutOverviewPage');

test('Complete Checkout Flow', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const checkoutOverviewPage = new CheckoutOverviewPage(page);

    // Login
    await loginPage.navigateToLoginPage();
    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );

    // Add Products
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');

    // Open Cart
    await inventoryPage.openCart();

    // Verify Cart
    await cartPage.verifyCartItemCount(2);

    // Checkout
    await cartPage.clickCheckout();

    // Fill Customer Details
    await checkoutPage.fillCheckoutInformation(
        'Sunil',
        'Singh',
        '201306'
    );

    await checkoutPage.clickContinue();

    // Verify URL
    await page.waitForURL('**/checkout-step-two.html');

    // Verify Products
    await checkoutOverviewPage.verifyProductCount(2);

    await checkoutOverviewPage.verifyProductPresent(
        'Sauce Labs Backpack'
    );

    await checkoutOverviewPage.verifyProductPresent(
        'Sauce Labs Bike Light'
    );

    // Verify Summary
    await checkoutOverviewPage.verifyPaymentInformation(
        'SauceCard'
    );

    await checkoutOverviewPage.verifyShippingInformation(
        'Free Pony Express Delivery'
    );

    // Verify Total
    await checkoutOverviewPage.verifyTotalAmount(
        '$43.18'
    );

    // Finish Order
    await checkoutOverviewPage.clickFinish();
});