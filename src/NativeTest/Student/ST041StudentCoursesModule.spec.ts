import {test, expect, Page} from '@playwright/test';
import {stButtonLog, stTextLog, StudentPage} from "../../pages/StudentPage";
import {LoggerHelper} from "../../utils/LoggerHelper";

test.describe.serial('ST041StudentCoursesModuleTC06--> Favori Couse List ', () => {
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

        await page.getByRole('button', { name: 'Courses' }).click();
        await expect(page.getByRole('link', { name: 'Favorites' })).toBeVisible();
        await page.getByRole('link', { name: 'Favorites' }).click();
        await expect(page.getByText('Favorite courses Web')).toBeVisible();
        await expect(page.locator('div').filter({ hasText: 'Favorite courses Web' }).nth(2)).toBeVisible();

       // todo ===============

        await expect(page.getByRole('heading', { name: 'Favorite courses' })).toBeVisible();


        const courseCards = page.locator('.webinar-card');
        await expect(courseCards.first()).toBeVisible();

        const cardCount = await courseCards.count();
        const coursesSummary: Record<string, string>[] = [];

        for (let i = 0; i < cardCount; i++) {
            const card = courseCards.nth(i);


            const image = card.locator('.image-box .img-cover');
            const titleLocator = card.locator('h3');
            const priceLocator = card.locator('.webinar-price-box .real, .webinar-price-box');

            await expect(image).toBeVisible();
            await expect(titleLocator).toBeVisible();
            await expect(priceLocator.first()).toBeVisible();

            const title = (await titleLocator.innerText()).trim();
            const price = (await priceLocator.first().innerText()).trim();


            const courseData: Record<string, string> = {
                Title: title,
                Price: price,
            };


            const statBlocks = card.locator('.d-flex.align-items-start.flex-column');
            const statCount = await statBlocks.count();

            for (let j = 0; j < statCount; j++) {
                const block = statBlocks.nth(j);
                const label = (await block.locator('.stat-title').innerText()).replace(':', '').trim();
                const valueLocator = block.locator('.stat-value');


                await expect(block.locator('.stat-title')).toBeVisible();

                const value = (await valueLocator.innerText()).trim();


                if (value.length > 0) {
                    await expect(valueLocator).toBeVisible();
                }

                courseData[label] = value || '-';
            }

            coursesSummary.push(courseData);
        }


        console.table(coursesSummary);







    });

});


// todo begin
test.describe.serial('ST041StudentCoursesModuleTC05--> Naivgate Video Page ', () => {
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

    test('Student kullanicisi "Course Page" butonu ve "Python-Training" uzantisi ile videolara erisilebildigini dogrular"', async () => {


        await stVideoPage(
            page,
            'Python-Training',
            'Course Page'

        )

    });


});

// todo finish
// todo ========0

// todo begin
test.describe.serial('ST041StudentCoursesModuleTC04--> Naivgate Video Page ', () => {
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

    test('Kurs videolarina  Erisim TestiTC01', async () => {

        await page.getByRole('button', {name: 'Courses'}).click();
        await page.getByRole('link', {name: 'My purchases'}).click();
        await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();
        await page.locator('.btn-group > .btn-transparent').click();
        await expect(page.getByRole('link', {name: 'Learning page'})).toBeVisible();
        const page1Promise = page.waitForEvent('popup');
        await page.getByRole('link', {name: 'Feedback'}).click();
        const page1 = await page1Promise;
        await expect(page1.getByRole('tab', {name: 'Content (15)'})).toBeVisible();
        await page1.getByRole('tab', {name: 'Content (15)'}).click();
        await expect(page1.getByRole('button', {name: 'Introduction to Python'})).toBeVisible();
        await page1.getByRole('tab', {name: 'Introduction to Python'}).click();
        await page1.getByRole('tabpanel', {name: 'Introduction 1 Parts'}).getByRole('button').filter({hasText: /^$/}).click();
        await expect(page1.getByRole('link', {name: 'Play'})).toBeVisible();
        const page2Promise = page1.waitForEvent('popup');
        await page1.getByRole('link', {name: 'Play'}).click();
        const page2 = await page2Promise;

        const expectedUrl = 'item=142'

        await expect(page2).toHaveURL(/item=142/);
        LoggerHelper.logInfo(`Student kullanicisi "${expectedUrl}" uzantısı ile videolara erisilebildigini dogrular`);

        // https://qa.instulearn.com/course/learning/Python-Training?type=file&item=142

    });


});
// todo finish
// =============


test.describe.serial('ST041StudentCoursesModuleTC03 --> Fatura dogrulama islemleri', () => {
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

    test('StudentCoursesModul Fatura Dogrulama İslemleri', async () => {

        const buttonName = 'My purchases';
        const textName = 'Order Summary';

        await stOrderSummary(
            page,
            buttonName,
            textName
        );

    });


});

