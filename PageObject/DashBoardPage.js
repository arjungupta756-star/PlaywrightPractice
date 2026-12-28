class DashboardPage
{
constructor(page)
{
    this.page=page;
this.allProducts= this.page.locator(".card-body");
this.addToCartOption = this.page.locator("[routerlink*='cart']");
this.myOrders = this.page.locator("button[routerlink*= '/myorders']");
}


async searchProduct(productName)
{
await this.allProducts.first().waitFor();
console.log(await this.page.title());
const count = await this.allProducts.count();

  for(let i=0;i<count;i++)
      {
        if(await this.allProducts.nth(i).locator("b").textContent() === productName)
        {
            await this.allProducts.nth(i).locator("text = Add to Cart").click();
            break;
        }
      }
}

async addToCart()
{
 await this.addToCartOption.click();

}

async myOrders()
{
    await this.myOrders.click();
}
}






module.exports={DashboardPage};