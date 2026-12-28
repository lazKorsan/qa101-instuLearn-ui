import { ReusableMethods } from "../utils/ReusableMethods";
import { BasePage } from "./BasePage";
import { expect, Locator, Page } from "@playwright/test";
import { LoggerHelper } from "../utils/LoggerHelper";

export class QuizPage extends BasePage {
    private elementMap: Record<string, Locator>;

    constructor(page: Page) {
        super(page);

        // Quiz kullanicisinin tum locator'lari tek yerde
        this.elementMap = {
            'home': page.getByRole('link', { name: 'Home', exact: true }),
            'courses': page.getByRole('link', { name: 'Courses', exact: true }),
            'instructors': page.getByRole('link', { name: 'Instructors', exact: true }),
            'store': page.getByRole('link', { name: 'Store', exact: true }),
            'blog': page.getByRole('link', { name: 'Blog', exact: true }),
            'site logo': page.getByRole('link', { name: 'site logo' }),
            'cart': page.locator('#navbarShopingCart').filter({ visible: true }),
            'notifications': page.locator('#navbarNotification').filter({ visible: true }),
            'top search box': page.getByRole('textbox', { name: 'Search', exact: true }),
            'start learning': page.getByRole('link', { name: 'Start learning', exact: true }),
            'login': page.getByRole('link', { name: 'Login', exact: true }),
            'register': page.getByRole('link', { name: 'Register', exact: true }),
            'body heading': page.getByRole('heading', { name: 'Transform Your Future with InstuLearn' }),
            'body search box': page.getByRole('textbox', { name: 'Search courses and' }),
            'body search button': page.getByRole('button', { name: 'Search', exact: true }),
            'login image': page.getByRole('img', { name: 'Login' }),
            'email box': page.getByRole('textbox', { name: 'Email:', exact: true }),
            'password box': page.getByRole('textbox', { name: 'Password:' }),
            'login button': page.getByRole('button', { name: 'Login', exact: true }),
            'forgot password': page.getByRole('link', { name: 'Forgot your password' }),
            'login form text': page.getByText('Log in to your account'),
            'invalid email error': page.getByText('The selected email is invalid'),
            'logout': page.getByRole('link', { name: 'Log out', exact: true }),
            'signup': page.getByRole('link', { name: 'Signup', exact: true }),
            'password recovery heading': page.getByRole('heading', { name: 'Password Recovery', exact: true }),
            'reset password button': page.getByRole('button', { name: 'Reset Password', exact: true }),
            'form login link': page.getByRole('link', { name: 'Login', exact: true }).nth(1),   // ikinci Login linki (ust bardaki degil) - kirilgan, ileride iyilestir
            'email reset message': page.getByText('Request done successfully!'),
            'register page signup heading': page.getByRole('heading', { name: 'Signup', exact: true }),
            'register page signup button': page.getByRole('button', { name: 'Signup', exact: true }),
            'student account button': page.getByText('Student', { exact: true }),
            'instructor account button': page.getByText('Instructor', { exact: true }),
            'organization account button': page.getByText('Organization', { exact: true }),
            'email error message': page.getByText('The email field is required.'),
            'full name error message': page.getByText('The full name field is'),
            'password error message': page.getByText('The password field is'),
            'retype password error message': page.getByText('The password confirmation'),
            'full name box': page.locator('input[name="full_name"]'),
            'register email box': page.getByRole('textbox', { name: 'Email :', exact: true }),
            'register password box': page.getByRole('textbox', { name: 'Password:', exact: true }),
            'register retype password box': page.getByRole('textbox', { name: 'Retype Password:', exact: true }),
            'term error message': page.getByText('The term field is required.').filter({ visible: true }),
            'terms checkbox': page.getByRole('checkbox', { name: 'I agree with terms & rules' }),
            'email format error message': page.getByText('The email must be a valid email address.'),
            'password length error message': page.getByText('The password must be at least 6 characters.'),
            'become instructor': page.getByRole('link', { name: 'Become instructor', exact: true }),
        };
    }

    getElementByName(elementName: string): Locator {
        const key = elementName.trim().toLowerCase();
        const locator = this.elementMap[key];
        if (!locator) {
            throw new Error(
                `[HATA] '${elementName}' QuizPage icinde bulunamadi! ` +
                `Gecerli degerler: ${Object.keys(this.elementMap).join(', ')}`
            );
        }
        return locator;
    }

