import {test} from '@playwright/test';
import {QuizPage} from '../../pages/QuizPage';

// US017 - Kullanici sifresini unuttugunda yeni sifre talep edebilmeli

test('QZ017 TC01 - Login sayfasinda Forgot your password linki gorunur ve aktif olmali', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(process.env.BASE_URL!);
    await quizPage.qzGoToLoginPage();                                   // login sayfasina git
    await quizPage.qzVerifyElementsVisible(['forgot password']);        // link gorunur
    await quizPage.qzVerifyElementsEnabled(['forgot password']);        // link aktif
});
test('QZ017 TC02 - Forget password sayfasinda baslik, Email kutusu ve Reset Password butonu gorunur ve aktif olmali', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(`${process.env.BASE_URL}forget-password`);          // forget-password sayfasina git
    await quizPage.qzVerifyElementsVisible(['password recovery heading', 'email box', 'reset password button']);   // 3 eleman gorunur
    await quizPage.qzVerifyElementsEnabled(['email box', 'reset password button']);           // kutu ve buton aktif
});

test('QZ017 TC03 - Kayitli mail ile sifre sifirlama talebinde basari mesaji gorunmeli', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(`${process.env.BASE_URL}forget-password`);
    await quizPage.qzRequestPasswordReset(process.env.MAIL!);   // kayitli mail

    await quizPage.qzVerifyElementsVisible(['email reset message']);   // basari mesaji gorunur
});

test('QZ017 TC04 - Forget password sayfasindan Login sayfasina gecis yapilabilmeli', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await quizPage.qzVerifyLinksNavigation(`${process.env.BASE_URL}forget-password`, {
        'forget password login': /\/login/,
    });
});