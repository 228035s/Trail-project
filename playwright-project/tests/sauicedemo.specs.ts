import { chromium } from '@playwright/test';

(async () => {
  // Launch Chromium browser (visible)
  const browser = await chromium.launch({ headless: false }); // headless: false shows the browser
  const page = await browser.newPage();

  // Go to saucedemo.com
  await page.goto('https://www.saucedemo.com', { waitUntil: 'load' });

  console.log('Redirected to saucedemo.com');

  // Keep the browser open so you can see it
  // Comment out browser.close() if you want it to stay open
  // await browser.close();
})();
