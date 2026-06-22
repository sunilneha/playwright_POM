class LoginPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.username = page.locator('input[name="user-name"]');
        this.password = page.locator('input[name="password"]');
        this.loginButton = page.locator('input[type="submit"]');
    }

    async navigateToLoginPage() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async enterUsername(user) {
        await this.username.fill(user);
    }

    async enterPassword(pass) {
        await this.password.fill(pass);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async login(user, pass) {
        await this.enterUsername(user);
        await this.enterPassword(pass);
        await this.clickLogin();
    }
}
module.exports = LoginPage;