

const{APIUtilsTest} = require('../utils/APIUtilsTest')
const{test,expect,request} = require('@playwright/test')

let response;
let apiContext;
const loginPayload =  {userEmail: "ArjunG756@gmail.com", userPassword: "ArjuMeen@1234g"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};


test.beforeEach(async()=>
{
 apiContext = await request.newContext();

 const apiObj = new APIUtilsTest(apiContext,loginPayload);

 response = await apiObj.createOrder(orderPayload);      
})


test("WebAPIUtils",async({page})=>
{
await page.addInitScript(value=>
        {
window.localStorage.setItem('token',value);
        },response.token)

        await page.goto("https://rahulshettyacademy.com/client");

await page.locator("button[routerlink*='myorders']").click();

      await page.locator("tbody th").first().waitFor();

      const count3 = await page.locator("tbody th").count();

      for(let i3=0;i3<count3;i3++)
      {
        const rowOrderId= await page.locator("tbody th").nth(i3).textContent();
        console.log(rowOrderId);
        if(response.orderId.includes(rowOrderId))
        {
           await  page.locator("tbody tr").nth(i3).locator("text=View").click();
            break;
        }
      }

      console.log("final order",await page.locator(".col-text").textContent());
 
}
)
