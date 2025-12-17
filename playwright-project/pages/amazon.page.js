export class AmazonPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.searchBox = '#twotabsearchtextbox';
    this.searchResults = 'div.s-main-slot';
    this.productTitles =
      'div.s-main-slot div[data-component-type="s-search-result"] h2 a span';
  }

  // Actions
  async navigate() {
    await this.page.goto('https://www.amazon.com');
  }

  async searchForProduct(productName) {
    await this.page.fill(this.searchBox, productName);
    await this.page.keyboard.press('Enter');
  }

  async waitForResults() {
    await this.page.waitForSelector(this.searchResults, { timeout: 40000 });
  }

  async getTopResults(count = 5) {
    return await this.page.$$eval(
      this.productTitles,
      (items, count) =>
        items.slice(0, count).map(i => i.textContent?.trim()),
      count
    );
  }
}
