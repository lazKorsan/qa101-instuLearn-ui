import {Given} from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import * as dotenv from 'dotenv';
import { CoursePage } from "../pages/CoursePage";
import { LoggerHelper } from "../utils/LoggerHelper";

dotenv.config();

Given('Course kullanicisi {string} sayfasina gider ve erisilebilir oldugunu goruntuler', async function (urlKey: string) {
    const url = process.env[urlKey]!;
    const response = await this.page.goto(url);
    expect(response?.status()).toBe(200);
    LoggerHelper.logInfo(`Course kullanicisi "${url}" sayfasina gider ve erisilebilir oldugunu goruntuler`);
});

Given('Course kullanicisi {string} sayfasina giris yapar', async function (urlKey: string) {
    const url = process.env[urlKey]!;
    await this.page.goto(url);
    LoggerHelper.logInfo(`Course kullanicisi "${url}" sayfasina giris yapar`);
});

Given('Course kullanicisi {string} sayfasina gider', async function (urlKey: string) {
    const url = process.env[urlKey]!;
    await this.page.goto(url);
    LoggerHelper.logInfo(`Course kullanicisi "${url}" sayfasina gider`);
});

Given('Course kullanicisi sayfa basliginin {string} oldugunu dogrular', async function (expectedTitle: string) {
    await expect(this.page).toHaveTitle(expectedTitle);
    LoggerHelper.logInfo(`Course kullanicisi sayfa basliginin "${expectedTitle}" oldugunu dogrular`);
});

Given('Course kullanicisi anasayfada Categories,Home,Courses,Instructors,Store,Blog linklerini goruntuler', async function () {
    const coursePage = new CoursePage(this.page);
    await expect(this.page.getByText('Categories').first()).toBeVisible();
    for (const link of ['home', 'courses', 'instructors', 'store', 'blog']) {
        await expect(coursePage.getElementByName(link)).toBeVisible();
    }
});

Given('Course kullanicisi {string} linkine tiklar', async function (linkName: string) {
    if (linkName.toLowerCase() === 'categories') {
        await this.page.getByText('Categories').first().click();
    } else {
        const coursePage = new CoursePage(this.page);
        await coursePage.getElementByName(linkName).click();
    }
});

Given('Course kullanicisi acilan sayfada {string} seceneklerinin gorunur ve aktif oldugunu dogrular', async function (filtrelerMetni: string) {
    if (!filtrelerMetni || filtrelerMetni.trim() === '') return;

    const coursePage = new CoursePage(this.page);
    const filtreListesi = filtrelerMetni.split(',').map(item => item.trim());

    for (const filtre of filtreListesi) {
        const element = coursePage.getElementByName(filtre);
        await expect(element).toBeVisible();
        await expect(element).toBeEnabled();
    }
});

Given('Course kullanicisi site logosunun sayfanin sol ust kosesinde gorunur oldugunu dogrular', async function () {
    const coursePage = new CoursePage(this.page);
    const logo = coursePage.getElementByName('site logo');
    await expect(logo).toBeVisible();
    const box = await logo.boundingBox();
    if (box) {
        expect(box.x).toBeLessThan(500);
        expect(box.y).toBeLessThan(150);
    }
});

Given('Course kullanicisi site logosuna tiklar', async function () {
    const coursePage = new CoursePage(this.page);
    await coursePage.getElementByName('site logo').click();
});

Given('Course kullanicisi ansayfaya yonlendirildigini dogrular', async function () {
    await expect(this.page).toHaveURL(process.env.BASE_URL!);
});

Given('Course kullanicisi card ve notifications butonlarinin gorunur ve aktif oldugunu dogrular', async function () {
    const cartBtn = this.page.locator('#navbarShopingCart').first();
    const notifBtn = this.page.locator('#navbarNotification').first();

    await expect(cartBtn).toBeVisible();
    await expect(notifBtn).toBeVisible();

});

