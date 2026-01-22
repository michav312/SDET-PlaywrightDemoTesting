import { test, expect, chromium } from '@playwright/test';


test('Login', async ({}) => {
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
    await newPage.locator('id=login2').click();
    await newPage.locator('id=loginusername').fill('pavonal')
    await newPage.locator('id=loginpassword').fill('test@123')
    await newPage.getByRole('button',{name: 'Log in'}).click()

    const welcome = await newPage.getByRole('link', { name: 'Welcome pavonal' })
    await expect(welcome).toHaveText('Welcome pavonal');
    await newPage.pause();
});


