import { test } from '@playwright/test';
import { QuizPage } from '../../pages/QuizPage';

test('QZ002TopBar TC01', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await page.goto(process.env.BASE_URL!);

    // US002 - Ust bar linkleri ve logo gorunur olmali
    await quizPage.qzVerifyTopBarLinksVisible();
});