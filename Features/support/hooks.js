const {Before,After,AfterStep,Status} = require('@cucumber/cucumber')
const playwright = require('@playwright/test')
const{POManager} = require('../../PageObject/POManager');

Before({tags: "@Regression or @Validation"},async function()
{
const browser = await playwright.chromium.launch({headless:false});
    const context = await browser.newContext();
    this.page = await context.newPage();
  this.poManager = new POManager(this.page); 
}
)

After({tags: "@Regression or @Validation"},async function()
{
console.log("I am happy");
}
)

AfterStep(async function({result})
{
   
if (result.status === Status.FAILED)
{
    await this.page.screenshot({path:"errorscreen.png"});
}
}
)