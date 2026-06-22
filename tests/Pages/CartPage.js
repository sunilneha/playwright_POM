const { expect } = require('@playwright/test');

class CartPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.cartItems = page.locator('.cart_item');
        this.checkoutBtn = page.locator('#checkout');
        this.continueShoppingBtn = page.locator('#continue-shopping');
    }

    async verifyCartItemCount(expectedCount) {
        await expect(this.cartItems).toHaveCount(expectedCount);
    }

    async verifyProductInCart(productName) {
        await expect(
            this.page.locator('.inventory_item_name')
                .filter({ hasText: productName })
        ).toBeVisible();
    }

    async clickCheckout() {
        await this.checkoutBtn.click();
    }

    async clickContinueShopping() {
        await this.continueShoppingBtn.click();
    }
}

module.exports = CartPage;