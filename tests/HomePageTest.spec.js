import { test, expect, chromium } from '@playwright/test';
test('Home Page Test', async ({ }) => {
    // Adjust x, y to the top-left of your second monitor (e.g., x=1920 if your first monitor is 1920px wide)
    const browser = await chromium.launch({
        headless: false,
        args: [
            '--window-position=2050,0', // Change 1920 to your first monitor's width
            '--window-size=0,0'    // Optional: set window size
        ]
    });

    const context = await browser.newContext();
    const newPage = await context.newPage();
    await newPage.goto('https://www.demoblaze.com/');
    
    const titlePage = await newPage.title();
    console.log('Page title is '+ titlePage)
    await expect(newPage).toHaveTitle('STORE');
    await newPage.close();
    // Optionally, close browser after test
    // await browser.close();
});


