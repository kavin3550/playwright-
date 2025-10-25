const { test, expect } = require('@playwright/test');
const { staffLogin } = require('./A.Login.spec');

test('Admin - Department Upload Flow', async ({ page }) => {
    await staffLogin(page);

    try {
        // Navigate to Configuration
        const config = page.getByRole('button', { name: 'Configuration' });
        await config.waitFor({ state: 'visible', timeout: 30000 });
        await config.click();

        // General Configuration
        const generalConfig = page.locator('a.nav-link.collapsed[href="#GeneralConfiguration"]');
        await generalConfig.waitFor({ state: 'visible', timeout: 30000 });
        await generalConfig.click();

        // await page.getByRole('link', { name: 'Academic Session' }).click();
        // await page.getByRole('link', { name: ' Add New' }).first().click();
        // await page.locator('#ac_year').selectOption('14');
        // await page.locator('#academic_pattern').selectOption('2');
        // await page.getByPlaceholder('Select start date').click();
        // await page.waitForSelector('.arrowUp', { state: 'visible', timeout: 5000 });
        // await page.locator('.arrowUp').first().click();
        // await page.getByRole('img').nth(2).click();
        // await page.getByRole('img').nth(2).click();
        // await page.getByRole('img').nth(2).click();
        // await page.getByRole('img').nth(2).click();
        // await page.getByRole('img').nth(2).click();
        // await page.getByLabel('January 12,').click();
        // await page.locator('input[name="end_date"]').click();
        // await page.locator('div:nth-child(4) > .flatpickr-months > .flatpickr-month > .flatpickr-current-month > .numInputWrapper > .arrowUp').click()
        // await page.getByRole('img').nth(2).click();
        // await page.getByRole('img').nth(2).click();
        // await page.getByLabel('April 28,').click();
        // await page.locator('#add_is_current_session_no').check();
        // await page.getByLabel('null').click();
        // await page.getByRole('option', { name: 'Sem 2' }).click();
        // await page.getByRole('option', { name: 'Sem 4' }).click();
        // await page.getByRole('option', { name: 'Sem 6' }).click();
        // await page.getByLabel('Yes').check();
        // await page.getByRole('button', { name: 'Save' }).click();
        // await page.getByRole('button', { name: 'confirm' }).click();
        // await page.getByRole('button', { name: 'ok' }).click();

        // Day order

        await page.getByRole('link', { name: 'Academic Session' }).click();
        await page.getByRole('link', { name: ' Add New' }).nth(1).click();
        await page.getByRole('combobox').selectOption('4');
        await page.getByLabel('Days').check();
        await page.getByLabel('Saturday').uncheck();
        await page.getByRole('button', { name: 'Save' }).click();
        await page.getByRole('button', { name: 'confirm' }).click();
        await page.getByRole('button', { name: 'ok' }).click();

    } catch (error) {
        console.error("Failed to navigate to 'Academic session':", error.message);
    }


});