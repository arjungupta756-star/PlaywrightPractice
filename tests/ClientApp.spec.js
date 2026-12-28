const { test, expect } = require('@playwright/test');
 
 
test('Client App login', async ({browser, page }) => 
    {
        const email = "ArjunG756@gmail.com";
        const pwd = "ArjuMeen@1234g";
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.locator("#userEmail").fill(email);
  await page.locator("#userPassword").fill(pwd); 
  await page.locator("#login").click();


  await page.locator(".card-body b").last().waitFor();
  console.log(await page.locator(".card-body b").first().textContent());
  await expect(page.locator(".card-body b").first()).toContainText("ADIDAS");
  const allTitles = await page.locator(".card-body b").allTextContents();
  console.log(allTitles);
  
  //REGISTER CODE
  // await page.locator(".login-wrapper-footer-text").click();
   //await page.locator("#firstName").fill("ArjunG");
   //await page.locator('#lastName').fill("GuptaG");
   //await page.locator('#userEmail').fill("ArjunG756@gmail.com");
   //await page.locator("[id='userMobile']").fill("7303116905");
   //await page.locator('#userPassword').fill("ArjuMeen@1234g");
   //await page.locator('#confirmPassword').fill("ArjuMeen@1234g");
   //await page.locator("[formcontrolname= 'occupation']").selectOption("Engineer");
   //await page.locator("input[value='Male']").click();
   //await page.locator("[type= 'checkbox']").click();
   //await page.locator("#login").click(); 
    }
)


test("test E2E order",async({browser,page})=>
{
    const username = "ArjunG756@gmail.com";
    const pwd= "ArjuMeen@1234g";
    const product = "ZARA COAT 3";
    const allProducts= page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill(username);
     await page.locator("#userPassword").fill(pwd);
      await page.locator("#login").click();

      await page.waitForLoadState('networkidle');

      await page.locator(".card-body").first().waitFor();

      console.log(await page.title());

      const count = await allProducts.count();
      console.log(count);

      for(let i=0;i<count;i++)
      {
        if(await allProducts.nth(i).locator("b").textContent() === product)
        {
            await allProducts.nth(i).locator("text = Add to Cart").click();
            break;
        }
      }

      await page.locator("[routerlink*='cart']").click();

      await page.locator("div li").first().waitFor();

      //await expect(page.locator("h3:has-text('product')")).toBeVisible(); not correct

      //const bool = await (page.locator("h3:has-text('ZARA COAT 3')")).isVisible();
      const bool = await page.locator(`h3:has-text("${product}")`).isVisible(); 

      expect(bool).toBeTruthy();

      await page.locator("text=Checkout").click();


      await page.locator("label[type='text']").waitFor();
      const mailVerify = await  page.locator("label[type='text']").textContent();
      console.log(mailVerify);
      await expect(mailVerify).toContain(username);

      await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:150});

      const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();

   const count11 = await dropdown.locator("button").count();

   for(let i1=0;i1<count11;i1++)
   {
    const text = await (dropdown.locator("button").nth(i1).textContent());
    if(text.trim()==="India")
    {
       dropdown.locator("button").nth(i1).click();
       break; 
    }
   }

      await page.locator(".action__submit").click();

      await page.locator(".hero-primary").waitFor();
      await expect(await page.locator(".hero-primary").textContent()).toContain("Thankyou");

      const orderId= await page.locator("label.ng-star-inserted").textContent();
      console.log(orderId);

      await page.locator("button[routerlink*='myorders']").click();

      await page.locator("tbody th").first().waitFor();

      const count3 = await page.locator("tbody th").count();

      for(let i3=0;i3<count3;i3++)
      {
        const rowOrderId= await page.locator("tbody th").nth(i3).textContent();
        console.log(rowOrderId);
        if(orderId.includes(rowOrderId))
        {
            page.locator("tbody tr").nth(i3).locator("text=View").click();
            break;
        }
      }

      console.log("final order",await page.locator(".col-text").textContent());
      

}
)