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