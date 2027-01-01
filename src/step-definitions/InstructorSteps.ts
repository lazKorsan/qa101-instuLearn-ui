import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import {StudentPage} from "../pages/StudentPage";
import {LoggerHelper} from "../utils/LoggerHelper";
import {AccountStorageHelper} from "../utils/AccountStorageHelper";





interface QuizItem {
    title: string;
    question: string;
    options: string[];
    correctAnswer: string;
}

// Senaryo adımları arasında veri taşımak için değişkenler
let quizData: QuizItem[] = [];
let randomIndex = 0;
let selectedQuiz: QuizItem;
let dynamicMail = '';
let currentMail = '';
let currentName = '';
let selectDescriptiveQuestions = '';
let descriptiveCorrectAnswer = '';

Given('Instructor kullanicisi soru havuzu olusturur', async () => {
    quizData = [
        {
            title: 'Genel Kultur',
            question: 'Asagidakilerden hangisinde bir yildaki gun sayisi dogru olarak verilmistir?',
            options: ['365', '52', '12', '28'],
            correctAnswer: '365'
        },
        {
            title: 'Software Engineering',
            question: 'Asagidakilerden hangisi bir programlama dili degildir?',
            options: ['Java', 'Python', 'IntelliJ', 'TypeScript'],
            correctAnswer: 'IntelliJ'
        },
        {
            title: 'Hayat Bilgisi',
            question: 'Asagidakilerden hangisi miknatis tarafindan cekilmez?',
            options: ['Demir', 'Nikel', 'Kobalt', 'Altin'],
            correctAnswer: 'Altin'
        }
    ];
    console.table(quizData);
});

When('Instructor kullanicisi soru havuzundan bir soru secer', async () => {
    randomIndex = Math.floor(Math.random() * quizData.length);
    selectedQuiz = quizData[randomIndex];
    console.table(selectedQuiz);
});

Given(/^Instructor kullanicisi homePage sayfasina gider$/, async function () {

    const page= this.page;
    const url = process.env.BASE_URL!;
    await page.goto(url);
});

