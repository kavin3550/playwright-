// global.setup.js
const { chromium } = require('@playwright/test');

module.exports = async () => {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    try {
        // Go to login page
        await page.goto('https://jubilant-darkness-qidltchfum5o.on-vapor.com/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000,
        });

        // Perform login
        await page.locator('span').filter({ hasText: 'Staff' }).first().click();
        await page.getByPlaceholder('Enter username').fill('admin@saarcmasts.com');
        await page.getByPlaceholder('Enter password').fill('123456');
        await page.getByRole('button', { name: 'Sign In' }).click();

        // 🔹 Debug: log the current URL after login
        await page.waitForLoadState('domcontentloaded');
        console.log(" Current URL after login:", page.url());

        // Wait for dashboard (regex so it's not hardcoded)
        await page.waitForURL('**/admin', { timeout: 60000 });

        // Save authenticated state
        await context.storageState({ path: 'storageState.json' });

        await browser.close();
    } catch (error) {
        console.error('Global setup login failed:', error);

        if (!page.isClosed()) {
            await page.screenshot({ path: 'login-error.png' });
        }

        throw error;
    }
};
