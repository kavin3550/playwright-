const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../Pages/Loginpage.js');
const { credentials, baseURL } = require('../Utils/Config.js');

test('Staff login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate(baseURL);
    await loginPage.login(credentials.username, credentials.tempPassword, credentials.finalPassword);

});
