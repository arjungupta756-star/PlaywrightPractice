const{test,expect} = require('@playwright/test')



test("More Validations",async ({page})=>
{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await expect(page.locator("#displayed-text")).toBeVisible();


await page.locator("#hide-textbox").click();
await expect(page.locator("#displayed-text")).toBeHidden();


page.on("dialog", async dialog => {
    console.log(dialog.message());
    await dialog.accept();
});

await page.locator("#confirmbtn").click();


const framePage = page.frameLocator("#courses-iframe");











}
)


