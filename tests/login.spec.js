const { test, expect } = require('@playwright/test');
const LoginPage = require('./Pages/LoginPage');
const InventoryPage=require('./Pages/InventoryPage')

test('Login to Swag Labs', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );

    await expect(page).toHaveURL(/inventory/);
});