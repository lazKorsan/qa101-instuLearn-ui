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

// ===================== DB004 =====================

Given(/^Dashboard kullanicisi "([^"]*)" sayfasina gider$/, async function (path: string) {
    this.dashboardPage = new DashboardPage(this.page);
    await this.dashboardPage.navigateTo(process.env.BASE_URL! + path);
    LoggerHelper.logInfo(`Dashboard kullanicisi "${path}" sayfasina gider`);
});

Given(/^Dashboard kullanicisi "([^"]*)" elementinin sayfanin "(left|right)" tarafinda oldugunu dogrular$/, async function (element: string, side: 'left' | 'right') {
    await this.dashboardPage.dbVerifyElementOnSide(element, side);
    LoggerHelper.logInfo(`Dashboard kullanicisi "${element}" elementinin sayfanin "${side}" tarafinda oldugunu dogrular`);
});

Given(/^Dashboard kullanicisi "([^"]*)" elementinin "([^"]*)" elementinin altinda oldugunu dogrular$/, async function (element: string, reference: string) {
    await this.dashboardPage.dbVerifyElementBelow(element, reference);
    LoggerHelper.logInfo(`Dashboard kullanicisi "${element}" elementinin "${reference}" elementinin altinda oldugunu dogrular`);
});

Given(/^Dashboard kullanicisi "([^"]*)" account type secenegini secer ve secildigini dogrular$/, async function (typeName: string) {
    await this.dashboardPage.dbSelectAndVerifyAccountType(typeName);
    LoggerHelper.logInfo(`Dashboard kullanicisi "${typeName}" account type secenegini secer ve secildigini dogrular`);
});

Given(/^Dashboard kullanicisi "([^"]*)" elementine tiklar$/, async function (element: string) {
    await this.dashboardPage.dbClickElement(element);
    LoggerHelper.logInfo(`Dashboard kullanicisi "${element}" elementine tiklar`);
});

Given(/^Dashboard kullanicisi "([^"]*)" sayfasinda kaldigini dogrular$/, async function (expectedUrl: string) {
    await this.dashboardPage.dbVerifyUrl(expectedUrl);
    LoggerHelper.logInfo(`Dashboard kullanicisi "${expectedUrl}" sayfasinda kaldigini dogrular`);
});

Given(/^Dashboard kullanicisi register formunu "([^"]*)", "([^"]*)", "([^"]*)", "([^"]*)" degerleri ile doldurur$/, async function (email: string, fullName: string, password: string, retypePassword: string) {
    const finalEmail = email === 'UNIQUE_EMAIL' ? `nhn${Date.now()}@instulearn.com` : email;
    await this.dashboardPage.dbFillRegisterForm(finalEmail, fullName, password, retypePassword);
    LoggerHelper.logInfo(`Dashboard kullanicisi register formunu "${finalEmail}" ve "${fullName}" ile doldurur`);
});

Given(/^Dashboard kullanicisi terms checkbox'ini isaretler$/, async function () {
    await this.dashboardPage.dbCheckTerms();
    LoggerHelper.logInfo(`Dashboard kullanicisi terms checkbox'ini isaretler`);
});

Given(/^Dashboard kullanicisi "([^"]*)" mesajinin gorundugunu dogrular$/, async function (message: string) {
    await this.dashboardPage.dbVerifyMessagesVisible([message]);
    LoggerHelper.logInfo(`Dashboard kullanicisi "${message}" mesajinin gorundugunu dogrular`);
});

Given(/^Dashboard kullanicisi "([^"]*)" ile baslayan hata mesajinin "([^"]*)" oldugunu dogrular$/, async function (startsWith: string, expectedText: string) {
    await this.dashboardPage.dbVerifyErrorMessageText(startsWith, expectedText);
    LoggerHelper.logInfo(`Dashboard kullanicisi "${startsWith}" ile baslayan hata mesajinin "${expectedText}" oldugunu dogrular`);
});

// ===================== DB005 =====================

Given(/^Dashboard kullanicisi "([^"]*)" elementine tiklar ve yeni sekmede "([^"]*)" sayfasinin acildigini dogrular$/, async function (element: string, expectedUrl: string) {
    await this.dashboardPage.dbClickAndVerifyNewTabUrl(element, expectedUrl);
    LoggerHelper.logInfo(`Dashboard kullanicisi "${element}" elementine tiklar ve yeni sekmede "${expectedUrl}" sayfasinin acildigini dogrular`);
});

Given(/^Dashboard kullanicisi login formunu "([^"]*)", "([^"]*)" degerleri ile doldurur$/, async function (emailOrKey: string, passwordOrKey: string) {
    // .env'de boyle bir anahtar varsa degerini, yoksa yazilan metni kullan
    const email = process.env[emailOrKey] ?? emailOrKey;
    const password = process.env[passwordOrKey] ?? passwordOrKey;
    await this.dashboardPage.dbFillLoginForm(email, password);
    LoggerHelper.logInfo(`Dashboard kullanicisi login formunu "${email}" ile doldurur`);
});

Given(/^Dashboard kullanicisi "([^"]*)" sayfasina yonlendirildigini dogrular$/, async function (expectedUrl: string) {
    await this.dashboardPage.dbVerifyUrl(expectedUrl);
    LoggerHelper.logInfo(`Dashboard kullanicisi "${expectedUrl}" sayfasina yonlendirildigini dogrular`);
});