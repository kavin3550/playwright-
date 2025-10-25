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
        //Programme
        await page.getByRole('link', { name: 'Programme', exact: true }).click();

        // await page.getByRole('link', { name: 'Add New' }).click();

        // await page.getByRole('textbox', { name: 'Programme Code*' }).fill('101');
        // await page.getByRole('textbox', { name: 'Programme Name*' }).fill('VISUAL COMMUNICATION');
        // await page.getByLabel('Short Name').fill('VCOM');
        // await page.getByLabel('Programme Type*').selectOption('ft');
        // await page.getByRole('textbox', { name: 'Branch*' }).fill('COMMERCE');
        // await page.getByRole('dialog', { name: 'Add Programme' }).getByLabel('Graduate Type*').selectOption('ug');
        // await page.getByRole('dialog', { name: 'Add Programme' }).getByLabel('Year of Introduction*').selectOption('2022');
        // await page.getByRole('spinbutton', { name: 'Sanction Intake*' }).fill('60');
        // await page.getByRole('dialog', { name: 'Add Programme' }).getByLabel('Affiliation Status*').selectOption('p');
        // await page.getByRole('dialog', { name: 'Add Programme' }).getByLabel('Status of Accreditation*').selectOption('a');
        // await page.getByRole('dialog', { name: 'Add Programme' }).getByLabel('Department Name*').selectOption('10');
        // await page.getByRole('dialog', { name: 'Add Programme' }).getByLabel('Status of the Programme*').selectOption('a');
        // await page.getByRole('dialog', { name: 'Add Programme' }).getByLabel('Number of Semesters*').selectOption('4');
        // await page.getByRole('button', { name: ' Submit' }).click();
        // await page.getByRole('button', { name: 'confirm' }).click();
        // await page.getByRole('button', { name: 'ok' }).click();

        // upload programme
        await page.getByRole('button', { name: 'Download Template' }).click();
        await page.locator('input[id="select_all"]').click();

    } catch (error) {
        console.error("Failed to navigate to 'Programme':", error.message);
    }

    await page.pause();

});