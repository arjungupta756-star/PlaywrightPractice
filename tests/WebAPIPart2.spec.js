

const{test,expect,request} = require('@playwright/test')
let webContext;
test.beforeAll(async ({browser})=>
{
      const username = "ArjunG756@gmail.com";
    const pwd= "ArjuMeen@1234g";
    const context = await browser.newContext();
    const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill(username);
     await page.locator("#userPassword").fill(pwd);
      await page.locator("#login").click();

      await page.waitForLoadState('networkidle');

      await context.storageState({path:'state.json'});
webContext = await browser.newContext({storageState : 'state.json'});
})

test("API Storage State use",async({browser})=>//browser not needed though
{
    const email = "rahulshettyw@gmail.com";
    const productName = 'ZARA COAT 3';
const page = await webContext.newPage();
await page.goto("https://rahulshettyacademy.com/client");


const products = page.locator(".card-body");
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count = await products.count();
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            //add to cart
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }

});
