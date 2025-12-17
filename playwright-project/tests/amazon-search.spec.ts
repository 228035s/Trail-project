import { test } from '@playwright/test';

test('Amazon search for tops', async ({ page }) => {
  // Go to Amazon homepage
  await page.goto('https://www.amazon.com');

  // Close any popups if they appear (optional, example: location prompt)
  // await page.click('#nav-main .some-popup-selector').catch(() => {});

  // Fill the search box and press Enter
  await page.fill('#twotabsearchtextbox', 'jeans');
  await page.keyboard.press('Enter'); // keyboard.press is more reliable than page.press

  // Wait until search results are visible
  await page.waitForSelector('div.s-main-slot', { timeout: 40000 });

  // Get top 5 product titles
  const results = await page.$$eval(
    'div.s-main-slot div[data-component-type="s-search-result"] h2 a span',
    items => items.slice(0, 5).map(i => i.textContent?.trim())
  );

  console.log('Top 5 results:', results);

  // keep results open for 5 seconds
await page.waitForTimeout(5000);

});
