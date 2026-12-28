
const{Given,When,Then} = require('@cucumber/cucumber');
const playwright = require('@playwright/test');
const{POManager} = require('../../PageObject/POManager');



Given('User login to system with {string} and {string}',{timeout:100*1000}, async function (username, password) 
{
    //const browser = await playwright.chromium.launch({headless:false});
    //const context = await browser.newContext();
    //const page = await context.newPage();
  //this.poManager = new POManager(page); 
 const loginPage = this.poManager.getLogin();
 await loginPage.goTo();
   await loginPage.signIn(username,password );
});

When('product {string} is added', async function (productname) 
{
    const dashboardPage = this.poManager.getDashboard();
    await dashboardPage.searchProduct(productname);
   await dashboardPage.addToCart();
  
});

Then('verify product {string} added', async function (productname) 
{
    /** @type {import('../../PageObject/CartPage').CartPage} */
 const cartPage = this.poManager.getCart();
 await cartPage.searchProductDisplay(productname);
 await cartPage.checkout();
});

When('user fills in the order details', async function () 
{
      const orderReview = this.poManager.getOrderReview();
await orderReview.completeDetails("ind");
this.orderId = await orderReview.submitFormgetOrderId();
console.log(this.orderId);
});

Then('verify order is created', async function () 
{
  const orderHistory = this.poManager.getOrderHistory();
    await orderHistory.searchOrder(this.orderId);
const finalOrderId = await orderHistory.getFinalOrderId();

});

Then('unhappy user', function () {
  console.log("I am happy");
});


