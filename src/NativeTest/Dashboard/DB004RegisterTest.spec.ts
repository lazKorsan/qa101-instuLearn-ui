import {test, expect} from '@playwright/test';
import * as dotenv from 'dotenv';
import {DashboardPage} from "../../pages/DashboardPage";

dotenv.config();

test('DB004RegisterTest TC01', async ({page}) => {

    await page.goto(process.env.BASE_URL!);

    // Ana sayfa ust barinda Register linki gorunur ve aktif olmali
    const registerLink = page.getByRole('link', {name: 'Register', exact: true});
    await expect(registerLink).toBeVisible();
    await expect(registerLink).toBeEnabled();

    // Tiklaninca register sayfasina gitmeli
    await registerLink.click();
    await expect(page).toHaveURL(/\/register/);
});

test('DB004RegisterTest TC02', async ({page}) => {

    await page.goto(process.env.BASE_URL! + 'register');

    // Register sayfasinin sol bolumunde resim gorunur olmali
    const registerImage = page.getByRole('img', {name: 'Login'});
    await expect(registerImage).toBeVisible();

    // Resim sayfanin sol yarisinda olmali
    const box = await registerImage.boundingBox();
    const pageWidth = await page.evaluate(() => window.innerWidth);
    expect(box!.x).toBeLessThan(pageWidth / 2);
});

test('DB004RegisterTest TC03', async ({page}) => {

    await page.goto(process.env.BASE_URL! + 'register');

    // Signup formu gorunur olmali
    const signupTitle = page.getByRole('heading', {level: 1, name: 'Signup'});
    await expect(signupTitle).toBeVisible();
    await expect(page.getByRole('textbox', {name: 'Email :'})).toBeVisible();
    await expect(page.getByRole('textbox', {name: 'Password:', exact: true})).toBeVisible();
    await expect(page.getByRole('textbox', {name: 'Retype Password:'})).toBeVisible();

    // Form sayfanin sag yarisinda olmali
    const box = await signupTitle.boundingBox();
    const pageWidth = await page.evaluate(() => window.innerWidth);
    expect(box!.x).toBeGreaterThan(pageWidth / 2);
});

test('DB004RegisterTest TC04', async ({page}) => {

    await page.goto(process.env.BASE_URL! + 'register');

    // Signup butonu gorunur ve aktif olmali
    const signupButton = page.getByRole('button', {name: 'Signup'});
    await expect(signupButton).toBeVisible();
    await expect(signupButton).toBeEnabled();

    // Buton formun altinda olmali (Retype Password kutusundan asagida)
    const buttonBox = await signupButton.boundingBox();
    const retypeBox = await page.getByRole('textbox', {name: 'Retype Password:'}).boundingBox();
    expect(buttonBox!.y).toBeGreaterThan(retypeBox!.y);

    /**
     * boundingBox(), Playwright'ın Locator sınıfına ait bir metot.
     *
     * Ne yapar? Elementin ekrandaki konumunu ve boyutunu döner.
     * Elementin etrafına görünmez bir dikdörtgen çizdiğini düşünebiliriz. Adı da buradan geliyor: bounding box = sınırlayıcı kutu.
     *
     * typescript
     * { x: 572, y: 942, width: 344, height: 48 }
     *
     *
     * Değer	Anlamı
     * x	Elementin sol kenarının, sayfanın solundan uzaklığı (piksel)
     * y	Elementin üst kenarının, sayfanın üstünden uzaklığı (piksel)
     * width	Genişlik
     * height	Yükseklik
     *
     * Koordinatlar sayfanın sol üst köşesinden başlar: orası (0, 0) noktası.
     * Sağa gittikçe x büyür, aşağı indikçe y büyür. Matematikteki grafiğin aksine y aşağı doğru artar.*/
});

