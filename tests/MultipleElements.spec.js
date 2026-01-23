import { test, expect } from '@playwright/test';

test('Get all product names', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/index.html');
    // Get all product names using $$eval for efficiency
    const productNames = await page.$$eval(
      '#tbodyid .card-title a',
      elements => elements.map(e => e.textContent && e.textContent.trim())
    );
    console.log('Product Names:', productNames);
    expect(productNames.length).toBeGreaterThan(0); // Ensure at least one product is found
});



