import { test, expect } from '@playwright/test';
import { stUrlLog } from "../../pages/StudentPage";

test('STR001Title TC01', async ({ page }) => {
    const url = process.env.BASE_URL!;
    const expectedTitle = 'Home | InstuLearn';

    await page.goto(url);

    // The homepage should be accessible when the URL is entered.
    await expect(page).toHaveURL(url);
    console.log(`The visitor verifies that they are on the "${url}" page`);

    // The page title should be 'Home | InstuLearn' when accessing the website.
    await expect(page).toHaveTitle(expectedTitle);
    console.log(`The visitor verifies that the title is "${expectedTitle}"`);

});