    // Genel: verilen isimlerdeki elementlerin gorunur oldugunu dogrular
    async qzVerifyElementsVisible(elementNames: string[]): Promise<void> {
        for (const name of elementNames) {
            await expect(this.getElementByName(name)).toBeVisible();
            LoggerHelper.logInfo(`Quiz kullanicisi "${name}" elementinin gorunur oldugunu dogrular`);
        }
    }

    // Genel: verilen isimlerdeki elementlerin pasif (disabled) oldugunu dogrular
    async qzVerifyElementsDisabled(elementNames: string[]): Promise<void> {
        for (const name of elementNames) {
            await expect(this.getElementByName(name)).toBeDisabled();
            LoggerHelper.logInfo(`Quiz kullanicisi "${name}" elementinin pasif (disabled) oldugunu dogrular`);
        }
    }

    // Genel: verilen isimlerdeki elementlerin aktif (enabled) oldugunu dogrular
    async qzVerifyElementsEnabled(elementNames: string[]): Promise<void> {
        for (const name of elementNames) {
            await expect(this.getElementByName(name)).toBeEnabled();
            LoggerHelper.logInfo(`Quiz kullanicisi "${name}" elementinin aktif (enabled) oldugunu dogrular`);
        }
    }

    // Genel: verilen her linke ana sayfadan tiklar ve dogru adrese gittigini dogrular
    async qzVerifyLinksNavigation(baseUrl: string, navigationMap: Record<string, RegExp>): Promise<void> {
        for (const [name, expectedUrl] of Object.entries(navigationMap)) {
            await this.page.goto(baseUrl);
            await this.getElementByName(name).click();
            await expect(this.page).toHaveURL(expectedUrl);
            LoggerHelper.logInfo(`Quiz kullanicisi "${name}" linkine tiklayinca ilgili sayfaya yonlendirildigini dogrular`);
        }
    }

    // US002 - Ust bardaki linkler ve logo gorunur olmali
    async qzVerifyTopBarLinksVisible(): Promise<void> {
        await this.qzVerifyElementsVisible(['home', 'courses', 'instructors', 'store', 'blog', 'site logo']);
    }

    // US002 - Ust bar linkleri ilgili sayfalara yonlendirmeli, logo ana sayfaya donmeli
    async qzVerifyTopBarNavigation(baseUrl: string): Promise<void> {
        await this.qzVerifyLinksNavigation(baseUrl, {
            'courses': /\/classes/,
            'instructors': /\/instructors/,
            'store': /\/products/,
            'blog': /\/blog/,
        });

        // Logo: herhangi bir sayfadan ana sayfaya donmeli
        await this.getElementByName('site logo').click();
        await expect(this.page).toHaveURL(baseUrl);
        LoggerHelper.logInfo('Quiz kullanicisi logoya tiklayinca ana sayfaya dondugunu dogrular');
    }

    // US002 - Ust bardaki arama kutusu gorunur olmali ve arama yapilabilmeli
    async qzSearchFromTopBar(searchTerm: string): Promise<void> {
        const searchBox = this.getElementByName('top search box');

        await expect(searchBox).toBeVisible();
        await searchBox.fill(searchTerm);
        await searchBox.press('Enter');

        await expect(this.page.getByRole('heading', { name: `Results found for "${searchTerm}"` })).toBeVisible();
        LoggerHelper.logInfo(`Quiz kullanicisi ust bardan "${searchTerm}" aramasi yapar ve sonuc basligini gorur`);
    }

    // Ust bardaki Login linkine tiklar ve login sayfasina gidildigini dogrular
    async qzGoToLoginPage(): Promise<void> {
        await this.getElementByName('login').click();
        await expect(this.page).toHaveURL(/\/login/);
        LoggerHelper.logInfo('Quiz kullanicisi Login linkine tiklar ve login sayfasina gider');
    }

    // Login formuna verilen email ve sifreyi girer, Login butonuna tiklar
    async qzLogin(email: string, password: string): Promise<void> {
        await this.getElementByName('email box').fill(email);
        await this.getElementByName('password box').fill(password);
        await this.getElementByName('login button').click();
        LoggerHelper.logInfo('Quiz kullanicisi email ve sifresini girer, Login butonuna tiklar');
    }

