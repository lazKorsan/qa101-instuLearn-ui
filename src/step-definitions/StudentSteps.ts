import {Given} from "@cucumber/cucumber";


Given(/^Student kullanicisi "([^"]*)" sayfasina gider$/, async function (baseUrlKey: string) {

    const url=process.env[baseUrlKey]!;

    await this.page.goto(url);

});