import {test, expect} from '@playwright/test';
import {StudentPage} from "../../pages/StudentPage";
import {LoggerHelper} from "../../utils/LoggerHelper";
import {AccountStorageHelper} from "../../utils/AccountStorageHelper";


test('Dashboard Elementleri Gorunurluk Testi', async ({page}) => {

    // * Student kullanicisi homePage sayfasina gider
    const url = process.env.BASE_URL!;
    await page.goto(url);

    // * Student kullanicisi "NAME" ve  "PASSWORD" degerleri ile instructor hesabi olusturur
    const studentPage = new StudentPage(page);

    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;
    const dynamicMail = await studentPage.stInstructorRegisterMethod(process.env.NAME!, process.env.PASSWORD!);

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

    const questionList =[
        'Asagidakilerden hangisinde bir yildaki gün sayisi doğru olarak verilmistir?',
        'Asagıdakilerden hangisi bir programlama dili değildir?',
        'Asagidakilerden hangisi miknatis tarafindan cekilmez'
    ];

    const ansList1=[

        '365',
        '52',
        '12',
        '28'
    ];

    const ansList2=[
        'Java',
        'Python',
        'İntelIJ',
        'TypeScript',
    ];

    const ansList3=[
        'Demir',
        'Nikel',
        'Kobalt',
        'Altin'
    ];

    await page.pause();


});
