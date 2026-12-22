import {expect, test} from "@playwright/test";
import {LoggerHelper} from "../../utils/LoggerHelper";
import {StorePage} from "../../pages/StorePage";


test('ST009BecameInstructorsTC01 - Home Page Body Become Instructor Visibility Test', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    const becameInstructorTextElement = page.getByRole('heading', { name: 'Become an instructor' });

    await becameInstructorTextElement.scrollIntoViewIfNeeded();
    await becameInstructorTextElement.highlight();

    await expect(page.getByRole('heading', { name: 'Become an instructor' })).toBeVisible();
    LoggerHelper.logInfo('The visitor verifies that the "Become an instructor" heading is visible.'); // 1

    await expect(page.getByText('Are you interested to be a')).toBeVisible();
    LoggerHelper.logInfo('The visitor verifies that the "Are you interested to be a" text element is visible.'); // 2

    await expect(page.getByRole('link', { name: 'Become an Instructor' })).toBeVisible();
    LoggerHelper.logInfo('The visitor verifies that the "Become an Instructor" button is visible.'); // 3

    await expect(page.getByRole('img', { name: 'Become an instructor' })).toBeVisible();
    LoggerHelper.logInfo('The visitor verifies that the "Become an instructor" image element is visible.'); // 4
});

test('ST009BecameInstructorsTC02 - Home Page Body Become Instructor Visibility Test', async ({ page }) => {

    await page.goto(process.env.BASE_URL!);

    const storePage = new StorePage(page);

    await storePage.stBodyBecomeInstructorVisibleTest(
        'Become an instructor',
        'Are you interested to be a',
        'Become an Instructor',
        'Become an instructor'
    );
});


test('ST009BecameInstructorsTC03 - Home Page Body Become Instructor Button Navigation Test', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    await expect(page.getByRole('link', { name: 'Become an Instructor' })).toBeVisible();

    await page.getByRole('link', { name: 'Become an Instructor' }).click();

    await expect(page).toHaveURL(/login/);

    LoggerHelper.logInfo('The visitor verifies that clicking the "Become an Instructor" button redirects to the Login page.');
});


test('ST009BecameInstructorsTC04 - Home Page Body Become Instructor Button Navigation Test', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);

    const elementName = "Become an instructor";
    const expectedUrl = 'login';

    const bodyBecomeInstructorButton = page.getByRole('link', { name: elementName });

    await bodyBecomeInstructorButton.hover();
    await bodyBecomeInstructorButton.highlight();

    await expect(page.getByRole('link', { name: elementName })).toBeVisible();

    await page.getByRole('link', { name: 'Become an Instructor' }).click();

    await expect(page).toHaveURL(new RegExp(expectedUrl));

    LoggerHelper.logInfo('The visitor verifies that clicking the "Become an Instructor" button redirects to the Login page.');
});

test('ST009BecameInstructorsTC05 - Home Page Body Become Instructor Button Navigation Test', async ({ page }) => {

    await page.goto(process.env.BASE_URL!);

    const storePage = new StorePage(page);

    await storePage.stBodyBecomeInstructorNavigateTest('Become an Instructor', 'login');

});


