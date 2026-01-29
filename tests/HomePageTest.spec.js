import { test, expect, chromium } from '@playwright/test';
test('Home Page Test', async ({ }) => {
    // Adjust x, y to the top-left of your second monitor (e.g., x=1920 if your first monitor is 1920px wide)
    const browser = await chromium.launch({
   });

    const context = await browser.newContext();
    const newPage = await context.newPage();
    await newPage.goto('https://www.demoblaze.com/');

    const titlePage = await newPage.title();
    await expect(newPage).toHaveTitle('STORE');
    console.log('Page title is ' + titlePage)

    await newPage.close();
    // Optionally, close browser after test
    await browser.close();
});


