import {test, expect} from '@playwright/test';
import {StudentPage} from "../../pages/StudentPage";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('ST025TC02_CreateQuiz_login', async ({page}) => {

    // * Student kullanicisi HomePage sayfasini acar
    const url = process.env.BASE_URL!; //
    await page.goto(url);

    // * Instructor kullanicisi "MAIL" ve "PASSWORD" bilgileri ile giris yapar
    const studentPage= new StudentPage(page);

    const mail= process.env.MAIL!;
    const password= process.env.PASSWORD!;
    await studentPage.stLoginWithMethod(mail, password);
    LoggerHelper.logInfo(`Student kullanicisi ${mail} ve ${password} degerleri ile sayfaya giris yapti`);

    await page.pause();

    //   await page.getByRole('textbox').fill('quizTitle Field of the fany feature');



});