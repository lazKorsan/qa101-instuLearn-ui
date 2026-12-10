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
            'organization': page.getByText('Organization'),

            // Login, Logout & Forgot Password
            'login email': page.getByRole('textbox', { name: 'Email:' }),
            'login password': page.getByRole('textbox', { name: 'Password:' }),
            'login button': page.getByRole('button', { name: 'Login' }),
            'logout': page.getByRole('link', { name: 'Logout' }),
            'log out': page.getByRole('link', { name: 'Log out' }),
            'reset password button': page.getByRole('button', { name: 'Reset Password' }),
            'reset success message': page.getByText('×Request done successfully!'),

               // Courses & Store Filtreleri
            'upcoming': page.getByText('Upcoming'),
            'free': page.getByText('Free', { exact: true }),
            'discount': page.getByText('Discount'),
            'download': page.getByText('Download'),
            'sort by': page.getByRole('combobox'),
            'type': page.getByRole('heading', { name: 'Type' }),
            'more options': page.getByRole('heading', { name: 'More options' }),
            'newest': page.getByRole('combobox').filter({ hasText: 'Newest' }).first(),



            // Register Sayfasi Input ve Butonlari
            'register email': page.getByRole('textbox', { name: 'Email :' }),
            'full name': page.locator('input[name="full_name"]'),
            'register password': page.getByRole('textbox', { name: 'Password:', exact: true }),
            'retype password': page.getByRole('textbox', { name: 'Retype Password:' }),
            'timezone': page.getByRole('combobox', { name: 'America/New_York' }),
            'terms checkbox': page.getByRole('checkbox', { name: 'I agree with terms & rules' }),
            'signup button': page.getByRole('button', { name: 'Signup' }),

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