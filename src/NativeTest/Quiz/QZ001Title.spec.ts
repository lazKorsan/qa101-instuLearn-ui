import { test } from '@playwright/test';
import { QuizPage } from '../../pages/QuizPage';

// US001 - Ana sayfa erisilebilir olmali, title 'Home | InstuLearn' olmali

test('QZ001Title TC01', async ({ page }) => {
    const quizPage = new QuizPage(page);

    await quizPage.qzGoToUrl(process.env.BASE_URL!);
    await quizPage.qzVerifyUrl(process.env.BASE_URL!);
    await quizPage.qzVerifyTitle('Home | InstuLearn');
});