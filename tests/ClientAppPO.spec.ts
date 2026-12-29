
//const{test,expect,Page} = require('@playwright/test');
import {test,expect,Page} from '@playwright/test'
//test.describe.configure({mode: 'serial'});

const dataset = JSON.parse(JSON.stringify(require('../utils/ClientAppDataSet.json')));
//const{LoginPage} = require('../PageObject/LoginPage');
//const{DashboardPage} = require('../PageObject/DashBoardPage');
//const{CartPage} = require('../PageObject/CartPage');
//const{OrderReview} = require('../PageObject/OrderReview');
//const{OrderHistory} = require('../PageObject/OrderHistory');
import{POManager} from '../PageObject_ts/POManager';

//const {customtest} = require('../utils/clientAppFixture')
import {customtest} from '../utils_ts/clientAppFixture'

for(const data of dataset)
{
test(`ClientAppPO${data.productName}`,async({page})=>
{
    const poManager = new POManager(page);
    const loginPage = poManager.getLogin();
    const dashboardPage = poManager.getDashboard();
     const cartPage = poManager.getCart();
    const orderReview = poManager.getOrderReview();
    const orderHistory = poManager.getOrderHistory();
  // const loginPage = new LoginPage(page);
   await loginPage.goTo();
   await loginPage.signIn(data.username,data.pwd );


   //const dashboardPage = new DashboardPage(page);
   await dashboardPage.searchProduct(data.productName);
   await dashboardPage.addToCart();
  
//const cartPage = new CartPage(page);
await cartPage.searchProductDisplay(data.productName);
await cartPage.checkout();


//const orderReview = new OrderReview(page);
await orderReview.verifyEmail(data.username);
await orderReview.completeDetails("ind");
const orderId = await orderReview.submitFormgetOrderId();

//const orderHistory = new OrderHistory(page);
await orderHistory.searchOrder(orderId);
const finalOrderId = await orderHistory.getFinalOrderId();

console.log("final order id is ", finalOrderId);
}
)
}


customtest.only("@web fixture check", async({page,InputDetails})=>
{
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill(InputDetails.username);
     await page.locator("#userPassword").fill(InputDetails.password);
      await page.locator("#login").click();

      await page.waitForLoadState('networkidle');
      console.log("I am happy");
})