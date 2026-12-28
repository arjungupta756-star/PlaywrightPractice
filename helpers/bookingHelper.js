
const{expect} = require('@playwright/test')

async function loginAndGoToBooking(page)
{


    await page.goto("https://eventhub.rahulshettyacademy.com");
    await page.getByPlaceholder("you@email.com").fill("arjun.gupta756@gmail.com");
        await page.getByLabel("password").fill("Arjumeen@1234");
        await page.getByRole("button",{name: 'Sign In'}).click();
    
        await page.waitForLoadState('networkidle');
    
        await expect(page.getByRole("link",{name: 'Browse Events'}).nth(0)).toBeVisible();
}

module.exports = {loginAndGoToBooking}