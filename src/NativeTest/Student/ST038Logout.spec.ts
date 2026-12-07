import { test, expect } from '@playwright/test';
import {StudentPage} from "../../pages/StudentPage";
import {LoggerHelper} from "../../utils/LoggerHelper";

test('ST038LogoutTC01 - Logout Butona tıklandıgında basarılı sekilde cıkıs yapılabilmelidr', async ({ page }) => {
    await page.goto(process.env.BASE_URL!); //
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();

    const studentPage=new StudentPage(page);

    await studentPage.stLoginWithMethod(process.env.MAIL!, process.env.PASSWORD!);

    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Log out" butonunun gorunurlugunu dogrular');

    await page.getByRole('link', { name: 'Log out' }).click();

    await expect(page.getByRole('link', { name: 'Start learning' })).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Start learning" butonunun gorunurlugu ile cıkıs yapıldıgını dogrular');

    // student kullanıcısı panel sayfasindan cıkıs yapılabildigini dogrular

});

test('ST038LogoutTC01 - AnaSayfa profil menu de Logout Butona basildiginda cıkıs yapılabilmelidir', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    const studentPage=new StudentPage(page);
    await studentPage.stLoginWithMethod(process.env.MAIL!, process.env.PASSWORD!);

    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    await page.getByRole('link', { name: 'Home' }).click();


    const profileIcon=page.locator('.custom-dropdown-toggle');
    await profileIcon.hover();
    await expect(page.locator('.custom-dropdown-toggle')).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "profil icon" butonun gorunurlugunu dogrular');
    await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "logout" butonun gorunurlugunu dogrular"');

    await page.getByRole('link', { name: 'Logout' }).click();

    await expect(page.getByRole('link', { name: 'Start learning' })).toBeVisible();
    LoggerHelper.logInfo('Student kullanicisi "Start learning" butonunun gorunurlugu ile cıkıs yapıldıgını dogrular');

});