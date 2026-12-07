import {test, expect} from '@playwright/test';
import {StudentPage} from "../../pages/StudentPage";
import {ReusableMethods} from "../../utils/ReusableMethods";
import {LoggerHelper} from "../../utils/LoggerHelper";
import {join} from "node:path";
import path from "path";

test('ST039ChangeRoleTC01 - Role Degisikligi Testi ', async ({page}) => {
    await page.goto('https://qa.instulearn.com/'); //

    const studentPage = new StudentPage(page);

    await studentPage.stStudentRegister(
        process.env.NAME!,
        process.env.PASSWORD!
    );

    await page.waitForTimeout(3000);

    await expect(page.getByRole('link', {name: 'Become instructor'})).toBeVisible();
    await page.getByRole('link', {name: 'Become instructor'}).click();

    const methods = new ReusableMethods(page);
    // fixme url dogrulaması konulacak
    await methods.verifyUrl('become-instructor');
    LoggerHelper.logInfo('Student kullanicisi "become-instructor" sayfasinda oldugunu dogrular');

    await expect(page.locator('label').filter({hasText: 'Web Design'})).toBeVisible();
    await page.locator('label').filter({hasText: 'Web Design'}).click();
    await page.getByLabel('Web Design').check();
    await expect(page.locator('label').filter({hasText: 'Health Coaching'})).toBeVisible();
    await page.locator('label').filter({hasText: 'Health Coaching'}).click();
    await page.getByLabel('Health Coaching').check();
    await page.locator('label').filter({hasText: 'Fitness Masterclass'}).click();
    await page.locator('label').filter({hasText: 'Fitness Masterclass'}).check();

    // fixme
    const accounTypeTextElement = await page.getByText('Account type').first();

    await accounTypeTextElement.scrollIntoViewIfNeeded();
    await accounTypeTextElement.highlight();
    await expect(page.getByText('Account type').first()).toBeVisible();

    const page1Promise = page.waitForEvent('popup');
    await page.getByRole('button').nth(3).dblclick();
    const page1 = await page1Promise;
    await page1.locator('.fab-button.fab-toggle').click();
    await page1.locator('#upload').click();
    await expect(page1.getByRole('dialog', {name: 'Upload File(s)'})).toBeVisible();
    await page1.getByText('Choose File(s)').click();
    const filePath1 = path.join(process.cwd(), 'assests', 'accountInfo.pdf');

    await page1.locator('.dz-hidden-input').setInputFiles(filePath1);
    await expect(page1.getByRole('img', {name: 'Check'})).toBeVisible();
    await page1.locator('#uploadModal').getByText('Close').click();
    await page1.locator('a').filter({hasText: 'accountInfo.pdf'}).click();
    await page1.locator('#actions').getByText('Confirm').click();


    await page.locator('select[name="bank_id"]').selectOption('5');
    await expect(page.getByText('Account Holder')).toBeVisible();
    await page.getByRole('textbox').nth(2).click();

    await page.getByRole('textbox').nth(2).fill(process.env.NAME!);

    const accounIdIndex = Math.floor(Math.random() * (999999 - 111111) + 1111111);
    await page.getByRole('textbox').nth(3).fill(String(accounIdIndex));


    const page2Promise = page.waitForEvent('popup');
    await page.getByRole('button').nth(4).dblclick();
    const page2 = await page2Promise;
    await page2.locator('.fab-button.fab-toggle').click();
    await page2.locator('#upload').click();
    await expect(page2.getByRole('dialog', {name: 'Upload File(s)'})).toBeVisible();
    await page2.getByText('Choose File(s)').click();
    const filePath2 = path.join(process.cwd(), 'assests', 'idScan.pdf');
    await page2.locator('.dz-hidden-input').setInputFiles(filePath2);
    await expect(page2.getByRole('img', {name: 'Check'})).toBeVisible();
    await page2.locator('#uploadModal').getByText('Close').click();
    await page2.locator('a').filter({hasText: 'idScan.pdf'}).click();
    await page2.locator('#actions').getByText('Confirm').click();


    await page.locator('textarea[name="description"]').fill('test upLoad');
    // fixme donen beklenmesi
    await expect(page.getByRole('button', {name: 'Send request'})).toBeVisible();
    await page.getByRole('button', {name: 'Send request'}).click();

    // await page.goto('https://qa.instulearn.com/admin/login');
    await methods.verifyUrl('login');
    LoggerHelper.logInfo('Student kullanicisi "login" sayfasinda oldugunu dogrular');

    await page.waitForTimeout(12000);

   const createNewCourseButton= await page.getByRole('link', {name: 'Create a new course'});
   await createNewCourseButton.first().waitFor();

    await expect(page.getByRole('link', {name: 'Create a new course'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Create a new course" butonun gorunurlugu ile role degisikligini onaylar ');

});

test('ST0 TC0X- cccc===', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);
    // ahmet.student.784986@instuLearn.com

    const studentPage = new StudentPage(page);
    await studentPage.stLoginWithMethod('ahmet.student.784986@instuLearn.com', 'Query.2026!')

    await page.goto(url);

    await expect(page.getByRole('link', {name: 'Become instructor'})).toBeVisible();
    await page.getByRole('link', {name: 'Become instructor'}).click();

    const methods = new ReusableMethods(page);
    // fixme url dogrulaması konulacak
    await methods.verifyUrl('become-instructor');
    LoggerHelper.logInfo('Student kullanicisi "become-instructor" sayfasinda oldugunu dogrular');

    await expect(page.locator('label').filter({hasText: 'Web Design'})).toBeVisible();
    await page.locator('label').filter({hasText: 'Web Design'}).click();
    await page.getByLabel('Web Design').check();
    await expect(page.locator('label').filter({hasText: 'Health Coaching'})).toBeVisible();
    await page.locator('label').filter({hasText: 'Health Coaching'}).click();
    await page.getByLabel('Health Coaching').check();
    await page.locator('label').filter({hasText: 'Fitness Masterclass'}).click();
    await page.locator('label').filter({hasText: 'Fitness Masterclass'}).check();

    // fixme
    const accounTypeTextElement = page.getByText('Account type').nth(2);
    await accounTypeTextElement.scrollIntoViewIfNeeded();
    await accounTypeTextElement.highlight();
    await expect(page.getByText('Account type').first()).toBeVisible();

    const page1Promise = page.waitForEvent('popup');
    await page.getByRole('button').nth(3).dblclick();
    const page1 = await page1Promise;
    await page1.locator('.fab-button.fab-toggle').click();
    await page1.locator('#upload').click();
    await expect(page1.getByRole('dialog', {name: 'Upload File(s)'})).toBeVisible();
    await page1.getByText('Choose File(s)').click();
    const filePath1 = path.join(process.cwd(), 'assests', 'accountInfo.pdf');

    await page1.locator('.dz-hidden-input').setInputFiles(filePath1);
    await expect(page1.getByRole('img', {name: 'Check'})).toBeVisible();
    await page1.locator('#uploadModal').getByText('Close').click();
    await page1.locator('a').filter({hasText: 'accountInfo.pdf'}).click();
    await page1.locator('#actions').getByText('Confirm').click();


    await page.locator('select[name="bank_id"]').selectOption('5');
    await expect(page.getByText('Account Holder')).toBeVisible();
    await page.getByRole('textbox').nth(2).click();

    await page.getByRole('textbox').nth(2).fill(process.env.NAME!);

    const accounIdIndex = Math.floor(Math.random() * (999999 - 111111) + 1111111);
    await page.getByRole('textbox').nth(3).fill(String(accounIdIndex));


    const page2Promise = page.waitForEvent('popup');
    await page.getByRole('button').nth(4).dblclick();
    const page2 = await page2Promise;
    await page2.locator('.fab-button.fab-toggle').click();
    await page2.locator('#upload').click();
    await expect(page2.getByRole('dialog', {name: 'Upload File(s)'})).toBeVisible();
    await page2.getByText('Choose File(s)').click();
    const filePath2 = path.join(process.cwd(), 'assests', 'idScan.pdf');
    await page2.locator('.dz-hidden-input').setInputFiles(filePath2);
    await expect(page2.getByRole('img', {name: 'Check'})).toBeVisible();
    await page2.locator('#uploadModal').getByText('Close').click();
    await page2.locator('a').filter({hasText: 'idScan.pdf'}).click();
    await page2.locator('#actions').getByText('Confirm').click();


    await page.locator('textarea[name="description"]').fill('test upLoad');
    // fixme donen beklenmesi
    await expect(page.getByRole('button', {name: 'Send request'})).toBeVisible();
    await page.getByRole('button', {name: 'Send request'}).click();

    // await page.goto('https://qa.instulearn.com/admin/login');
    await methods.verifyUrl('login');
    LoggerHelper.logInfo('Student kullanicisi "login" sayfasinda oldugunu dogrular');


    await expect(page.getByRole('link', {name: 'Create a new course'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "" butonun gorunurlugu ile role degisikligini onaylar ');


});


test('testLogin', async ({page}) => {
    await page.goto('https://qa.instulearn.com/');
    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();
    await page.getByRole('link', {name: 'Login'}).click();
    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();
    await page.getByRole('textbox', {name: 'Email:'}).click();
    await page.getByRole('textbox', {name: 'Email:'}).fill('ahmet.student.726914@instuLearn.com');
    await page.getByRole('textbox', {name: 'Password:'}).click();
    await page.getByRole('textbox', {name: 'Password:'}).press('CapsLock');
    await page.getByRole('textbox', {name: 'Password:'}).fill('Q');
    await page.getByRole('textbox', {name: 'Password:'}).press('CapsLock');
    await page.getByRole('textbox', {name: 'Password:'}).fill('Query.2026!');
    await page.getByRole('button', {name: 'Login'}).click();
    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();
    await page.getByRole('link', {name: 'Home'}).click();

    await page.getByRole('link', {name: 'Become instructor'}).first().waitFor();

    await page.waitForTimeout(3000);

    await expect(page.getByRole('link', {name: 'Become instructor'})).toBeVisible();
    await page.getByRole('link', {name: 'Become instructor'}).click();
    await expect(page.locator('label').filter({hasText: 'Web Design'})).toBeVisible();
    await page.locator('label').filter({hasText: 'Web Design'}).click();
    await page.getByLabel('Web Design').check();
    await expect(page.locator('label').filter({hasText: 'Health Coaching'})).toBeVisible();
    await page.locator('label').filter({hasText: 'Health Coaching'}).click();
    await page.getByLabel('Health Coaching').check();
    await page.locator('label').filter({hasText: 'Fitness Masterclass'}).click();
    await page.locator('label').filter({hasText: 'Fitness Masterclass'}).check();
    await expect(page.getByText('Certificates and documents')).toBeVisible();
    const page1Promise = page.waitForEvent('popup');
    await page.getByRole('button').nth(3).dblclick();
    const page1 = await page1Promise;
    await page1.locator('.fab-button.fab-toggle').click();
    await page1.locator('#upload').click();
    await expect(page1.getByRole('dialog', {name: 'Upload File(s)'})).toBeVisible();
    await page1.getByText('Choose File(s)').click();

    const filePath1 = path.join(process.cwd(), 'assests', 'accountInfo.pdf');

    await page1.locator('.dz-hidden-input').setInputFiles(filePath1);
    await expect(page1.getByRole('img', {name: 'Check'})).toBeVisible();
    await page1.locator('#uploadModal').getByText('Close').click();
    await page1.locator('a').filter({hasText: 'accountInfo.pdf'}).click();
    await page1.locator('#actions').getByText('Confirm').click();
    await page.locator('select[name="bank_id"]').selectOption('5');
    await page.getByRole('textbox').nth(2).click();
    await page.getByRole('textbox').nth(2).fill('ahmet');
    await page.getByRole('textbox').nth(3).click();
    await page.getByRole('textbox').nth(3).fill('12346780987654');
    const page2Promise = page.waitForEvent('popup');
    await page.getByRole('button').nth(4).dblclick();
    const page2 = await page2Promise;
    await page2.locator('.fab-button.fab-toggle').click();
    await page2.locator('#upload').click();
    await expect(page2.getByRole('dialog', {name: 'Upload File(s)'})).toBeVisible();
    await page2.getByText('Choose File(s)').click();
    const filePath2 = path.join(process.cwd(), 'assests', 'idScan.pdf');
    await page2.locator('.dz-hidden-input').setInputFiles(filePath2);
    await expect(page2.getByRole('img', {name: 'Check'})).toBeVisible();
    await page2.locator('#uploadModal').getByText('Close').click();
    await page2.locator('a').filter({hasText: 'idScan.pdf'}).click();
    await page2.locator('#actions').getByText('Confirm').click();
    await page.locator('textarea[name="description"]').click();
    await page.locator('textarea[name="description"]').fill('asdfds');
    await page.getByRole('button', {name: 'Send request'}).click();
    await page.goto('https://qa.instulearn.com/admin/login');
    await expect(page.getByRole('link', {name: 'Create a new course'})).toBeVisible();

    //  const accountTypeTextElement =  page.locator('label.js-instructor-label');
});

test('ST039ChangeRoleTC04 - Role Degisikligi Testi ', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    const studentPage = new StudentPage(page);

    await studentPage.stStudentRegister(
        process.env.NAME!,
        process.env.PASSWORD!
    );

    await studentPage.stBecomeInstructorTest();


});