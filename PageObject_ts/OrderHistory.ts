
import{Page,Locator} from '@playwright/test'

export class OrderHistory
{
    page : Page;
    elementpresent:Locator;
rowpresent:Locator;
finalOrder: Locator;

    constructor(page:Page)
    {
this.page=page;
this.elementpresent = page.locator("tbody th");
this.rowpresent = page.locator("tbody tr");
this.finalOrder =page.locator(".col-text");

    }


async searchOrder(orderId:any)
{
await this.elementpresent.first().waitFor();
const count3 = await this.elementpresent.count();
for(let i3=0;i3<count3;i3++)
      {
        const rowOrderId= await this.elementpresent.nth(i3).textContent();
        console.log(rowOrderId);
        if(orderId.includes(rowOrderId))
        {
            this.rowpresent.nth(i3).locator("text=View").click();
            break;
        }
      }
    }
    async getFinalOrderId()
    {
        const finalOrder= await this.finalOrder.textContent();
       return finalOrder;

    }
}
module.exports = {OrderHistory}