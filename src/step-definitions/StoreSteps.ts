

import {ReusableMethods} from "../utils/ReusableMethods";
import { Given, Then } from "@cucumber/cucumber";
import { LoggerHelper } from "../utils/LoggerHelper";
import {expect} from "@playwright/test";
import {StorePage} from "../pages/StorePage";

Given(/^The visitor navigates to "([^"]*)"$/, async function (urlKey:string) {
    const url=process.env[urlKey]!;

    await this.page.goto(url);

    LoggerHelper.logInfo(`Store kullanicisi "${url}" sayfasina gider`);
});

Given(/^The page URL should be correct$/, async function () {

    await expect(this.page).toHaveURL(this.url);
    console.log(`Successfully verified that the page URL is ${this.url}.`);
});

Given(/^The page title should be "([^"]*)"$/, async function (expectedTitle: string) {

    const methods = new ReusableMethods(this.page);

    await methods.verifyTitle(expectedTitle);

})

Then(/^The "([^"]*)" button should be visible and enabled$/, async function (elementName: string) {

    const storePage = new StorePage(this.page);
    const element = storePage.getElementByName(elementName);

    await expect(element).toBeVisible();
    await expect(element).toBeEnabled();

    console.log(`Successfully verified that the "${elementName}" button is visible and enabled.`);

});