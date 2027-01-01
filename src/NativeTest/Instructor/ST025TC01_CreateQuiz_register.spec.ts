import {test, expect} from '@playwright/test';
import {StudentPage} from "../../pages/StudentPage";
import {LoggerHelper} from "../../utils/LoggerHelper";
import {AccountStorageHelper} from "../../utils/AccountStorageHelper";


test('ST025CreateQuiz --> dynamicQuiz olustırmaklklik', async ({page}) => {

    // Instructor kullanicisi soru havuzu olusturur
    const quizData = [
        {
            title: 'Genel Kultur',
            question: 'Asagidakilerden hangisinde bir yildaki gun sayisi dogru olarak verilmistir?',
            options: ['365', '52', '12', '28'],
            correctAnswer: '365'
        },
        {
            title:'Software Engineering',
            question: 'Asagidakilerden hangisi bir programlama dili degildir?',
            options: ['Java', 'Python', 'IntelliJ', 'TypeScript'],
            correctAnswer: 'IntelliJ'
        },
        {
            title:'Hayat Bilgisi',
            question: 'Asagidakilerden hangisi miknatis tarafindan cekilmez?',
            options: ['Demir', 'Nikel', 'Kobalt', 'Altin'],
            correctAnswer: 'Altin'
        }
    ];

    console.table(quizData);

    // * Instructor kullanicisi soru havuzundan bir soru secer
    const randomIndex = Math.floor(Math.random() * quizData.length);
    const selectedQuiz = quizData[randomIndex];
    console.table(selectedQuiz);


    // * Instructor kullanicisi homePage sayfasina gider
    const url = process.env.BASE_URL!;
    await page.goto(url);

    // * Instructor kullanicisi "NAME" ve "PASSWORD" degerleri ile instructor hesabi olusturur
    const studentPage = new StudentPage(page);
    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;
    const dynamicMail = await studentPage.stInstructorRegisterMethod(name, password);

    // * Instructor kullanicisi "Create a new course" butonun gorunurlugu ile kayit islemini dogrular
    await expect(page.getByRole('link', {name: 'Create a new course'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Create a new course" butonu gorunurlugunu dogrular');

    // * Instructor kullanicisi test sonucu olusan verileri kayit defterine isler
    AccountStorageHelper.saveAccount('instructor', name, dynamicMail, password);

    // * Instructor kullanicisi panel sayfasina gider
    await studentPage.afterRegisterNavigatePanelPage();

    // * Instructor kullanicisi Quiz olusturma sayfasina gider
    await page.getByRole('button', {name: 'Quizzes'}).click();
    await page.getByRole('link', {name: 'New quiz'}).click();

    // * Instructor kullanicisi Quiz olusturma formunu doldurur
    await page.getByRole('textbox').first().fill(selectedQuiz.title);
    await page.locator('input[name="ajax[new][time]"]').fill('35');
    await page.locator('input[name="ajax[new][attempt]"]').fill('3');
    await page.locator('input[name="ajax[new][pass_mark]"]').fill('20');
    await page.locator('input[name="ajax[new][expiry_days]"]').fill('2345');
    await page.getByRole('checkbox', {name: 'Display questions randomly'}).check({force: true});
    await page.getByRole('checkbox', {name: 'Certificate included'}).check({force: true});
    await page.getByRole('checkbox', {name: 'Active quiz'}).check({force: true});
    await page.getByRole('button', {name: 'Create'}).click();

    // * Instructor kullanicisi coktan secmeli soru ekler
    await page.getByRole('button', {name: 'Add a Multiple choice'}).click();
    await expect(page.getByRole('heading', {name: 'Multiple choice question'})).toBeVisible();
    await page.locator('#swal2-content input[name="ajax[title]"]').fill(selectedQuiz.question);
    await page.locator('#swal2-content input[name="ajax[grade]"]').fill('20');


    const addAnswerButton = page.getByRole('button', {name: 'Add an answer'});
    // * Şıkları dinamik olarak doldurma döngüsü
    for (let i = 0; i < selectedQuiz.options.length; i++) {
        // İlk şık (i === 0) ekranda hazır açık geliyor (ans_temp).
        // 2., 3. ve 4. şıklar için "Add an answer" butonuna basıyoruz.
        if (i > 0) {
            await addAnswerButton.click();
        }

        // Modal içindeki görünür şık kartlarından i. sıradakini al
        const currentAnswerCard = page.locator('#swal2-content .add-answer-card').nth(i);

        // Kartın içindeki metin kutusuna şıkkı yaz
        const answerInput = currentAnswerCard.locator('input[type="text"][name$="[title]"]');
        await answerInput.scrollIntoViewIfNeeded();
        await answerInput.fill(selectedQuiz.options[i]);

        // Eğer bu şık doğru cevaba eşitse, o kartın içindeki switch'e tıkla
        if (selectedQuiz.options[i] === selectedQuiz.correctAnswer) {
            const correctSwitchLabel = currentAnswerCard.locator('(//*[@class="form-group mt-20 d-flex align-items-center justify-content-between js-switch-parent"])[2]');
            await correctSwitchLabel.scrollIntoViewIfNeeded();
            await correctSwitchLabel.click({force: true});
        }
    }

    LoggerHelper.logInfo(`Olusturulan Soru: "${selectedQuiz.question}" | Dogru Cevap: "${selectedQuiz.correctAnswer}"`);
    await page.getByRole('button', {name: 'Save'}).click();

    // * Instructor kullanicisi soru-cevap ekler
    let descriptiveIndex;
    if (randomIndex < quizData.length-1) {
        descriptiveIndex = randomIndex + 1;
    } else {
        descriptiveIndex = 0;
    }

    await page.getByRole('button', {name: 'Add Descriptive'}).click();
    await expect(page.getByRole('heading', {name: 'New descriptive question'})).toBeVisible();
    const descriptiveData= quizData[descriptiveIndex];
    const selectDescriptiveQuestions= descriptiveData.question;
    const correctAnswer = descriptiveData.correctAnswer;

    await page.locator('#swal2-content input[name="ajax[title]"]').fill(selectDescriptiveQuestions);
    await page.locator('#swal2-content input[name="ajax[grade]"]').fill('20');
    LoggerHelper.logInfo('Gecme notu 20');
    await page.locator('#swal2-content textarea[name="ajax[correct]"]').fill(descriptiveData.correctAnswer);
    await page.getByRole('button', {name: 'Save'}).click();
    LoggerHelper.logInfo(`Olusturulan soru: ${selectDescriptiveQuestions} | Dogru Cevap: ${correctAnswer}`);

    // * Instructor kullanicisi Quiz kayt eder
    await page.getByRole('button', {name: 'Save'}).click();
    LoggerHelper.logInfo('Quiz kayt edildi');

    // * Instructor kullanicisi Quiz Listesi sayfasina gider ve Quiz olustugunu dogrular
    await page.getByRole('link', {name: 'List'}).click();
    await expect(page.locator('table').getByText(selectedQuiz.title).first()).toBeVisible();
    await expect(page.locator('tbody tr').first()).toContainText(selectedQuiz.title);// dynamic daima en son olusuturrlan quizi tarar



    // * Instructor kullanicisi test sonunda ozet tablo sunar
    const testSummaryTable = [
        {
            Kategori: 'Hesap Bilgisi',
            Detay_1: `Kullanici: ${name}`,
            Detay_2: `Mail: ${dynamicMail}`
        },
        {
            Kategori: 'Quiz Bilgisi',
            Detay_1: 'Baslik: Genel Kultur Quizi',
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
            Detay_2: `Dogru Cevap: ${correctAnswer}`
        }
    ];

    LoggerHelper.logInfo('=== TEST OZET RAPORU ===');
    console.table(testSummaryTable);


});
