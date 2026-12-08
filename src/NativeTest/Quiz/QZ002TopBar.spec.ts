import { test } from '@playwright/test';
import { QuizPage } from '../../pages/QuizPage';

test('QZ002TopBar TC01', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(process.env.BASE_URL!);

    // US002 - Ust bar linkleri ve logo gorunur olmali
    await quizPage.qzVerifyTopBarLinksVisible();
});

test('QZ002TopBar TC02', async ({ page }) => {
    test.setTimeout(60_000); // 5 sayfa gecisi var, site yavas: 60 sn
    const quizPage = new QuizPage(page);

    // US002 - Linkler ilgili sayfalara yonlendirmeli
    await quizPage.qzVerifyTopBarNavigation(process.env.BASE_URL!);
});

test('QZ002TopBar TC03', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(process.env.BASE_URL!);

    // US002 - Cart ve Notifications gorunur olmali
    await quizPage.qzVerifyElementsVisible(['cart', 'notifications']);

    // Ziyaretci icin pasif olmali (TL teyidi: giris yaptiktan sonra aktif oluyor)
    await quizPage.qzVerifyElementsDisabled(['cart', 'notifications']);
});

test('QZ002TopBar TC04', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(process.env.BASE_URL!);

    // US002 - Search text box gorunur olmali ve arama yapilabilmeli
    await quizPage.qzSearchFromTopBar('Math');
});

test('QZ002TopBar TC05', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(process.env.BASE_URL!);

    // US002 - Start learning, Login, Register gorunur olmali
    await quizPage.qzVerifyElementsVisible(['start learning', 'login', 'register']);

    // US002 - Tiklaninca ilgili sayfalara yonlendirmeli
    await quizPage.qzVerifyLinksNavigation(process.env.BASE_URL!, {
        'start learning': /\/login/,
        'login': /\/login/,
        'register': /\/register/,
    });
});