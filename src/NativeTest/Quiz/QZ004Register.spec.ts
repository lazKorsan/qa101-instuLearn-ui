import {test} from '@playwright/test';
import {QuizPage} from '../../pages/QuizPage';

// US004 - Ziyaretci siteye kayit olabilmeli

test('QZ004 TC01 - Ust barda Register linki gorunur ve aktif olmali', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(process.env.BASE_URL!);
    await quizPage.qzVerifyElementsVisible(['register']);
    await quizPage.qzVerifyElementsEnabled(['register']);
});

test('QZ004 TC02 - Register sayfasinda resim, Signup formu ve Signup butonu gorunur olmali', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(`${process.env.BASE_URL}register`);
    await quizPage.qzVerifyElementsVisible(['login image', 'register page signup heading', 'register page signup button']);
    await quizPage.qzVerifyElementsEnabled(['register page signup button']);
});

test('QZ004 TC09 - Register sayfasindan Login sayfasina gecis yapilabilmeli', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await quizPage.qzVerifyLinksNavigation(`${process.env.BASE_URL}register`, {
        'form login link': /\/login/,
    });
});