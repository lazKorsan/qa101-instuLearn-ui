import {test} from '@playwright/test';
import {QuizPage} from '../../pages/QuizPage';

const VALID_PASSWORD = 'Test12345!';   // site ozel karakter istiyor (BRD'de yok, kesif testiyle bulundu)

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

test('QZ004 TC03 - Account type secenekleri gorunur ve secilebilir olmali', async ({ page }) => {
    const quizPage = new QuizPage(page);
    const accountTypes = ['student account button', 'instructor account button', 'organization account button'];   // 3 hesap turu

    await page.goto(`${process.env.BASE_URL}register`);
    await quizPage.qzVerifyElementsVisible(accountTypes);   // hepsi gorunur

    for (const accountType of accountTypes) {
        await quizPage.qzCheckElement(accountType);                 // secenegi sec
        await quizPage.qzVerifyElementsChecked([accountType]);               // secili oldugunu dogrula
    }
});

test('QZ004 TC04 - Gecerli bilgilerle basarili kayit olunabilmeli', async ({ page }) => {
    // Her calismada benzersiz email ile gercek bir hesap acar (TL onayli)
    const quizPage = new QuizPage(page);
    const uniqueEmail = `quiz.test.${Date.now()}@example.com`;   // her calismada farkli email

    await page.goto(`${process.env.BASE_URL}register`);
    await quizPage.qzFillElement('register email box', uniqueEmail);         // benzersiz email
    await quizPage.qzFillElement('full name box', 'Quiz Test');
    await quizPage.qzFillElement('register password box', VALID_PASSWORD);
    await quizPage.qzFillElement('register retype password box', VALID_PASSWORD);
    await quizPage.qzForceCheckElement('terms checkbox');
    await quizPage.qzVerifyElementsChecked(['terms checkbox']);
    await quizPage.qzClickElement('register page signup button');

    await quizPage.qzVerifyElementsVisible(['become instructor']);   // giris yapmis kullaniciya ozel buton
    await quizPage.qzVerifyElementsHidden(['login', 'register']);    // ziyaretci linkleri kayboldu
});

test('QZ004 TC05 - Zorunlu alanlar bos birakilirsa hata mesajlari gorunmeli', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(`${process.env.BASE_URL}register`);
    await quizPage.qzClickElement('register page signup button');   // formu bos gondermek icin Signup butonuna tikla

    await quizPage.qzVerifyElementsVisible(['email error message', 'full name error message', 'password error message', 'retype password error message']);   // 4 hata mesaji gorunur
});

test('QZ004 TC06 - Sartlar kutusu isaretlenmezse kayit olunamamali', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(`${process.env.BASE_URL}register`);
    await quizPage.qzFillElement('register email box', 'quiz.test@example.com');   // email
    await quizPage.qzFillElement('full name box', 'Quiz Test');               // full name
    await quizPage.qzFillElement('register password box', VALID_PASSWORD);               // password
    await quizPage.qzFillElement('register retype password box', VALID_PASSWORD);               // retype password
    await quizPage.qzClickElement('register page signup button');    // sartlar kutusu ISARETLENMEDEN gonder

    await quizPage.qzVerifyElementsVisible(['term error message']);                // sartlar hatasi gorunur
});

test('QZ004 TC07 - Gecersiz email ile kayit olunamamali', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(`${process.env.BASE_URL}register`);
    await quizPage.qzFillElement('register email box', 'quiztest');          // @ isareti olmayan email
    await quizPage.qzFillElement('full name box', 'Quiz Test');
    await quizPage.qzFillElement('register password box', VALID_PASSWORD);
    await quizPage.qzFillElement('register retype password box', VALID_PASSWORD);
    await quizPage.qzForceCheckElement('terms checkbox');            // sartlar kutusunu isaretle
    await quizPage.qzVerifyElementsChecked(['terms checkbox']);      // gercekten isaretlendi mi?                                // sartlar kutusunu isaretle
    await quizPage.qzClickElement('register page signup button');

    await quizPage.qzVerifyElementsVisible(['email format error message']);                     // email hatasi gorunur
});

test('QZ004 TC08 - Kisa sifre ile kayit olunamamali', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(`${process.env.BASE_URL}register`);
    await quizPage.qzFillElement('register email box', 'quiz.test@example.com');
    await quizPage.qzFillElement('full name box', 'Quiz Test');
    await quizPage.qzFillElement('register password box', 'Test1');       // 5 karakterli sifre
    await quizPage.qzFillElement('register retype password box', 'Test1');
    await quizPage.qzForceCheckElement('terms checkbox');            // sartlar kutusunu isaretle
    await quizPage.qzVerifyElementsChecked(['terms checkbox']);      // gercekten isaretlendi mi?
    await quizPage.qzClickElement('register page signup button');

    await quizPage.qzVerifyElementsVisible(['password length error message']);                     // sifre hatasi gorunur
});

test('QZ004 TC09 - Register sayfasindan Login sayfasina gecis yapilabilmeli', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await quizPage.qzVerifyLinksNavigation(`${process.env.BASE_URL}register`, {
        'form login link': /\/login/,
    });
});