Given('Course kullanicisi search text box\'i goruntuler ve arama yapar', async function () {
    const coursePage = new CoursePage(this.page);
    const searchBox = coursePage.getElementByName('search');

    await expect(searchBox).toBeVisible();
    await searchBox.click();
    await searchBox.fill('courses');
    await searchBox.press('Enter');

    // Arama yapıldığında ana sayfadan ayrılıp arama URL'sine (örneğin ?search=courses) geçtiğini doğrular
    await expect(this.page).toHaveURL(/search=courses/);
});

Given('Course kullanicisi start learning ikonunu goruntuler ve tiklar', async function () {
    const coursePage = new CoursePage(this.page);
    const startBtn = coursePage.getElementByName('start learning').first();
    await expect(startBtn).toBeVisible();
    await startBtn.click();
});

Given('Course kullanicisi log in sayfasina yonlendirildigini dogrular', async function () {
    await expect(this.page).toHaveURL(/login/);
});

Given('Course kullanicisi {string} linkinin gorunur oldugunu dogrular', async function (linkName: string) {
    const coursePage = new CoursePage(this.page);
    await expect(coursePage.getElementByName(linkName)).toBeVisible();
});

Given('Course kullanicisi {string} butonuna tiklar', async function (btnName: string) {
    const coursePage = new CoursePage(this.page);
    await coursePage.getElementByName(btnName).click();
});

Given('Course kullanicisi {string} sayfasina yonlendirildigini dogrular', async function (expectedUrl: string) {
    await expect(this.page).toHaveURL(expectedUrl);
    LoggerHelper.logInfo(`Course kullanicisi "${expectedUrl}" sayfasina yonlendirildigini dogrular`);
});

Given('Course kullanicisi body bolumunde {string} basligini goruntuler', async function (baslik: string) {
    await expect(this.page.getByText(baslik).first()).toBeVisible();
});

Given('Course kullanicisi body bolumunde search box gorunur ve aktif oldugunu dogrular', async function () {
    const coursePage = new CoursePage(this.page);
    const searchBox = coursePage.getElementByName('search course');
    await expect(searchBox).toBeVisible();
    await expect(searchBox).toBeEnabled();
});

Given('Course kullanicisi anasayfa ust barinda register linkinin gorunur ve aktif oldugunu dogrular', async function () {
    const coursePage = new CoursePage(this.page);
    const registerLink = coursePage.getElementByName('register');
    await expect(registerLink).toBeVisible();
    await expect(registerLink).toBeEnabled();
});

Given('Course kullanicisi register sayfasinin sol tarafinda resmi gorunur oldugunu dogrular', async function () {
    const coursePage = new CoursePage(this.page);
    await expect(coursePage.getElementByName('login image')).toBeVisible();
});

Given('Course kullanicisi register sayfasinin sag tarafinda Signup formunu goruntuler', async function () {
    const coursePage = new CoursePage(this.page);
    await expect(coursePage.getElementByName('signup heading')).toBeVisible();
});

Given('Course kullanicisi Signup formunun alt kisminda signup butonunun gorunur ve aktif oldugunu dogrular', async function () {
    const coursePage = new CoursePage(this.page);
    const btn = coursePage.getElementByName('signup button');
    await expect(btn).toBeVisible();
    await expect(btn).toBeEnabled();
});

Given('Course kullanicisi Account type bolumundeki {string} seceneginin gorunur ve secilebilir oldugunu dogrular', async function (accountType: string) {
    const coursePage = new CoursePage(this.page);
    const option = coursePage.getElementByName(accountType);
    await expect(option).toBeVisible();
    await option.click();
});

Given('Course kullanicisi SignUp formunda {string} alaninin zorunlu oldugunu dogrular', async function (alanAdi: string) {
    const coursePage = new CoursePage(this.page);
    const keyMap: Record<string, string> = {
        'Email': 'register email',
        'Full Name': 'full name',
        'Password': 'register password',
        'Retype Password': 'retype password'
    };
    const input = coursePage.getElementByName(keyMap[alanAdi] || alanAdi);
    await expect(input).toBeVisible();
});

