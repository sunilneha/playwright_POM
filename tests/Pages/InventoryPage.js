class InventoryPage {

    constructor(page) {
        this.page = page;
        this.productsTitle = page.locator('.title');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartIcon = page.locator('.shopping_cart_link');

    }

    async addProductToCart(productName) {
        await this.page
            .locator('.inventory_item')
            .filter({
                has: this.page.locator('.inventory_item_name', {
                    hasText: productName
                })
            })
            .getByRole('button', { name: 'Add to cart' })
            .click();
        //this.cartBadge = page.locator('.shopping_cart_badge');
        //this.cartIcon = page.locator('.shopping_cart_link');
    }

    async openCart() {
        await this.cartIcon.click();
    }
    async getCartCount() {
        return await this.cartBadge.textContent();
    }

    async verifyLoginSuccess() {
        await this.productsTitle.waitFor();
    }
}

module.exports = InventoryPage;