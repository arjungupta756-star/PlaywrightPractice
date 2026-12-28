
const{LoginPage} = require('../PageObject/LoginPage');
const{DashboardPage} = require('../PageObject/DashBoardPage');
const{CartPage} = require('../PageObject/CartPage');
const{OrderReview} = require('../PageObject/OrderReview');
const{OrderHistory} = require('../PageObject/OrderHistory');

class POManager
{

    constructor(page)
    {
        this.page=page;
      this.loginPage = new LoginPage(this.page);  
      this.DashboardPage = new DashboardPage(this.page); 
      this.CartPage = new CartPage(this.page); 
      this.OrderReview = new OrderReview(this.page); 
      this.OrderHistory = new OrderHistory(this.page); 
    }

    getLogin()
    {
return this.loginPage;
    }

     getDashboard()
    {
return this.DashboardPage;
    }

     getCart()
    {
return this.CartPage;
    }

     getOrderReview()
    {
return this.OrderReview;
    }

     getOrderHistory()
    {
return this.OrderHistory;
    }

}

module.exports =  {POManager}
