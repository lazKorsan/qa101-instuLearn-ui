import {expect, test} from "@playwright/test";
import {LoggerHelper} from "../../utils/LoggerHelper";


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



