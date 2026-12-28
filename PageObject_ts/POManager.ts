
import{LoginPage} from '../PageObject_ts/LoginPage'
import{DashboardPage} from '../PageObject_ts/DashboardPage'
import{CartPage} from '../PageObject_ts/CartPage'
import{OrderReview} from '../PageObject_ts/OrderReview'
import{OrderHistory} from '../PageObject_ts/OrderHistory'
import{Page} from '@playwright/test'

export class POManager
{
page:Page;
loginPage : LoginPage;
DashboardPage:DashboardPage;
CartPage:CartPage;
OrderReview:OrderReview;
OrderHistory:OrderHistory;



    constructor(page:Page)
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
