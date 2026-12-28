
class CartPage
{
/**
 * @param {import('@playwright/test').Page} page
 */
    constructor(page)
    {
    this.page = page;
    this.cartElements =  page.locator("div li");
     this.myOrders = page.locator("button[routerlink*='myorders']");
     this.checkoutpage = page.locator("text=Checkout");
     this.addToCartOption = this.page.locator("[routerlink*='cart']");
    }

async searchProductDisplay(productName)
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