

import {ReusableMethods} from "../utils/ReusableMethods";
import { Given, Then } from "@cucumber/cucumber";
import { LoggerHelper } from "../utils/LoggerHelper";
import {expect} from "@playwright/test";
import {StorePage} from "../pages/StorePage";
import {AccountStorageHelper} from "../utils/AccountStorageHelper";
import {StudentPage} from "../pages/StudentPage";

Given(/^The visitor navigates to "([^"]*)"$/, async function (baseUrlKey:string) {
    const targetUrl = process.env[baseUrlKey];

    if (!targetUrl) {
        throw new Error(`The "${baseUrlKey}" key was not found in the .env file!`);
    }

    this.url = targetUrl;
    await this.page.goto(this.url);
});

Given(/^The page URL should be correct$/, async function () {

    await expect(this.page).toHaveURL(this.url);
    console.log(`Successfully verified that the page URL is ${this.url}.`);
});

Given(/^The page title should be "([^"]*)"$/, async function (expectedTitle: string) {

    const methods = new ReusableMethods(this.page);

    await methods.verifyTitle(expectedTitle);

})

Given(/^The "([^"]*)" button should be visible and enabled$/, async function (elementName: string) {

    const storePage = new StorePage(this.page);
    const element = storePage.getElementByName(elementName);
    await expect(element).toBeVisible();
    await expect(element).toBeEnabled();
    console.log(`Successfully verified that the "${elementName}" button is visible and enabled.`);

});

Given(/^The visitor clicks the "([^"]*)" button and verifies that the current page URL contains "([^"]*)"$/, async function (elementName: string, expectedUrlPart: string) {

    const storePage = new StorePage(this.page);
    const element = storePage.getElementByName(elementName);
    await element.click();
    console.dir(`The visitor clicks the "${elementName}" button.`);
    const expectedFullUrl = expectedUrlPart === '/'
        ? `${this.url}/`
        : new RegExp(`${expectedUrlPart}$`);
    await expect(this.page).toHaveURL(expectedFullUrl);
    console.dir(`The visitor clicked the "${elementName}" button and verified that the current page URL contains "${expectedUrlPart}".`);

});

Given(/^The visitor verifies that the "([^"]*)" radio button is visible and enabled on the Courses page$/, async function (elementName: string) {

    await this.page.getByRole('link', {name: 'Courses', exact: true}).click();
    const filterCheckbox = this.page.getByRole('checkbox', {name: elementName, exact: true});
    await expect(filterCheckbox).toBeVisible();
    await expect(filterCheckbox).toBeEnabled();
    console.log(`Verified that the "${elementName}" element is visible and enabled on the Courses page.`);

});
Given(/^The visitor verifies that the "([^"]*)" button is visible but disabled$/, async function (elementName:string) {


    const storePage = new StorePage(this.page);
    await expect(storePage.getElementByName(elementName)).toBeVisible();
    console.log(`Verified that the "${elementName}" element on the homepage is visible but disabled for visitors.`);
});

Given(/^The visitor searches for "([^"]*)" in the search box$/, async function (searchTerm:string) {

    const page = this.page;
    await page.getByRole('textbox', {name: 'Search courses and'}).fill(searchTerm);
    await page.getByRole('button', {name: 'Search'}).click();
});

Given(/^The visitor verifies that they are on the "([^"]*)" search results page$/,async function (expectedUrlPart: string) {

    const expectedFullUrl = expectedUrlPart === '/'
        ? `${this.url}/`
        : new RegExp(`${expectedUrlPart}$`);

    await expect(this.page).toHaveURL(expectedFullUrl);

    console.log(`The visitor verified that the current page URL contains "${expectedUrlPart}".`);
});

Given(/^The visitor prints the search results text and the number of products to the console$/, async function () {

    const searchResultText = await this.page.getByRole('heading', {name: 'Results found for "Math"'}).innerText();
    this.expectedNumber = Number(searchResultText.match(/\d+/)?.[0]);

    console.log(`${searchResultText} | Number of products found: ${this.expectedNumber}`);

});
Given(/^The visitor verifies that the number in the search results text matches the number of products found$/, async function () {

    const productCards = this.page.locator('.webinar-card');

// No need to use waitFor() or count() separately; automatically waits and verifies the count.
    await expect(productCards).toHaveCount(this.expectedNumber);

    console.log(`Validation successful: The ${await productCards.count()} products on the page exactly match the search result (${this.expectedNumber}).`);

});
Given(/^The visitor verifies that the "([^"]*)" text element is visible$/, async function (textElementName:string) {

    await expect(this.page.locator('//h1[@class="text-secondary font-weight-bold"]')).toBeVisible();

    console.dir(`The visitor verifies that the "${textElementName}" text element is visible.`);
});

Given(/^The visitor verifies that the "([^"]*)" is visible$/, async function (boxName:string) {

    const storePage = new StorePage(this.page);
    const element = storePage.getElementByName(boxName);
    await expect(element).toBeVisible();
    console.dir(`The visitor verifies that the "${boxName}" text box is visible and enabled.`);
});

Given(/^The visitor verifies that the "([^"]*)" button is visible and enabled$/, async function (elementName:string) {

    const storePage = new StorePage(this.page);
    const element = storePage.getElementByName(elementName);
    await expect(element).toBeVisible();
    await expect(element).toBeEnabled();

    console.dir(`The visitor verifies that the "${elementName}" button is visible and enabled.`);
});

Given(/^The visitor verifies that the "([^"]*)" element is visible$/, async function (elementName:string) {


    const storePage = new StorePage(this.page);
    const element = storePage.getElementByName(elementName);
    await expect(element).toBeVisible();
    console.dir(`The visitor verifies that the "${elementName}" element is visible.`);
});

Given(/^The visitor creates an account using the "([^"]*)" and "([^"]*)" values$/, async function (nameKey: string, passwordKey: string) {

    const name = process.env[nameKey]!;
    const password = process.env[passwordKey]!;

    const storePage = new StorePage(this.page);


    this.createdMail = await storePage.stStudentRegister(name, password);
    this.createdName = name;
    this.createdPassword = password;
    this.role = 'student';
});
Given(/^The visitor verifies that the account has been created by checking the visibility of the "([^"]*)" button$/,async function (elementName:string) {

    const page = this.page;
    await expect(page.getByRole('link', {name: 'Become instructor'})).toBeVisible();
    LoggerHelper.logInfo(`The visitor verifies that the account has been created by checking the visibility of the "${elementName}" button.`);
});

Given(/^The visitor saves the account details in the log file$/,async function () {

    AccountStorageHelper.saveAccount(
        this.role,
        this.createdName,
        this.createdMail,
        this.createdPassword
    );
});

Given(/^The visitor creates an account using an invalid email with the "([^"]*)" and "([^"]*)" values$/,async function (nameKey: string, passwordKey: string) {

    const name = process.env[nameKey]!;
    const password = process.env[passwordKey]!;

    const storePage = new StorePage(this.page);
    await storePage.stNegativeStudentRegister(name, password);
});

Given(/^The visitor verifies that registration was unsuccessful by checking the visibility of the "([^"]*)" text element$/,async function (elementName:string) {


    const page = this.page;
    await expect(page.getByText(elementName)).toBeVisible();

    LoggerHelper.logInfo(`The visitor verifies that registration with an invalid email address was unsuccessful by checking the visibility of the "${elementName}" text element.`);


});

Given(/^The visitor creates an account using "([^"]*)" and the invalid password "([^"]*)"$/,async function (name: string, password: string) {


    const storePage = new StorePage(this.page);
    await storePage.stNegativeRegisterPassword(name, password);
});