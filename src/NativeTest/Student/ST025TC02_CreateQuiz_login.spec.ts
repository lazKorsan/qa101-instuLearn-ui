import {test, expect} from '@playwright/test';
import {StudentPage} from "../../pages/StudentPage";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('ST025TC02_CreateQuiz_login', async ({page}) => {


    // 1. Soru Havuzu (Veri Kümesi)
    const quizData = [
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
            title: 'Fen Bilgisi',
            question: 'Asagidakilerden hangisi miknatis tarafindan cekilmez?',
            options: ['Demir', 'Nikel', 'Kobalt', 'Altin'],
            correctAnswer: 'Altin'
        }
    ];

    console.table(quizData);

    // Havuzdan rastgele 1 soru seç
    const randomIndex = Math.floor(Math.random() * quizData.length);
    const selectedQuiz = quizData[randomIndex];
    console.table(selectedQuiz);

    // * Student kullanicisi HomePage sayfasini acar
    const url = process.env.BASE_URL!; //
    await page.goto(url);

    // * Instructor kullanicisi "MAIL" ve "PASSWORD" bilgileri ile giris yapar
    const studentPage = new StudentPage(page);

    const mail = process.env.MAIL!;
    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;
    await studentPage.stLoginWithMethod(mail, password);
    LoggerHelper.logInfo(`Student kullanicisi ${mail} ve ${password} degerleri ile sayfaya giris yapti`);

    // * Student kullanicisi Quiz olusturma sayfasina gider
    await page.getByRole('button', {name: 'Quizzes'}).click();
    await page.getByRole('link', {name: 'New quiz'}).click();

    // * Student kullanicisi Quiz olusturma formunu doldurur
    await page.getByRole('textbox').first().fill(selectedQuiz.title); // dynamic
    await page.locator('input[name="ajax[new][time]"]').fill('35');
    await page.locator('input[name="ajax[new][attempt]"]').fill('3');
    await page.locator('input[name="ajax[new][pass_mark]"]').fill('20');
    await page.locator('input[name="ajax[new][expiry_days]"]').fill('2345');
    await page.getByRole('checkbox', {name: 'Display questions randomly'}).check({force: true});
    await page.getByRole('checkbox', {name: 'Certificate included'}).check({force: true});
    await page.getByRole('checkbox', {name: 'Active quiz'}).check({force: true});
    await page.getByRole('button', {name: 'Create'}).click();

    // * Student kullanicisi coktan secmeli soru ekler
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

    // *Student kullanicisi soru-cevap ekler
    let descriptiveIndex;
    descriptiveIndex = (randomIndex + 1) % quizData.length;

    await page.getByRole('button', {name: 'Add Descriptive'}).click();
    await expect(page.getByRole('heading', {name: 'New descriptive question'})).toBeVisible();
    const descriptiveData = quizData[descriptiveIndex];
    const selectDescriptiveQuestions = descriptiveData.question;
    const correctAnswer = descriptiveData.correctAnswer;

    await page.locator('#swal2-content input[name="ajax[title]"]').fill(selectDescriptiveQuestions);
    await page.locator('#swal2-content input[name="ajax[grade]"]').fill('20');
    LoggerHelper.logInfo('Gecme notu 20');
    await page.locator('#swal2-content textarea[name="ajax[correct]"]').fill(descriptiveData.correctAnswer);
    await page.getByRole('button', {name: 'Save'}).click();
    LoggerHelper.logInfo(`Olusturulan soru: ${selectDescriptiveQuestions} | Dogru Cevap: ${correctAnswer}`);

    // * Student kullanicisi Quiz kayt eder
    await page.getByRole('button', {name: 'Save'}).click();
    LoggerHelper.logInfo('Quiz kayt edildi');

    // * Student kullanicisi Quiz Listesi sayfasina gider ve Quiz olustugunu dogrular
    await page.getByRole('link', {name: 'List'}).click();
    await expect(page.locator('table').getByText(selectedQuiz.title).first()).toBeVisible();
    await expect(page.locator('tbody tr').first()).toContainText(selectedQuiz.title);// dynamic daima en son olusuturrlan quizi tarar


    const testSummaryTable = [
        {
            Kategori: 'Hesap Bilgisi',
            Detay_1: `Kullanici: ${name}`,
            Detay_2: `Mail: ${mail}`
        },
        {
            Kategori: 'Quiz Bilgisi',
            Detay_1: selectedQuiz.title,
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

    //   await page.getByRole('textbox').fill('quizTitle Field of the fany feature');

    // * Instructors kullanicisi Quiz listesini consola yazdirir
    // * Tablonun yüklenmesini bekle ve satırları al
    const rows = page.locator('table tbody tr');
    await expect(rows.first()).toBeVisible();

// * Yeni oluşturulan quiz en üstteki satırda (0. index) mi doğrula
    await expect(rows.first()).toContainText(selectedQuiz.title);

// * Tüm quizleri okuyup konsola tablo olarak bas
    const rowCount = await rows.count();
    const quizTable: Record<string, string>[] = [];

    for (let i = 0; i < rowCount; i++) {
        const cells = rows.nth(i).locator('td');

        // Title hücresinde altta "Not assigned to any course" yazdığı için sadece ilk satırı alıyoruz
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

    await page.pause();

    //  locator('div').filter({ hasText: 'Title Questions Time (Min)' }).nth(3)



});