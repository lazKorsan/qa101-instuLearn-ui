import {BasePage} from "./BasePage";
import {Locator, Page} from "@playwright/test";

export class StudentPage extends BasePage {
    private elementMap: Record<string, Locator>;

    constructor(page: Page) {
        super(page);

        // Tek yer: Map. Field'lar yok!
        this.elementMap = {
            'login': page.getByRole('link', {name: 'Login'}),
            'email': page.getByRole('textbox', {name: 'Email:'}),
            'password': page.getByRole('textbox', {name: 'Password:'}),
            'submit': page.getByRole('button', {name: 'Login'}),
            'courses': page.getByRole('link', {name: 'Courses', exact: true}),
            'instructors': page.getByRole('link', {name: 'Instructors', exact: true}),
            'store': page.getByRole('link', {name: 'Store'}),
            'blog': page.getByRole('link', {name: 'Blog', exact: true}),
            'categories': page.getByText('Categories Development Web'),
            'home': page.getByRole('link', {name: 'Home', exact: true}),
            'card': page.locator('#navbarShopingCart').filter({visible: true}),
            'notifications': page.locator('#navbarNotification').filter({visible: true}),
            'start learning': page.getByRole('link', { name: 'Start learning' }),
            'register': page.getByRole('link', { name: 'Register' }),
            'search box': page.locator('//input[@placeholder="Search courses and instructors..."]'),
            'search': page.locator('(//button[@type="submit"])[2]'),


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
                `[HATA] '${elementName}' StudentPage içinde bulunamadı! ` +
                `Geçerli değerler: ${Object.keys(this.elementMap).join(', ')}`
            );
        }
        return locator;
    }


    async stLoginWithMethod(mail: string, password: string) {

        const page = this.page;

        await page.getByRole('link', {name: 'Login'}).click();


        await page.getByRole('textbox', {name: 'Email:'}).fill(mail);


        await page.getByRole('textbox', {name: 'Password:'}).fill(password);

        await page.getByRole('button', {name: 'Login'}).click();


    }


}