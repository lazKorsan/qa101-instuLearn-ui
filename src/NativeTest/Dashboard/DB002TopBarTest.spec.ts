import {test, expect} from '@playwright/test';
import * as dotenv from 'dotenv';
import {DashboardPage} from "../../pages/DashboardPage";
dotenv.config();

test('DB002TopBarTest TC01', async ({page}) => {

    // Dashboard kullanicisi site anaSayfasina gider
    await page.goto(process.env.BASE_URL!);

    // Ust bari (navigation) bulur
    const navbar = page.getByRole('navigation').first();
    /**.first() bu durumda "eşleşenlerin ilkini al" demek.
     * Üst menü sayfada en üstte olduğu için ilk <nav> her zaman o oluyor.*/

    // Categories menusunun gorunur oldugunu dogrular
    await expect(navbar.getByText('Categories')).toBeVisible();
    /** Burada page. yerine navbar. ile başladığımız için Playwright "Home" linkini sadece üst menünün içinde arıyor.
     Footer'da ya da sayfanın başka bir yerinde aynı isimde bir link olsa bile karışıklık olmuyor.
      Buna scope daraltma (zincirleme locator) denir.*/

    // Home, Courses, Instructors, Store, Blog linklerinin gorunur oldugunu dogrular
    const links = ['Home', 'Courses', 'Instructors', 'Store', 'Blog'];
    for (const linkName of links) {
        await expect(navbar.getByRole('link', {name: linkName, exact: true})).toBeVisible();
    }
    /**Neden exact: true? Sayfada "Home - Join as instructor" adında başka bir link de var.
     * exact olmadan Playwright iki linki birden bulur ve hata verir.*/
});



test('DB002TopBarTest TC02', async ({page}) => {

    await page.goto(process.env.BASE_URL!);
    const navbar = page.getByRole('navigation').first();

    // Her link ilgili sayfaya yonlendirmeli
    const linkUrls: Record<string, RegExp> = {
        'Courses': /\/classes/,
        'Instructors': /\/instructors/,
        'Store': /\/products/,
        'Blog': /\/blog/,
        'Home': /instulearn\.com\/?$/,
    };

    for (const [linkName, expectedUrl] of Object.entries(linkUrls)) {
        await navbar.getByRole('link', {name: linkName, exact: true}).click();
        await expect(page).toHaveURL(expectedUrl);
    }
    /**Üst bar her sayfada olduğu için linklere sırayla tıklayabiliyoruz.
     *  Her tıklamadan sonra ana sayfaya geri dönmemize gerek yok.*/

    // Courses sayfasinda filtreler gorunur ve aktif olmali
    await navbar.getByRole('link', {name: 'Courses', exact: true}).click();

    const filters = ['Upcoming', 'Free', 'Discount', 'Download'];
    for (const filterName of filters) {
        await expect(page.getByText(filterName, {exact: true})).toBeVisible();
        await expect(page.getByRole('checkbox', {name: filterName})).toBeEnabled();
    }

    // Siralama (Newest) dropdown'u
    const sortDropdown = page.getByRole('combobox');
    await expect(sortDropdown).toBeVisible();
    await expect(sortDropdown).toBeEnabled();

    // Type ve More options bolumleri
    await expect(page.getByRole('heading', {name: 'Type'})).toBeVisible();
    await expect(page.getByRole('heading', {name: 'More options'})).toBeVisible();
});

