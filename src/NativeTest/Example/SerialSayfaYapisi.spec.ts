import { test, expect, Page } from '@playwright/test';

test.describe.serial('Visitor', () => {
    //
    let page: Page;

    test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
    });

    test.afterAll(async () => {
        await page.close();
    });

    test('testin adi', async () => {
        await page.goto(process.env.BASE_URL!);
    });

    test('testin register', async () => {
        await expect(page.getByRole('link', { name: ' Sign Up' })).toBeVisible();
        await page.getByRole('link', { name: ' Sign Up' }).click();
    });
});