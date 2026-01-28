import { test, expect, chromium } from '@playwright/test';

// for(var i =0; i<20; i++){
// }

test('Secret Password', async ({ }) => {
    const browser = await chromium.launch({
        headless: false,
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
    await newPage.getByPlaceholder('Username').fill('Admin')
    await newPage.getByPlaceholder('Password').fill('admin123')
    await newPage.getByRole('button',{type: 'submit'}).click()
    
    const dashboardName = await newPage.locator("//p[@class='oxd-userdropdown-name']").textContent();
    await expect(await newPage.getByText(dashboardName)).toBeVisible();
    await newPage.pause();
    await browser.close();
});

