
const{test,expect,request} = require('@playwright/test')

test("NetworkRequestIntercept",async({page})=>
{
 await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("ArjunG756@gmail.com");
    await page.locator("#userPassword").fill("ArjuMeen@1234g");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
 
    await page.locator("button[routerlink*='myorders']").click();

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details*",
        route=>route.continue({url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b286482e8731b3270e"}))

await page.locator("button:has-text('View')").first().click();

await expect(page.getByText("You are not authorize to view this order")).toBeVisible();

await page.pause();
}
)


