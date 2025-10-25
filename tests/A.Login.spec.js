//Loginhelper.js
async function staffLogin(page) {
    await page.goto('https://jubilant-darkness-qidltchfum5o.on-vapor.com', {
        waitUntil: 'domcontentloaded',
        timeout: 120000
    });

    await page.locator('span').filter({ hasText: 'Staff' }).first().click();
    await page.getByPlaceholder('Enter username').fill('admin@saarcmasts.com');
    await page.getByPlaceholder('Enter password').fill('201920@cas#2');
    await page.getByRole('button', { name: '' }).click();
    await page.getByPlaceholder('Enter password').fill('201920@cas#2526');
    await page.getByRole('button', { name: 'Sign In' }).click();
}

module.exports = { staffLogin };
