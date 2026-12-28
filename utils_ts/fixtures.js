

const base = require('@playwright/test')
const{APIUtilsTest} = require('../utils/APIUtilsTest')
const {expect,request} = require('@playwright/test')

let apiContext;
let response;
const loginPayload =  {userEmail: "ArjunG756@gmail.com", userPassword: "ArjuMeen@1234g"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};

exports.customtest = base.test.extend(
    {
        authenticatedPage : async({browser},use)=>
        {
const email = "ArjunG756@gmail.com";
        const pwd = "ArjuMeen@1234g";
        const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.locator("#userEmail").fill(email);
  await page.locator("#userPassword").fill(pwd); 
  await page.locator("#login").click();
  await page.locator(".card-body b").last().waitFor();

  await use(page)
        },
        createOrder : async ({},use)=>
        {
 apiContext = await request.newContext();
 const apiObj = new APIUtilsTest(apiContext,loginPayload);
 response = await apiObj.createOrder(orderPayload);

 await use(response);
        },
        testData :
        {
          product: "arjun"  
        }
    }   
    
)