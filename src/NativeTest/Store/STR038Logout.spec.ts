import {expect, test} from "@playwright/test";
import {StorePage} from "../../pages/StorePage";
import {LoggerHelper} from "../../utils/LoggerHelper";


test('ST038LogoutTC01 - Successful Logout Test', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();

    const storePage = new StorePage(page);

    await storePage.stLoginWithMethod(process.env.MAIL!, process.env.PASSWORD!);

    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    LoggerHelper.logInfo('The visitor verifies that the "Log out" button is visible.');

    await page.getByRole('link', { name: 'Log out' }).click();

    await expect(page.getByRole('link', { name: 'Start learning' })).toBeVisible();
    LoggerHelper.logInfo('The visitor verifies successful logout by checking that the "Start learning" button is visible.');

    // The visitor verifies that they can log out from the dashboard page.
});


test('ST038LogoutTC01 - Successful Logout from the Home Page Profile Menu', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    const storePage = new StorePage(page);
    await storePage.stLoginWithMethod(process.env.MAIL!, process.env.PASSWORD!);

    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    await page.getByRole('link', { name: 'Home' }).click();

    const profileIcon = page.locator('.custom-dropdown-toggle');
    await profileIcon.hover();

    await expect(page.locator('.custom-dropdown-toggle')).toBeVisible();
    LoggerHelper.logInfo('The visitor verifies that the profile icon is visible.');

    await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();
    LoggerHelper.logInfo('The visitor verifies that the "Logout" button is visible.');

    await page.getByRole('link', { name: 'Logout' }).click();

    await expect(page.getByRole('link', { name: 'Start learning' })).toBeVisible();
    LoggerHelper.logInfo('The visitor verifies successful logout by checking that the "Start learning" button is visible.');
});