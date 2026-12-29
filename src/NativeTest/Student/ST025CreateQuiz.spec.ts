import {test, expect} from '@playwright/test';
import {StudentPage} from "../../pages/StudentPage";
import {LoggerHelper} from "../../utils/LoggerHelper";
import {AccountStorageHelper} from "../../utils/AccountStorageHelper";


test('ST025CreateQuiz --> dynamicQuiz olustırmaklklik', async ({page}) => {

    // * Student kullanicisi homePage sayfasina gider
    const url = process.env.BASE_URL!;
    await page.goto(url);

    // * Student kullanicisi "NAME" ve  "PASSWORD" degerleri ile instructor hesabi olusturur
    const studentPage = new StudentPage(page);

    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;
    const dynamicMail = await studentPage.stInstructorRegisterMethod(name, password);

   // * Student kullanicisi "Create a new course" butonun gorunurlugu ile kayt islemini dogrular
    await expect(page.getByRole('link', {name: 'Create a new course'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Create a new courser" butonu gorunurlugunu dogruar ');

    // * Student kullanicisi test sonucu olusan verileri kayt defterine isler
    AccountStorageHelper.saveAccount(
        'instructor',
        name,
        dynamicMail,
        password
    );

    // * Student kullanicisi panel sayfasina gider
    await studentPage.afterRegisterNavigatePanelPage();

    const quizData = [
        {
            question: 'Asagidakilerden hangisinde bir yildaki gün sayisi doğru olarak verilmistir?',
            options: ['365', '52', '12', '28'],
            correctAnswer: '365'
        },
        {
            question: 'Asagidakilerden hangisi bir programlama dili değildir?',
            options: ['Java', 'Python', 'IntelliJ', 'TypeScript'],
            correctAnswer: 'IntelliJ'
        },
        {
            question: 'Asagidakilerden hangisi miknatis tarafindan cekilmez?',
            options: ['Demir', 'Nikel', 'Kobalt', 'Altin'],
            correctAnswer: 'Altin'
        }
    ];


    await page.pause();

    // 1. Havuz uzunluğuna göre 0 ile (length - 1) arasında rastgele bir index üretin
    const randomIndex = Math.floor(Math.random() * quizData.length);

// 2. Seçilen sorunun tüm bilgilerini (soru, şıklar, doğru cevap) tek seferde alın
    const selectedQuiz = quizData[randomIndex];

    LoggerHelper.logInfo(`Secilen Rastgele Soru (${randomIndex + 1}. soru): ${selectedQuiz.question}`);

// 3. Form alanlarını doldurma örneği:
// Soru başlığını yazdırın
    await page.getByPlaceholder('Question Title').fill(selectedQuiz.question);

// Şıkları döngü ile doldurun (örneğin 4 adet input alanı varsa)
    for (let i = 0; i < selectedQuiz.options.length; i++) {
        await page.locator(`.answer-input-${i}`).fill(selectedQuiz.options[i]);

        // Eğer mevcut şık doğru cevaba eşitse, "Correct Answer" checkbox/radio butonunu işaretleyin
        if (selectedQuiz.options[i] === selectedQuiz.correctAnswer) {
            await page.locator(`.correct-checkbox-${i}`).check();
        }
    }



});
