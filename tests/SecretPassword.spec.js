import { test, expect, chromium } from '@playwright/test';

for(var i =0; i<20; i++){


test('Secret Password' + i, async ({ }) => {
    const browser = await chromium.launch({
        headless: true,
    args: [
            '--window-position=2050,0', // Change 1920 to your first monitor's width
            '--window-size=0,0'    // Optional: set window size
        ]
    });
    const context = await browser.newContext()
    const newPage = await context.newPage();
    await newPage.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    const logo = await newPage.getByAltText("company-branding")
    await expect(logo).toBeVisible();
    await browser.close();
});
}
