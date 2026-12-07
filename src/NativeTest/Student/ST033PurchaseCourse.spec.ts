import {test, expect} from '@playwright/test';
import {LoggerHelper} from "../../utils/LoggerHelper";
import {StudentPage} from "../../pages/StudentPage";


test('Dashboard Elementleri Gorunurluk Testi', async ({page}) => {

    const url = process.env.BASE_URL!;
    await page.goto(url);

    const studentPage = new StudentPage(page);

    await studentPage.stLoginWithMethod(
        process.env.MAIL!,
        process.env.PASSWORD!,
    );

    await expect(page).toHaveURL(/panel/);
    LoggerHelper.logInfo('Student kullanicisi "panel" sayfasinda oldugunu dogrular');

    await expect(page.getByRole('link', {name: 'Dashboard'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Dashboard" butonun gorunurlugunu dogrular');
    await expect(page.getByRole('button', {name: 'Meetings'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Meetings" butonun gorunurlugunu dogrular');
    await page.getByRole('button', {name: 'Meetings'}).click();
    await expect(page.locator('#meetingCollapse').getByRole('link', {name: 'Settings'})).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Settings" butonun gorunurlugunu dogrular');
    await page.locator('#meetingCollapse').getByRole('link', {name: 'Settings'}).click();
    await expect(page).toHaveURL(/settings/);
    LoggerHelper.logInfo('Student kullanicisi "settings" sayfasinda oldugunu dogrular');

    await page.locator('.btn-group > .btn-transparent.dropdown-toggle').first().click();
    await expect(page.getByRole('row', { name: 'Saturday 0 Hours Available' })).toBeVisible();
    await page.getByRole('button', { name: 'Add Time' }).click();
    await expect(page.getByRole('checkbox', { name: 'PM' })).toBeVisible();
    await page.getByText('2', { exact: true }).click();
    await page.getByText('30').click();
    await page.getByText('3', { exact: true }).click();
    await page.getByText('30', { exact: true }).click();
    await page.getByRole('button', { name: 'Save' }).click();

    await page.pause();


});
