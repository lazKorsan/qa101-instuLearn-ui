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

    // US002 - Ust bardaki linkler ve logo gorunur olmali
    async qzVerifyTopBarLinksVisible(): Promise<void> {
        const topBarElements = ['home', 'courses', 'instructors', 'store', 'blog', 'site logo'];

        for (const name of topBarElements) {
            await expect(this.getElementByName(name)).toBeVisible();
            LoggerHelper.logInfo(`Quiz kullanicisi "${name}" elementinin gorunur oldugunu dogrular`);
        }
    }
}