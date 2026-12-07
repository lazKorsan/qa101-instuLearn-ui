import { test, expect, Page } from '@playwright/test';


test.describe.serial('ST033PurchaseCourse-Course Satin alma islemleri', () => {
    //
    let page: Page;

    test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
    });

    test.afterAll(async () => {
        await page.close();
    });

    test('TC01- anaSayfaya gidilmesi', async () => {
        await page.goto(process.env.BASE_URL!);


    });






});