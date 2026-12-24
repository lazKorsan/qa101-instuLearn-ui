import {test} from '@playwright/test';
import {QuizPage} from '../../pages/QuizPage';

test('QZ005Login TC01', async ({page}) => {
    const quizPage = new QuizPage(page);

    await page.goto(process.env.BASE_URL!);

    // US005 - Ust bardaki Login linkine tiklayinca login sayfasina gidilmeli
    await quizPage.qzGoToLoginPage();

    // US005 - Login sayfasindaki resim, yazi, email/password kutulari, Login butonu ve Forgot password linki gorunur olmali
    await quizPage.qzVerifyElementsVisible(['login image', 'login form text', 'email box', 'password box', 'login button', 'forgot password']);

    // US005 - Email ve password kutulari ile Login butonu aktif olmali
    await quizPage.qzVerifyElementsEnabled(['email box', 'password box', 'login button']);
});

test('QZ005Login TC02', async ({page}) => {
    const quizPage = new QuizPage(page);

    await page.goto(process.env.BASE_URL!);

    // US005 - Login sayfasina gidilir
    await quizPage.qzGoToLoginPage();

    // US005 - Gecerli bilgilerle giris yapilir
    await quizPage.qzLogin(process.env.MAIL!, process.env.PASSWORD!);

    // US005 - Sisteme giris yapildigi dogrulanir
    await quizPage.qzVerifyLoggedIn();
});

test('QZ005Login TC03', async ({page}) => {
    const quizPage = new QuizPage(page);

    await page.goto(process.env.BASE_URL!);

    // US005 - Login sayfasina gidilir
    await quizPage.qzGoToLoginPage();

    // US005 - Gecersiz bilgilerle giris denenir
    await quizPage.qzLogin('yanlis.kullanici@instulearn.com', 'YanlisSifre123');

    // US005 - Gecersiz bilgilerle giriste hata mesaji gorunmeli
    await quizPage.qzVerifyElementsVisible(['invalid email error']);
});

test('QZ005 TC04 - Login sayfasindaki linkler dogru sayfalara yonlendirmeli', async ({page}) => {
    test.setTimeout(60_000);
    const quizPage = new QuizPage(page);

    await page.goto(process.env.BASE_URL!);
    await quizPage.qzGoToLoginPage();                 // login sayfasina git
    const loginUrl = page.url();           // login sayfasinin adresini sakla

    await quizPage.qzVerifyLinksNavigation(loginUrl, {
        'signup': /\/register/,
    });
    await page.goto(loginUrl);    // login sayfasina geri don
    await quizPage.qzVerifyLinkOpensInNewTab('forgot password', /\/forget-password/);

});