import {BasePage} from "./BasePage";
import {expect, Locator, Page} from "@playwright/test";

export class DashboardPage extends BasePage {
    private elementMap: Record<string, Locator>;

    constructor(page: Page) {
        super(page);

        const navbar = page.getByRole('navigation').first();

        this.elementMap = {
            // Ust bar
            'categories': navbar.getByText('Categories'),
            'home': navbar.getByRole('link', {name: 'Home', exact: true}),
            'courses': navbar.getByRole('link', {name: 'Courses', exact: true}),
            'instructors': navbar.getByRole('link', {name: 'Instructors', exact: true}),
            'store': navbar.getByRole('link', {name: 'Store', exact: true}),
            'blog': navbar.getByRole('link', {name: 'Blog', exact: true}),
            'logo': page.getByRole('link', {name: 'site logo'}),
            'start learning': page.getByRole('link', {name: 'Start learning'}),

            // En ust satir
            'search': page.getByRole('textbox', {name: 'Search', exact: true}),
            'cart': page.locator('#navbarShopingCart').first(),
            'notifications': page.locator('#navbarNotification').first(),
            'login': page.getByRole('link', {name: 'Login', exact: true}),
            'register': page.getByRole('link', {name: 'Register', exact: true}),

            // Courses sayfasi filtreleri
            'upcoming': page.getByRole('checkbox', {name: 'Upcoming'}),
            'free': page.getByRole('checkbox', {name: 'Free'}),
            'discount': page.getByRole('checkbox', {name: 'Discount'}),
            'download': page.getByRole('checkbox', {name: 'Download'}),
            'sort': page.getByRole('combobox'),
            'type': page.getByRole('heading', {name: 'Type'}),
            'more options': page.getByRole('heading', {name: 'More options'}),

            // Anasayfa body
            'body title': page.getByRole('heading', {level: 1, name: 'Transform Your Future with InstuLearn...'}),
            'body search': page.getByRole('textbox', {name: 'Search courses and instructors...'}),
            'body search button': page.getByRole('button', {name: 'Search', exact: true}),

            // Register sayfasi
            'register image': page.getByRole('img', {name: 'Login'}),
            'signup title': page.getByRole('heading', {level: 1, name: 'Signup'}),
            'email': page.getByRole('textbox', {name: 'Email :'}),
            'full name': page.locator('input[name="full_name"]'),
            'password': page.getByRole('textbox', {name: 'Password:', exact: true}),
            'retype password': page.getByRole('textbox', {name: 'Retype Password:'}),
            'terms': page.getByRole('checkbox', {name: 'I agree with terms & rules'}),
            'signup': page.getByRole('button', {name: 'Signup'}),
            'form login': page.locator('div').filter({hasText: 'Already have an account?'}).last()
                .getByRole('link', {name: 'Login'}),

            // Account type secenekleri (gorunen label'lar)
            'student': page.locator('label[for="role_user"]'),
            'instructor': page.locator('label[for="role_teacher"]'),
            'organization': page.locator('label[for="role_organization"]'),

            // Login sayfasi
            'login image': page.getByRole('img', {name: 'Login'}),
            'login title': page.getByRole('heading', {level: 1, name: 'Log in to your account'}),
            'login email': page.getByRole('textbox', {name: 'Email:'}),
            'login password': page.getByRole('textbox', {name: 'Password:', exact: true}),
            'login button': page.getByRole('button', {name: 'Login'}),
            'forgot password': page.getByRole('link', {name: 'Forgot your password?'}),
            'signup link': page.getByRole('link', {name: 'Signup'}),
        };
    }

    getElementByName(elementName: string): Locator {
        if (!elementName || !elementName.trim()) {
            throw new Error(`[HATA] Element adı boş olamaz! Geçerli değerler: ${Object.keys(this.elementMap).join(', ')}`);
        }

        const key = elementName.trim().replace(/:+$/, '').toLowerCase();
        const locator = this.elementMap[key];

        if (!locator) {
            throw new Error(
                `[HATA] '${elementName}' DashboardPage içinde bulunamadı! ` +
                `Geçerli değerler: ${Object.keys(this.elementMap).join(', ')}`
            );
        }
        return locator;
    }

    async dbGoToHomePageAndVerifyAccess(url: string) {
        const response = await this.page.goto(url);
        expect(response?.status()).toBe(200);
        await expect(this.page).toHaveURL(url);
    }

    async dbVerifyTitle(expectedTitle: string) {
        await expect(this.page).toHaveTitle(expectedTitle);
    }

    // Verilen elementlerin gorunur oldugunu dogrular
    async dbVerifyElementsVisible(elementNames: string[]) {
        for (const name of elementNames) {
            await expect(this.getElementByName(name), `'${name}' gorunur olmali`).toBeVisible();
        }
    }

    // Verilen elementlerin aktif oldugunu dogrular
    async dbVerifyElementsEnabled(elementNames: string[]) {
        for (const name of elementNames) {
            await expect(this.getElementByName(name), `'${name}' aktif olmali`).toBeEnabled();
        }
    }

    // Verilen elementlerin icine yazi yazilabildigini dogrular
    async dbVerifyElementsEditable(elementNames: string[]) {
        for (const name of elementNames) {
            await expect(this.getElementByName(name), `'${name}' yazilabilir olmali`).toBeEditable();
        }
    }