    // Giris yapildigini (panel sayfasina yonlendirildigini) dogrular
    async qzVerifyLoggedIn(): Promise<void> {
        await expect(this.page).toHaveURL(/\/panel/);
        LoggerHelper.logInfo('Quiz kullanicisi basariyla giris yaptigini (panel sayfasinda oldugunu) dogrular');
    }
    async qzLogout() {
        await this.getElementByName('logout').click();
        LoggerHelper.logInfo('Quiz kullanicisi Log out linkine tiklar');
    }
    async qzVerifyLinkOpensInNewTab(elementName: string, expectedUrl: RegExp) {
        const newTabPromise = this.page.waitForEvent('popup');   // 1. yeni sekmeyi beklemeye basla
        await this.getElementByName(elementName).click();               // 2. linke tikla
        const newTab = await newTabPromise;                      // 3. acilan sekmeyi yakala
        await expect(newTab).toHaveURL(expectedUrl);                    // 4. yeni sekmenin adresini dogrula
        LoggerHelper.logInfo(`Quiz kullanicisi "${elementName}" linkine tiklar ve yeni sekmede dogru sayfanin acildigini dogrular`);
        await newTab.close();                                    // 5. yeni sekmeyi kapat
    }
    async qzRequestPasswordReset(email: string) {
        await this.getElementByName('email box').fill(email);      // mail kutusuna yaz
        await this.getElementByName('reset password button').click();          // Reset Password butonuna tikla
        LoggerHelper.logInfo('Quiz kullanicisi mailini girer ve Reset Password butonuna tiklar');
    }
    async qzClickElement(elementName: string) {
        await this.getElementByName(elementName).click();
        LoggerHelper.logInfo(`Quiz kullanicisi "${elementName}" elementine tiklar`);
    }
    async qzFillElement(elementName: string, text: string) {
        await this.getElementByName(elementName).fill(text);
        LoggerHelper.logInfo(`Quiz kullanicisi "${elementName}" alanina "${text}" yazar`);
    }
    async qzCheckElement(elementName: string) {
        await this.getElementByName(elementName).check();
        LoggerHelper.logInfo(`Quiz kullanicisi "${elementName}" secenegini secer`);
    }
    async qzForceCheckElement(elementName: string) {
        // Ozel tasarim onay kutusu: input'un ustunde label, label'in icinde link var.
        // Normal check() tiklayamiyor, bu yuzden force kullaniliyor.
        await this.getElementByName(elementName).check({ force: true });
        LoggerHelper.logInfo(`Quiz kullanicisi "${elementName}" kutusunu isaretler (force)`);
    }

    async qzVerifyElementsChecked(elementNames: string[]) {
        for (const name of elementNames) {
            await expect(this.getElementByName(name)).toBeChecked();
            LoggerHelper.logInfo(`Quiz kullanicisi "${name}" seceneginin secili oldugunu dogrular`);
        }
    }
    async qzVerifyElementsHidden(elementNames: string[]) {
        for (const name of elementNames) {
            await expect(this.getElementByName(name)).toBeHidden();
            LoggerHelper.logInfo(`Quiz kullanicisi "${name}" elementinin gorunmedigini dogrular`);
        }
    }
    async qzGoToUrl(url: string) {
        await this.page.goto(url);
        LoggerHelper.logInfo(`Quiz kullanicisi ${url} sayfasina gider`);
    }

    async qzVerifyUrl(expectedUrl: string) {
        await expect(this.page).toHaveURL(expectedUrl);
        LoggerHelper.logInfo(`Quiz kullanicisi sayfa adresinin ${expectedUrl} oldugunu dogrular`);
    }

    async qzVerifyTitle(expectedTitle: string) {
        await expect(this.page).toHaveTitle(expectedTitle);
        LoggerHelper.logInfo(`Quiz kullanicisi title degerinin "${expectedTitle}" oldugunu dogrular`);
    }
    async qzVerifyUrlContains(urlPart: string) {
        const methods = new ReusableMethods(this.page);
        await methods.verifyUrl(urlPart);
        LoggerHelper.logInfo(`Quiz kullanicisi sayfa adresinde "${urlPart}" oldugunu dogrular`);
    }
}