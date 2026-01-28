import { test, expect, chromium } from '@playwright/test';
//SDET QA video

test('Login', async ({ }) => {
    //open browser in diffrent monitor
    const browser = await chromium.launch({
        headless: false,
        args: [
            '--window-position=2050,0', // Change 1920 to your first monitor's width
            '--window-size=0,0'    // Optional: set window size
        ]
    });
    const context = await browser.newContext()
    const newPage = await context.newPage();
    //expect(newPage).toHaveURL()
    await newPage.goto('https://demo.nopcommerce.com/register');
    await expect(newPage).toHaveURL('https://demo.nopcommerce.com/register');
    //expect(newPage).toHaveURL()
    await expect(newPage).toHaveTitle('nopCommerce demo store. Register')
    //expect(newPage).toBeVisible()
    const logoName = await newPage.locator('.header-logo')
    await expect(logoName).toBeVisible();
    //expect(newPage).toBeEnabled()
    const searchBox = await newPage.locator('#small-searchterms')
    await expect(searchBox).toBeEnabled();

});