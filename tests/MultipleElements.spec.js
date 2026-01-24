import { test, expect, chromium } from '@playwright/test';

test('Get all product names', async ({  }) => {
  const browser = await chromium.launch({
    headless: false,
    args: [
      '--window-position=2050,0', // Change 1920 to your first monitor's width
      '--window-size=0,0'    // Optional: set window size
    ]
  });
  const context = await browser.newContext();
  const newPage = await context.newPage();
  await newPage.goto('https://www.demoblaze.com/index.html');
  // Wait for at least one product link to be visible
  await newPage.waitForSelector('#tbodyid .card-title a');
  const productNames = await newPage.$$eval(
    '#tbodyid .card-title a',
    elements => elements.map(e => e.textContent && e.textContent.trim())
  );
  console.log('Product Names:', productNames);
  //expect(productNames.length).toBeGreaterThan(0);

});



