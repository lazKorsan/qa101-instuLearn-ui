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
}