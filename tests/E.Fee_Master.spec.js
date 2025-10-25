const { test, expect } = require('@playwright/test');
const { config } = require('process');

const username = "admin@saarcmasts.com";
const password = "123456";


test('Admin', async ({ page }) => {
    // Navigate to the site with extended timeout
    await page.goto('https://snowy-badlands-jqhdkcy69ej2.vapor-farm-c1.com/', { waitUntil: 'load', timeout: 60000 });

    // Wait for and click 'Staff' button
    await page.locator('text=Staff').waitFor({ state: 'visible', timeout: 60000 });
    await page.locator('text=Staff').click();

    // Fill in login credentials and sign in
    await page.locator('input[name="email"]').fill(username);
    await page.locator('input[name="password"]').fill(password);
    await page.getByRole('button', { name: 'Sign In' }).click();

    // go to fee module
    const Fees = page.locator('a.nav-link.collapsed[href="#FeeModule"]');
    await Fees.waitFor({ state: 'visible', timeout: 10000 });
    await Fees.click();

    // go to master
    const Master = page.getByRole('button', { name: 'Master 󰅂' })
    await Master.waitFor({ state: 'visible', timeout: 10000 });
    await Master.click();

    // // Account
    // const account = page.getByText('Account', { exact: true });
    // await account.waitFor({ state: 'visible', timeout: 10000 });
    // await account.click();

    // //create account
    // const addac = page.getByText(' Add New ', { exact: true });
    // await addac.waitFor({ state: 'visible', waitFor: 10000 });
    // await addac.click();

    // account data
    // await page.locator('input[name="account_name"]').fill('CNR');
    // await page.locator('input[id="account_id"]').fill('500102030');
    // await page.locator('textarea[name="description"]').fill('AC3');
    // await page.locator('input[id="inlineRadio_no"]').click();

    // save account
    // const save = page.getByText('Save', { exact: true });
    // await save.waitFor({ state: 'visible', waitFor: 10000 });
    // await save.click();

    // confirm account
    // const conf = page.getByText('confirm', { exact: true });
    // await conf.waitFor({ state: 'visible', waitFor: 10000 });
    // await conf.click();

    // // Fee head groups
    // const headgroup = page.getByText('Fee Head Groups', { exact: true });
    // await headgroup.waitFor({ state: 'visible', timeout: 10000 });
    // await headgroup.click();

    // //add head group
    // const addhg = page.getByText(' Add New ', { exact: true });
    // await addhg.waitFor({ state: 'visible', waitFor: 10000 });
    // await addhg.click();

    // // fill data
    // await page.locator('input[id="group_name"]').fill('Event Fee');
    // await page.locator('input[id="sequence"]').fill('4');
    // await page.locator('input[id="no"]').click();

    // // save head group
    // const hgsave = page.getByText('Save', { exact: true });
    // await hgsave.waitFor({ state: 'visible', waitFor: 10000 });
    // await hgsave.click();

    // // confirm head group
    // const hgconf = page.getByText('confirm', { exact: true });
    // await hgconf.waitFor({ state: 'visible', waitFor: 10000 });
    // await hgconf.click();

    // // Fee head 
    // const feehead = page.getByText('Fee Head ', { exact: true });
    // await feehead.click();

    // //add fee head
    // const addhg = page.getByText(' Add New ', { exact: true });
    // await addhg.waitFor({ state: 'visible', waitFor: 10000 });
    // await addhg.click();

    // // enter data
    // await page.locator('input[name="fee_head"]').fill('Annual day');
    // const feeGroupSelect = page.locator('#groups_id');
    // await feeGroupSelect.waitFor({ state: 'visible', timeout: 10000 });
    // await feeGroupSelect.selectOption({ value: '4' });
    // await page.getByLabel('Yes').click();
    // const inactiveRadio = page.locator('input[id="is_active_no"]').nth(1);
    // await inactiveRadio.waitFor({ state: 'visible', timeout: 10000 });
    // await inactiveRadio.click();

    // const AC_name = page.locator('select[id="account_details"]');
    // await AC_name.selectOption({ value: '3' });
    // await page.locator('input[name="percentage[]"]').fill('100');
    // await page.getByRole('button', { name: 'Submit' }).click();

    //Fees Relaxation type
    const Relaxtion_type = await page.getByText('Fees Relaxation Types ', { exact: true });
    await Relaxtion_type.click();

    // add fee relaxtion type
    const addfee_relax = page.getByText(' Add New ', { exact: true });
    await addfee_relax.waitFor({ state: 'visible', waitFor: 10000 });
    await addfee_relax.click();
    await page.locator('input[id="relaxation_name"]').fill('MRC');
    await page.getByLabel('Yes').click();
    await page.getByRole('button', { name: 'Submit' }).click();
    const fee_relaxconf = page.getByText('confirm', { exact: true });
    await fee_relaxconf.waitFor({ state: 'visible', waitFor: 10000 });
    await fee_relaxconf.click();


    await page.pause();

});