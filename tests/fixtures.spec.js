
const {test,expect,request} = require('@playwright/test')
const{customtest} = require('../utils/fixtures')

customtest("FixturesCheck",async({authenticatedPage,createOrder,testData})=>
{

await authenticatedPage.addInitScript(value=>
        {
window.localStorage.setItem('token',value);
        },createOrder.token)

        await authenticatedPage.goto("https://rahulshettyacademy.com/client");

await authenticatedPage.locator("button[routerlink*='myorders']").click();

      await authenticatedPage.locator("tbody th").first().waitFor();

      await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();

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
     // }

      //console.log("final order",await authenticatedPage.locator(".col-text").textContent());
console.log(testData.product);
}
)
