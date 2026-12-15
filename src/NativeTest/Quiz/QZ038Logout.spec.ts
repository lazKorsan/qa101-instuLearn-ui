import { test } from '@playwright/test';
import { QuizPage } from '../../pages/QuizPage';

// US038 - Quiz kullanicisi giris yaptiktan sonra cikis yapabilmeli

test('QZ038 TC01 - Kullanici basarili sekilde logout yapabilmeli', async ({ page }) => {
    test.setTimeout(60_000);
    const quizPage = new QuizPage(page);

    await page.goto(process.env.BASE_URL!);
    await quizPage.qzGoToLoginPage();                                          // login sayfasina git
    await quizPage.qzLogin(process.env.MAIL!, process.env.PASSWORD!);   // giris yap
    await quizPage.qzVerifyLoggedIn();                                          // giris yapildigini dogrula

    await quizPage.qzLogout();                                   // cikis yap
    await quizPage.qzVerifyElementsVisible(['login', 'register']); // ziyaretci linkleri tekrar gorunur
});