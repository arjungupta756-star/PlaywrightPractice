
import {Page,Locator} from '@playwright/test'

export class CartPage
{
page : Page;
cartElements: Locator
myOrders1 : Locator
checkoutpage: Locator
addToCartOption: Locator

    constructor(page:Page)
    {
    this.page = page;
    this.cartElements =  page.locator("div li");
     this.myOrders1 = page.locator("button[routerlink*='myorders']");
     this.checkoutpage = page.locator("text=Checkout");
     this.addToCartOption = this.page.locator("[routerlink*='cart']");
    }

async searchProductDisplay(productName:string)
{
await this.cartElements.first().waitFor();
const bool = await this.page.locator(`h3:has-text("${productName}")`).isVisible();
console.log(bool);


}

async checkout()
{
//await this.page.getByText("Checkout").click();
await this.checkoutpage.click();
}

}

module.exports = {CartPage}