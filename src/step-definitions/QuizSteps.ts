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
