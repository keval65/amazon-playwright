const { test, expect } = require('@playwright/test');

test('Search for iPhone 17 Pro cover and add to cart', async ({ page }) => {
    // 1. Navigate to Amazon Canada
    await page.goto('https://www.amazon.ca/');

    // Optional: Wait to check if Amazon throws a CAPTCHA.
    // Playwright tests can sometimes be flagged as bots.
    // If you see a CAPTCHA, you might need to run the test in headed mode and solve it manually once.

    // 2. Locate the search box, fill it, and submit
    const searchInput = page.locator('#twotabsearchtextbox');
    await searchInput.waitFor({ state: 'visible' });
    await searchInput.fill('mobile cover of iphone 17pro');

    const searchButton = page.locator('input#nav-search-submit-button');
    await searchButton.click();

    // 3. Wait for the search results page to load
    await page.waitForSelector('[data-component-type="s-search-result"]');

    // 4. Click the title link of the first product in the search results
    // We use .first() to get the first matching item.
    const firstProductLink = page.locator('[data-component-type="s-search-result"] h2 a').first();
    await firstProductLink.click();

    // 5. On the product details page, locate the 'Add to Cart' button
    const addToCartButton = page.locator('#add-to-cart-button');

    // It's a good practice to wait for it, as the page might take a moment to be fully interactive
    await addToCartButton.waitFor({ state: 'visible', timeout: 15000 });
    await addToCartButton.click();

    // 6. Verify that the item was successfully added to the cart
    // Amazon uses different IDs/classes for success messages, we check for the most common ones.
    const successMessage = page.locator('#NATC_SMART_WAGON_CONF_MSG_SUCCESS, #attachDisplayAddBaseAlert, h1:has-text("Added to Cart")');
    await expect(successMessage).toBeVisible({ timeout: 10000 });
});
