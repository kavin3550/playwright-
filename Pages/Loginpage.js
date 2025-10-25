class LoginPage {
    constructor(page) {
        this.page = page;
        this.staffTab = this.page.locator('span', { hasText: 'Staff' });
        this.usernameInput = this.page.getByPlaceholder('Enter username');
        this.passwordInput = this.page.getByPlaceholder('Enter password');
        this.firstLoginButton = this.page.getByRole('button', { name: '' });
        this.finalLoginButton = this.page.getByRole('button', { name: 'Sign In' });
    }

    async navigate() {
        await this.page.goto('https://jubilant-darkness-qidltchfum5o.on-vapor.com', {
            waitUntil: 'domcontentloaded',
            timeout: 120000
        });
    }

    async login(username, tempPassword, finalPassword) {
        await this.staffTab.first().click();
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(tempPassword);
        await this.firstLoginButton.click();
        await this.passwordInput.fill(finalPassword);
        await this.finalLoginButton.click();
    }
}

module.exports = { LoginPage };
