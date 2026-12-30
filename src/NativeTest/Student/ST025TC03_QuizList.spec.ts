import {test, expect} from '@playwright/test';
import {StudentPage} from "../../pages/StudentPage";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('ST025TC03_QuizList.spec.ts', async ({page}) => {

    // * Instructors kullanicisi HomePage sayfasina gider
    const url = process.env.BASE_URL!; //
    await page.goto(url);

    // *Instructor kullanicisi "MAIL" ve "PASSWORD" degerleri ile giris yapar
    const studentPage= new StudentPage(page);
    const mail= process.env.MAIL!;
    const password= process.env.PASSWORD!;
    await studentPage.stLoginWithMethod(mail, password);
    LoggerHelper.logInfo(`Instructor kullanicisi ${mail} ve ${password} degerleri ile girisi yapti`);

    // * Instructor kullanicisi Quiz Listeleme sayfasina gider
    await page.getByRole('button', { name: 'Quizzes' }).click();
    await expect(page.getByRole('link', { name: 'New quiz' })).toBeVisible();
    await page.getByRole('link', { name: 'List' }).click();

    // * Instructor kullanicisi Quiz Listesini konsola yazdirir
    const rows = page.locator('table tbody tr');
    await expect(rows.first()).toBeVisible();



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

    await page.pause();


});