


const{customtest} = require('../utils/fixtures')
const{test,expect,request} = require('@playwright/test')
let response;

customtest("WebAPIUtils",async({page,createOrder})=>
{
await page.addInitScript(value=>
        {
window.localStorage.setItem('token',value);
        },createOrder.token)

        await page.goto("https://rahulshettyacademy.com/client");

await page.locator("button[routerlink*='myorders']").click();
      await page.locator("tbody th").first().waitFor();


      await page.locator("tbody tr").filter({hasText:createOrder.orderId}).      
      getByRole("button", {name : "View"}).click();
 
 
    const orderIdDetails =await page.locator(".col-text").textContent();
    expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();
      //const count3 = await authenticatedPage.locator("tbody th").count();

      //for(let i3=0;i3<count3;i3++)
      //{
        //const rowOrderId= await authenticatedPage.locator("tbody th").nth(i3).textContent();
        //console.log(rowOrderId);
        //if(createOrder.orderId.includes(rowOrderId))
        //{
          // await  authenticatedPage.locator("tbody tr").nth(i3).locator("text=View").click();
            //break;
        //}
      //}

     // console.log("final order",await authenticatedPage.locator(".col-text").textContent());
 
}
)
