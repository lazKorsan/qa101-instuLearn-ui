import {test, expect} from '@playwright/test';
import {StudentPage} from "../../pages/StudentPage";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('Dashboard Elementleri Gorunurluk Testi', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    const studentPage = new StudentPage(page);
    await studentPage.stLoginWithMethod(
        process.env.MAIL!,
        process.env.PASSWORD!
    );

    await expect(page).toHaveURL(/panel/);
    LoggerHelper.logInfo('Student kullanicisi "panel" sayfasinda oldugunu dogrular');

    await page.pause();





});