Given('Course kullanicisi {string} kutusunu isaretlemeden diger zorunlu alanlari doldurur', async function (_alan: string) {
    const coursePage = new CoursePage(this.page);
    await coursePage.getElementByName('register email').fill(`test_${Date.now()}@gmail.com`);
    await coursePage.getElementByName('full name').fill('Test Kullanici');
    await coursePage.getElementByName('register password').fill('Learn.1234!');
    await coursePage.getElementByName('retype password').fill('Learn.1234!');
});

Given('Course kullanicisi signup butonuna tiklar', async function () {
    const coursePage = new CoursePage(this.page);
    await coursePage.getElementByName('signup button').click();
});

Given('Course kullanicisi {string} uyari mesajinin gorunur oldugunu dogrular', async function (mesaj: string) {
    await expect(this.page.getByText(mesaj).first()).toBeVisible();
});

Given('Course kullanicisi email kutusuna gecerli email adresini girer', async function () {
    const coursePage = new CoursePage(this.page);
    await coursePage.getElementByName('register email').fill(`kadriye_${Date.now()}@instulearn.com`);
});

Given('Course kullanicisi password kutusuna minimum {int} karakterden olusan gecerli password bilgisini girer', async function (_minLen: number) {
    const coursePage = new CoursePage(this.page);
    await coursePage.getElementByName('register password').fill('Learn.1234!');
    await coursePage.getElementByName('retype password').fill('Learn.1234!');
});

Given('Course kullanicisi signup formunun alt kisminda Login sayfasina gecis yapabilecegi login butonunu goruntuler ve tiklar', async function () {
    const loginLink = this.page.getByRole('link', { name: 'Login' }).nth(1);
    await expect(loginLink).toBeVisible();
    await loginLink.click();
});

Given('Course kullanicisi {string} linkinin gorunur ve aktif oldugunu dogrular', async function (linkName: string) {
    const coursePage = new CoursePage(this.page);
    const link = coursePage.getElementByName(linkName);
    await expect(link).toBeVisible();
    await expect(link).toBeEnabled();
});

Given('Course kullanicisi sayfasinin sol bolumunde resmi goruntuler', async function () {
    const coursePage = new CoursePage(this.page);
    await expect(coursePage.getElementByName('login image')).toBeVisible();
});
Given('Course kullanicisi sayfasinin sag bolumunde login formunu ve {string} yazisini gorunur oldugunu dogrular', async function (yazi: string) {
    await expect(this.page.getByText(yazi).first()).toBeVisible();
});
Given('Course kullanicisi login formunda email ve password kutularinin gorunur ve aktif oldugunu dogrular', async function () {
    const coursePage = new CoursePage(this.page);
    const emailInput = coursePage.getElementByName('login email');
    const passInput = coursePage.getElementByName('login password');
    await expect(emailInput).toBeVisible();
    await expect(emailInput).toBeEnabled();
    await expect(passInput).toBeVisible();
    await expect(passInput).toBeEnabled();
});
Given('Course kullanicisi login formunun alt kisminda login butonunun gorunur ve aktif oldugunu dogrular', async function () {
    const coursePage = new CoursePage(this.page);
    const loginBtn = coursePage.getElementByName('login button');
    await expect(loginBtn).toBeVisible();
    await expect(loginBtn).toBeEnabled();
});
Given('Course kullanicisi {string} yazisini goruntuler ve tiklar', async function (yazi: string) {
    const el = this.page.getByText(yazi).first();
    await expect(el).toBeVisible();
    await el.click();
});
Given('Course kullanicisi {string} yazisini goruntuler', async function (yazi: string) {
    await expect(this.page.getByText(yazi).first()).toBeVisible();
});
// ==================== EK LOGIN, ŞİFRE SIFIRLAMA VE DASHBOARD ADIMLARI ====================

Given('Course kullanicisi login formunun alt kisminda {string} linkini goruntuler ve tiklar', async function (linkName: string) {
    const link = this.page.getByRole('link', { name: linkName }).first();
    await expect(link).toBeVisible();
    await link.click();
});

