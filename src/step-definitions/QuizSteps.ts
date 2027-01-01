import {DataTable, Given, Then, When} from '@cucumber/cucumber';
import {QuizPage} from '../pages/QuizPage';

Given('Quiz kullanicisi {string} sayfasina gider', async function (urlKey: string) {
    const quizPage = new QuizPage(this.page);
    this.url = process.env[urlKey]!;          // "BASE_URL" adiyla .env'deki adresi bul ve sakla
    await quizPage.qzGoToUrl(this.url);
});

Then('Quiz kullanicisi sayfanin url ini dogrular', async function () {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzVerifyUrl(this.url);
});

Then('Quiz kullanicisi title in {string} oldugunu dogrular', async function (expectedTitle: string) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzVerifyTitle(expectedTitle);
});
Then('Quiz kullanicisi asagidaki elementlerin gorunur oldugunu dogrular', async function (table: DataTable) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzVerifyElementsVisible(table.raw().flat());
});

Then('Quiz kullanicisi asagidaki elementlerin pasif oldugunu dogrular', async function (table: DataTable) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzVerifyElementsDisabled(table.raw().flat());
});
When('Quiz kullanicisi ust bardan {string} aramasi yapar', async function (searchTerm: string) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzSearchFromTopBar(searchTerm);
});
When('Quiz kullanicisi {string} elementine tiklar', async function (elementName: string) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzClickElement(elementName);
});
Then('Quiz kullanicisi sayfa adresinin {string} icerdigini dogrular', async function (urlPart: string) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzVerifyUrlContains(urlPart);
});
Then('Quiz kullanicisi asagidaki elementlerin aktif oldugunu dogrular', async function (table: DataTable) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzVerifyElementsEnabled(table.raw().flat());
});
When('Quiz kullanicisi login sayfasina gider', async function () {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzGoToLoginPage();
});
When('Quiz kullanicisi kayitli {string} ve {string} bilgileriyle giris yapar', async function (mailKey: string, passwordKey: string) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzLogin(process.env[mailKey]!, process.env[passwordKey]!);
});

Then('Quiz kullanicisi basariyla giris yaptigini dogrular', async function () {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzVerifyLoggedIn();
});

When('Quiz kullanicisi {string} emaili ve {string} sifresiyle giris yapmayi dener', async function (email: string, password: string) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzLogin(email, password);
});
Then('Quiz kullanicisi {string} linkinin yeni sekmede {string} sayfasini actigini dogrular', async function (elementName: string, urlPart: string) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzVerifyLinkOpensInNewTab(elementName, new RegExp(urlPart));
});
Given('Quiz kullanicisi sitenin {string} sayfasina gider', async function (path: string) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzGoToUrl(`${process.env.BASE_URL}${path}`);
});

When('Quiz kullanicisi kayitli {string} icin sifre sifirlama ister', async function (mailKey: string) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzRequestPasswordReset(process.env[mailKey]!);
});
When('Quiz kullanicisi {string} secenegini secer', async function (elementName: string) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzCheckElement(elementName);
});

Then('Quiz kullanicisi {string} seceneginin secili oldugunu dogrular', async function (elementName: string) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzVerifyElementsChecked([elementName]);
});
When('Quiz kullanicisi formu asagidaki bilgilerle doldurur', async function (table: DataTable) {
    const quizPage = new QuizPage(this.page);
    for (const [elementName, text] of table.raw()) {
        await quizPage.qzFillElement(elementName, text);
    }
});

When('Quiz kullanicisi {string} kutusunu isaretler', async function (elementName: string) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzForceCheckElement(elementName);              // force ile isaretle
    await quizPage.qzVerifyElementsChecked([elementName]);            // gercekten isaretlendi mi?
});

When('Quiz kullanicisi {string} alanina benzersiz bir email yazar', async function (elementName: string) {
    const quizPage = new QuizPage(this.page);
    const uniqueEmail = `quiz.test.${Date.now()}@example.com`;
    await quizPage.qzFillElement(elementName, uniqueEmail);
});

Then('Quiz kullanicisi asagidaki elementlerin gorunmedigini dogrular', async function (table: DataTable) {
    const quizPage = new QuizPage(this.page);
    await quizPage.qzVerifyElementsHidden(table.raw().flat());
});
