import {BasePage} from "./BasePage";
import {expect, Locator, Page} from "@playwright/test";

export class DashboardPage extends BasePage {
    private elementMap: Record<string, Locator>;

    constructor(page: Page) {
        super(page);
        this.elementMap = {
        };
    }

    async dbGoToHomePageAndVerifyAccess(url: string) {
        const response = await this.page.goto(url);
        expect(response?.status()).toBe(200);
        await expect(this.page).toHaveURL(url);
    }

    async dbVerifyTitle(expectedTitle: string) {
        await expect(this.page).toHaveTitle(expectedTitle);
    }
}