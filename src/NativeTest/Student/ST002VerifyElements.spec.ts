import {test, expect} from '@playwright/test';
import {StudentPage} from "../../pages/StudentPage";


const searchTerm='Math';

test('ST002VerifyElements TC09- SearchBox Testi', async ({page}) => {
    await page.goto(process.env.BASE_URL!);


    await page.getByRole('textbox', {name: 'Search courses and'}).fill(searchTerm);
    await page.getByRole('button', {name: 'Search'}).click();

    // aram sonucunu yazisi gorunur mu ?
    await expect(page.getByRole('heading', {name: `Results found for "${searchTerm}"`})).toBeVisible();

    // doenen aram sonucu yazısı 111 Results found for "Math"  bundan 111 neticesini cıkarıyoruz
    await expect(page.locator('h1')).toContainText(`Results found for "${searchTerm}"`);

    const searchResultText = await page.getByRole('heading', {name: `Results found for "${searchTerm}"`}).innerText();

    console.log(searchResultText);

    const urunSayisi = searchResultText.match(/\d+/)?.[0];

    console.log(`Bulunan ürün sayısı ${urunSayisi} dir`);

    await page.locator('xpath=//*[@class="webinar-card"]').first().waitFor();

    const sayfadakiUrunSayisi = await page.locator('xpath=//*[@class="webinar-card"]').count();

    console.log(`Sayfadaki ürün sayısı ${sayfadakiUrunSayisi} dir`);

    expect(sayfadakiUrunSayisi).toBe(Number(urunSayisi));

    const beklenenSayi = Number(urunSayisi);

    console.log(`✅ Doğrulama Başarılı: Sayfadaki ${sayfadakiUrunSayisi} ürün ile arama sonucu (${beklenenSayi}) birebir eşleşiyor.`);


});

const searchKeywords = ['Math', 'Python', 'Design', 'Web'];

for (const keyword of searchKeywords) {
    test(`ST002VerifyElements TC08 - SearchBox Testi (${keyword})`, async ({ page }) => {
        await page.goto(process.env.BASE_URL!);

        await page.getByRole('textbox', { name: 'Search courses and' }).fill(keyword);
        await page.getByRole('button', { name: 'Search' }).click();

        // Dinamik başlık doğrulaması
        const headingLocator = page.getByRole('heading', { name: `Results found for "${keyword}"` });
        await expect(headingLocator).toBeVisible();
        await expect(page.locator('h1')).toContainText(`Results found for "${keyword}"`);

        const searchResultText = await headingLocator.innerText();
        console.log(searchResultText);

        const urunSayisi = Number(searchResultText.match(/\d+/)?.[0] ?? 0);
        console.log(`[${keyword}] Bulunan ürün sayısı: ${urunSayisi}`);

        // Eğer sonuç 0'dan büyükse kartları bekle ve say (0 sonuç dönen kelimelerde timeout yememek için)
        const cards = page.locator('xpath=//*[@class="webinar-card"]');
        if (urunSayisi > 0) {
            await cards.first().waitFor();
        }

        const sayfadakiUrunSayisi = await cards.count();
        console.log(`[${keyword}] Sayfadaki ürün sayısı: ${sayfadakiUrunSayisi}`);

        expect(sayfadakiUrunSayisi).toBe(urunSayisi);
        console.log(`✅ Doğrulama Başarılı (${keyword}): Sayfadaki ${sayfadakiUrunSayisi} ürün ile arama sonucu (${urunSayisi}) birebir eşleşiyor.`);
    });
}



test('ST002VerifyElements TC01 - Ust bar elementleri gorunur ve aktif olmali', async ({page}) => {

    const studentPage = new StudentPage(page); //
    await page.goto(process.env.BASE_URL!);

    const elementsToVerify = ['Categories', 'Home', 'Courses', 'Instructors', 'Store', 'Blog'];

    for (const name of elementsToVerify) {
        const element = studentPage.getElementByName(name);
        await expect(element).toBeVisible();
        await expect(element).toBeEnabled();
    }

    console.log('Student kullanicisi ust bar elementlerinin gorunurlugunu ve aktifligini dogrular');
});


const menuItems = [
    {elementName: 'Home', expectedUrlPart: '/'},
    {elementName: 'Courses', expectedUrlPart: 'newest'},
    {elementName: 'Instructors', expectedUrlPart: 'instructors'},
    {elementName: 'Store', expectedUrlPart: 'products'},
    {elementName: 'Blog', expectedUrlPart: 'blog'},
];

for (const item of menuItems) {
    test(`ST002VerifyElements TC02 - Menü yönlendirme testi: ${item.elementName}`, async ({page}) => {
        const baseUrl = process.env.BASE_URL!;
        const studentPage = new StudentPage(page);

        await page.goto(baseUrl);

        // StudentPage içindeki haritadan elementi çekip tıklıyoruz
        await studentPage.getElementByName(item.elementName).click();

        const expectedFullUrl = item.expectedUrlPart === '/'
            ? new RegExp(`^${baseUrl}/?$`) // Sonunda slash olsa da olmasa da anasayfayı kabul eder
            : new RegExp(`${item.expectedUrlPart}$`);

        await expect(page).toHaveURL(expectedFullUrl);
        console.log(`Student kullanicisi "${item.elementName}" butonuna tikladi ve "${item.expectedUrlPart}" sayfasinda oldugunu dogruladi.`);
    });
}