// todo begin
test.describe.serial('ST041StudentCoursesModuleTC01 --> Fatura dogrulama islemleri', () => {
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

    test('StudentCoursesModul Fatura Dogrulama İslemleri', async () => {


        await expect(page.getByRole('button', {name: 'Courses'})).toBeVisible();
        await page.getByRole('button', {name: 'Courses'}).click();
        await expect(page.getByRole('link', {name: 'My purchases'})).toBeVisible();
        await expect(page.getByRole('link', {name: 'My comments'})).toBeVisible();
        await expect(page.getByRole('link', {name: 'Favorites'})).toBeVisible();
        await page.getByRole('link', {name: 'My purchases'}).click();
        await expect(page.locator('.btn-group > .btn-transparent').first()).toBeVisible();
        await expect(page.locator('.btn-group > .btn-transparent').first()).toBeVisible();
        await page.locator('.btn-group > .btn-transparent').first().click();
        await expect(page.getByRole('link', {name: 'Learning page'})).toBeVisible();
        const page1Promise = page.waitForEvent('popup');
        await page.getByRole('link', {name: 'Invoice'}).click();
        const page1 = await page1Promise;
    });


});

// todo finish

test.describe.serial('ST041StudentCoursesModuleTC02 --> Fatura dogrulama islemleri', () => {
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

    test('OrderSummary', async () => {
            await page.getByRole('button', {name: 'Courses'}).click();
            await expect(page.getByRole('link', {name: 'My purchases'})).toBeVisible();
            await page.getByRole('link', {name: 'My purchases'}).click();
            await expect(page.locator('.btn-group > .btn-transparent')).toBeVisible();
            await expect(page.locator('.btn-group > .btn-transparent')).toBeVisible();
            await page.locator('.btn-group > .btn-transparent').click();
            await expect(page.getByRole('link', {name: 'Learning page'})).toBeVisible();
            const page1Promise = page.waitForEvent('popup');
            await page.getByRole('link', {name: 'Invoice'}).click();
            const page1 = await page1Promise;
            await expect(page1.getByText('Order Summary')).toBeVisible();
            LoggerHelper.logInfo('Student kullanicisi "Order Summary" yazi elementi ile faturaya ulasilabildigini dogrular')
        }
    );


});

export async function stOrderSummary(page: Page, buttonName1: string, textElement: string): Promise<void> {


    await expect(page.getByRole('button', {name: 'Courses'})).toBeVisible();
    await page.getByRole('button', {name: 'Courses'}).click();
    await expect(page.getByRole('link', {name: 'My purchases'})).toBeVisible();
    stButtonLog(buttonName1);
    await expect(page.getByRole('link', {name: 'My comments'})).toBeVisible();
    await expect(page.getByRole('link', {name: 'Favorites'})).toBeVisible();
    await page.getByRole('link', {name: 'My purchases'}).click();
    await expect(page.locator('.btn-group > .btn-transparent').first()).toBeVisible();
    await expect(page.locator('.btn-group > .btn-transparent').first()).toBeVisible();
    await page.locator('.btn-group > .btn-transparent').first().click();
    await expect(page.getByRole('link', {name: 'Learning page'})).toBeVisible();
    const page1Promise = page.waitForEvent('popup');
    await page.getByRole('link', {name: 'Invoice'}).click();

    const page1 = await page1Promise;
    await expect(page1.getByText('Order Summary')).toBeVisible();
    stTextLog(textElement);
    LoggerHelper.logInfo('Student kullanicisi "Order Summary" yazi elementi ile faturaya ulasilabildigini dogrular')

}


export async function stVideoPage(page: Page, expectedUrl: string, buttonName1: string): Promise<void> {


    // Courses Button
    await page.getByRole('button', { name: 'Courses' }).click();
    // My purchase
    await page.getByRole('link', { name: 'My purchases' }).click();
    // moreActionMenu
    await expect(page.locator('div:nth-child(3) > .col-12 > .webinar-card > .webinar-card-body > div > .btn-group > .btn-transparent')).toBeVisible();
    await page.locator('div:nth-child(4) > .col-12 > .webinar-card > .webinar-card-body > div > .btn-group > .btn-transparent').click();
    const page1Promise = page.waitForEvent('popup');
    await page.getByRole('link', { name: 'Learning page' }).click();
    const page1 = await page1Promise;
    await expect(page1.getByRole('link', { name: 'Course Page' })).toBeVisible();
    stButtonLog(buttonName1);

    await expect(page1).toHaveURL(/Python-Training/);
    LoggerHelper.logInfo(`Student kullanicisi "${expectedUrl}" uzantısı ile videolara erisilebildigini dogrular`);


}


// todo ================================
test.describe.serial('Bos serial page yapisi', () => {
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

    test('Bos test baslangici', async () => {


    });


});

// todo enternasyonel