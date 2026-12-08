import {test, expect} from '@playwright/test';
import {StudentPage} from "../../pages/StudentPage";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('ST035PurchaseProducts TC01- Prorudcts sayfasi gorunurluk testi', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    const studentPage = new StudentPage(page);
    await studentPage.stLoginWithMethod(
        process.env.MAIL!,
        process.env.PASSWORD!
    );

    await page.waitForTimeout(2000);

    await expect(page).toHaveURL(/panel/);
    LoggerHelper.logInfo('Student kullanicisi "panel" sayfasinda oldugunu dogrular');

    await page.getByRole('link', {name: 'Home'}).click();
    await expect(page.getByRole('link', {name: 'Store'})).toBeVisible(); // 1
    LoggerHelper.logInfo('Student kullanicisi "Store" butonunun gorunur oldugunu dogrular ');// 2
    await page.getByRole('link', {name: 'Store'}).click();
    await expect(page.getByRole('heading', {name: 'Products'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Products" yazi elementinin gorunur olddugunu dogrular '); // 3
    await expect(page.getByRole('textbox', {name: 'Search in store'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanisi "Search in store" arama kutusunun gorurnur oldugunu dogrular '); // 4
    await expect(page.getByRole('button', {name: 'Search'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Search" butonun gorunur oldugunu dogrular');

});
test('ST035PurchaseProducts TC02- Prorudcts sayfasi Free Buton aktiflik testi', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    const studentPage = new StudentPage(page);
    await studentPage.stLoginWithMethod(
        process.env.MAIL!,
        process.env.PASSWORD!
    );

    await page.waitForTimeout(2000);

    await expect(page).toHaveURL(/panel/);
    LoggerHelper.logInfo('Student kullanicisi "panel" sayfasinda oldugunu dogrular');

    await page.getByRole('link', {name: 'Home'}).click();


    await page.getByRole('link', {name: 'Store'}).click();

    await expect(page.getByRole('textbox', {name: 'Search in store'})).toBeVisible();

    //
    // await expect(page.getByText(/^\d+\s+Products$/)).toBeVisible();

    const badge = page.locator('.course-count-badge');

    // 1. Filtreleme öncesi ilk ürün sayısını al
    await expect(badge).toBeVisible();
    await expect(badge).toHaveText(/^\d+\s+Products$/);

    const initialCount = Number((await badge.innerText()).match(/\d+/)?.[0]);
    LoggerHelper.logInfo(`Filtreleme Öncesi Ürün Sayısı: ${initialCount}`);



    // 2. Free filtresini uygula (Eğer formda submit/Filter butonu varsa ayrıca tıklanmalı)
    const freeCheckbox =  page.getByText('Free Shipping');
    await expect(freeCheckbox).toBeVisible();
    await freeCheckbox.click({ force: true });

    // Sayfanın filtrelenmiş URL'ye geçmesini ve badge'in güncellenmesini bekle
    await expect(page).toHaveURL(/free=on/);
    await expect(badge).toHaveText(/^\d+\s+Products$/);

    // 3. Filtreleme sonrası ürün sayısını al
    const filteredCount = Number((await badge.innerText()).match(/\d+/)?.[0]);
    LoggerHelper.logInfo(`Filtrelenmiş Free Ürün Sayısı: ${filteredCount}`);

    // 4. Doğrulama ve Loglama
    if (filteredCount < initialCount) {
        LoggerHelper.logInfo(`Filtreleme işlemi başarılı (${initialCount} -> ${filteredCount})`);
    } else {
        LoggerHelper.logError(`Filtreleme işlemi başarısız! İlk sayı: ${initialCount}, Son sayı: ${filteredCount}`);
    }


    expect(filteredCount).toBeLessThan(initialCount);


});
const storeFilterItems = [
    { elementName: 'Free', urlParam: /free=on/ },
    //{ elementName: 'Free Shipping', urlParam: /free_shipping=on/ },
    { elementName: 'Discount', urlParam: /discount=on/ },
];

for (const item of storeFilterItems) {
    test(`ST035PurchaseProducts TC03 - Store sayfasi Filtreleme elemanlari aktiflik testi: ${item.elementName}`, async ({ page }) => {
        const url = process.env.BASE_URL!;
        await page.goto(url);

        await page.getByRole('link', { name: 'Store' }).click();

        const badge = page.locator('.course-count-badge');

        // 1. Filtreleme öncesi ilk ürün sayısını al
        await expect(badge).toBeVisible();
        await expect(badge).toHaveText(/^\d+\s+Products$/);

        const initialCount = Number((await badge.innerText()).match(/\d+/)?.[0]);
        LoggerHelper.logInfo(`[${item.elementName}] Filtreleme Öncesi Ürün Sayısı: ${initialCount}`);

        // 2. Filtre checkbox'ını dinamik seç
        // Not: Eğer input gizliyse getByLabel(item.elementName, { exact: true }).check() veya click() daha stabildir
        const filterCheckbox = page.getByText(item.elementName, { exact: true });

        await expect(filterCheckbox).toBeVisible();
        await filterCheckbox.check({ force: true });

        // NOT: Eğer Store sayfasında checkbox seçince sayfa hemen yenilenmiyorsa aşağıdaki satırı aktif et:
        // await page.getByRole('button', { name: 'Filter' }).click();

        // Sayfanın ilgili filtrelenmiş URL'ye geçmesini ve badge'in güncellenmesini bekle
        await expect(page).toHaveURL(item.urlParam);
        await expect(badge).toHaveText(/^\d+\s+Products$/);

        // 3. Filtreleme sonrası ürün sayısını al
        const filteredCount = Number((await badge.innerText()).match(/\d+/)?.[0]);
        LoggerHelper.logInfo(`[${item.elementName}] Filtrelenmiş Ürün Sayısı: ${filteredCount}`);

        // 4. Doğrulama ve Loglama
        if (filteredCount < initialCount) {
            LoggerHelper.logInfo(`"${item.elementName}" Filtreleme işlemi başarılı (${initialCount} -> ${filteredCount})`);
        } else {
            LoggerHelper.logError(`"${item.elementName}" Filtreleme işlemi başarısız! İlk sayı: ${initialCount}, Son sayı: ${filteredCount}`);
        }

        expect(filteredCount).toBeLessThan(initialCount);
    });
}