Given(/^Instructor kullanicisi "([^"]*)" ve "([^"]*)" degerleri ile instructor hesabi olusturur$/,
    async function (nameEnvKey: string, passwordEnvKey: string) {

    const page= this.page;
        const studentPage = new StudentPage(page);
        const name = process.env[nameEnvKey]!;
        const password = process.env[passwordEnvKey]!;
        currentName = name;
        dynamicMail = await studentPage.stInstructorRegisterMethod(name, password);
        currentMail = dynamicMail;

});

Then('Instructor kullanicisi {string} butonun gorunurlugu ile kayit islemini dogrular',
    async function ( buttonName: string) {
    const page= this.page;
    await expect(page.getByRole('link', { name: buttonName })).toBeVisible();
    LoggerHelper.logInfo(`Instructor kullanicisi "${buttonName}" butonu gorunurlugunu dogrular`);
});

When('Instructor kullanicisi test sonucu olusan verileri kayit defterine isler', async () => {
    const password = process.env.PASSWORD!;
    AccountStorageHelper.saveAccount('instructor', currentName, dynamicMail, password);
});

When('Instructor kullanicisi panel sayfasina gider', async function () {
    const page= this.page;
    const studentPage = new StudentPage(page);
    await studentPage.afterRegisterNavigatePanelPage();
});

When('Instructor kullanicisi {string} ve {string} degerleri ile giris yapar', async function ( mailEnvKey: string, passwordEnvKey: string) {
    const page= this.page;
    const studentPage = new StudentPage(page);
    const mail = process.env[mailEnvKey]!;
    const password = process.env[passwordEnvKey]!;
    currentMail = mail;
    currentName = process.env.NAME || '';
    await studentPage.stLoginWithMethod(mail, password);
    LoggerHelper.logInfo(`Instructor kullanicisi ${mail} ve ${password} degerleri ile sayfaya giris yapti`);
});

When('Instructor kullanicisi Quiz olusturma sayfasina gider', async function () {

    const page= this.page;

    await page.getByRole('button', { name: 'Quizzes' }).click();
    await page.getByRole('link', { name: 'New quiz' }).click();
});

When('Instructor kullanicisi Quiz olusturma formunu doldurur', async function (){
    const page= this.page;
    await page.getByRole('textbox').first().fill(selectedQuiz.title);
    await page.locator('input[name="ajax[new][time]"]').fill('35');
    await page.locator('input[name="ajax[new][attempt]"]').fill('3');
    await page.locator('input[name="ajax[new][pass_mark]"]').fill('20');
    await page.locator('input[name="ajax[new][expiry_days]"]').fill('2345');
    await page.getByRole('checkbox', { name: 'Display questions randomly' }).check({ force: true });
    await page.getByRole('checkbox', { name: 'Certificate included' }).check({ force: true });
    await page.getByRole('checkbox', { name: 'Active quiz' }).check({ force: true });
    await page.getByRole('button', { name: 'Create' }).click();
});

When('Instructor kullanicisi coktan secmeli soru ekler', async function () {
    const page= this.page;
    await page.getByRole('button', { name: 'Add a Multiple choice' }).click();
    await expect(page.getByRole('heading', { name: 'Multiple choice question' })).toBeVisible();
    await page.locator('#swal2-content input[name="ajax[title]"]').fill(selectedQuiz.question);
    await page.locator('#swal2-content input[name="ajax[grade]"]').fill('20');

    const addAnswerButton = page.getByRole('button', { name: 'Add an answer' });
    for (let i = 0; i < selectedQuiz.options.length; i++) {
        if (i > 0) {
            await addAnswerButton.click();
        }

        const currentAnswerCard = page.locator('#swal2-content .add-answer-card').nth(i);
        const answerInput = currentAnswerCard.locator('input[type="text"][name$="[title]"]');
        await answerInput.scrollIntoViewIfNeeded();
        await answerInput.fill(selectedQuiz.options[i]);

        if (selectedQuiz.options[i] === selectedQuiz.correctAnswer) {
            const correctSwitchLabel = currentAnswerCard.locator('(//*[@class="form-group mt-20 d-flex align-items-center justify-content-between js-switch-parent"])[2]');
            await correctSwitchLabel.scrollIntoViewIfNeeded();
            await correctSwitchLabel.click({ force: true });
        }
    }

    LoggerHelper.logInfo(`Olusturulan Soru: "${selectedQuiz.question}" | Dogru Cevap: "${selectedQuiz.correctAnswer}"`);
    await page.getByRole('button', { name: 'Save' }).click();
});

When('Instructor kullanicisi soru-cevap ekler', async function (){
    const page= this.page;
    const descriptiveIndex = (randomIndex + 1) % quizData.length;
    await page.getByRole('button', { name: 'Add Descriptive' }).click();
    await expect(page.getByRole('heading', { name: 'New descriptive question' })).toBeVisible();

    const descriptiveData = quizData[descriptiveIndex];
    selectDescriptiveQuestions = descriptiveData.question;
    descriptiveCorrectAnswer = descriptiveData.correctAnswer;

    await page.locator('#swal2-content input[name="ajax[title]"]').fill(selectDescriptiveQuestions);
    await page.locator('#swal2-content input[name="ajax[grade]"]').fill('20');
    LoggerHelper.logInfo('Gecme notu 20');
    await page.locator('#swal2-content textarea[name="ajax[correct]"]').fill(descriptiveCorrectAnswer);
    await page.getByRole('button', { name: 'Save' }).click();
    LoggerHelper.logInfo(`Olusturulan soru: ${selectDescriptiveQuestions} | Dogru Cevap: ${descriptiveCorrectAnswer}`);
});

When('Instructor kullanicisi Quiz kayt eder', async function () {
    const page= this.page;
    await page.getByRole('button', { name: 'Save' }).click();
    LoggerHelper.logInfo('Quiz kayt edildi');
});

Then('Instructor kullanicisi Quiz Listesi sayfasina gider ve Quiz olustugunu dogrular', async function () {
    const page= this.page;
    await page.getByRole('link', { name: 'List' }).click();
    await expect(page.locator('table').getByText(selectedQuiz.title).first()).toBeVisible();
    await expect(page.locator('tbody tr').first()).toContainText(selectedQuiz.title);
});

When('Instructor kullanicisi Quiz Listeleme sayfasina gider', async function () {
    const page= this.page;
    await page.getByRole('button', { name: 'Quizzes' }).click();
    await expect(page.getByRole('link', { name: 'New quiz' })).toBeVisible();
    await page.getByRole('link', { name: 'List' }).click();
});

Then('Instructor kullanicisi test sonunda ozet tablo sunar', async () => {
    const testSummaryTable = [
        {
            Kategori: 'Hesap Bilgisi',
            Detay_1: `Kullanici: ${currentName}`,
            Detay_2: `Mail: ${currentMail}`
        },
        {
            Kategori: 'Quiz Bilgisi',
            Detay_1: `Baslik: ${selectedQuiz.title}`,
            Detay_2: 'Gecme Notu: 20 | Sure: 35 dk'
        },
        {
            Kategori: '1. Soru (Coktan Secmeli)',
            Detay_1: selectedQuiz.question,
            Detay_2: `Dogru Cevap: ${selectedQuiz.correctAnswer}`
        },
        {
            Kategori: '2. Soru (Acik Uclu)',
            Detay_1: selectDescriptiveQuestions,
            Detay_2: `Dogru Cevap: ${descriptiveCorrectAnswer}`
        }
    ];

    LoggerHelper.logInfo('=== TEST OZET RAPORU ===');
    console.table(testSummaryTable);
});

Then('Instructor kullanicisi Quiz listesini konsola yazdirir', async function () {
    const page= this.page;
    const rows = page.locator('table tbody tr');
    await expect(rows.first()).toBeVisible();

    const rowCount = await rows.count();
    const quizTable: Record<string, string>[] = [];

    for (let i = 0; i < rowCount; i++) {
        const cells = rows.nth(i).locator('td');
        const rawTitle = (await cells.nth(0).innerText()).trim();
        const title = rawTitle.split('\n')[0].trim();

        quizTable.push({
            Title: title,
            Questions: (await cells.nth(1).innerText()).trim(),
            'Time (Min)': (await cells.nth(2).innerText()).trim(),
            'Total Mark': (await cells.nth(3).innerText()).trim(),
            'Pass Mark': (await cells.nth(4).innerText()).trim(),
            Students: (await cells.nth(5).innerText()).trim(),
            Status: (await cells.nth(6).innerText()).trim(),
            'Date Created': (await cells.nth(7).innerText()).trim(),
        });
    }

    LoggerHelper.logInfo(`=== TOPLAM ${rowCount} QUIZ LISTELENDI ===`);
    console.table(quizTable);
});
