import {expect,Page,Locator} from '@playwright/test'

export class OrderReview
{
   page:Page;
   mailPresent : Locator;
   country : Locator;
dropDownMenu : Locator;
orderPresent : Locator;
orderIdDetails : Locator;
myOrders1 : Locator;

constructor(page:Page)
{
this.page=page;
this.mailPresent = page.locator("label[type='text']");
this.country = page.locator("[placeholder*='Country']");
this.dropDownMenu = page.locator(".ta-results");
this.orderPresent = page.locator(".hero-primary");
this.orderIdDetails = page.locator(".em-spacer-1 .ng-star-inserted");
this.myOrders1 = this.page.locator("button[routerlink*='/myorders']");

}

async verifyEmail(username:string)
{

     await this.mailPresent.waitFor();
      const mailVerify = await  this.mailPresent.textContent();
      console.log(mailVerify);
      await expect(mailVerify).toContain(username);

}


async completeDetails(countryInitials:string)
{
await this.country.pressSequentially(countryInitials,{delay:150});
   await this.dropDownMenu.waitFor();

   const count11 = await this.dropDownMenu.locator("button").count();

   for(let i1=0;i1<count11;i1++)
   {
      let text:any
     text = await (this.dropDownMenu.locator("button").nth(i1).textContent());
    if(text.trim()==="India")
    {
       this.dropDownMenu.locator("button").nth(i1).click();
       break; 
    }
   }
}

async submitFormgetOrderId()
{
 await this.page.locator(".action__submit").click();
await expect(await (this.orderPresent).textContent()).toContain("Thankyou");

const orderId = await this.orderIdDetails.textContent();
console.log(orderId);
await this.myOrders1.click();
return orderId;


}
}

module.exports={OrderReview}