import {Given} from "@cucumber/cucumber";
import {DashboardPage} from "../pages/DashboardPage";
import {LoggerHelper} from "../utils/LoggerHelper";


// "Cart, Notifications" -> ['Cart', 'Notifications']
function toList(elements: string): string[] {
    return elements.split(',').map(e => e.trim());
}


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

// ===================== DB002 =====================

Given(/^Dashboard kullanicisi "([^"]*)" elementlerinin gorunur oldugunu dogrular$/, async function (elements: string) {
    await this.dashboardPage.dbVerifyElementsVisible(toList(elements));
    LoggerHelper.logInfo(`Dashboard kullanicisi "${elements}" elementlerinin gorunur oldugunu dogrular`);
});

Given(/^Dashboard kullanicisi "([^"]*)" elementlerinin aktif oldugunu dogrular$/, async function (elements: string) {
    await this.dashboardPage.dbVerifyElementsEnabled(toList(elements));
    LoggerHelper.logInfo(`Dashboard kullanicisi "${elements}" elementlerinin aktif oldugunu dogrular`);
});

Given(/^Dashboard kullanicisi "([^"]*)" elementine tiklar ve "([^"]*)" sayfasina gittigini dogrular$/, async function (element: string, expectedUrl: string) {
    await this.dashboardPage.dbClickAndVerifyUrl(element, expectedUrl);
    LoggerHelper.logInfo(`Dashboard kullanicisi "${element}" elementine tiklar ve "${expectedUrl}" sayfasina gittigini dogrular`);
});

Given(/^Dashboard kullanicisi logonun sayfanin sol ustunde oldugunu dogrular$/, async function () {
    await this.dashboardPage.dbVerifyLogoTopLeft();
    LoggerHelper.logInfo(`Dashboard kullanicisi logonun sayfanin sol ustunde oldugunu dogrular`);
});

Given(/^Dashboard kullanicisi logoya tiklar ve ana sayfanin yenilendigini dogrular$/, async function () {
    await this.dashboardPage.dbClickLogoAndVerifyReload();
    LoggerHelper.logInfo(`Dashboard kullanicisi logoya tiklar ve ana sayfanin yenilendigini dogrular`);
});

Given(/^Dashboard kullanicisi "([^"]*)" kelimesi ile arama yapar$/, async function (searchWord: string) {
    await this.dashboardPage.dbSearch(searchWord);
    LoggerHelper.logInfo(`Dashboard kullanicisi "${searchWord}" kelimesi ile arama yapar`);
});

Given(/^Dashboard kullanicisi "([^"]*)" icin arama sonuclarinin goruntulendigini dogrular$/, async function (searchWord: string) {
    await this.dashboardPage.dbVerifySearchResult(searchWord);
    LoggerHelper.logInfo(`Dashboard kullanicisi "${searchWord}" icin arama sonuclarinin goruntulendigini dogrular`);
});


// ===================== DB003 =====================

Given(/^Dashboard kullanicisi "([^"]*)" elementlerinin yazilabilir oldugunu dogrular$/, async function (elements: string) {
    await this.dashboardPage.dbVerifyElementsEditable(toList(elements));
    LoggerHelper.logInfo(`Dashboard kullanicisi "${elements}" elementlerinin yazilabilir oldugunu dogrular`);
});