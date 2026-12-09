import {BasePage} from "./BasePage";
import {Locator, Page} from "@playwright/test";

export class CoursePage extends BasePage {
    private elementMap : Record<string, Locator>;

    constructor(page : Page) {
        super(page);

        this.elementMap = {
            // Ust menu Linkleri
            'home': page.getByRole('link', { name: 'Home', exact: true }),
            'courses': page.getByRole('link', { name: 'Courses', exact: true }),
            'instructors': page.getByRole('link', { name: 'Instructors', exact: true }),
            'store': page.getByRole('link', { name: 'Store', exact: true }),
            'blog': page.getByRole('link', { name: 'Blog', exact: true }),
            'site logo': page.getByRole('link', { name: 'site logo', exact: true }),

            // Arama Alanlari
            'search course': page.getByRole('textbox', { name: 'Search courses and' }),
            'search button': page.getByRole('button', { name: 'Search' }),
            'search': page.getByRole('textbox', { name: 'Search', exact: true }),
            'hero section': page.locator('section').filter({ hasText: 'Transform Your Future with' }),

            // Ust Bar ve Butonlar
            'login': page.getByRole('link', { name: 'Login' }).first(),
            'register': page.getByRole('link', { name: 'Register' }),
            'start learning': page.getByRole('link', { name: 'Start learning' }),
            'cart info': page.getByText('Your cart is empty Empty').first(),

            // Login ve Register Sayfasi Elementleri
            'login image': page.getByRole('img', { name: 'Login' }),
            'login heading': page.getByRole('heading', { name: 'Log in to your account' }),
            'forgot password': page.getByRole('link', { name: 'Forgot your password?' }),
            'signup link': page.getByRole('link', { name: 'Signup' }),
            'signup heading': page.getByRole('heading', { name: 'Signup' }),
            'account type': page.getByText('Account type'),
            'student': page.getByText('Student', { exact: true }),
            'instructor': page.getByText('Instructor', { exact: true }),
            'organization': page.getByText('Organization')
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
                `[HATA] '${elementName}' ExamplePage içinde bulunamadı! ` +
                `Geçerli değerler: ${Object.keys(this.elementMap).join(', ')}`
            );
        }
        return locator;
    }
}