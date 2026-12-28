

const{customtest} = require('../utils/fixtures');
const{test,expect,request} = require('@playwright/test')

let payLoad = {data:[],message:"No Orders"};
let body = JSON.stringify(payLoad);
customtest("NetworkResponseIntercept",async({authenticatedPage})=>
{
await authenticatedPage.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");

await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async route=>
{
const response =  await route.fetch();

await route.fulfill({response,body});

})

await authenticatedPage.locator("[routerlink*='myorders']").click();
await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");

console.log(await authenticatedPage.locator(".mt-4").textContent());


}
)