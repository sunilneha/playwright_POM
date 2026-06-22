const { expect } = require('@playwright/test');

class CheckoutOverviewPage {

    constructor(page) {
        this.page = page;

        this.finishBtn = page.locator('#finish');
        this.cancelBtn = page.locator('#cancel');

        this.inventoryItemNames =
            page.locator('.inventory_item_name');

        this.paymentInfo =
            page.locator('[data-test="payment-info-value"]');

        this.shippingInfo =
            page.locator('[data-test="shipping-info-value"]');

        this.totalLabel =
            page.locator('.summary_total_label');
    }

    async verifyProductCount(expectedCount) {
        await expect(
            this.inventoryItemNames
        ).toHaveCount(expectedCount);
    }

    async verifyProductPresent(productName) {
        await expect(
            this.page.locator(
                '.inventory_item_name',
                { hasText: productName }
            )
        ).toBeVisible();
    }

    async verifyPaymentInformation(expectedText) {
        await expect(this.paymentInfo)
            .toContainText(expectedText);
    }

    async verifyShippingInformation(expectedText) {
        await expect(this.shippingInfo)
            .toContainText(expectedText);
    }

    async verifyTotalAmount(expectedAmount) {
        await expect(this.totalLabel)
            .toContainText(expectedAmount);
    }

    async clickFinish() {
        await this.finishBtn.click();
    }

    async clickCancel() {
        await this.cancelBtn.click();
    }
}

module.exports = CheckoutOverviewPage;