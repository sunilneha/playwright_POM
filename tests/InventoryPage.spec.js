const { test } = require('@playwright/test');
const LoginPage = require('./Pages/LoginPage');
const InventoryPage = require('./Pages/InventoryPage');

test('Login Test and Add Product to Car', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.verifyLoginSuccess();
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
     // Verify Cart Count
   // await expect(inventoryPage.cartBadge).toHaveText('1')
});