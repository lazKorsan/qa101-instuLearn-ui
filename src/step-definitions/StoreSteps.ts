

import {ReusableMethods} from "../utils/ReusableMethods";
import { Given, Then } from "@cucumber/cucumber";
import { LoggerHelper } from "../utils/LoggerHelper";

Given(/^The visitor navigates to "([^"]*)"$/, async function (urlKey:string) {
    const url=process.env[urlKey]!;

    await this.page.goto(url);

    LoggerHelper.logInfo(`Store kullanicisi "${url}" sayfasina gider`);
});

Then(/^The page URL should contain "([^"]*)"$/, async function (expectedUrlPart: string) {

    const methods = new ReusableMethods(this.page);

    await methods.verifyUrl(expectedUrlPart);

});


Then(/^The page title should be "([^"]*)"$/, async function (expectedTitle: string) {

    const methods = new ReusableMethods(this.page);

    await methods.verifyTitle(expectedTitle);

})
