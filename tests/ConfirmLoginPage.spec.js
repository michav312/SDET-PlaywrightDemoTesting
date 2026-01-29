import { test, expect, chromium } from '@playwright/test';


test('Login', async ({}) => {
      const browser = await chromium.launch({
    });

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://www.demoblaze.com/');
    await page.locator('id=login2').click();
    await page.locator('id=loginusername').fill('pavonal')
    await page.locator('id=loginpassword').fill('test@123')
    await page.getByRole('button',{name: 'Log in'}).click()

    const welcome = await page.getByRole('link', { name: 'Welcome pavonal' })
    await expect(welcome).toHaveText('Welcome pavonal');
    await page.pause();
});


