import { test } from '@playwright/test';
import { AmazonPage } from '../pages/amazon.page';
import { amazonTestData } from '../testdata/amazon.testdata';

test('Amazon search for black H&M jeans', async ({ page }) => {

  // Page object
  const amazonPage = new AmazonPage(page);

  // Combine test data
  const searchText = `${amazonTestData.brand} ${amazonTestData.color} ${amazonTestData.product}`;

  await amazonPage.navigate();
  await amazonPage.searchForProduct(searchText);
  await amazonPage.waitForResults();

  const results = await amazonPage.getTopResults(5);
  console.log('Top 5 results:', results);

  // Keep browser open for 5 seconds
  await page.waitForTimeout(5000);
});
