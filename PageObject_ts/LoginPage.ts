import{Page,Locator} from  '@playwright/test'

export class LoginPage
{

    page : Page;
    email : Locator;
    password : Locator;
    signInButton : Locator;

    

constructor(page:any)
{
    this.page = page;
    this.email = page.locator("#userEmail");
   this.password =  page.locator("#userPassword");
   this.signInButton = page.locator("#login");
}


async goTo()
{
    await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
}
async signIn(username : string,pwd : string)
{
await this.email.fill(username);
await this.password.fill(pwd);
await this.signInButton.click();
await this.page.waitForLoadState('networkidle');
}


}