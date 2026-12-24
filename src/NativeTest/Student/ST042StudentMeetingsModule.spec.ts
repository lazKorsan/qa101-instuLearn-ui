import {expect, Page, test} from "@playwright/test";
import {StudentPage} from "../../pages/StudentPage";

test.describe.serial('ST042StudentMeetingsModuleTC01--> Meetings ', () => {
    //
    let page: Page;

    test.beforeAll(async ({browser}) => {
        page = await browser.newPage();
    });

    test.afterAll(async () => {
        await page.close();
    });

    test('ST041CoursesModuleTC01-->Student', async () => {
        await page.goto(process.env.BASE_URL!);


    });

    test('Student Login', async () => {

        const studentPage = new StudentPage(page);
        await studentPage.stLoginWithMethod(
            process.env.STUDENT_MAIL!,
            process.env.PASSWORD!
        );
    });

    test('Favori Course Listesi', async () => {

        await page.pause();

    });

});