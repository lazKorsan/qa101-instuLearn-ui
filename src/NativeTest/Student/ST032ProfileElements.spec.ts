import {test, expect} from '@playwright/test';
import {StudentPage} from "../../pages/StudentPage";
import {AccountStorageHelper} from "../../utils/AccountStorageHelper";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('ST032ProfileElementsTC01 -Instructors Profil Elementleri Gornuruluk Testi', async ({page}) => {
    await page.goto('https://qa.instulearn.com/'); //

    const studentPage = new StudentPage(page);
    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;

    const createdMail = await studentPage.stInstructorRegisterMethod(name, password);

    await expect(page.getByRole('link', {name: 'Create a new course'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Create a new courser" butonu gorunurlugunu dogruar ');

    AccountStorageHelper.saveAccount(
        'instructor',
        name,
        createdMail,
        password
    );


    await expect(page.locator('.custom-dropdown-toggle')).toBeVisible();

    await page.locator('.custom-dropdown-toggle').hover();

    await expect(page.getByRole('listitem').filter({hasText: 'Profile'}).getByRole('link')).toBeVisible();
    await page.getByRole('listitem').filter({hasText: 'Profile'}).getByRole('link').click();

    await expect(page).toHaveURL(/profile/);

    await expect(page.getByRole('img', {name: name}).nth(1)).toBeVisible();
    await expect(page.getByRole('tab', {name: 'About'})).toBeVisible();
    await expect(page.getByRole('tab', {name: 'Courses'})).toBeVisible();
    await expect(page.getByRole('tab', {name: 'Articles'})).toBeVisible();
    await expect(page.getByRole('tab', {name: 'Badges'})).toBeVisible();
    await expect(page.getByRole('tab', {name: 'Reserve a meeting'})).toBeVisible();
    await page.getByRole('button', {name: 'Follow'}).click();


});
test('ST032ProfileElementsTC02 -Dashboard My Profile linki yonlendirme testi', async ({page}) => {
    await page.goto('https://qa.instulearn.com/');

    const studentPage = new StudentPage(page);

    const password = process.env.PASSWORD!;

    await studentPage.stLoginWithMethod(process.env.MAIL!, password);


    await page.getByRole('listitem').filter({ hasText: 'My Profile' }).first().waitFor();

    await expect(page.getByRole('link', { name: 'My Profile' })).toBeVisible();
    await page.getByRole('link', { name: 'My Profile' }).click();


    await expect(page).toHaveURL(/profile/);




});