import {expect, test} from "@playwright/test";
import {showCenterDot} from "../../pages/StorePage";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('ST007ScrollTestTC01 - Store Products Section Visibility Test', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    // Locate titleSection
    const titleSection = page.getByText('Store Products Explore');

    // Scroll
    await titleSection.scrollIntoViewIfNeeded();

    // Highlight
    await titleSection.highlight();

    // Add a red dot to the center of the element
    await showCenterDot(titleSection);

    // Visibility test
    await expect(page.getByText('Store Products Explore')).toBeVisible();
    await expect(page.locator('.product-price-box').first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Science Tools' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'All Products' })).toBeVisible();

    const products = page.locator('figcaption.product-card-body');
    await products.first().waitFor({ state: 'visible' });

    const count = await products.count();

    for (let i = 0; i < count; i++) {
        const productFeatures = await products.nth(i).innerText();
        console.log(`--- ${i + 1}. Product Features ---\n${productFeatures}`);
    }

    // Locate the price element using its class
    const priceBox = page.locator('.product-price-box.mt-25');
    const productFee = await priceBox.first().innerText();
    console.dir(productFee);

    await priceBox.first().waitFor({ state: 'visible' });

    const productCount = await priceBox.count();
    console.log('The visitor prints the number of products in the "Store Products" section to the console:', productCount);
});

test('ST007ScrollTestTC02 - Print Product List to the Console', async ({ page }) => {
    await page.goto('https://qa.instulearn.com/');
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();
    await page.getByRole('link', { name: 'All Products' }).click();

    const expectedUrl = 'products';
    await expect(page).toHaveURL(/products/);

    LoggerHelper.logInfo(`The visitor verifies that they are on the "${expectedUrl}" page.`);

    const products = page.locator('figcaption.product-card-body');
    await products.first().waitFor({ state: 'visible' });

    const count = await products.count();

    for (let i = 0; i < count; i++) {
        const productFeatures = await products.nth(i).innerText();
        console.log(`--- ${i + 1}. Product Features ---\n${productFeatures}`);
    }
});

test('ST007ScrollTestTC03 - Compare Product Counts on Home and All Products Pages', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    // Home page - Store Products section
    const titleSection = page.getByText('Store Products Explore');

    await titleSection.scrollIntoViewIfNeeded();
    await titleSection.highlight();
    await showCenterDot(titleSection);

    await expect(titleSection).toBeVisible();

    const homeProducts = page.locator('.product-card');

    await expect(homeProducts.first()).toBeVisible();

    const homeProductCount = await homeProducts.count();

    expect(homeProductCount).toBeGreaterThan(0);

    LoggerHelper.logInfo(
        `The visitor verifies that the Store Products section contains ${homeProductCount} products.`
    );

    // Navigate to All Products page
    await page.getByRole('link', { name: 'All Products' }).click();

    await expect(page).toHaveURL(/products/);

    // All Products page
    const allProducts = page.locator('.product-card');

    await expect(allProducts.first()).toBeVisible();

    const allProductsCount = await allProducts.count();

    expect(allProductsCount).toBeGreaterThan(0);

    LoggerHelper.logInfo(
        `The visitor verifies that the All Products page contains ${allProductsCount} products.`
    );

    // Compare product counts
    expect(homeProductCount).toBe(allProductsCount);

    LoggerHelper.logInfo(
        `The visitor verifies that the product counts on both pages are equal: ${homeProductCount}.`
    );
});
