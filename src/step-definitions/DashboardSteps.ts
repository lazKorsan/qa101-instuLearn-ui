import {Given} from "@cucumber/cucumber";
import {DashboardPage} from "../pages/DashboardPage";
import {LoggerHelper} from "../utils/LoggerHelper";

Given(/^Dashboard kullanicisi "([^"]*)" anasayfasina gider ve erisebildigini dogrular$/, async function (urlKey: string) {
    const url = process.env[urlKey]!;
    this.dashboardPage = new DashboardPage(this.page);
    await this.dashboardPage.dbGoToHomePageAndVerifyAccess(url);
    LoggerHelper.logInfo(`Dashboard kullanicisi "${url}" anasayfasina erisebildigini dogrular`);
});

Given(/^Dashboard kullanicisi sayfa title'inin "([^"]*)" oldugunu dogrular$/, async function (expectedTitle: string) {
    await this.dashboardPage.dbVerifyTitle(expectedTitle);
    LoggerHelper.logInfo(`Dashboard kullanicisi title'in "${expectedTitle}" oldugunu dogrular`);
});