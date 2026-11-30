
import { test, expect } from '@playwright/test';

test('Verify Sauce Demo login page', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveTitle('Swag Labs');

    await expect(
        page.locator('[data-test="username"]')
    ).toBeVisible();

    await expect(
        page.locator('[data-test="password"]')
    ).toBeVisible();

    console.log('Sauce Demo login page verified successfully');

});
