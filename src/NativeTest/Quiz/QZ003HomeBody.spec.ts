import { test } from '@playwright/test';
import { QuizPage } from '../../pages/QuizPage';

test('QZ003HomeBody TC01', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(process.env.BASE_URL!);

    // US003 - Body baslik, arama kutusu ve Search butonu gorunur olmali
    await quizPage.qzVerifyElementsVisible(['body heading', 'body search box', 'body search button']);

    // US003 - Arama kutusu ve Search butonu aktif olmali
    await quizPage.qzVerifyElementsEnabled(['body search box', 'body search button']);
});