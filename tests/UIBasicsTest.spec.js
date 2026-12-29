
const{test,expect} = require('@playwright/test')

test.only('First Test',async({browser,page})=>
{

    //const context = await browser.newContext();
   // const page = await context.newPage();
    await page.goto("https://www.google.com/");
    console.log(await page.title());
   await expect(page).toHaveTitle("Google");
}
)

test('First Playwright Test',async({browser,page})=>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await page.locator("#username").fill("rahulshettyacademy");
await page.locator("#password").fill("Learning@830$3mK2)");
await page.locator("[type='submit']").click();


console.log(await page.locator("[style*= 'block']").textContent());


await page.locator("#username").fill("rahulshettyacademy");
await page.locator("#password").fill("Learning@830$3mK2");
await page.locator("[type='submit']").click();
//await page.waitForLoadState('networkidle');
await page.locator(".card-body a").first().waitFor();
console.log(await page.locator(".card-body a").nth(1).textContent());
const allTitles = await page.locator(".card-body a").allTextContents();
console.log(allTitles);

}
)



test('UI Controls',async({browser,page})=>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
//await page.locator("select.form-control").selectOption("Teacher");
await page.locator("select.form-control").selectOption({value:"stud"});
await page.locator("span.radiotextsty").nth(1).click();

await expect(page.locator("span.radiotextsty").nth(1)).toBeChecked();
await expect(await page.locator("span.radiotextsty").nth(0).isChecked()).toBeFalsy();

}
)


test('ChildWindowHandle',async({browser})=>
{
    const context = await  browser.newContext();
    const page = await context.newPage();
    const document = page.locator("[href*='documents-request']");
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await expect(page.locator("[href*='documents-request']")).toHaveAttribute("class","blinkingText");
//await (document).click();
//await page.pause();

const [page2] = await Promise.all(
    [
        context.waitForEvent('page'),
document.click(),
    ])

    const matter = await page2.locator(".im-para.red").textContent();
    console.log("matter is ",matter);


    const split1 =  matter.split("@");
    console.log(split1);

    const domain =  split1[1].split(" ")[0]
    console.log(domain);


})