test('DB002TopBarTest TC03', async ({page}) => {

    //"Site logosu sayfanın sol üstünde bulunmalı ve tıklanınca ana sayfa yenilenmeli."

    await page.goto(process.env.BASE_URL!);

    // Logo gorunur olmali
    const logo = page.getByRole('link', {name: 'site logo'});
    await expect(logo).toBeVisible();

    // Logo sayfanin sol ustunde olmali
    const box = await logo.boundingBox();
    const pageWidth = await page.evaluate(() => window.innerWidth);
    expect(box!.x).toBeLessThan(pageWidth / 2);   // sayfanin sol yarisinda
    expect(box!.y).toBeLessThan(200);             // sayfanin ust kisminda

    /**boundingBox(): Elementin sayfadaki konumunu ve boyutunu verir:
     *  {x, y, width, height}. x soldan, y yukarıdan uzaklık.
     *  "Sol üst" ifadesini bu değerlerle kontrol ediyoruz.
     *
     *  ! işareti TypeScript'e "bu değer boş değil" der. Element görünür olduğu için güvenle kullanabiliriz.
     *
     *  page.evaluate(...): İçindeki kodu tarayıcıda çalıştırır. Burada pencerenin genişliğini almak için kullanıyoruz.*/


    // Logoya tiklaninca ana sayfa yeniden yuklenmeli
    await Promise.all([
        page.waitForEvent('load'),
        logo.click(),
    ]);
    /**Promise.all([...]): "Sayfanın yüklenmesini beklemeye başla ve aynı anda logoya tıkla" demek.
     * Önce tıklayıp sonra beklemeye başlasaydık, sayfa çok hızlı yüklendiğinde load olayını kaçırabilirdik.
     * await logo.click();                  // sayfa çok hızlı yüklenirse...
     * await page.waitForEvent('load');     // ...'load' sinyali kaçmış olabilir, sonsuza kadar bekler
     *
     * page.waitForEvent('load') da "tarayıcı bir sonraki load sinyalini verene kadar bekle" anlamına geliyor.
     *
     * Playwright'ın tanıdığı başka olaylar da var: 'dialog' (alert penceresi açıldığında),
     * 'popup' (yeni sekme açıldığında), 'request', 'response', 'console' gibi.
     * WebStorm'da page.waitForEvent(' yazdığında otomatik tamamlama sana bu listeyi gösterir.
     * İsimlerin nereden geldiğini görmek istersen
     * waitForEvent kelimesine Ctrl ile tıklayarak Playwright'ın tip tanımlarını açabilirsin.
     *
     * Logo düzgün çalışıyorsa: Tıklama yeni bir sayfa yüklemesini tetikler,
     * tarayıcı load sinyali verir, bekleme biter ve test devam eder. ✅
     *
     * Logo çalışmıyorsa (örneğin tıklanamıyorsa ya da hiçbir şey yapmıyorsa):
     * load sinyali hiç gelmez. Playwright zaman aşımına kadar bekler
     * ve test Timeout hatasıyla kırmızı olur. ❌ */

    await expect(page).toHaveURL(/instulearn\.com\/?$/);

});

test('DB002TopBarTest TC04', async ({page}) => {

    await page.goto(process.env.BASE_URL!);

    const cartButton = page.locator('#navbarShopingCart').first();
    const notificationsButton = page.locator('#navbarNotification').first();

    // Butonlar gorunur olmali
    await expect(cartButton).toBeVisible();
    await expect(notificationsButton).toBeVisible();

    // Butonlar aktif olmali
    await expect.soft(cartButton).toBeEnabled();
    await expect.soft(notificationsButton).toBeEnabled();

    /**expect.soft: Normal expect ilk hatada testi durduruyor.
     * cart butonu kırmızı olunca notifications butonunu hiç kontrol etmiyor.
     * expect.soft ise hatayı kaydediyor ve test devam ediyor.
     * Bug raporu yazarken bu çok işe yarar.*/
});

