const { expect } = require('@playwright/test');

class CheckoutPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.postalCode = page.locator('#postal-code');

        this.continueBtn = page.locator('#continue');
        this.cancelBtn = page.locator('#cancel');

        this.errorMessage = page.locator('[data-test="error"]');
    }

    async enterFirstName(fname) {
        await this.firstName.fill(fname);
    }

    async enterLastName(lname) {
        await this.lastName.fill(lname);
    }

    async enterPostalCode(code) {
        await this.postalCode.fill(code);
    }

    async fillCheckoutInformation(fname, lname, code) {
        await this.enterFirstName(fname);
        await this.enterLastName(lname);
        await this.enterPostalCode(code);
    }

    async clickContinue() {
        await this.continueBtn.click();
    }

    async clickCancel() {
        await this.cancelBtn.click();
    }

    async verifyErrorMessage(message) {
        await expect(this.errorMessage).toHaveText(message);
    }
}

module.exports = CheckoutPage;