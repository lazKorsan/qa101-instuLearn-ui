import {test, expect} from '@playwright/test';
import * as dotenv from 'dotenv';
import {DashboardPage} from "../../pages/DashboardPage";
dotenv.config();

const loginUrl = process.env.BASE_URL! + 'login';

test('DB005LoginTest TC01', async ({page}) => {

    await page.goto(process.env.BASE_URL!);

    // Ana sayfa ust barinda Login linki gorunur ve aktif olmali
    const loginLink = page.getByRole('link', {name: 'Login', exact: true});
    await expect(loginLink).toBeVisible();
    await expect(loginLink).toBeEnabled();

    // Tiklaninca login sayfasina gitmeli
    await loginLink.click();
    await expect(page).toHaveURL(/\/login/);
});

test('DB005LoginTest TC02', async ({page}) => {

    await page.goto(loginUrl);

    // Login sayfasinin sol bolumunde resim gorunur olmali
    const loginImage = page.getByRole('img', {name: 'Login'});
    await expect(loginImage).toBeVisible();

    const box = await loginImage.boundingBox();
    const pageWidth = await page.evaluate(() => window.innerWidth);
    expect(box!.x).toBeLessThan(pageWidth / 2);
});

test('DB005LoginTest TC03', async ({page}) => {

    await page.goto(loginUrl);

    // Login formu ve "Log in to your account" yazisi gorunur olmali
    const loginTitle = page.getByRole('heading', {level: 1, name: 'Log in to your account'});
    await expect(loginTitle).toBeVisible();
    await expect(page.getByRole('textbox', {name: 'Email:'})).toBeVisible();
    await expect(page.getByRole('textbox', {name: 'Password:'})).toBeVisible();

    // Form sayfanin sag yarisinda olmali
    const box = await loginTitle.boundingBox();
    const pageWidth = await page.evaluate(() => window.innerWidth);
    expect(box!.x).toBeGreaterThan(pageWidth / 2);
});

test('DB005LoginTest TC04', async ({page}) => {

    await page.goto(loginUrl);

    // Email ve password kutulari gorunur ve aktif olmali
    const emailBox = page.getByRole('textbox', {name: 'Email:'});
    const passwordBox = page.getByRole('textbox', {name: 'Password:'});

    for (const box of [emailBox, passwordBox]) {
        await expect(box).toBeVisible();
        await expect(box).toBeEnabled();
        await expect(box).toBeEditable();
    }
});

test('DB005LoginTest TC05', async ({page}) => {

    await page.goto(loginUrl);

    // Login butonu gorunur ve aktif olmali
    const loginButton = page.getByRole('button', {name: 'Login'});
    await expect(loginButton).toBeVisible();
    await expect(loginButton).toBeEnabled();

    // Buton formun altinda olmali (Password kutusundan asagida)
    const buttonBox = await loginButton.boundingBox();
    const passwordBox = await page.getByRole('textbox', {name: 'Password:'}).boundingBox();
    expect(buttonBox!.y).toBeGreaterThan(passwordBox!.y);
});

test('DB005LoginTest TC06', async ({page}) => {

    await page.goto(loginUrl);

    // Forgot your password? linki gorunur olmali
    const forgotLink = page.getByRole('link', {name: 'Forgot your password?'});
    await expect(forgotLink).toBeVisible();

    // Link yeni sekmede aciliyor: yeni sekmeyi bekle ve tikla
    const [forgotPage] = await Promise.all([
        page.waitForEvent('popup'),
        forgotLink.click(),
    ]);

    // Yeni sekmede Forgot password sayfasi acilmali
    await expect(forgotPage).toHaveURL(/\/forget-password/);
});

test('DB005LoginTest TC07', async ({page}) => {

    await page.goto(loginUrl);

    // Register (Signup) sayfasina gecis yapilabilmeli
    const signupLink = page.getByRole('link', {name: 'Signup'});
    await expect(signupLink).toBeVisible();
    await signupLink.click();
    await expect(page).toHaveURL(/\/register/);
});

