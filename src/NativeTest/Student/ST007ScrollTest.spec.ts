import {test, expect} from '@playwright/test';
import {Locator} from '@playwright/test';
import {showCenterDot} from "../../pages/StudentPage";
import {LoggerHelper} from "../../utils/LoggerHelper";

test('ST007ScrollTestTC01- Store Products alaninin gorunurluk testi', async ({page}) => {
    await page.goto('https://qa.instulearn.com/'); //

    // titleSection locate
    const titleSection = page.getByText('Store Products Explore');

    // scroll
    await titleSection.scrollIntoViewIfNeeded();

    // highlight
    await titleSection.highlight();

    // elementin merkezine kirmizi nokta koy
    await showCenterDot(titleSection);

    // gorunurluk testi
    await expect(page.getByText('Store Products Explore')).toBeVisible();

    await expect(page.locator('.product-price-box').first()).toBeVisible();
    await expect(page.getByRole('link', {name: 'Science Tools'}).first()).toBeVisible();

    // Hocam bu satir fazla
    // await expect(page.getByRole('link', {name: 'Introduction to Yoga: A'}).nth(1)).toBeVisible();
    await expect(page.getByRole('link', {name: 'All Products'})).toBeVisible();


    const products = page.locator('figcaption.product-card-body');
    await products.first().waitFor({ state: 'visible' });

    const count = await products.count();

    for (let i = 0; i < count; i++) {
        const productFeatures = await products.nth(i).innerText();
        console.log(`--- ${i + 1}. Urun Ozellikleri ---\n${productFeatures}`);
    }




    // ucret elementinin locati sınıf altından
    const priceBox = page.locator('.product-price-box.mt-25');
    const productFee= await priceBox.first().innerText();
    console.dir(productFee);

    await priceBox.first().waitFor({ state: 'visible' });

    const productCount = await priceBox.count();
    console.log('Student kullanicisi "Store Products" alanindaki urun sayisini konsola yazdirir:', productCount);

});

test('ST007ScrollTestTC02 -Urun Listesini Konsola yazdirmak', async ({ page }) => {
    await page.goto('https://qa.instulearn.com/');
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();
    await page.getByRole('link', { name: 'All Products' }).click();

    const expectedUrl='panel';
    await expect(page).toHaveURL(/products/);

    LoggerHelper.logInfo(`Student kullanicisi "${expectedUrl}" sayfasinda oldugunu dogrular `);

    const products = page.locator('figcaption.product-card-body');
    await products.first().waitFor({ state: 'visible' });

    const count = await products.count();

    for (let i = 0; i < count; i++) {
        const productFeatures = await products.nth(i).innerText();
        console.log(`--- ${i + 1}. Urun Ozellikleri ---\n${productFeatures}`);
    }

});



