import {test, expect} from '@playwright/test';
import {LoggerHelper} from "../../utils/LoggerHelper";
import {StudentPage} from "../../pages/StudentPage";

test('ST009BecameInstructorsTC01 - HomePage Body bolumu Became Instructor Gorunurluk Testleri', async ({page}) => {
    await page.goto('https://qa.instulearn.com/');

    const becameInstructorTextElement = page.getByRole('heading', {name: 'Become an instructor'});

    await becameInstructorTextElement.scrollIntoViewIfNeeded();
    await becameInstructorTextElement.highlight();

    await expect(page.getByRole('heading', {name: 'Become an instructor'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Become an instructor" yazi elementinin gorunur oldugunu dogrular'); // 1

    await expect(page.getByText('Are you interested to be a')).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Are you interested to be a" yazi elementinin gorunur oldugunu dogrular') // 2

    await expect(page.getByRole('link', {name: 'Become an Instructor'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Become an Instructor" butonunun gorunur oldugunu dogrular'); // 3

    await expect(page.getByRole('img', {name: 'Become an instructor'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Become an instructor" resim elementinin gorunur oldugunu dogrular'); // 4
});

test('ST009BecameInstructorsTC02 - HomePage Body bolumu Became Instructor Gorunurluk Testleri', async ({page}) => {


    await page.goto(process.env.BASE_URL!);

    const studentPage = new StudentPage(page);
    await studentPage.stBodyBecomeInstructorVisibleTest(
        'Become an instructor',
        'Are you interested to be a',
        'Become an Instructor',
        'Become an instructor'
    )
});


test('ST009BecameInstructorsTC03 - HomePage Body bolumu Became Instructor Butonu Yonlendirme Testi', async ({page}) => {
    await page.goto('https://qa.instulearn.com/');
    await expect(page.getByRole('link', {name: 'Become an Instructor'})).toBeVisible();
    await page.getByRole('link', {name: 'Become an Instructor'}).click();
    await expect(page).toHaveURL(/login/);
    LoggerHelper.logInfo('Student kullanicisi "Became Instructor" butonun "login" sayfasina yonlenlendirdigini dogrular')
});

test('ST009BecameInstructorsTC04 - HomePage Body bolumu Became Instructor Butonu Yonlendirme Testi', async ({page}) => {
    await page.goto('https://qa.instulearn.com/'); //



    const elementName="Become an instructor";
    const expectedUrl='login';

    const bodyBecomeInstructorButton=page.getByRole('link', {name: elementName});

    await bodyBecomeInstructorButton.hover();
    await bodyBecomeInstructorButton.highlight();

    await expect(page.getByRole('link', {name: elementName})).toBeVisible();
    await page.getByRole('link', {name: 'Become an Instructor'}).click();
    await expect(page).toHaveURL(new RegExp(expectedUrl));
    LoggerHelper.logInfo('Student kullanicisi "Became Instructor" butonun "login" sayfasina yonlenlendirdigini dogrular');
});

test('ST009BecameInstructorsTC05 - HomePage Body bolumu Became Instructor Butonu Yonlendirme Testi', async ({page}) => {

    await page.goto('https://qa.instulearn.com/');

    const studentPage = new StudentPage(page);

    await studentPage.stBodyBecomeInstructorNavigateTest('Become an Instructor', 'login');




});