test('ST002VerifyElements TC03 -Courses filtre checkboxlari gorunur ve aktif olmali', async ({page}) => {
    await page.goto(process.env.BASE_URL!);
    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();

    await page.getByRole('link', {name: 'Courses', exact: true}).click();
    await expect(page).toHaveURL(/classes\?sort=newest/);

    const filterCheckboxes = [
        {name: 'Upcoming', locator: page.getByRole('checkbox', {name: 'Upcoming'})},
        {name: 'Free', locator: page.getByRole('checkbox', {name: 'Free'})},
        {name: 'Discount', locator: page.getByRole('checkbox', {name: 'Discount'})},
        {name: 'Download', locator: page.getByRole('checkbox', {name: 'Download'})}
    ];

    for (const item of filterCheckboxes) {
        await expect(item.locator).toBeVisible();
        await expect(item.locator).toBeEnabled();
        console.log(`${item.name} checkbox'i gorunur ve aktif.`);

    }
});


test('ST002VerifyElements TC04 - Navbar Eleemntlerinin Gorunurluk Testi', async ({page}) => {
    await page.goto(process.env.BASE_URL!);
    const shoppingCart = page.locator('#navbarShopingCart').filter({visible: true});
    const notifications = page.locator('#navbarNotification').filter({visible: true});

    // Sepet ikonu gorunur ve ziyaretci oldugu icin pasif (disabled) olmali
    await expect(shoppingCart).toBeVisible();
    await expect(shoppingCart).toBeDisabled();
    console.log('ShoppingCart gorunur ve disabled durumunda dogrulandi.');

    // Bildirim ikonu gorunur ve ziyaretci oldugu icin pasif (disabled) olmali
    await expect(notifications).toBeVisible();
    await expect(notifications).toBeDisabled();
    console.log('Notifications gorunur ve disabled durumunda dogrulandi.');

});


test('ST002VerifyElements TC05- SearchBox Testi', async ({page}) => {
    await page.goto(process.env.BASE_URL!);


    await page.getByRole('textbox', {name: 'Search courses and'}).fill('Math');
    await page.getByRole('button', {name: 'Search'}).click();

    // aram sonucunu yazisi gorunur mu ?
    await expect(page.getByRole('heading', {name: 'Results found for "Math"'})).toBeVisible();

    // doenen aram sonucu yazısı 111 Results found for "Math"  bundan 111 neticesini cıkarıyoruz
    await expect(page.locator('h1')).toContainText('Results found for "Math"');

    const searchResultText = await page.getByRole('heading', {name: 'Results found for "Math"'}).innerText();

    console.log(searchResultText);

    const urunSayisi = searchResultText.match(/\d+/)?.[0];

    console.log(`Bulunan ürün sayısı ${urunSayisi} dir`);

    await page.locator('xpath=//*[@class="webinar-card"]').first().waitFor();

    const sayfadakiUrunSayisi = await page.locator('xpath=//*[@class="webinar-card"]').count();

    console.log(`Sayfadaki ürün sayısı ${sayfadakiUrunSayisi} dir`);

    expect(sayfadakiUrunSayisi).toBe(Number(urunSayisi));

    const beklenenSayi = Number(urunSayisi);

    console.log(`✅ Doğrulama Başarılı: Sayfadaki ${sayfadakiUrunSayisi} ürün ile arama sonucu (${beklenenSayi}) birebir eşleşiyor.`);


});



test('ST002VerifyElements TC06- StartLearning Butonu gorunurluk testi', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();

    await expect(page.getByRole('link', { name: 'Start learning' })).toBeVisible();
    console.log('Student kullanicisi "Start Learning" butonunun gorunurlugunu dogrular');

    await page.getByRole('link', { name: 'Start learning' }).click();

    await expect(page).toHaveURL(/login/);

    console.log('Student kullanicisi "Start Learning" butonunun "login" sayfasina yonlednirdiğini dogrular');
});



test('ST002VerifyElements TC07- Login | Register butonlarinin gorunurluk ve yonlendirme testi', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);
    await expect(page.getByRole('link', { name: 'Login' })).toBeVisible();
    console.log('Student kullanicisi "Login" butonun gorunurlugunu dogrular');
    await expect(page.getByRole('link', { name: 'Register' })).toBeVisible();
    console.log('Student kullanicisi "Register" butonun gorunurlugunu dogrular');
    await page.getByRole('link', { name: 'Login' }).click();

    await expect(page).toHaveURL(/login/);
    console.log('Student kullanicisi "login" sayfasinda oldugunu dogrular');

    await page.getByRole('link', { name: 'Register' }).click();
    await expect(page).toHaveURL(/register/);
    console.log('Student kullanicisi "Register" sayfasinda oldugunu dogrular');
});









