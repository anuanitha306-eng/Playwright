import { test, expect } from '@playwright/test';

test('Kerala Property Registration Test', async ({ page }) => {

    // Navigate to URL
    await page.goto('https://keralaproperty.in/member/register/');

    // Verify Page Title
    const expectedTitle = "Real Estate Website in Kerala - Buy, Sell, Rent | Kerala Property";
    await expect(page).toHaveTitle(expectedTitle);

    // Select "Builder" from dropdown using value
    const builderDropdown = page.locator('select[name="listowner"]');
    await builderDropdown.selectOption({ value: 'builder' });

    // Fill required details
    await page.fill('input[name="utitle"]', 'Anitha K A');
    await page.fill('input[name="umail"]', 'anitha304@gmail.com');
    await page.fill('input[name="memberpass"]', 'Anitha@1234');
    await page.fill('input[name="repass"]', 'Anitha@1234');
    await page.fill('input[name="umobile"]', '9854525656');

    // Click Submit button
  await page.getByRole('button',{name: "sub_regbutton"}).click ;

    // Capture full page screenshot
    await page.screenshot({path: './Screenshot/Keralaproperty.png', fullPage: true
    });

});