test('DB004RegisterTest TC05', async ({page}) => {

    await page.goto(process.env.BASE_URL! + 'register');

    // Account type secenekleri: gorunen label -> gizli radio id'si
    const accountTypes: Record<string, string> = {
        'Student': '#role_user',
        'Instructor': '#role_teacher',
        'Organization': '#role_organization',
    };

    // Varsayilan olarak Student secili olmali
    await expect(page.locator('#role_user')).toBeChecked();

    for (const [labelText, radioId] of Object.entries(accountTypes)) {
        const label = page.locator(`label[for="${radioId.substring(1)}"]`);

        // Secenek gorunur olmali
        await expect(label).toBeVisible();
        await expect(label).toHaveText(labelText);

        // Tiklaninca secilebilir olmali
        await label.click();
        await expect(page.locator(radioId)).toBeChecked();
    }


});

test('DB004RegisterTest TC06', async ({page}) => {

    await page.goto(process.env.BASE_URL! + 'register');

    // Hicbir alan doldurulmadan Signup'a tiklanir
    await page.getByRole('button', {name: 'Signup'}).click();

    // Kayit yapilmamali, register sayfasinda kalinmali
    await expect(page).toHaveURL(/\/register/);

    // Bos birakilamaz alanlar icin hata mesajlari gorunmeli
    const requiredMessages = [
        'The email field is required.',
        'The full name field is required.',
        'The password field is required.',
        'The password confirmation field is required.',
    ];

    for (const message of requiredMessages) {
        await expect(page.getByText(message, {exact: true}), `'${message}' gorunmeli`).toBeVisible();
    }
});

test('DB004RegisterTest TC07', async ({page}) => {

    await page.goto(process.env.BASE_URL! + 'register');

    // Tum alanlar gecerli bilgilerle doldurulur, terms checkbox'i SECILMEZ
    const uniqueEmail = `nhn${Date.now()}@instulearn.com`;
    await page.getByRole('textbox', {name: 'Email :'}).fill(uniqueEmail);
    await page.locator('input[name="full_name"]').fill('Nihan Test');
    await page.getByRole('textbox', {name: 'Password:', exact: true}).fill('Test.12345!');
    await page.getByRole('textbox', {name: 'Retype Password:'}).fill('Test.12345!');

    await page.getByRole('button', {name: 'Signup'}).click();

    // Kayit yapilmamali ve terms hata mesaji gorunmeli
    await expect(page).toHaveURL(/\/register/);
    await expect(page.getByText('The term field is required.', {exact: true}).first()).toBeVisible();
});

test('DB004RegisterTest TC08', async ({page}) => {

    await page.goto(process.env.BASE_URL! + 'register');

    // Gecersiz email ile, diger alanlar gecerli doldurulur
    await page.getByRole('textbox', {name: 'Email :'}).fill('nihantest');
    await page.locator('input[name="full_name"]').fill('Nihan Test');
    await page.getByRole('textbox', {name: 'Password:', exact: true}).fill('Test.12345!');
    await page.getByRole('textbox', {name: 'Retype Password:'}).fill('Test.12345!');
    await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});

    await page.getByRole('button', {name: 'Signup'}).click();

    // Kayit yapilmamali ve email hata mesaji gorunmeli
    await expect(page).toHaveURL(/\/register/);
    await expect(page.getByText('The email must be a valid email address.', {exact: true}).first()).toBeVisible();
});

test('DB004RegisterTest TC09', async ({page}) => {

    await page.goto(process.env.BASE_URL! + 'register');

    // Kisa sifre ile (4 karakter), diger alanlar gecerli doldurulur
    const uniqueEmail = `nhn${Date.now()}@instulearn.com`;
    await page.getByRole('textbox', {name: 'Email :'}).fill(uniqueEmail);
    await page.locator('input[name="full_name"]').fill('Nihan Test');
    await page.getByRole('textbox', {name: 'Password:', exact: true}).fill('Ab.1');
    await page.getByRole('textbox', {name: 'Retype Password:'}).fill('Ab.1');
    await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});

    await page.getByRole('button', {name: 'Signup'}).click();

    // Kayit yapilmamali
    await expect(page).toHaveURL(/\/register/);

    // US'e gore minimum sifre uzunlugu 8 karakter olmali
    const passwordError = page.locator('.invalid-feedback').filter({hasText: 'The password must be at least'}).first();
    await expect(passwordError).toHaveText('The password must be at least 8 characters.');
});

