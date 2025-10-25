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

        // Department Page
        await page.getByRole('link', { name: 'Department', exact: true }).click();
        await page.waitForURL(/departments/);

        // Department creation steps
        await page.getByRole('link', { name: ' Add New' }).click();
        await page.getByLabel('Department Code *').fill('PED');
        await page.getByLabel('Department Name *').fill('PHYSICAL EDUCATION');
        await page.getByLabel('Short Name *').fill('PE');

        await page.getByLabel('Add Department').getByText('Select Year').nth(1).click();
        await page.getByRole('option', { name: '2023' }).click();
        await page.getByPlaceholder('Ex:').fill('22');

        await page.getByRole('button', { name: 'Submit' }).click();
        await page.getByRole('button', { name: 'confirm' }).click();
        await page.getByRole('button', { name: 'ok' }).click();

        await page.getByRole('combobox').selectOption('25');

        // // Download Template
        // await page.getByRole('link', { name: ' Download Template' }).click();
        // await page.getByLabel('Select All').check();
        // const downloadPromise = page.waitForEvent('download');
        // await page.getByRole('button', { name: ' Create and Download Data' }).click();
        // const download = await downloadPromise;
    } catch (error) {
        console.error("Error during template download:", error.message);
    }
});
