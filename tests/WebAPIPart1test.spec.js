

const{test,expect,request} = require('@playwright/test')

let token;
let orderId;
test.beforeEach(async ()=>
{

const apiContext = await request.newContext();

      const url=   "https://rahulshettyacademy.com/api/ecom/auth/login";
      const loginPayload =  {
        userEmail: "ArjunG756@gmail.com", 
        userPassword: "ArjuMeen@1234g"};

        const orderURL = "https://rahulshettyacademy.com/api/ecom/order/create-order";
        const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
        
       const apiResponse =  await apiContext.post(url,
                {
                        data:loginPayload
                });

                 expect(apiResponse.ok()).toBeTruthy();

                const apiResponseJSON = await apiResponse.json();
                 token = apiResponseJSON.token;
           console.log(token);  

const orderResponse = await apiContext.post(orderURL,
        {
                data : orderPayload,
                headers:
                {
                  'Authorization' : token,
                  'Content-Type' : 'application/json'      
                }
        })

        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);

        orderId = orderResponseJson.orders[0];
        console.log(orderId);
}
)



test('ClientAppAPI', async({page})=>
{

        await page.addInitScript(value=>
        {
window.localStorage.setItem('token',value);
        },token)

        await page.goto("https://rahulshettyacademy.com/client");

await page.locator("button[routerlink*='myorders']").click();

      await page.locator("tbody th").first().waitFor();

      const count3 = await page.locator("tbody th").count();

      for(let i3=0;i3<count3;i3++)
      {
        const rowOrderId= await page.locator("tbody th").nth(i3).textContent();
        console.log(rowOrderId);
        if(orderId.includes(rowOrderId))
        {
            page.locator("tbody tr").nth(i3).locator("text=View").click();
            break;
        }
      }

      console.log("final order",await page.locator(".col-text").textContent());
      
}
)