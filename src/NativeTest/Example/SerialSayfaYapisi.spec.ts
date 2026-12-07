import { test, expect, Page } from '@playwright/test';
import {LoggerHelper} from "../../utils/LoggerHelper";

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

    test('TC02- Courses Buton Gorunurluk Testi', async () => {
        await expect(page.getByRole('link', { name: 'Courses', exact: true })).toBeVisible();


    });

    test('TC03- Courses Buton Yonlendirme Testi', async () => {
        await expect(page.getByRole('link', { name: 'Courses', exact: true })).toBeVisible();
        await page.getByRole('link', { name: 'Courses', exact: true }).click();

        await expect(page).toHaveURL(/newest/);
        LoggerHelper.logInfo('Student kullanicisi "newest" sayfasinda oldugunu dogrular');

    });




});