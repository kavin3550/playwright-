const { test, expect } = require('@playwright/test');
const { config } = require('process');

const username = "prasannasrinivasan.s@saarcmaststech.com";
const password = "uCXGrRkXdO";
const phoneno = "prasannasrinivasan.s@saarcmaststech.com"

test('Admin', async ({ page }) => {
    // Navigate to the site with extended timeout
    await page.goto('https://cold-feather-zzwa84612hcj.on-vapor.com/academic_session', { waitUntil: 'load', timeout: 6000 });
    await page.locator('input[name="email"]').fill(username);
    await page.locator('input[name="password"]').fill(password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForURL('https://cold-feather-zzwa84612hcj.on-vapor.com/confirmation_pin');
    await page.locator('')

    //verification
    await page.locator('').fill(email);
    await page.getByRole('button', { name: 'Send' }).click();


    await page.pause();
});