test('DB005LoginTest TC08', async ({page}) => {

    await page.goto(loginUrl);
    const emailBox = page.getByRole('textbox', {name: 'Email:'});
    const passwordBox = page.getByRole('textbox', {name: 'Password:'});
    const loginButton = page.getByRole('button', {name: 'Login'});

    // 1. Durum: Bos form gonderilir
    await loginButton.click();
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByText('The email field is required.', {exact: true}).first()).toBeVisible();
    await expect(page.getByText('The password field is required.', {exact: true}).first()).toBeVisible();

    // 2. Durum: Kayitli olmayan email ve yanlis sifre girilir
    await emailBox.fill('nihan@test.com');
    await passwordBox.fill('yanlis123');
    await loginButton.click();
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByText('The selected email is invalid.', {exact: true}).first()).toBeVisible();
});

test('DB005LoginTest TC09', async ({page}) => {

    await page.goto(loginUrl);

    // Gecerli bilgilerle giris yapilir
    await page.getByRole('textbox', {name: 'Email:'}).fill(process.env.MAIL!);
    await page.getByRole('textbox', {name: 'Password:'}).fill(process.env.PASSWORD!);
    await page.getByRole('button', {name: 'Login'}).click();

    // Sisteme giris yapilmali: kullanici paneline yonlendirilmeli
    await expect(page).toHaveURL(/\/panel/);
});


// ===================== PAGE METOTLARI ILE =====================

test('DB005LoginTest TC01 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(process.env.BASE_URL!);
    await dashboardPage.dbVerifyElementsVisible(['Login']);
    await dashboardPage.dbVerifyElementsEnabled(['Login']);
    await dashboardPage.dbClickAndVerifyUrl('Login', /\/login/);
});

test('DB005LoginTest TC02 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(loginUrl);
    await dashboardPage.dbVerifyElementsVisible(['Login image']);
    await dashboardPage.dbVerifyElementOnSide('Login image', 'left');
});

test('DB005LoginTest TC03 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(loginUrl);
    await dashboardPage.dbVerifyElementsVisible(['Login title', 'Login email', 'Login password']);
    await dashboardPage.dbVerifyElementOnSide('Login title', 'right');
});

test('DB005LoginTest TC04 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(loginUrl);
    await dashboardPage.dbVerifyElementsVisible(['Login email', 'Login password']);
    await dashboardPage.dbVerifyElementsEnabled(['Login email', 'Login password']);
    await dashboardPage.dbVerifyElementsEditable(['Login email', 'Login password']);
});

test('DB005LoginTest TC05 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(loginUrl);
    await dashboardPage.dbVerifyElementsVisible(['Login button']);
    await dashboardPage.dbVerifyElementsEnabled(['Login button']);
    await dashboardPage.dbVerifyElementBelow('Login button', 'Login password');
});

test('DB005LoginTest TC06 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(loginUrl);
    await dashboardPage.dbVerifyElementsVisible(['Forgot password']);
    await dashboardPage.dbClickAndVerifyNewTabUrl('Forgot password', /\/forget-password/);
});

test('DB005LoginTest TC07 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(loginUrl);
    await dashboardPage.dbVerifyElementsVisible(['Signup link']);
    await dashboardPage.dbClickAndVerifyUrl('Signup link', /\/register/);
});

test('DB005LoginTest TC08 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(loginUrl);

    // Bos form
    await dashboardPage.dbClickElement('Login button');
    await dashboardPage.dbVerifyUrl(/\/login/);
    await dashboardPage.dbVerifyMessagesVisible(['The email field is required.', 'The password field is required.']);

    // Kayitli olmayan email ve yanlis sifre
    await dashboardPage.dbFillLoginForm('nihan@test.com', 'yanlis123');
    await dashboardPage.dbClickElement('Login button');
    await dashboardPage.dbVerifyUrl(/\/login/);
    await dashboardPage.dbVerifyMessagesVisible(['The selected email is invalid.']);
});

test('DB005LoginTest TC09 Method', async ({page}) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.navigateTo(loginUrl);
    await dashboardPage.dbFillLoginForm(process.env.MAIL!, process.env.PASSWORD!);
    await dashboardPage.dbClickElement('Login button');
    await dashboardPage.dbVerifyUrl(/\/panel/);
});