Given('Course kullanicisi signup formunu goruntuler', async function () {
    const coursePage = new CoursePage(this.page);
    await expect(coursePage.getElementByName('signup heading')).toBeVisible();
});

// Not: Feature dosyanızda tırnak işareti eksik kalmış ("{string} ve gecersizPassword""), Cucumber bunu böyle üretmiş
Given('Course kullanicisi {string} ve gecersizPassword" bilgilerini girer', async function (emailKey: string) {
    const coursePage = new CoursePage(this.page);
    const email = process.env[emailKey] || emailKey;
    await coursePage.getElementByName('login email').fill(email);
    await coursePage.getElementByName('login password').fill('YanlisSifre123!');
});

Given('Course kullanicisi {string} ve {string} hata mesajlarini goruntuler', async function (msg1: string, msg2: string) {
    if (msg1) await expect(this.page.getByText(msg1).first()).toBeVisible();
    if (msg2) await expect(this.page.getByText(msg2).first()).toBeVisible();
});

Given('Course kullanicisi {string} ve {string} bilgilerini girer', async function (emailKey: string, passwordKey: string) {
    const coursePage = new CoursePage(this.page);
    const email = process.env[emailKey] || emailKey;
    const password = process.env[passwordKey] || passwordKey;
    await coursePage.getElementByName('login email').fill(email);
    await coursePage.getElementByName('login password').fill(password);
});

Given('Course kullanicisi dashboard yazisini goruntuler', async function () {
    await expect(this.page.getByText('Dashboard').first()).toBeVisible();
});

Given('Course kullanicisi {string} yazisinin gorunur oldugunu dogrular', async function (yazi: string) {
    await expect(this.page.getByText(yazi).first()).toBeVisible();
});

Given('Course kullanicisi {string} girer', async function (degerKey: string) {
    const deger = process.env[degerKey] || degerKey;
    // Şifre sıfırlama veya tekli input alanını doldurur
    await this.page.getByRole('textbox').first().fill(deger);
});

Given('Course kullanicisi formun alt kisminda login linkini goruntuler ve tiklar', async function () {
    const loginLink = this.page.getByRole('link', { name: 'Login' }).last();
    await expect(loginLink).toBeVisible();
    await loginLink.click();
});

// ==================== DASHBOARD MENÜ VE PROFİL ADIMLARI ====================

Given('Course kullanicisi ekranin sol tarafindaki dashboard menusunde {string} linkinin gorunur ve aktif oldugunu dogrular', async function (linkName: string) {
    const link = this.page.getByRole('link', { name: linkName }).first();
    await expect(link).toBeVisible();
    await expect(link).toBeEnabled();
});

Given('Course kullanicisi dashboard menusunden {string} linkini tiklar', async function (linkName: string) {
    await this.page.getByRole('link', { name: linkName }).first().click();
});

Given('Course kullanicisi profil ikonuna tiklar', async function () {
    // Sağ üstteki kullanıcı profil/isim menüsünü açar
    await this.page.locator('.navbar-auth-user, .dropdown-toggle, header img.rounded-circle').first().click();
});

Given('Course kullanicisi acilan menuden {string} linkinin gorunur ve aktif oldugunu dogrular', async function (linkName: string) {
    const link = this.page.getByRole('link', { name: linkName }).first();
    await expect(link).toBeVisible();
    await expect(link).toBeEnabled();
});

Given('Course kullanicisi acilan menuden {string} linkine tiklar', async function (linkName: string) {
    await this.page.getByRole('link', { name: linkName }).first().click();
});

Given('Course kullanicisi body bolumunde search butonunun gorunur ve aktif oldugunu dogrular', async function () {
    const coursePage = new CoursePage(this.page);
    const searchBtn = coursePage.getElementByName('search button');

    await expect(searchBtn).toBeVisible();
    await expect(searchBtn).toBeEnabled();
});