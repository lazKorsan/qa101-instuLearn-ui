import { test, expect } from '@playwright/test';
import {StorePage} from "../../pages/StorePage";
import {ReusableMethods} from "../../utils/ReusableMethods";

test('STR002VerifyElements TC01 - Verify that the top bar elements are visible and enabled', async ({ page }) => {

    const storePage = new StorePage(page);
    await page.goto(process.env.BASE_URL!);

    const elementsToVerify = ['Categories', 'Home', 'Courses', 'Instructors', 'Store', 'Blog'];

    for (const name of elementsToVerify) {
        const element = storePage.getElementByName(name);
        await expect(element).toBeVisible();
        await expect(element).toBeEnabled();
    }

    console.log('The visitor verifies that the top bar elements are visible and enabled.');
});

const menuItems = [
    { elementName: 'Home', expectedUrlPart: '/' },
    { elementName: 'Courses', expectedUrlPart: 'newest' },
    { elementName: 'Instructors', expectedUrlPart: 'instructors' },
    { elementName: 'Store', expectedUrlPart: 'products' },
    { elementName: 'Blog', expectedUrlPart: 'blog' },
];

for (const item of menuItems) {
    test(`STR002VerifyElements TC02 - Menu navigation test: ${item.elementName}`, async ({ page }) => {
        const reusableMethods = new ReusableMethods(page);
        const storePage = new StorePage(page);

        await page.goto(process.env.BASE_URL!);

        await storePage.getElementByName(item.elementName).click();

        const expectedUrl = item.expectedUrlPart === '/'
            ? new RegExp(`^${process.env.BASE_URL!.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/?$`)
            : new RegExp(`${item.expectedUrlPart}$`);

        await reusableMethods.verifyUrl(expectedUrl);

        console.log(
            `The visitor clicks the "${item.elementName}" button and verifies that they are on the "${item.expectedUrlPart}" page.`
        );
    });
}

test('STR002VerifyElements TC03 - Courses filter checkboxes should be visible and enabled', async ({ page }) => {
    const storePage = new StorePage(page);
    const reusableMethods = new ReusableMethods(page);

    await page.goto(process.env.BASE_URL!);

    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();

    await storePage.getElementByName('Courses').click();
    await reusableMethods.verifyUrl(/classes\?sort=newest/);

    const filterCheckboxes = [
        { name: 'Upcoming', locator: page.getByRole('checkbox', { name: 'Upcoming' }) },
        { name: 'Free', locator: page.getByRole('checkbox', { name: 'Free' }) },
        { name: 'Discount', locator: page.getByRole('checkbox', { name: 'Discount' }) },
        { name: 'Download', locator: page.getByRole('checkbox', { name: 'Download' }) }
    ];

    for (const item of filterCheckboxes) {
        await expect(item.locator).toBeVisible();
        await expect(item.locator).toBeEnabled();

        console.log(`${item.name} checkbox is visible and enabled.`);
    }
});


test('STR002VerifyElements TC04 - Navbar Elements Visibility Test', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    const shoppingCart = page.locator('#navbarShopingCart').filter({ visible: true });
    const notifications = page.locator('#navbarNotification').filter({ visible: true });

    // The shopping cart icon should be visible and disabled because the visitor is not logged in.
    await expect(shoppingCart).toBeVisible();
    await expect(shoppingCart).toBeDisabled();
    console.log('ShoppingCart is visible and its disabled state has been verified.');

    // The notification icon should be visible and disabled because the visitor is not logged in.
    await expect(notifications).toBeVisible();
    await expect(notifications).toBeDisabled();
    console.log('Notifications is visible and its disabled state has been verified.');
});

test('STR002VerifyElements TC05 - Search Box Test', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    await page.getByRole('textbox', { name: 'Search courses and' }).fill('Math');
    await page.getByRole('button', { name: 'Search' }).click();

    // Is the search results heading visible?
    await expect(page.getByRole('heading', { name: 'Results found for "Math"' })).toBeVisible();

    // Extract the number 111 from the search results heading: "111 Results found for "Math"".
    await expect(page.locator('h1')).toContainText('Results found for "Math"');

    const searchResultText = await page.getByRole('heading', { name: 'Results found for "Math"' }).innerText();

    console.log(searchResultText);

    const productCount = searchResultText.match(/\d+/)?.[0];

    console.log(`The number of products found is ${productCount}.`);

    await page.locator('xpath=//*[@class="webinar-card"]').first().waitFor();

    const productsOnPage = await page.locator('xpath=//*[@class="webinar-card"]').count();

    console.log(`The number of products on the page is ${productsOnPage}.`);

    expect(productsOnPage).toBe(Number(productCount));

    const expectedCount = Number(productCount);

    console.log(`Verification successful: The ${productsOnPage} products on the page exactly match the search result count (${expectedCount}).`);
});

test('STR002VerifyElements TC06 - Start Learning Button Visibility Test', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();

    await expect(page.getByRole('link', { name: 'Start learning' })).toBeVisible();
    console.log('The visitor verifies that the "Start Learning" button is visible.');

    await page.getByRole('link', { name: 'Start learning' }).click();

    await expect(page).toHaveURL(/login/);

    console.log('The visitor verifies that clicking the "Start Learning" button redirects to the login page.');
});

test('STR002VerifyElements TC07 - Login | Register Buttons Visibility and Navigation Test', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    await expect(page.getByRole('link', { name: 'Login' })).toBeVisible();
    console.log('The visitor verifies that the "Login" button is visible.');

    await expect(page.getByRole('link', { name: 'Register' })).toBeVisible();
    console.log('The visitor verifies that the "Register" button is visible.');

    await page.getByRole('link', { name: 'Login' }).click();

    await expect(page).toHaveURL(/login/);
    console.log('The visitor verifies that they are on the "Login" page.');

    await page.getByRole('link', { name: 'Register' }).click();
    await expect(page).toHaveURL(/register/);
    console.log('The visitor verifies that they are on the "Register" page.');
});