test('DB002TopBarTest TC05', async ({page}) => {

    await page.goto(process.env.BASE_URL!);

    // Ust bardaki Search kutusu gorunur ve aktif olmali
    const searchBox = page.getByRole('textbox', {name: 'Search', exact: true});
    await expect(searchBox).toBeVisible();
    await expect(searchBox).toBeEnabled();

    // Arama yapilabilmeli
    const searchWord = 'Java';
    await searchBox.fill(searchWord);
    await searchBox.press('Enter');

    // Arama sonuc sayfasina gidildigini ve sonuc bulundugunu dogrular
    await expect(page).toHaveURL(/search\?search=Java/);
    await expect(page.getByRole('heading', {level: 1})).toContainText(`Results found for "${searchWord}"`);

    /**HTML'de başlıklar 6 seviyeden oluşur:

     html
     <h1>En büyük, ana başlık</h1>
     <h2>Alt başlık</h2>
     <h3>Daha küçük başlık</h3>
     ... <h6>
     * getByRole('heading', {level: 1}) sadece <h1> etiketli başlıkları bulur.
     * level belirtmeden getByRole('heading') yazsaydık Playwright 4 başlığı birden bulurdu.
     * Ayrıca bir sayfada genellikle tek bir h1 olur, çünkü sayfanın ana başlığıdır.
     * Bu yüzden level: 1 çoğu zaman bir sayfanın ana başlığını bulmanın en güvenilir yoludur.*/
});

    test('DB002TopBarTest TC06', async ({page}) => {

        await page.goto(process.env.BASE_URL!);

        // Start learning gorunur olmali
        const startLearning = page.getByRole('link', {name: 'Start learning'});
        await expect(startLearning).toBeVisible();

        // Tiklandiginda ilgili sayfaya yonlendirmeli
        await startLearning.click();
        await expect(page).toHaveURL(/\/login/);
    });

    test('DB002TopBarTest TC07', async ({page}) => {

        await page.goto(process.env.BASE_URL!);

        const loginLink = page.getByRole('link', {name: 'Login', exact: true});
        const registerLink = page.getByRole('link', {name: 'Register', exact: true});

        // Login ve Register linkleri gorunur olmali
        await expect(loginLink).toBeVisible();
        await expect(registerLink).toBeVisible();

        // Login linki login sayfasina yonlendirmeli
        await loginLink.click();
        await expect(page).toHaveURL(/\/login/);

        // Register linki register sayfasina yonlendirmeli
        await registerLink.click();
        await expect(page).toHaveURL(/\/register/);
    });

// ===================== PAGE METOTLARI ILE =====================

test('DB002TopBarTest TC01 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(process.env.BASE_URL!);
    await dashboardPage.dbVerifyElementsVisible(['Categories', 'Home', 'Courses', 'Instructors', 'Store', 'Blog']);
});

test('DB002TopBarTest TC02 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(process.env.BASE_URL!);

    await dashboardPage.dbClickAndVerifyUrl('Courses', /\/classes/);
    await dashboardPage.dbClickAndVerifyUrl('Instructors', /\/instructors/);
    await dashboardPage.dbClickAndVerifyUrl('Store', /\/products/);
    await dashboardPage.dbClickAndVerifyUrl('Blog', /\/blog/);
    await dashboardPage.dbClickAndVerifyUrl('Home', /instulearn\.com\/?$/);

    await dashboardPage.dbClickAndVerifyUrl('Courses', /\/classes/);
    await dashboardPage.dbVerifyElementsEnabled(['Upcoming', 'Free', 'Discount', 'Download', 'Sort']);
    await dashboardPage.dbVerifyElementsVisible(['Sort', 'Type', 'More options']);
});

test('DB002TopBarTest TC03 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(process.env.BASE_URL!);
    await dashboardPage.dbVerifyElementsVisible(['Logo']);
    await dashboardPage.dbVerifyLogoTopLeft();
    await dashboardPage.dbClickLogoAndVerifyReload();
});

test('DB002TopBarTest TC04 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(process.env.BASE_URL!);
    await dashboardPage.dbVerifyElementsVisible(['Cart', 'Notifications']);
    await dashboardPage.dbVerifyElementsEnabled(['Cart', 'Notifications']);
});

test('DB002TopBarTest TC05 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(process.env.BASE_URL!);
    await dashboardPage.dbVerifyElementsVisible(['Search']);
    await dashboardPage.dbVerifyElementsEnabled(['Search']);
    await dashboardPage.dbSearch('Java');
    await dashboardPage.dbVerifySearchResult('Java');
});

test('DB002TopBarTest TC06 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(process.env.BASE_URL!);
    await dashboardPage.dbVerifyElementsVisible(['Start learning']);
    await dashboardPage.dbClickAndVerifyUrl('Start learning', /\/login/);
});

test('DB002TopBarTest TC07 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(process.env.BASE_URL!);
    await dashboardPage.dbVerifyElementsVisible(['Login', 'Register']);
    await dashboardPage.dbClickAndVerifyUrl('Login', /\/login/);
    await dashboardPage.dbClickAndVerifyUrl('Register', /\/register/);
});