    // Elemente tiklar ve beklenen URL'e gidildigini dogrular
    async dbClickAndVerifyUrl(elementName: string, expectedUrl: string | RegExp) {
        await this.clickElement(this.getElementByName(elementName), elementName);
        const pattern = typeof expectedUrl === 'string' ? new RegExp(expectedUrl) : expectedUrl;
        await expect(this.page).toHaveURL(pattern);
    }

    // Logonun sayfanin sol ustunde oldugunu dogrular
    async dbVerifyLogoTopLeft() {
        const box = await this.getElementByName('logo').boundingBox();
        const pageWidth = await this.page.evaluate(() => window.innerWidth);
        expect(box!.x, 'Logo sayfanin sol yarisinda olmali').toBeLessThan(pageWidth / 2);
        expect(box!.y, 'Logo sayfanin ust kisminda olmali').toBeLessThan(200);
    }

    // Logoya tiklar ve ana sayfanin yeniden yuklendigini dogrular
    async dbClickLogoAndVerifyReload() {
        await Promise.all([
            this.page.waitForEvent('load'),
            this.getElementByName('logo').click(),
        ]);
        await expect(this.page).toHaveURL(/instulearn\.com\/?$/);
    }

    // Ust bardaki Search kutusunda arama yapar
    async dbSearch(searchWord: string) {
        const searchBox = this.getElementByName('search');
        await this.sendKeys(searchBox, searchWord, 'Search kutusu');
        await searchBox.press('Enter');
    }

    // Arama sonuc sayfasinin acildigini dogrular
    async dbVerifySearchResult(searchWord: string) {
        await expect(this.page).toHaveURL(/\/search/);
        await expect(this.page.getByRole('heading', {level: 1}))
            .toContainText(`Results found for "${searchWord}"`);
    }

    // ===================== DB004 - Register =====================

    // Elementin sayfanin sol veya sag yarisinda oldugunu dogrular
    async dbVerifyElementOnSide(elementName: string, side: 'left' | 'right') {
        const box = await this.getElementByName(elementName).boundingBox();
        const pageWidth = await this.page.evaluate(() => window.innerWidth);
        if (side === 'left') {
            expect(box!.x, `'${elementName}' sayfanin solunda olmali`).toBeLessThan(pageWidth / 2);
        } else {
            expect(box!.x, `'${elementName}' sayfanin saginda olmali`).toBeGreaterThan(pageWidth / 2);
        }
    }

    // Elementin referans elementin altinda oldugunu dogrular
    async dbVerifyElementBelow(elementName: string, referenceName: string) {
        const box = await this.getElementByName(elementName).boundingBox();
        const referenceBox = await this.getElementByName(referenceName).boundingBox();
        expect(box!.y, `'${elementName}', '${referenceName}' elementinin altinda olmali`).toBeGreaterThan(referenceBox!.y);
    }

    // Account type secenegine tiklar ve secildigini dogrular
    async dbSelectAndVerifyAccountType(typeName: string) {
        const radioIds: Record<string, string> = {
            'student': '#role_user',
            'instructor': '#role_teacher',
            'organization': '#role_organization',
        };
        const key = typeName.trim().toLowerCase();
        await this.clickElement(this.getElementByName(key), typeName);
        await expect(this.page.locator(radioIds[key]), `'${typeName}' secili olmali`).toBeChecked();
    }

    // Verilen elementin icine yazi yazar
    async dbFillElement(elementName: string, value: string) {
        await this.sendKeys(this.getElementByName(elementName), value, elementName);
    }

    // Verilen elemente tiklar
    async dbClickElement(elementName: string) {
        await this.clickElement(this.getElementByName(elementName), elementName);
    }

    // Terms checkbox'ini isaretler
    async dbCheckTerms() {
        await this.getElementByName('terms').check({force: true});
    }

    // Register formunu doldurur
    async dbFillRegisterForm(email: string, fullName: string, password: string, retypePassword: string) {
        await this.dbFillElement('email', email);
        await this.dbFillElement('full name', fullName);
        await this.dbFillElement('password', password);
        await this.dbFillElement('retype password', retypePassword);
    }

    // Verilen mesajlarin sayfada gorunur oldugunu dogrular
    async dbVerifyMessagesVisible(messages: string[]) {
        for (const message of messages) {
            await expect(this.page.getByText(message, {exact: true}).first(), `'${message}' gorunmeli`).toBeVisible();
        }
    }

    // Belirli bir metinle baslayan hata mesajinin tam metnini dogrular
    async dbVerifyErrorMessageText(startsWith: string, expectedText: string) {
        const errorMessage = this.page.locator('.invalid-feedback').filter({hasText: startsWith}).first();
        await expect(errorMessage).toHaveText(expectedText);
    }

    // Beklenen URL'de olundugunu dogrular
    async dbVerifyUrl(expectedUrl: string | RegExp) {
        const pattern = typeof expectedUrl === 'string' ? new RegExp(expectedUrl) : expectedUrl;
        await expect(this.page).toHaveURL(pattern);
    }


    // ===================== DB005 - Login =====================

    // Yeni sekmede acilan linke tiklar ve yeni sekmenin URL'ini dogrular
    async dbClickAndVerifyNewTabUrl(elementName: string, expectedUrl: string | RegExp) {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.clickElement(this.getElementByName(elementName), elementName),
        ]);
        const pattern = typeof expectedUrl === 'string' ? new RegExp(expectedUrl) : expectedUrl;
        await expect(newPage).toHaveURL(pattern);
    }

    // Login formunu doldurur
    async dbFillLoginForm(email: string, password: string) {
        await this.dbFillElement('login email', email);
        await this.getElementByName('login password').fill(password);
    }
}