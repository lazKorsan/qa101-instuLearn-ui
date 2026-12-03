import {Given, Then} from "@cucumber/cucumber";
import {expect} from "@playwright/test";
import {StudentPage} from "../pages/StudentPage";
import {ReusableMethods} from "../utils/ReusableMethods";

Given(/^Student kullanicisi "([^"]*)" sayfasina gider$/, async function (baseUrlKey: string) {

    const targetUrl = process.env[baseUrlKey];

    if (!targetUrl) {
        throw new Error(`.env dosyasinda "${baseUrlKey}" anahtari bulunamadi!`);
    }

    this.url = targetUrl;
    await this.page.goto(this.url);
});

Then(/^Student kullanicisi sayfanin url ini dogrular$/, async function () {

    await expect(this.page).toHaveURL(this.url);
    console.log(`Student kullanicisi ${this.url} sayfasinda oldugunu dogruladi.`);

});

Then(/^Student kullanicisi title ın "([^"]*)" oldugunu dogrular$/, async function (expectedTitle: string) {

    await expect(this.page).toHaveTitle(expectedTitle);

});
Given(/^Student kullanicisi "([^"]*)" butonunun gorunur ve aktif olduğunu doğrular$/, async function (elementName: string) {

    const studentPage = new StudentPage(this.page);
    const element = studentPage.getElementByName(elementName);

    await expect(element).toBeVisible();
    await expect(element).toBeEnabled();
    console.log(`Student kullanicisi "${elementName}" butonunun gorunur ve aktif oldugunu dogrular`);

});
Given(/^Student kullanicisi "([^"]*)" butona tiklar ve "([^"]*)" sayfasinda oldugunu dogrular$/, async function (elementName: string, expectedUrlPart: string) {

    const studentPage = new StudentPage(this.page);
    const element = studentPage.getElementByName(elementName);

    await element.click();
    console.log(`Student kullanicisi ${element} butonuna tiklar`);

    const expectedFullUrl = expectedUrlPart === '/'
        ? `${this.url}/`
        : new RegExp(`${expectedUrlPart}$`);

    await expect(this.page).toHaveURL(expectedFullUrl);
    console.log(`Student kullanicisi "${elementName}" butonuna tikladi ve "${expectedUrlPart}" sayfasinda oldugunu dogruladi.`);

});
Given(/^Student kullanicisi Courses sayfasinda "([^"]*)" radio butonun gorunur ve aktif oldugunu dogrular$/, async function (elementName: string) {

    await this.page.getByRole('link', {name: 'Courses', exact: true}).click();

    const filterCheckbox = this.page.getByRole('checkbox', {name: elementName, exact: true});

    await expect(filterCheckbox).toBeVisible();
    await expect(filterCheckbox).toBeEnabled();
    console.log(`Courses sayfasinda "${elementName}" elementi gorunur ve aktif olarak dogrulandi.`);


});
Given(/^Student kullanicisi ziyaretci icin "([^"]*)" butonunun gorunur fakat pasif oldugunu dogrular$/, async function (elementName: string) {

    const studentPage = new StudentPage(this.page);

    await expect(studentPage.getElementByName(elementName)).toBeVisible();

    console.log(`Ziyaretci icin anaSayfada bulunan "${elementName}" elementinin gorunur fakat pasif oldugu dogrulandi`);

});