test('DB004RegisterTest TC10', async ({page}) => {

    await page.goto(process.env.BASE_URL! + 'register');

    // Formun altindaki "Already have an account? Login" linki
    const formLoginLink = page.locator('div')
        .filter({hasText: 'Already have an account?'})
        .last()
        .getByRole('link', {name: 'Login'});

    await expect(formLoginLink).toBeVisible();

    // Tiklaninca login sayfasina gecilmeli
    await formLoginLink.click();
    await expect(page).toHaveURL(/\/login/);
});


// ===================== PAGE METOTLARI ILE =====================

const registerUrl = process.env.BASE_URL! + 'register';
const validPassword = 'Test.12345!';

test('DB004RegisterTest TC01 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(process.env.BASE_URL!);
    await dashboardPage.dbVerifyElementsVisible(['Register']);
    await dashboardPage.dbVerifyElementsEnabled(['Register']);
    await dashboardPage.dbClickAndVerifyUrl('Register', /\/register/);
});

test('DB004RegisterTest TC02 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(registerUrl);
    await dashboardPage.dbVerifyElementsVisible(['Register image']);
    await dashboardPage.dbVerifyElementOnSide('Register image', 'left');
});

test('DB004RegisterTest TC03 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(registerUrl);
    await dashboardPage.dbVerifyElementsVisible(['Signup title', 'Email', 'Password', 'Retype password']);
    await dashboardPage.dbVerifyElementOnSide('Signup title', 'right');
});

test('DB004RegisterTest TC04 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(registerUrl);
    await dashboardPage.dbVerifyElementsVisible(['Signup']);
    await dashboardPage.dbVerifyElementsEnabled(['Signup']);
    await dashboardPage.dbVerifyElementBelow('Signup', 'Retype password');
});

test('DB004RegisterTest TC05 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(registerUrl);
    await dashboardPage.dbVerifyElementsVisible(['Student', 'Instructor', 'Organization']);
    await dashboardPage.dbSelectAndVerifyAccountType('Student');
    await dashboardPage.dbSelectAndVerifyAccountType('Instructor');
    await dashboardPage.dbSelectAndVerifyAccountType('Organization');
});

test('DB004RegisterTest TC06 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(registerUrl);
    await dashboardPage.dbClickElement('Signup');
    await dashboardPage.dbVerifyUrl(/\/register/);
    await dashboardPage.dbVerifyMessagesVisible([
        'The email field is required.',
        'The full name field is required.',
        'The password field is required.',
        'The password confirmation field is required.',
    ]);
});

test('DB004RegisterTest TC07 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(registerUrl);
    await dashboardPage.dbFillRegisterForm(`nhn${Date.now()}@instulearn.com`, 'Nihan Test', validPassword, validPassword);
    await dashboardPage.dbClickElement('Signup');
    await dashboardPage.dbVerifyUrl(/\/register/);
    await dashboardPage.dbVerifyMessagesVisible(['The term field is required.']);
});

test('DB004RegisterTest TC08 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(registerUrl);
    await dashboardPage.dbFillRegisterForm('nihantest', 'Nihan Test', validPassword, validPassword);
    await dashboardPage.dbCheckTerms();
    await dashboardPage.dbClickElement('Signup');
    await dashboardPage.dbVerifyUrl(/\/register/);
    await dashboardPage.dbVerifyMessagesVisible(['The email must be a valid email address.']);
});

test('DB004RegisterTest TC09 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(registerUrl);
    await dashboardPage.dbFillRegisterForm(`nhn${Date.now()}@instulearn.com`, 'Nihan Test', 'Ab.1', 'Ab.1');
    await dashboardPage.dbCheckTerms();
    await dashboardPage.dbClickElement('Signup');
    await dashboardPage.dbVerifyUrl(/\/register/);
    await dashboardPage.dbVerifyErrorMessageText('The password must be at least', 'The password must be at least 8 characters.');
});

test('DB004RegisterTest TC10 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(registerUrl);
    await dashboardPage.dbVerifyElementsVisible(['Form login']);
    await dashboardPage.dbClickAndVerifyUrl('Form login', /\/login/);
});